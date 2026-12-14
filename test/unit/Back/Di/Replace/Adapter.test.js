import assert from 'node:assert/strict';
import test from 'node:test';

import Adapter from '../../../../../src/Back/Di/Replace/Adapter.js';

test('ordinary adapter blocks direct access to private templates', async () => {
    for (const name of ['inc/layout.html', 'blog.html']) {
        const adapter = new Adapter();
        assert.deepEqual(await adapter.getRenderData({req: {url: `/en/${name}`}}), {});
    }
});
