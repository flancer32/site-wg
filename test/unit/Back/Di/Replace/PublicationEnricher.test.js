import assert from 'node:assert/strict';
import test from 'node:test';

import PublicationEnricher from '../../../../../src/Back/Di/Replace/PublicationEnricher.js';
import Blog from '../../../../../src/Back/Web/Cms/Handler/Blog.js';

function createContactEnricher() {
    const routing = {getMarkdownUrl: ({locale, route}) => `/${locale}/${route}.md`};
    return new PublicationEnricher({
        routing,
        blog: new Blog({catalog: {listHtml: async () => []}, routing}),
        webMetadata: {},
        tmplConfig: {},
    });
}

test('allows only default, product, or pde contact topics', async () => {
    const enricher = createContactEnricher();
    const cases = [
        ['/en/contact.html', 'default'],
        ['/en/contact.html?topic=product', 'product'],
        ['/en/contact.html?topic=pde', 'pde'],
        ['/en/contact.html?topic=other', 'default'],
        ['/en/contact.html?topic=', 'default'],
        ['/en/contact.html?topic=%ZZ', 'default'],
        ['/en/contact.html?topic=product&topic=pde', 'product'],
    ];

    for (const [url, expected] of cases) {
        const result = await enricher.enrich({
            req: {url},
            publication: {
                locale: 'en',
                route: 'contact',
                metadata: {title: 'Contact', description: 'Contact Alex'},
                markdown: '',
                html: '',
            },
            data: {canonicalUrl: 'https://wiredgeese.com/en/contact.html'},
        });
        assert.equal(result.contactTopic, expected, url);
    }
});

test('treats a nested undated blog Markdown page as an ordinary publication', async () => {
    const routing = {
        getMarkdownUrl: ({locale, route}) => `/${locale}/${route}.md`,
        getUrl: ({locale, route}) => `/${locale}/${route}`,
    };
    const blog = new Blog({catalog: {listHtml: async () => []}, routing});
    const enricher = new PublicationEnricher({
        routing,
        blog,
        webMetadata: {},
        tmplConfig: {},
    });
    const result = await enricher.enrich({
        req: {url: '/en/blog/2026/audit-nested/undated.html'},
        publication: {
            locale: 'en',
            route: 'blog/2026/audit-nested/undated',
            metadata: {title: 'Undated note', description: 'Ordinary Markdown page'},
            markdown: '',
            html: '<p>Ordinary body.</p>',
        },
        data: {canonicalUrl: 'https://wiredgeese.com/en/blog/2026/audit-nested/undated'},
    });

    assert.equal(blog.isJournalRoute('blog/2026/audit-nested/undated'), false);
    assert.equal(result.isPublication, false);
    assert.equal(result.article.date, '');
    assert.equal(result.article.html, '<p>Ordinary body.</p>');
    assert.equal('journalRelations' in result, false);
});

test('enriches composed page data without requiring a named-block inventory', async () => {
    const routing = {
        getMarkdownUrl: ({locale, route}) => `/${locale}/${route}.md`,
        getUrl: ({locale, route}) => `/${locale}/${route}`,
    };
    const blog = new Blog({catalog: {listHtml: async () => []}, routing});
    const enricher = new PublicationEnricher({
        routing,
        blog,
        webMetadata: {homeImage: () => 'https://wiredgeese.com/home.png', homeImageAlt: () => 'Home preview'},
        tmplConfig: {getDefaultLocale: () => 'en'},
    });
    const publication = {
        locale: 'en',
        route: 'projects',
        metadata: {title: 'Projects', description: 'Project descriptions'},
        markdown: '# An arbitrary heading key',
        html: '<h1>An arbitrary heading key</h1>',
    };
    const result = await enricher.enrich({
        req: {url: '/en/projects.html'},
        publication,
        data: {canonicalUrl: 'https://wiredgeese.com/en/projects'},
    });

    assert.equal(result.isProjects, true);
    assert.equal(result.article.html, publication.html);
    assert.equal('page' in result, false);
    assert.deepEqual(result.currentWorkEvidence.items, []);
});
