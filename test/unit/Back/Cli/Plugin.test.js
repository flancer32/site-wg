import assert from 'node:assert/strict';
import test from 'node:test';

import Plugin from '../../../../src/Back/Cli/Plugin.js';

test('registers route continuity before standard CMS handler initialization', async () => {
    const registered = [];
    const plugin = new Plugin({pipeline: {addHandler: (handler) => registered.push(handler)}, handRedirect: 'redirect'});
    await plugin.onStartup();
    await plugin.onShutdown();
    assert.deepEqual(registered, ['redirect']);
});
