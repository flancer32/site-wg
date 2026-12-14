import assert from 'node:assert/strict';
import test from 'node:test';

import Blog from '../../../../../../src/Back/Web/Cms/Handler/Blog.js';

function publication(route, date, relations = [], overrides = {}) {
    const slug = route.split('/').at(-1);
    return {
        locale: 'en',
        route,
        metadata: {
            title: slug,
            description: `${slug} summary`,
            date,
            relations,
            ...overrides,
        },
    };
}

function createBlog(entries) {
    const catalogCalls = [];
    const catalog = {
        listHtml: async ({locale}) => {
            catalogCalls.push(locale);
            return entries;
        },
    };
    const routing = {getUrl: ({locale, route}) => `/${locale}/${route}`};
    return {blog: new Blog({catalog, routing}), catalogCalls};
}

test('projects locale Journal cards from CMS publications in date order and uses canonical CMS URLs', async () => {
    const {blog, catalogCalls} = createBlog([
        publication('about', undefined),
        publication('blog/2025/20250821-02-teqfw-di-release', '2025-08-22', ['teqcms']),
        publication('blog/2026/20261030-01-pde-network-site', '2026-10-30', ['pde'], {
            display_date: 'October 30, 2026', image: 'image.webp', image_alt: 'Diagram',
        }),
    ]);
    const items = await blog.collectBlogIndex('en');
    assert.deepEqual(items.map(item => item.slug), [
        '20261030-01-pde-network-site', '20250821-02-teqfw-di-release',
    ]);
    assert.equal(items[0].url, '/en/blog/2026/20261030-01-pde-network-site');
    assert.match(items[0].html, /href="\/en\/blog\/2026\/20261030-01-pde-network-site"/);
    assert.match(items[0].html, /loading="lazy" decoding="async"/);
    assert.match(items[0].html, /October 30, 2026/);
    assert.equal(items[1].year, '2025');
    assert.deepEqual(items[1].relations, ['teqcms']);
    assert.deepEqual(catalogCalls, ['en']);
});

test('keeps the inclusive one-year cutoff and curated archived updates', async () => {
    const {blog} = createBlog([
        publication('blog/2025/20251212-boundary', '2025-12-12'),
        publication('blog/2025/20251211-outside', '2025-12-11'),
        publication('blog/2026/20261022-01-teqcms-0-10-1-release', '2026-10-22', ['teqcms']),
        publication('blog/2026/20261001-meaningful', '2026-10-01'),
    ]);
    const archive = await blog.collectBlogIndex('en');
    assert.deepEqual(blog.selectJournalEntries(archive, new Date('2026-12-12T12:00:00Z')).map(item => item.slug), [
        '20261001-meaningful', '20251212-boundary',
    ]);
    assert.deepEqual((await blog.collectRecentBlogEntries('en', 1, new Date('2026-12-12T12:00:00Z')))
        .map(item => item.slug), ['20261001-meaningful']);
    assert.deepEqual((await blog.collectRelatedBlogEntries('en', ['teqcms'], 2)).map(item => item.slug), [
        '20261022-01-teqcms-0-10-1-release',
    ]);
    assert.deepEqual(await blog.collectRelatedBlogEntries('en', 'not-valid'), []);
});

test('requires valid real Journal dates and declared relation identifiers', () => {
    const {blog} = createBlog([]);
    assert.throws(() => blog.validateJournalPublication({
        route: 'blog/2026/missing-date', metadata: {title: 'Title', description: 'Summary'},
    }), /valid ISO date/);
    assert.throws(() => blog.validateJournalPublication({
        route: 'blog/2026/invalid-date', metadata: {title: 'Title', description: 'Summary', date: '2025-02-29'},
    }), /valid ISO date/);
    assert.throws(() => blog.validateJournalPublication({
        route: 'blog/2026/invalid-relation', metadata: {title: 'Title', description: 'Summary', date: '2026-01-01', relations: ['unknown']},
    }), /invalid relation/);
});
