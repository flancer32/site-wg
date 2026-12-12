import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import test from 'node:test';
import {fileURLToPath} from 'node:url';

import * as marked from 'marked';
import Publication from '../../src/Back/Web/Markdown/Publication.js';
import nunjucks from 'nunjucks';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const locales = ['en', 'ru', 'es'];

const pages = ['index', 'research', 'projects', 'work-with-me', 'about', 'how-it-works', 'contact'];
const publication = new Publication({fs, path, marked, tmplConfig: {getRootPath: () => root}});
const sources = new Map();
for (const locale of locales) {
    for (const name of pages) {
        const route = publication.parseRoute('/' + locale + '/' + name + '.md');
        const page = await publication.load(route);
        assert.ok(page, locale + '/' + name);
        sources.set(locale + '/' + name + '.html', page);
    }
}

function render(locale, template) {
    const source = sources.get(locale + '/' + template);
    return nunjucks.configure(path.join(root, 'tmpl/web', locale), {autoescape: true}).render(template, {
        page: source?.blocks,
        pageMeta: source?.metadata,
        allowedLocales: locales,
        locale,
        recentJournal: {items: [{html: '<li class="blog-item">Recent journal item</li>'}]},
        currentWorkEvidence: {items: [{html: '<li class="blog-item">TeqCMS evidence item</li>'}]},
    });
}

