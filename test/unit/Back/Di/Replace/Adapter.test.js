import assert from 'node:assert/strict';
import test from 'node:test';

import Adapter from '../../../../../src/Back/Di/Replace/Adapter.js';
import Metadata from '../../../../../src/Back/Web/Metadata.js';
import StandaloneHtml from '../../../../../src/Back/Web/StandaloneHtml.js';

test('ordinary adapter renders declared standalone pages with their canonical locale URLs only', async () => {
    const tmplConfig = {getAvailableLocales: () => ['en', 'ru', 'es']};
    const standaloneHtml = new StandaloneHtml({tmplConfig});
    const adapter = new Adapter({
        cmsAdapter: {getRenderData: async () => ({target: {name: 'projects/portfolio.html'}, data: {locale: 'ru'}})},
        standaloneHtml,
        metadata: new Metadata({
            config: {getBaseUrl: () => 'https://wiredgeese.com'},
            tmplConfig,
        }),
        blog: {},
    });
    const result = await adapter.getRenderData({req: {url: '/ru/projects/portfolio.html'}});
    assert.equal(result.data.canonicalUrl, 'https://wiredgeese.com/ru/projects/portfolio.html');
    assert.deepEqual(result.data.alternateUrls, {
        en: 'https://wiredgeese.com/en/projects/portfolio.html',
        ru: 'https://wiredgeese.com/ru/projects/portfolio.html',
        es: 'https://wiredgeese.com/es/projects/portfolio.html',
    });

    const blocked = new Adapter({
        cmsAdapter: {getRenderData: async () => ({target: {name: 'inc/layout.html'}, data: {locale: 'en'}})},
        standaloneHtml,
        metadata: {},
        blog: {},
    });
    assert.deepEqual(await blocked.getRenderData({req: {url: '/en/inc/layout.html'}}), {});
});
