import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {spawn} from 'node:child_process';
import {createServer} from 'node:net';
import {fileURLToPath} from 'node:url';
import {setTimeout as delay} from 'node:timers/promises';
import test from 'node:test';
import {randomUUID} from 'node:crypto';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const locales = ['en', 'es', 'ru'];

async function freePort() {
    const server = createServer();
    await new Promise((resolve, reject) => server.once('error', reject).listen(0, '127.0.0.1', resolve));
    const address = server.address();
    assert.ok(address && typeof address !== 'string');
    const {port} = address;
    await new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve()));
    return port;
}

function runCommand({args, cwd, env, timeoutMs = 30_000}) {
    return new Promise((resolve, reject) => {
        const cli = path.join(cwd, 'node_modules/@teqfw/cli/bin/teq.mjs');
        const child = spawn(process.execPath, [cli, ...args], {cwd, env, stdio: ['ignore', 'pipe', 'pipe']});
        let stdout = '';
        let stderr = '';
        child.stdout.setEncoding('utf8').on('data', chunk => { stdout = `${stdout}${chunk}`.slice(-12_000); });
        child.stderr.setEncoding('utf8').on('data', chunk => { stderr = `${stderr}${chunk}`.slice(-12_000); });
        const timer = setTimeout(() => child.kill('SIGKILL'), timeoutMs);
        child.once('error', error => {
            clearTimeout(timer);
            reject(error);
        });
        child.once('close', (status, signal) => {
            clearTimeout(timer);
            resolve({status, signal, stdout, stderr});
        });
    });
}

function createServerProcess({cwd, env}) {
    const cli = path.join(cwd, 'node_modules/@teqfw/cli/bin/teq.mjs');
    const child = spawn(process.execPath, [cli, 'web:start', '--dotenv-file', '/dev/null'], {
        cwd,
        env,
        stdio: ['ignore', 'pipe', 'pipe'],
    });
    let output = '';
    const append = chunk => { output = `${output}${chunk}`.slice(-12_000); };
    child.stdout.setEncoding('utf8').on('data', append);
    child.stderr.setEncoding('utf8').on('data', append);
    return {child, getOutput: () => output};
}

