import {test} from 'node:test';
import assert from 'node:assert/strict';
import {openSync, readSync, closeSync, readFileSync} from 'node:fs';
import {prepareEnquiry} from '../../lib/enquiries/enquiry.mjs';
import {good} from './helpers/enquiry-fixture.mjs';

const root = 'public/website-2026';
for (const locale of ['de', 'en', 'es']) {
  test(`MatchBoard GO, Capture and Erkelenz in ${locale}`, () => {
    const page = slug => readFileSync(`${root}/${locale}/${slug}.html`, 'utf8');
    const capture = page('capture');
    for (const slug of ['index', 'history', 'capture', 'camps-events', 'matchboard']) {
      const html = page(slug);
      assert.ok(html.includes('src="/website-2026/go.js"'));
      assert.ok(html.includes('href="/website-2026/go.css"'));
      const goal = ['index', 'matchboard'].includes(slug) ? '#matchboard-go' : `/${locale}/capture#player`;
      assert.ok(html.includes(`href="${goal}" class="go-link"`));
      assert.doesNotMatch(html, /(?:match-replay|player-replay-score)\.mp4/);
      if (goal.startsWith('#')) assert.match(html, /id="matchboard-go"/);
      if (slug === 'capture' || slug === 'index') {
        assert.match(html, /data-film="go"/);
        assert.match(html, /data-film="rally"/);
        assert.match(html, /src="\/website-2026\/assets\/smash-erkelenz\.mp4"/);
        const label = html.match(/value="Spieler"><span>([^<]+)/)?.[1];
        assert.ok(label?.includes('MatchBoard GO'));
        const draft = prepareEnquiry({...good, locale, interest:'Spieler', source:slug === 'index' ? 'home' : slug});
        assert.ok(draft.subject.endsWith(label) && draft.body.includes(label));
      }
    }
    for (const anchor of ['zwei-perspektiven', 'erkelenz', 'player', 'player-praxis']) {
      assert.ok(capture.includes(`id="${anchor}"`));
    }
    assert.match(capture, /data-coach-demo/);
    assert.ok(capture.includes(`href="/${locale}/matchboard#matchboard-go"`));
    assert.ok(page('index').includes(`href="/${locale}/capture#zwei-perspektiven"`));
  });
}
test('new films are playable MP4 containers, never Git LFS pointers', () => {
  for (const name of ['assets/go-30-erkelenz', 'assets/go-erkelenz', 'assets/smash-erkelenz',
    'erkelenz/replay-wide', 'erkelenz/replay-tall']) {
    const fd = openSync(`${root}/${name}.mp4`, 'r');
    const header = Buffer.alloc(8);
    try {
      assert.equal(readSync(fd, header), 8);
      assert.equal(header.toString('ascii', 4), 'ftyp', name);
    } finally { closeSync(fd); }
  }
});
