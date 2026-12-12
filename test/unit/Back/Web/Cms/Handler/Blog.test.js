import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import * as marked from 'marked';

import Blog from '../../../../../../src/Back/Web/Cms/Handler/Blog.js';
import Publication from '../../../../../../src/Back/Web/Markdown/Publication.js';

test('builds localized Journal index, recent entries, and relations from Markdown only', async () => {
    const root = await fs.mkdtemp(path.join(os.tmpdir(), 'wg-blog-'));
    const blogRoot = path.join(root, 'tmpl', 'web', 'en', 'blog');
    await fs.mkdir(path.join(blogRoot, '2025'), {recursive: true});
    await fs.mkdir(path.join(blogRoot, '2026'), {recursive: true});
    const source = (title, date, relations) => `---\ntitle: "${title}"\ndescription: "Summary"\ndate: ${date}\nrelations:\n  - ${relations}\n---\n\n# ${title}\n`;
    await fs.writeFile(path.join(blogRoot, '2025', '20250101-old.md'), source('Old entry', '2025-01-01', 'teqcms'));
    await fs.writeFile(path.join(blogRoot, '2026', '20260102-new.md'), source('New entry', '2026-01-02', 'pde'));
    await fs.writeFile(path.join(blogRoot, '2026', '20260103-legacy.html'), '<!-- journal-relations: teqcms -->');
    const tmplConfig = {getRootPath: () => root};
    const publication = new Publication({fs, path, marked, tmplConfig});
    const blog = new Blog({fs, path, tmplConfig, publication});
    const items = await blog.collectBlogIndex('en');
    assert.deepEqual(items.map((item) => item.slug), ['20260102-new', '20250101-old']);
    assert.match(items[0].html, /<h2>New entry<\/h2>/);
    assert.match(items[0].html, /loading="lazy" decoding="async"/);
    assert.deepEqual(items[0].relations, ['pde']);
    assert.deepEqual((await blog.collectRecentBlogEntries('en', 1, new Date('2026-12-12T00:00:00Z'))).map((item) => item.slug), ['20260102-new']);
    assert.deepEqual((await blog.collectRelatedBlogEntries('en', 'teqcms')).map((item) => item.slug), ['20250101-old']);
    assert.deepEqual(await blog.collectEntryRelations('en', '/blog/2026/20260102-new.html'), ['pde']);
    assert.deepEqual(await blog.collectRelatedBlogEntries('en', 'not valid'), []);
});


test('curated Journal and Home omit routine updates without removing them from the archive or relations', async (t) => {
    const root = await fs.mkdtemp(path.join(os.tmpdir(), 'wg-journal-selection-'));
    t.after(() => fs.rm(root, {recursive: true, force: true}));
    const directory = path.join(root, 'tmpl', 'web', 'en', 'blog', '2026');
    await fs.mkdir(directory, {recursive: true});
    const source = (title, date) => `---\ntitle: "${title}"\ndescription: "Summary"\ndate: ${date}\nrelations:\n  - teqcms\n---\n\n# ${title}\n`;
    await fs.writeFile(path.join(directory, '20261022-01-teqcms-0-10-1-release.md'), source('Routine update', '2026-10-22'));
    await fs.writeFile(path.join(directory, '20261001-meaningful.md'), source('Meaningful event', '2026-10-01'));
    const tmplConfig = {getRootPath: () => root};
    const publication = new Publication({fs, path, marked, tmplConfig});
    const blog = new Blog({fs, path, tmplConfig, publication});
    const archive = await blog.collectBlogIndex('en');
    assert.deepEqual(archive.map((item) => item.slug), ['20261022-01-teqcms-0-10-1-release', '20261001-meaningful']);
    assert.deepEqual(blog.selectJournalEntries(archive, new Date('2026-12-12T00:00:00Z')).map((item) => item.slug), ['20261001-meaningful']);
    assert.deepEqual(blog.selectJournalEntries([{slug: 'boundary', date: '2025-12-12'}, {slug: 'older', date: '2025-12-11'}], new Date('2026-12-12T12:00:00Z')).map((item) => item.slug), ['boundary']);
    assert.deepEqual((await blog.collectRecentBlogEntries('en', 1, new Date('2026-12-12T00:00:00Z'))).map((item) => item.slug), ['20261001-meaningful']);
    assert.equal((await blog.collectRelatedBlogEntries('en', 'teqcms')).length, 2);
});
