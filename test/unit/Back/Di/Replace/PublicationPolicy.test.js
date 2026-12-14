import assert from 'node:assert/strict';
import test from 'node:test';
import PublicationPolicy from '../../../../../src/Back/Di/Replace/PublicationPolicy.js';

test('selects site mode, presentation templates, and public static prefixes', () => {
    const policy = new PublicationPolicy();
    assert.equal(policy.getMode(), 'site');
    assert.deepEqual(policy.getStaticPrefixes(), ['/assets/', '/img/', '/js/', '/medium/', '/styles/']);
    for (const route of ['index', 'projects']) {
        assert.equal(policy.getPresentationName({route}), `${route}.html`);
    }
    for (const route of ['contact', 'work-with-me', 'how-it-works', 'about', 'research']) {
        assert.equal(policy.getPresentationName({route}), 'publication.html');
    }
    assert.equal(policy.getPresentationName({route: 'blog/2026/example'}), 'publication.html');
});
