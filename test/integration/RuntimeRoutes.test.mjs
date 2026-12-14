import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {spawn} from 'node:child_process';
import {createServer} from 'node:net';
import {setTimeout as delay} from 'node:timers/promises';
import test from 'node:test';

async function freePort() {
    const server = createServer();
    await new Promise((resolve, reject) => server.once('error', reject).listen(0, '127.0.0.1', resolve));
    const address = server.address();
    assert.ok(address && typeof address !== 'string');
    const port = address.port;
    await new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve()));
    return port;
}

async function collectMarkdownFiles(directory) {
    const result = [];
    for (const entry of await fs.readdir(directory, {withFileTypes: true})) {
        const absolute = path.join(directory, entry.name);
        if (entry.isDirectory()) result.push(...await collectMarkdownFiles(absolute));
        else if (entry.isFile() && entry.name.endsWith('.md')) result.push(absolute);
    }
    return result.sort();
}

function assertPublicUrls(html, pageUrl) {
    const attributes = [...html.matchAll(/\b(href|src|srcset|action|poster|formaction|data|cite)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/gi)];
    assert.ok(attributes.length, pageUrl);
    for (const [, name, double, single, unquoted] of attributes) {
        const raw = (double ?? single ?? unquoted).replaceAll('&amp;', '&').trim();
        const values = name.toLowerCase() === 'srcset' ? raw.split(',').map(value => value.trim().split(/\s+/)[0]) : [raw];
        for (const value of values) {
            assert.doesNotMatch(value, /^(null|undefined)$/i, `${pageUrl}: ${name}=${value}`);
            const url = new URL(value, pageUrl);
            assert.doesNotMatch(url.pathname, /\/blog\/\d{4}\/(null|undefined)$/i, `${pageUrl}: ${name}=${value}`);
        }
    }
}

