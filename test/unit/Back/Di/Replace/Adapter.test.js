import assert from 'node:assert/strict';
import test from 'node:test';

import Adapter from '../../../../../src/Back/Di/Replace/Adapter.js';
import StandaloneHtml from '../../../../../src/Back/Web/StandaloneHtml.js';

test('ordinary adapter blocks direct access to private templates', async () => {
    const standaloneHtml = new StandaloneHtml({tmplConfig: {getAvailableLocales: () => ['en', 'ru', 'es']}});
    for (const name of ['inc/layout.html', 'blog.html']) {
        const adapter = new Adapter({
            cmsAdapter: {getRenderData: async () => ({target: {name}, data: {locale: 'en'}})},
            standaloneHtml,
            metadata: {},
            blog: {},
        });
        assert.deepEqual(await adapter.getRenderData({req: {url: `/en/${name}`}}), {});
    }
});
