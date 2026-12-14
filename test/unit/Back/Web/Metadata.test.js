import assert from 'node:assert/strict';
import test from 'node:test';

import Metadata from '../../../../src/Back/Web/Metadata.js';

test('builds Home social image URLs from the configured public origin', () => {
    const metadata = new Metadata({
        config: {getBaseUrl: () => 'https://wiredgeese.com/path'},
    });
    assert.equal(metadata.homeImage('ru'), 'https://wiredgeese.com/img/social/home-ru-v1.png');
    const invalid = new Metadata({
        config: {getBaseUrl: () => 'javascript:alert(1)'},
    });
    assert.equal(invalid.homeImage('en'), 'https://wiredgeese.com/img/social/home-en-v1.png');
});
