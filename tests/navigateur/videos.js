// Session video step: only the video in the page language, and the release date before a scheduled video goes public.
const { chromium } = require('playwright');

const BASE = process.env.SITE_URL || 'http://localhost:8765/';

async function videoStep(browser, path, now) {
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.clock.setFixedTime(new Date(now));
  await page.goto(BASE + path + '#etape-2');
  await page.waitForSelector('.video');
  const result = await page.evaluate(() => ({
    players: document.querySelectorAll('.video-play').length,
    cards: document.querySelectorAll('.video').length,
    title: (document.querySelector('.video-q') || {}).textContent || '',
    pill: (document.querySelector('.video .pill') || {}).textContent || '',
  }));
  await page.close();
  if (errors.length) throw new Error(path + ': ' + errors.join('; '));
  return result;
}

(async () => {
  const browser = await chromium.launch();
  const failures = [];
  const check = (ok, message) => { if (!ok) failures.push(message); };

  const before = '2026-12-20T12:00:00+01:00';
  const after = '2027-01-10T12:00:00+01:00';

  let r = await videoStep(browser, 'a1/s01/index.html', after);
  check(r.cards === 1 && r.players === 1, 'FR: exactly one playable video expected, got ' + JSON.stringify(r));
  check(r.title.startsWith('Intérêt composé'), 'FR: French video expected, got ' + r.title);

  r = await videoStep(browser, 'en/a1/s01/index.html', after);
  check(r.cards === 1 && r.players === 1, 'EN: exactly one playable video expected, got ' + JSON.stringify(r));
  check(r.title.startsWith('Compound interest'), 'EN: English video expected, got ' + r.title);

  r = await videoStep(browser, 'a1/s01/index.html', before);
  check(r.players === 0 && r.pill.startsWith('En ligne le 25 décembre 2026'), 'FR before release: date expected, got ' + JSON.stringify(r));

  r = await videoStep(browser, 'en/a1/s01/index.html', before);
  check(r.players === 0 && r.pill.startsWith('Online on 25 December 2026'), 'EN before release: date expected, got ' + JSON.stringify(r));

  // Module A1: its introductory videos, page language only, release date before publication.
  const intro = async (path, now) => {
    const page = await browser.newPage();
    await page.clock.setFixedTime(new Date(now));
    await page.goto(BASE + path);
    const res = await page.evaluate(() => [...document.querySelectorAll('[data-sortie]')].map((a) => ({
      href: a.getAttribute('href'), title: a.querySelector('.sea-t').textContent, etat: a.querySelector('[data-sortie-etat]').textContent,
    })));
    await page.close();
    return res;
  };
  let m = await intro('a1/index.html', '2026-12-21T12:00:00+01:00');
  check(m.length === 2 && m[0].title.startsWith('Actuaire') && m[0].href && !m[1].href && m[1].etat.startsWith('En ligne le 23 décembre 2026'),
    'FR module A1 intro videos: ' + JSON.stringify(m));
  m = await intro('en/a1/index.html', '2027-01-10T12:00:00+01:00');
  check(m.length === 2 && m[1].title.startsWith('Simple and compound') && m.every((x) => x.href && x.etat.startsWith('Watch')),
    'EN module A1 intro videos: ' + JSON.stringify(m));

  await browser.close();
  if (failures.length) {
    console.error(failures.join('\n'));
    process.exit(1);
  }
  console.log('Session videos: one per language, release date before publication.');
})().catch((error) => { console.error(error); process.exit(1); });
