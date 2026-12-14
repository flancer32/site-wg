import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import test from 'node:test';
import {fileURLToPath} from 'node:url';

import Redirect from '../../../../../../src/Back/Web/Cms/Handler/Redirect.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../../../..');

function createRedirect() {
    return new Redirect({
        fs,
        path,
        tmplConfig: {
            getAvailableLocales: () => ['en', 'ru', 'es'],
            getDefaultLocale: () => 'en',
            getRootPath: () => root,
        },
        logger: {forSource: () => ({error() {}, info() {}, warn() {}})},
        respond: {
            isWritable: () => true,
            code301_MovedPermanently({res, headers}) {
                res.statusCode = 301;
                res.headers = headers;
            },
        },
        dtoInfo: {create: (info) => info},
        STAGE: {PROCESS: 'PROCESS'},
        helpWeb: {
            extractRoutingInfo: ({path: requestPath}) => {
                const trimmed = requestPath.replace(/^\/+|\/+$/g, '');
                const segments = trimmed.split('/');
                if (['en', 'ru', 'es'].includes(segments[0])) {
                    return {locale: segments[0], cleanPath: `/${segments.slice(1).join('/')}`};
                }
                return {locale: 'en', cleanPath: requestPath};
            },
        },
    });
}

test('redirects localized Products aliases to the standalone canonical page and preserves queries', async () => {
    const redirect = createRedirect();
    const requests = [
        {url: '/en/products/', expected: '/en/products/', locale: 'en', cleanPath: '/products/'},
        {url: '/en/products', expected: '/en/products/', locale: 'en', cleanPath: '/products'},
        {url: '/en/products.html?source=legacy', expected: '/en/products/?source=legacy', locale: 'en', cleanPath: '/products.html'},
        {url: '/ru/products.html', expected: '/ru/products/', locale: 'ru', cleanPath: '/products.html'},
        {url: '/es/products', expected: '/es/products/', locale: 'es', cleanPath: '/products'},
        {url: '/es/products.html', expected: '/es/products/', locale: 'es', cleanPath: '/products.html'},
    ];

    for (const request of requests) {
        const req = {url: request.url};
        await redirect.applyRedirect({
            req,
            routeInfo: {locale: request.locale, cleanPath: request.cleanPath},
        });
        assert.equal(req.url, request.expected);
        assert.doesNotMatch(req.url, /projects\.html/);
    }
});

test('registers before CMS Publication so mapped routes are handled first', () => {
    const redirect = createRedirect();
    assert.ok(redirect.getRegistrationInfo().before.includes('Fl32_Cms_Back_Publication_Handler'));
});

test('preserves slash forms of legacy HTML aliases and both forms of historical directory aliases', async () => {
    const redirect = createRedirect();
    const rules = JSON.parse(await fs.readFile(path.join(root, 'etc', 'redirect-map.json'), 'utf8'));
    const aliases = [];

    for (const [from, to] of Object.entries(rules)) {
        if (from.endsWith('.html')) {
            const slashForm = `${from.slice(0, -'.html'.length)}/`;
            if (slashForm !== to) aliases.push({path: slashForm, target: to, kind: 'HTML alias'});
        } else if (from.endsWith('/')) {
            if (from !== to) aliases.push({path: from, target: to, kind: 'directory alias'});
            const noSlashForm = from.replace(/\/+$/, '');
            if (noSlashForm !== to) aliases.push({path: noSlashForm, target: to, kind: 'directory alias'});
        }
    }

    for (const {path: alias, target, kind} of aliases) {
        const query = 'audit=%3F&keep=1';
        for (const locale of ['en', 'es', 'ru']) {
            const request = {url: `/${locale}${alias}?${query}`};
            const response = {};
            const context = {request, response, completed: false};
            await redirect.handle(context);

            const destination = /^\/(en|es|ru)(?:\/|$)/.test(target) ? target : target === '/' ? `/${locale}/` : `/${locale}${target}`;
            assert.equal(response.statusCode, 301, `${kind}: ${request.url}`);
            assert.equal(response.headers.location, `${destination}?${query}`, `${kind}: ${request.url}`);
            assert.equal(context.completed, true, `${kind}: ${request.url}`);
        }

        const request = {url: `${alias}?${query}`};
        const response = {};
        const context = {request, response, completed: false};
        await redirect.handle(context);
        const destination = target === '/' ? '/en/' : `/en${target}`;
        assert.equal(response.statusCode, 301, `${kind}: ${request.url}`);
        assert.equal(response.headers.location, `${destination}?${query}`, `${kind}: ${request.url}`);
        assert.equal(context.completed, true, `${kind}: ${request.url}`);
    }

    for (const requestUrl of ['/en/products/', '/es/products/', '/ru/products/', '/products/']) {
        const request = {url: requestUrl};
        const response = {};
        const context = {request, response, completed: false};
        await redirect.handle(context);
        assert.equal(request.url, requestUrl);
        assert.equal(response.statusCode, undefined);
        assert.equal(context.completed, false);
    }
});

test('redirects retired commercial routes to their closest current destinations', async () => {
    const redirect = createRedirect();
    const requests = [
        {url: '/en/index.html', expected: '/en/', locale: 'en', cleanPath: '/index.html'},
        {url: '/en/contacts.html', expected: '/en/contact.html', locale: 'en', cleanPath: '/contacts.html'},
        {url: '/en/products/chatgpt-telegram.html', expected: '/en/projects.html', locale: 'en', cleanPath: '/products/chatgpt-telegram.html'},
        {url: '/ru/land/agent-orchestration-poc/', expected: '/ru/work-with-me.html', locale: 'ru', cleanPath: '/land/agent-orchestration-poc/'},
        {url: '/en/blog/2025/11/05-01-abdsm-habr.html?ref=legacy', expected: '/en/blog/2025/20250905-01-abdsm-habr.html?ref=legacy', locale: 'en', cleanPath: '/blog/2025/11/05-01-abdsm-habr.html'},
        {url: '/es/github-flows.html', expected: '/es/work-with-me.html', locale: 'es', cleanPath: '/github-flows.html'},
        {url: '/en/mcp-integration-pilot.html', expected: '/en/work-with-me.html', locale: 'en', cleanPath: '/mcp-integration-pilot.html'},
    ];
    for (const request of requests) {
        const req = {url: request.url};
        await redirect.applyRedirect({req, routeInfo: {locale: request.locale, cleanPath: request.cleanPath}});
        assert.equal(req.url, request.expected);
    }
});

test('sends a permanent redirect for the legacy localized index before static or template delivery', async () => {
    const redirect = createRedirect();
    const request = {url: '/en/index.html'};
    const response = {};
    const context = {request, response, completed: false};

    await redirect.handle(context);

    assert.equal(response.statusCode, 301);
    assert.equal(response.headers.location, '/en/');
    assert.equal(context.completed, true);
});

test('sends a permanent HTTP redirect before template rendering', async () => {
    const redirect = createRedirect();
    const request = {url: '/en/products/chatgpt-telegram.html?source=legacy'};
    const response = {};
    const context = {request, response, completed: false};

    await redirect.handle(context);

    assert.equal(response.statusCode, 301);
    assert.equal(response.headers.location, '/en/projects.html?source=legacy');
    assert.equal(context.completed, true);
});