test('real CMS serves localized pages, Journal indexes and exact Markdown sources', async () => {
    const port = await freePort();
    const home = await fs.mkdtemp(path.join(os.tmpdir(), `wg-runtime-${process.pid}-`));
    const proc = spawn(process.execPath, ['node_modules/@teqfw/cli/bin/teq.mjs', 'web:start', '--dotenv-file', '/dev/null'], {
        cwd: process.cwd(), env: {
            PATH: process.env.PATH ?? '/usr/bin:/bin',
            HOME: home,
            TMPDIR: os.tmpdir(),
            LANG: 'C.UTF-8',
            TEQ_CMS__BASE_URL: 'https://wiredgeese.com',
            TEQFW_TMPL__ALLOWED_LOCALES: 'en,es,ru',
            TEQFW_TMPL__DEFAULT_LOCALE: 'en',
            TEQFW_TMPL__ENGINE: 'nunjucks',
            TEQFW_WEB__HOST: '127.0.0.1',
            TEQFW_WEB__PORT: String(port),
            TEQFW_WEB__TYPE: 'http',
        },
        stdio: 'ignore',
    });
    const origin = `http://127.0.0.1:${port}`;
    try {
        let ready = false;
        for (let i = 0; i < 60; i++) {
            if (proc.exitCode !== null) throw new Error(`CMS exited ${proc.exitCode}`);
            try { const r = await fetch(`${origin}/en/projects.html`); if (r.ok) { ready = true; break; } } catch {}
            await delay(250);
        }
        assert.ok(ready, 'CMS did not start');
        const checkedRaw = new Set();
        for (const locale of ['en', 'ru', 'es']) {
            const query = 'source=legacy%20url&keep=1';
            const legacyBlog = await fetch(`${origin}/${locale}/blog.html?${query}`, {redirect: 'manual'});
            assert.equal(legacyBlog.status, 301);
            assert.equal(legacyBlog.headers.get('location'), `/${locale}/blog/?${query}`);
            const journal = await fetch(`${origin}/${locale}/blog/?${query}`, {redirect: 'manual', headers: {accept: 'text/html'}});
            assert.equal(journal.status, 200, 'canonical Journal must not redirect');
            assert.match(await journal.text(), /journal-archive/);
            const journalMarkdown = await fetch(`${origin}/${locale}/blog/index.md`);
            assert.equal(journalMarkdown.status, 200);
            assert.match(journalMarkdown.headers.get('content-type'), /^text\/markdown/);
            for (const index of ['library/index.html', 'products/index.html', 'products.html']) {
                const response = await fetch(`${origin}/${locale}/${index}`, {headers: {accept: 'text/html'}});
                assert.equal(response.status, 200, `historical index ${locale}/${index}`);
            }
            for (const name of ['index', 'work-with-me', 'contact', 'about', 'projects', 'research', 'how-it-works']) {
                const route = '/' + locale + '/' + (name === 'index' ? '' : name + '.html');
                const raw = '/' + locale + '/' + name + '.md';
                const source = await fs.readFile('tmpl/web' + raw, 'utf8');
                const markdown = await fetch(origin + raw);
                assert.equal(markdown.status, 200, raw);
                assert.match(markdown.headers.get('content-type'), /^text\/markdown/);
                assert.equal(await markdown.text(), source);
                checkedRaw.add(raw);
                const page = await fetch(origin + route);
                assert.equal(page.status, 200, route);
                const html = await page.text();
                const neutralName = name === 'index' ? 'index' : name;
                assert.ok(html.includes(`type="text/markdown" href="https://wiredgeese.com/${neutralName}.md"`), route);
                assert.ok(html.includes(`class="footer-source-link" href="https://wiredgeese.com${raw}"`), route);
                const canonicalRoute = name === 'index' ? `/${locale}/` : `/${locale}/${name}`;
                assert.ok(html.includes(`rel="canonical" href="https://wiredgeese.com${canonicalRoute}"`), route);
                const title = source.match(/^# (.+)$/m)[1].replace(/<a id="[^"]+"><\/a>/, '');
                assert.ok(html.includes(`${title}</h1>`), route);
                if (name === 'index') {
                    assert.match(html, /class="card home-page"/);
                    assert.ok(html.includes(`/${locale}/work-with-me.html`));
                    assert.ok(html.includes(`/${locale}/contact.html`));
                    for (const id of ['home-title', 'system-title', 'proof-title', 'paths-title', 'start-title', 'maker-title', 'research-title']) {
                        assert.ok(html.includes(`id="${id}"`), `${route}#${id}`);
                    }
                    for (const target of [
                        'https://github.com/flancer32/site-wg/commits/main/',
                        'https://github.com/adsm-agent',
                        'https://nf.cms.teqfw.com/in-practice/ai-lounge',
                    ]) assert.ok(html.includes(`href="${target}"`), `${route}: ${target}`);
                    assert.match(html, /class="card home-preview"[\s\S]*?class="blog-item"/);
                } else if (name === 'research') {
                    for (const id of ['understanding-title', 'action-title', 'engineering-title', 'economics-title']) {
                        assert.ok(html.includes(`id="${id}"`), `${route}#${id}`);
                    }
                    assert.match(html, new RegExp(`/${locale}/projects\\.html#pde`));
                    assert.match(html, new RegExp(`/${locale}/projects\\.html#teqcms`));
                } else if (name === 'projects') {
                    assert.match(html, /class="card projects-page"/);
                    for (const id of ['pde', 'telegram-desk', 'shared-files-desk', 'teqcms', 'selected-title', 'teqcms-evidence-title', 'next-title']) {
                        assert.ok(html.includes(`id="${id}"`), `${route}#${id}`);
                    }
                    if (locale === 'en') {
                        assert.match(html, /who (?:can|may) act on their behalf/i);
                        assert.match(html, /revocation does not undo effects/i);
                        assert.match(html, /other state-changing operations had not been tested/i);
                        assert.doesNotMatch(html, /early deployment for your own account|v3 planned/i);
                    }
                } else if (name === 'work-with-me') {
                    assert.ok(html.includes('id="custom"'), route);
                    assert.ok(html.includes(`/${locale}/contact.html?topic=product`), route);
                    assert.match(html, /€100|100 €/);
                    assert.match(html, /€50|50 €/);
                    assert.match(html, /Personal Software/);
                    assert.ok(html.includes('https://nf.cms.teqfw.com/get-started'));
                    for (const id of ['fit-title', 'boundary-title', 'start-model-title', 'not-fit-title', 'question-title']) {
                        assert.ok(html.includes(`id="${id}"`), `${route}#${id}`);
                    }
                } else if (name === 'how-it-works') {
                    for (const id of ['responsibility-title', 'agents-title', 'context-title', 'change-title', 'control-title', 'adapt-title', 'evidence-title', 'continuity-title', 'products-title']) {
                        assert.ok(html.includes(`id="${id}"`), `${route}#${id}`);
                    }
                } else if (name === 'contact') {
                    assert.match(html, /href="mailto:alex@wiredgeese\.com/);
                    for (const id of ['direct-contact-title', 'details-title', 'next-steps-title']) {
                        assert.ok(html.includes(`id="${id}"`), `${route}#${id}`);
                    }
                }
                for (const destination of ['blog/', 'library/', 'projects/archive.html', 'work-with-me.html', 'contact.html']) {
                    assert.ok(html.includes(`href="/${locale}/${destination}`), `${route} discoverability: ${destination}`);
                }
                const socialTags = [...html.matchAll(/<meta (?:property|name)="((?:og|twitter):[^"]+)" content="([^"]*)"/g)];
                const social = Object.fromEntries(socialTags.map(([, key, value]) => [key, value]));
                if (name === 'index') {
                    const image = `https://wiredgeese.com/img/social/home-${locale}-v1.png`;
                    for (const tag of ['og:title', 'og:description', 'og:url', 'og:type', 'og:image', 'og:image:width', 'og:image:height', 'og:image:type', 'og:image:alt', 'twitter:card', 'twitter:title', 'twitter:description', 'twitter:image', 'twitter:image:alt']) {
                        assert.equal(socialTags.filter(([ , key]) => key === tag).length, 1, `${route}: ${tag}`);
                    }
                    assert.equal(social['og:url'], `https://wiredgeese.com/${locale}/`);
                    assert.equal(social['og:type'], 'website');
                    assert.equal(social['og:image'], image);
                    assert.equal(social['twitter:image'], image);
                    assert.equal(social['og:image:width'], '1200');
                    assert.equal(social['og:image:height'], '630');
                    assert.equal(social['og:image:type'], 'image/png');
                    assert.equal(social['twitter:card'], 'summary_large_image');
                    assert.equal(social['twitter:title'], social['og:title']);
                    assert.equal(social['twitter:description'], social['og:description']);
                    assert.equal(social['twitter:image:alt'], social['og:image:alt']);
                    assert.ok(social['og:image:alt']);
                    const asset = await fetch(origin + new URL(image).pathname);
                    assert.equal(asset.status, 200);
                    assert.match(asset.headers.get('content-type'), /^image\/png/);
                    const png = Buffer.from(await asset.arrayBuffer());
                    assert.equal(png.readUInt32BE(16), 1200);
                    assert.equal(png.readUInt32BE(20), 630);
                } else {
                    assert.equal(social['og:image'], undefined, route);
                    assert.equal(social['twitter:card'], undefined, route);
                }
            }
            for (const [path, type] of [[`/${locale}/blog/`, 'text/html'],
                [`/${locale}/blog/2026/20261030-01-pde-network-site.html`, 'text/html'],
                [`/${locale}/blog/2026/20261030-01-pde-network-site.md`, 'text/markdown']]) {
                const response = await fetch(origin + path, {headers: {accept: 'text/html'}});
                assert.equal(response.status, 200, path);
                assert.ok(response.headers.get('content-type')?.startsWith(type), path);
                const html = await response.text();
                if (type === 'text/html') {
                    assertPublicUrls(html, `${origin}${path}`);
                    for (const match of html.matchAll(/<zoom-img\b([^>]*)>/gi)) {
                        assert.match(match[1], /\bsrc="[^"]+"/, `${path}: zoom-img source`);
                    }
                }
            }
        }
        const neutralBlog = await fetch(`${origin}/blog.html?source=legacy`, {redirect: 'manual'});
        assert.equal(neutralBlog.status, 301);
        assert.equal(neutralBlog.headers.get('location'), '/en/blog/?source=legacy');
        for (const locale of ['en', 'ru', 'es']) {
            const files = await collectMarkdownFiles(path.join('tmpl', 'web', locale));
            const pending = files.map(file => {
                const route = `/${locale}/${path.relative(path.join('tmpl', 'web', locale), file)
                    .split(path.sep).join('/').slice(0, -3)}.md`;
                return {file, route};
            }).filter(item => !checkedRaw.has(item.route));
            for (let offset = 0; offset < pending.length; offset += 24) {
                await Promise.all(pending.slice(offset, offset + 24).map(async ({file, route}) => {
                    const source = await fs.readFile(file, 'utf8');
                    const response = await fetch(origin + route, {headers: {accept: 'text/markdown'}});
                    assert.equal(response.status, 200, route);
                    assert.match(response.headers.get('content-type'), /^text\/markdown/);
                    assert.equal(await response.text(), source, route);
                    checkedRaw.add(route);

                    const canonical = route.endsWith('/index.md')
                        ? route.slice(0, -'index.md'.length)
                        : route.slice(0, -'.md'.length);
                    const pageResponse = await fetch(origin + canonical, {headers: {accept: 'text/html'}});
                    assert.equal(pageResponse.status, 200, canonical);
                    assert.match(pageResponse.headers.get('content-type'), /^text\/html/);
                    const html = await pageResponse.text();
                    assert.match(html, new RegExp(`<html[^>]+lang="${locale}"`), canonical);
                    assert.match(html, /<title>[^<]+<\/title>/, canonical);
                    assert.ok(html.includes(`rel="canonical" href="https://wiredgeese.com${canonical}"`), canonical);
                    const neutral = route.replace(/^\/(en|ru|es)\//, '/');
                    const neutralResponse = await fetch(origin + neutral, {headers: {accept: 'text/markdown'}});
                    if (neutralResponse.status === 200) {
                        assert.ok(html.includes(`type="text/markdown" href="https://wiredgeese.com${neutral}"`), canonical);
                    } else {
                        assert.doesNotMatch(html, /<link rel="alternate" type="text\/markdown"/);
                    }
                    assert.match(html, /<body[^>]*>[\s\S]*?\S[\s\S]*<\/body>/, canonical);
                }));
            }
        }
        for (const locale of ['en', 'ru', 'es']) {
            for (const page of ['projects.html', 'projects/portfolio.html', 'projects/archive.html']) {
                const route = `/${locale}/${page}`;
                const response = await fetch(origin + route, {headers: {accept: 'text/html'}});
                assert.equal(response.status, 200, route);
                const html = await response.text();
                const canonicalPath = route.slice(0, -'.html'.length);
                assert.ok(html.includes(`<link rel="canonical" href="https://wiredgeese.com${canonicalPath}">`));
                for (const alternate of ['en', 'ru', 'es']) {
                    const alternatePath = `/${alternate}/${page.slice(0, -'.html'.length)}`;
                    assert.ok(html.includes(`hreflang="${alternate}" href="https://wiredgeese.com${alternatePath}"`), route);
                }
                if (page === 'projects.html') {
                    for (const anchor of ['pde', 'telegram-desk', 'shared-files-desk', 'teqcms']) assert.ok(html.includes(`id="${anchor}"`), anchor);
                    assert.ok(html.includes(`/${locale}/projects/portfolio.html`));
                    assert.ok(html.includes(`/${locale}/projects/archive.html`));
                    assert.doesNotMatch(html, /id="rehapp"/);
                } else {
                    const ids = page.includes('portfolio') ? ['rehapp', 'santegra', 'domotehnika'] : ['tg-wa-blog-post', 'mindstream', 'svyazist', 'smtp-logger', 'nutrilog', 'pwa-wallet', 'remote-console', 'deepgram', 'webauthn', 'browser-oauth2', 'bwl'];
                    for (const id of ids) assert.ok(html.includes(`id="${id}"`), `${route}#${id}`);
                }
            }
        }
        const missing = await fetch(`${origin}/en/blog/2026/missing-article.html`);
        assert.equal(missing.status, 404);
        for (const locale of ['en', 'ru', 'es']) {
            for (const privatePath of ['inc/layout.html', 'inc/nav.html', 'publication.html', '404.html']) {
                const response = await fetch(`${origin}/${locale}/${privatePath}`);
                assert.equal(response.status, 404, `private template ${locale}/${privatePath}`);
            }
        }
    } finally {
        proc.kill('SIGTERM');
        if (proc.exitCode === null) await new Promise(resolve => proc.once('exit', resolve));
        await fs.rm(home, {recursive: true, force: true});
    }
});