function structure(html) {
    return {
        sections: [...html.matchAll(/<section class="([^"]+)" aria-labelledby="([^"]+)"/g)]
            .map(([, className, labelledBy]) => ({className, labelledBy})),
        headings: [...html.matchAll(/<h([1-6])(?: id="([^"]+)")?>/g)]
            .map(([, level, id]) => ({level, id: id ?? null})),
        destinations: [...html.matchAll(/href="\/(?:en|ru|es)(\/[^"]*)"/g)]
            .map(([, destination]) => destination),
    };
}

test('Home leads with practical AI and connects visible results to paid work and contact', () => {
    for (const locale of locales) {
        const html = render(locale, 'index.html');
        const hero = html.match(/<section class="home-hero"[^>]*>([\s\S]*?)<\/section>/)[1];
        assert.match(hero, /<h1[^>]*>[^<]*(?:AI|ИИ|IA)[^<]*<\/h1>/);
        assert.ok(hero.includes('/' + locale + '/work-with-me.html'));
        assert.ok(hero.includes('/' + locale + '/contact.html'));
        for (const target of [
            'https://github.com/flancer32/site-wg/commits/main/',
            'https://github.com/adsm-agent',
            'https://nf.cms.teqfw.com/in-practice/ai-lounge',
            '/' + locale + '/index.md',
            '/' + locale + '/work-with-me.html#custom',
        ]) assert.ok(html.includes('href="' + target + '"'), target);
        assert.match(html, /Recent journal item/);
        assert.ok(html.indexOf('id="paths-title"') < html.indexOf('id="research-title"'));
    }
});

test('Research has four linked overlapping questions in every locale', () => {
    for (const locale of locales) {
        const html = render(locale, 'research.html');
        assert.equal((html.match(/<section class="home-section"/g) ?? []).length, 4, `${locale}: four research questions`);
        assert.match(html, new RegExp(`/${locale}/projects\\.html#pde`));
        assert.match(html, new RegExp(`/${locale}/projects\\.html#teqcms`));
        assert.match(html, new RegExp(`/${locale}/blog/`));
        assert.match(html, new RegExp(`/${locale}/work-with-me\\.html`));
    }
});

test('Projects keep valuable status fragments and distinguish PDE intent from observed behavior', () => {
    for (const locale of locales) {
        const html = render(locale, 'projects.html');
        for (const anchor of ['pde', 'telegram-desk', 'shared-files-desk', 'teqcms', 'adsm', 'mindstream', 'teqfw', 'teqcms-evidence-title', 'selected-title', 'next-title']) {
            assert.ok(html.includes(`id="${anchor}"`), `${locale}: preserved or added #${anchor}`);
        }
        assert.match(html, /telegram-desk-browser\.html/);
        assert.match(html, /portfolio\.html/);
        assert.match(html, /archive\.html/);
    }

    const english = render('en', 'projects.html');
    assert.match(english, /who (?:can|may) act on their behalf/i);
    assert.match(english, /revocation does not undo effects/i);
    assert.match(english, /other state-changing operations had not been tested/i);
    assert.doesNotMatch(english, /early deployment for your own account|v3 planned/i);
});

test('Visitors can inspect the pilot, reach custom work and contact Alex directly', () => {
    for (const locale of locales) {
        const html = render(locale, 'work-with-me.html');
        assert.match(html, /id="custom"/);
        assert.match(html, /€100|100 €/);
        assert.match(html, /€50|50 €/);
        assert.match(html, /Personal Software/);
        assert.ok(html.includes('href="https://nf.cms.teqfw.com/get-started"'));
        for (const path of ['projects.html#teqcms', 'contact.html?topic=product', 'contact.html?topic=pde']) {
            assert.ok(html.includes('/' + locale + '/' + path), locale + ': ' + path);
        }
        assert.match(render(locale, 'contact.html'), /href="mailto:alex@wiredgeese\.com/);
    }
});

test('primary destinations retain equivalent section and heading structure across locales', () => {
    for (const name of pages) {
        const page = name + '.html';
        for (const locale of locales) {
            const source = sources.get(locale + '/' + page);
            const html = render(locale, page);
            assert.equal(structure(html).headings.filter(({level}) => level === '1').length, 1);
            for (const [key, block] of Object.entries(source.blocks)) {
                assert.ok(html.includes(nunjucks.lib.escape(block.title)), locale + '/' + page + ' heading ' + key);
                if (block.html) assert.ok(html.includes(block.html), locale + '/' + page + ' body ' + key);
            }
        }
        const canonical = structure(render('en', page));
        for (const locale of ['ru', 'es']) {
            assert.deepEqual(structure(render(locale, page)), canonical, `${locale}/${page}: structure and internal destinations match English`);
        }
    }
});

test('meaningful legacy fragments still target visible content in every locale', () => {
    const fragmentTargets = {
        'index.html': ['home-title', 'system-title', 'proof-title', 'paths-title', 'start-title', 'maker-title'],
        'projects.html': ['pde', 'telegram-desk', 'shared-files-desk', 'teqcms', 'selected-title', 'teqcms-evidence-title', 'next-title'],
        'work-with-me.html': ['fit-title', 'boundary-title', 'start-model-title', 'not-fit-title', 'question-title'],
        'how-it-works.html': ['responsibility-title', 'agents-title', 'context-title', 'change-title', 'control-title', 'adapt-title', 'evidence-title', 'continuity-title', 'products-title'],
        'contact.html': ['direct-contact-title', 'details-title', 'next-steps-title'],
    };
    for (const locale of locales) {
        for (const [page, ids] of Object.entries(fragmentTargets)) {
            const html = render(locale, page);
            for (const id of ids) assert.ok(html.includes(`id="${id}"`), `${locale}/${page}#${id}`);
        }
    }
});

test('shared shell exposes all public destinations and offer/contact access', () => {
    for (const locale of locales) {
        const nav = render(locale, 'inc/nav.html');
        const footer = render(locale, 'inc/footer.html');
        for (const page of ['research.html', 'projects.html', 'blog/', 'work-with-me.html', 'about.html', 'contact.html']) {
            assert.ok(nav.includes(`/${locale}/${page}`) || footer.includes(`/${locale}/${page}`), `${locale}: ${page} is discoverable`);
        }
        assert.match(nav, /locale-switcher/);
        assert.match(footer, new RegExp(`/${locale}/library/`));
        assert.match(footer, new RegExp(`/${locale}/projects/archive\\.html`));
    }
});

test('default shared metadata describes the current practical-research identity', () => {
    const expectations = {
        en: /practical research/i,
        ru: /практические исследования/iu,
        es: /investigación práctica/iu,
    };
    for (const [locale, expected] of Object.entries(expectations)) {
        const html = render(locale, 'inc/layout.html');
        assert.match(html, expected, `${locale}: default metadata names practical research`);
        assert.match(html, /name="description"/);
    }
});

test('retired commercial routes remain redirects rather than authored offers', async () => {
    for (const locale of locales) {
        for (const page of ['products/chatgpt-telegram.html', 'land/agent-orchestration-poc/index.html', 'contacts.html']) {
            await assert.rejects(fs.access(path.join(root, 'tmpl/web', locale, page)));
        }
    }
    const redirects = JSON.parse(await fs.readFile(path.join(root, 'etc/redirect-map.json'), 'utf8'));
    assert.equal(redirects['/products/chatgpt-telegram.html'], '/projects.html');
    assert.equal(redirects['/land/agent-orchestration-poc/'], '/work-with-me.html');
    assert.equal(redirects['/contacts.html'], '/contact.html');
});