test('CMS publishes ordinary undated Markdown in every locale without source or template changes', async () => {
    const tempRoot = await fs.mkdtemp(path.join(os.tmpdir(), 'wg-cms-markdown-only-'));
    const appRoot = path.join(tempRoot, 'app');
    const home = path.join(tempRoot, 'home');
    const slug = `cms-markdown-only-${randomUUID().replaceAll('-', '').slice(0, 12)}`;
    const reportPath = path.join(os.tmpdir(), `wg-cms-markdown-only-report-${process.pid}.json`);
    const report = {
        startedAt: new Date().toISOString(),
        slug,
        locales,
        projectRoot,
        appRoot,
        reportPath,
        addedSources: [],
        checks: [],
        failures: [],
    };
    let serverProcess;

    const translations = {
        en: {title: 'Undated English acceptance fixture', description: 'English fixture body. Description.', body: 'English fixture body.'},
        es: {title: 'Prueba de aceptación sin fecha', description: 'Contenido de prueba en español. Descripción.', body: 'Contenido de prueba en español.'},
        ru: {title: 'Проверка публикации без даты', description: 'Текст тестового материала на русском. Описание.', body: 'Текст тестового материала на русском.'},
    };
    const sources = Object.fromEntries(locales.map(locale => {
        const {title, description, body} = translations[locale];
        const content = `---\ntitle: ${JSON.stringify(title)}\ndescription: ${JSON.stringify(description)}\n---\n\n# ${title}\n\n${body}\n`;
        return [locale, content];
    }));

    const assertCheck = (name, check) => {
        try {
            check();
            report.checks.push(name);
        } catch (error) {
            report.failures.push({name, message: error?.message ?? String(error)});
        }
    };
    const isolatedEnv = port => ({
        PATH: process.env.PATH ?? '/usr/bin:/bin',
        HOME: home,
        TMPDIR: os.tmpdir(),
        LANG: 'C.UTF-8',
        TEQ_CMS__BASE_URL: 'https://wiredgeese.com',
        TEQFW_TMPL__ALLOWED_LOCALES: locales.join(','),
        TEQFW_TMPL__DEFAULT_LOCALE: 'en',
        TEQFW_TMPL__ENGINE: 'nunjucks',
        TEQFW_WEB__PORT: String(port),
        TEQFW_WEB__TYPE: 'http',
    });

    try {
        await fs.mkdir(appRoot, {recursive: true});
        await fs.mkdir(home, {recursive: true});
        await fs.cp(projectRoot, appRoot, {
            recursive: true,
            filter: source => {
                const relative = path.relative(projectRoot, source);
                if (!relative) return true;
                const parts = relative.split(path.sep);
                if (['.git', '.agents', '.codex', 'test', 'tmp', 'var'].includes(parts[0])) return false;
                if (parts[0] === '.env' || parts[0].startsWith('.env.')) return false;
                return true;
            },
        });
        for (const locale of locales) {
            const file = path.join(appRoot, 'tmpl', 'web', locale, `${slug}.md`);
            await fs.writeFile(file, sources[locale], 'utf8');
            report.addedSources.push(path.relative(appRoot, file));
        }

        const generation = await runCommand({
            cwd: appRoot,
            env: isolatedEnv(0),
            args: ['cms:generate', '--dotenv-file', '/dev/null'],
        });
        report.generation = generation;
        assert.equal(generation.status, 0, `CMS discovery generation failed.\n${generation.stderr}\n${generation.stdout}`);

        const generatedSitemap = await fs.readFile(path.join(appRoot, 'web', 'sitemap.xml'), 'utf8');
        const generatedLlms = await fs.readFile(path.join(appRoot, 'web', 'llms.txt'), 'utf8');
        report.discoverySummary = {
            sitemapUrls: (generatedSitemap.match(/<loc>/g) ?? []).length,
            llmsMarkdownUrls: generatedLlms.split('\n').filter(line => line.startsWith('- ')).length,
        };
        assertCheck('sitemap lists each localized canonical and its available locale alternatives', () => {
            for (const locale of locales) {
                assert.ok(generatedSitemap.includes(`<loc>https://wiredgeese.com/${locale}/${slug}</loc>`), locale);
                for (const alternate of locales) {
                    assert.ok(generatedSitemap.includes(`hreflang="${alternate}" href="https://wiredgeese.com/${alternate}/${slug}"`), `${locale}:${alternate}`);
                }
            }
            assert.ok(!generatedSitemap.includes(`/${slug}.md</loc>`));
        });
        assertCheck('llms lists the neutral Markdown identity once', () => {
            const neutral = `- https://wiredgeese.com/${slug}.md`;
            assert.equal(generatedLlms.split('\n').filter(line => line === neutral).length, 1);
            for (const locale of locales) assert.ok(!generatedLlms.includes(`/${locale}/${slug}.md`));
        });

        const port = await freePort();
        serverProcess = createServerProcess({cwd: appRoot, env: isolatedEnv(port)});
        const origin = `http://127.0.0.1:${port}`;
        let ready = false;
        for (let attempt = 0; attempt < 80; attempt++) {
            if (serverProcess.child.exitCode !== null) {
                throw new Error(`CMS server exited ${serverProcess.child.exitCode}. ${serverProcess.getOutput()}`);
            }
            try {
                const response = await fetch(`${origin}/en/${slug}`, {headers: {accept: 'text/html'}});
                if (response.status === 200) {
                    ready = true;
                    break;
                }
            } catch {}
            await delay(250);
        }
        assert.ok(ready, `CMS server did not become ready. ${serverProcess.getOutput()}`);
        report.serverReady = true;

        for (const locale of locales) {
            const pageUrl = `/${locale}/${slug}`;
            const pageResponse = await fetch(`${origin}${pageUrl}`, {headers: {accept: 'text/html'}});
            assertCheck(`HTML status and representation for ${locale}`, () => {
                assert.equal(pageResponse.status, 200, pageUrl);
                assert.match(pageResponse.headers.get('content-type') ?? '', /^text\/html; charset=utf-8/i);
            });
            const html = await pageResponse.text();
            report.pageSamples ??= [];
            report.pageSamples.push({
                locale,
                status: pageResponse.status,
                contentType: pageResponse.headers.get('content-type'),
                titlePresent: html.includes(translations[locale].title),
                descriptionPresent: html.includes(translations[locale].description),
                bodyPresent: html.includes(translations[locale].body),
                localizedMdPresent: html.includes(`href="https://wiredgeese.com/${locale}/${slug}.md"`),
                localizedSourcePresent: html.includes(`href="https://github.com/flancer32/site-wg/blob/main/tmpl/web/${locale}/${slug}.md"`),
                html: html.slice(0, 3_000),
            });
            const {title, description, body} = translations[locale];
            assertCheck(`HTML title, description, and localized body for ${locale}`, () => {
                assert.ok(html.includes(title), `${pageUrl}: title missing`);
                assert.ok(html.includes(body), `${pageUrl}: localized body missing`);
                assert.ok(html.includes(`<meta name="description" content="${description}"`), `${pageUrl}: description missing`);
            });
            assertCheck(`canonical and localized footer links for ${locale}`, () => {
                assert.ok(html.includes(`rel="canonical" href="https://wiredgeese.com${pageUrl}"`), `${pageUrl}: canonical missing`);
                assert.ok(html.includes(`href="https://wiredgeese.com/${locale}/${slug}.md"`), `${pageUrl}: localized MD link missing`);
                assert.ok(html.includes(`href="https://github.com/flancer32/site-wg/blob/main/tmpl/web/${locale}/${slug}.md"`), `${pageUrl}: localized Source link missing`);
                assert.ok(html.includes('aria-label="MD —'), `${pageUrl}: localized MD footer control missing`);
                assert.ok(html.includes('aria-label="Source —'), `${pageUrl}: localized Source footer control missing`);
            });

            const exactResponse = await fetch(`${origin}/${locale}/${slug}.md`);
            const exactText = await exactResponse.text();
            assertCheck(`exact raw Markdown status, type, and source for ${locale}`, () => {
                assert.equal(exactResponse.status, 200, `${locale} exact Markdown`);
                assert.match(exactResponse.headers.get('content-type') ?? '', /^text\/markdown; charset=utf-8/i);
                assert.equal(exactText, sources[locale], `${locale} exact Markdown content`);
            });
            report.httpResponses ??= [];
            report.httpResponses.push({
                locale,
                html: {status: pageResponse.status, contentType: pageResponse.headers.get('content-type')},
                exactMarkdown: {status: exactResponse.status, contentType: exactResponse.headers.get('content-type'), matchesSource: exactText === sources[locale]},
            });
        }

        const neutralRaw = await fetch(`${origin}/${slug}.md`);
        const neutralRawText = await neutralRaw.text();
        assertCheck('neutral raw Markdown selects the English source', () => {
            assert.equal(neutralRaw.status, 200, 'neutral raw Markdown');
            assert.match(neutralRaw.headers.get('content-type') ?? '', /^text\/markdown; charset=utf-8/i);
            assert.equal(neutralRawText, sources.en, 'neutral Markdown selects the English source');
        });
        const negotiatedMarkdown = await fetch(`${origin}/${slug}`, {headers: {accept: 'text/markdown'}});
        const negotiatedText = await negotiatedMarkdown.text();
        assertCheck('neutral extensionless Markdown negotiation', () => {
            assert.equal(negotiatedMarkdown.status, 200, 'neutral extensionless Markdown negotiation');
            assert.equal(negotiatedText, sources.en, 'neutral negotiation returns the English source');
        });
        report.neutralMarkdown = {
            rawStatus: neutralRaw.status,
            rawContentType: neutralRaw.headers.get('content-type'),
            negotiatedStatus: negotiatedMarkdown.status,
            sourceLocale: 'en',
        };

        for (const file of ['sitemap.xml', 'llms.txt']) {
            const response = await fetch(`${origin}/${file}`);
            const actual = await response.text();
            const expected = file === 'sitemap.xml' ? generatedSitemap : generatedLlms;
            assertCheck(`/${file} serves generated content over HTTP`, () => {
                assert.equal(response.status, 200, `/${file}`);
                assert.equal(actual, expected, `/${file} serves generated content`);
            });
        }
        report.discoveryHttpStatus = {sitemap: 200, llms: 200};
        if (report.failures.length) {
            throw new Error(`${report.failures.length} acceptance checks failed: ${report.failures.map(item => `${item.name}: ${item.message}`).join('; ')}`);
        }
    } catch (error) {
        report.failure = {name: error?.name, message: error?.message, stack: error?.stack};
        throw error;
    } finally {
        if (serverProcess?.child && serverProcess.child.exitCode === null) {
            serverProcess.child.kill('SIGTERM');
            await Promise.race([
                new Promise(resolve => serverProcess.child.once('exit', resolve)),
                delay(5_000),
            ]);
            if (serverProcess.child.exitCode === null) serverProcess.child.kill('SIGKILL');
        }

        report.productionFixtureSourcesAbsent = true;
        for (const locale of locales) {
            const source = path.join(projectRoot, 'tmpl', 'web', locale, `${slug}.md`);
            try {
                await fs.access(source);
                report.productionFixtureSourcesAbsent = false;
            } catch (error) {
                if (error?.code !== 'ENOENT') report.productionFixtureSourcesAbsent = false;
            }
        }
        report.productionDiscoveryClear = true;
        for (const file of ['web/sitemap.xml', 'web/llms.txt', 'tmpl/web/llms.txt']) {
            try {
                const content = await fs.readFile(path.join(projectRoot, file), 'utf8');
                if (content.includes(slug)) report.productionDiscoveryClear = false;
            } catch (error) {
                if (error?.code !== 'ENOENT') report.productionDiscoveryClear = false;
            }
        }

        await fs.rm(tempRoot, {recursive: true, force: true});
        report.tempCopyRemoved = true;
        report.finishedAt = new Date().toISOString();
        await fs.writeFile(reportPath, `${JSON.stringify(report, null, 2)}\n`, 'utf8');
    }

    assert.equal(report.productionFixtureSourcesAbsent, true, 'fixture sources must not exist in the production tree');
    assert.equal(report.productionDiscoveryClear, true, 'fixture URL must not exist in production discovery output');
    assert.equal(report.tempCopyRemoved, true, 'temporary project copy must be removed');
});
