import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import * as marked from 'marked';

import Publication from '../../../../../src/Back/Web/Markdown/Publication.js';

test('page sections use stable keys, preserve source and reject ambiguous assignments', async (t) => {
    const root = await fs.mkdtemp(path.join(os.tmpdir(), 'wg-page-'));
    t.after(() => fs.rm(root, {recursive: true, force: true}));
    const dir = path.join(root, 'tmpl/web/en');
    await fs.mkdir(dir, {recursive: true});
    const publication = new Publication({fs, path, marked, tmplConfig: {getRootPath: () => root}});
    const route = publication.parseRoute('/en/about.md');
    const source = '---\ntitle: About\n---\n# My work <!-- intro -->\n\n**Software**\n\n## My path <!-- bio -->\n\nHistory';
    await fs.writeFile(path.join(dir, 'about.md'), source);
    const page = await publication.load(route);
    assert.equal(page.source, source);
    assert.equal(page.sourcePath, 'tmpl/web/en/about.md');
    assert.equal(page.blocks.intro.title, 'My work');
    assert.match(page.blocks.intro.html, /<strong>Software<\/strong>/);
    assert.doesNotMatch(page.blocks.intro.html, /History/);
    assert.match(page.blocks.bio.html, /History/);
    assert.equal(await publication.load(publication.parseRoute('/ru/about.md')), null);
    await fs.writeFile(path.join(dir, 'about.md'), source.replace('<!-- bio -->', '<!-- intro -->'));
    assert.equal(await publication.load(route), null);
});

test('resolves valid publication routes and renders canonical article metadata', async () => {
    const root = await fs.mkdtemp(path.join(os.tmpdir(), 'wg-publication-'));
    const directory = path.join(root, 'tmpl/web/en/blog/2026');
    await fs.mkdir(directory, {recursive: true});
    await fs.writeFile(path.join(directory, 'article.md'), '---\ntitle: Article\ndescription: Summary\ndate: 2026-09-23\nrelations:\n  - pde\n---\n\n# Body');
    const publication = new Publication({fs, path, marked, tmplConfig: {getRootPath: () => root}});
    const route = publication.parseRoute('/en/blog/2026/article.html');
    assert.deepEqual(route, {type: 'blog', locale: 'en', year: '2026', slug: 'article', representation: 'html'});
    const article = await publication.load(route);
    assert.equal(article.metadata.title, 'Article');
    assert.equal(article.sourcePath, 'tmpl/web/en/blog/2026/article.md');
    assert.deepEqual(article.metadata.relations, ['pde']);
    assert.match(article.html, /<h1>Body<\/h1>/);
    assert.equal(publication.parseRoute('/en/blog/2026/%2e%2e%2farticle.html'), null);
});

test('requires publication metadata and uses a deterministic description fallback', async () => {
    const root = await fs.mkdtemp(path.join(os.tmpdir(), 'wg-frontmatter-'));
    const directory = path.join(root, 'tmpl/web/en/blog/2026');
    await fs.mkdir(directory, {recursive: true});
    const publication = new Publication({fs, path, marked, tmplConfig: {getRootPath: () => root}});
    const route = publication.parseRoute('/en/blog/2026/article.md');
    await fs.writeFile(path.join(directory, 'article.md'), '---\ntitle: ""\ndate: 2026-09-23\n---\n\nBody text.');
    assert.equal(await publication.load(route), null);
    await fs.writeFile(path.join(directory, 'article.md'), '---\ntitle: Article\ndate: invalid\n---\n\nBody text.');
    assert.equal(await publication.load(route), null);
    await fs.writeFile(path.join(directory, 'article.md'), '---\ntitle: Article\ndate: 2026-09-23\n---\n\nBody text.');
    assert.equal((await publication.load(route)).metadata.description, 'Body text.');
});
