import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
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

test('real CMS serves localized pages, Journal indexes and exact Markdown sources', async () => {
    const port = await freePort();
    const proc = spawn(process.execPath, ['node_modules/@teqfw/cli/bin/teq.mjs', 'web:start', '--dotenv-file', '.env.example'], {
        cwd: process.cwd(), env: {...process.env, TEQFW_WEB__PORT: String(port), TEQ_CMS__BASE_URL: 'https://wiredgeese.com', TEQFW_TMPL__ENGINE: 'nunjucks'},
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
        for (const locale of ['en', 'ru', 'es']) {
            for (const name of ['index', 'work-with-me', 'contact', 'about', 'projects', 'research', 'how-it-works']) {
                const route = '/' + locale + '/' + (name === 'index' ? '' : name + '.html');
                const raw = '/' + locale + '/' + name + '.md';
                const source = await fs.readFile('tmpl/web' + raw, 'utf8');
                const markdown = await fetch(origin + raw);
                assert.equal(markdown.status, 200, raw);
                assert.match(markdown.headers.get('content-type'), /^text\/markdown/);
                assert.equal(await markdown.text(), source);
                const page = await fetch(origin + route);
                assert.equal(page.status, 200, route);
                const html = await page.text();
                assert.ok(html.includes('type="text/markdown" href="https://wiredgeese.com' + raw + '"'), route);
                assert.ok(html.includes('rel="canonical" href="https://wiredgeese.com' + route + '"'), route);
                const title = source.match(/^# (.+) <!-- intro -->/m)[1];
                assert.ok(html.includes('>' + title + '</h1>'), route);
                assert.doesNotMatch(html, /<!-- intro -->/);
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
            }
        }
        for (const locale of ['en', 'ru', 'es']) {
            for (const page of ['projects.html', 'projects/portfolio.html', 'projects/archive.html']) {
                const route = `/${locale}/${page}`;
                const response = await fetch(origin + route, {headers: {accept: 'text/html'}});
                assert.equal(response.status, 200, route);
                const html = await response.text();
                assert.match(html, new RegExp(`<link rel="canonical" href="https://wiredgeese.com${route}">`));
                for (const alternate of ['en', 'ru', 'es']) {
                    assert.ok(html.includes(`hreflang="${alternate}" href="https://wiredgeese.com/${alternate}/${page}"`), route);
                }
                if (page === 'projects.html') {
                    for (const anchor of ['pde', 'telegram-desk', 'shared-files-desk', 'teqcms']) assert.ok(html.includes(`id="${anchor}"`), anchor);
                    assert.ok(html.includes(`/${locale}/projects/portfolio.html`));
                    assert.ok(html.includes(`/${locale}/projects/archive.html`));
                    assert.ok(html.includes('id="mindstream"'));
                    assert.doesNotMatch(html, /id="rehapp"/);
                } else {
                    const ids = page.includes('portfolio') ? ['rehapp', 'santegra', 'domotehnika'] : ['tg-wa-blog-post', 'mindstream', 'svyazist', 'smtp-logger', 'nutrilog', 'pwa-wallet', 'remote-console', 'deepgram', 'webauthn', 'browser-oauth2', 'bwl'];
                    for (const id of ids) assert.ok(html.includes(`id="${id}"`), `${route}#${id}`);
                }
            }
        }
        const missing = await fetch(`${origin}/en/blog/2026/missing-article.html`);
        assert.equal(missing.status, 404);
    } finally {
        proc.kill('SIGTERM');
        if (proc.exitCode === null) await new Promise(resolve => proc.once('exit', resolve));
    }
});
