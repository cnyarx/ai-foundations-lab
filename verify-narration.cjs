const {chromium} = require('/home/admin/github/farming/node_modules/playwright');

const base = process.env.SITE_BASE_URL || 'http://127.0.0.1:8876/';
const executablePath = process.env.CHROMIUM_PATH || '/home/admin/.cache/ms-playwright/chromium-1228/chrome-linux64/chrome';

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

async function run() {
  const browser = await chromium.launch({
    executablePath,
    headless: true,
    args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required']
  });
  try {
    const context = await browser.newContext({viewport: {width: 1440, height: 1000}});
  const page = await context.newPage();
  const errors = [];
  page.on('console', message => {
    if (message.type() === 'error') errors.push(`console: ${message.text()}`);
  });
  page.on('pageerror', error => errors.push(`page: ${error.message}`));
  page.on('requestfailed', request => errors.push(`network: ${request.url()} ${request.failure()?.errorText}`));

  const pages = ['decision.html', 'structure.html', 'solve.html', 'uncertainty.html', 'relations.html', 'reliability.html'];
  let topicCount = 0;
  for (const name of pages) {
    await page.goto(`${base}${name}`, {waitUntil: 'domcontentloaded'});
    await page.waitForSelector('.topic-card');
    const state = await page.evaluate(() => ({
      cards: document.querySelectorAll('.topic-card').length,
      controls: document.querySelectorAll('[data-narration-action="toggle"]').length,
      audios: [...document.querySelectorAll('.topic-card audio')].map(audio => audio.getAttribute('src')),
      ids: [...document.querySelectorAll('.topic-card')].map(card => card.dataset.topic),
      autoControl: !!document.querySelector('[data-narration-auto]'),
      overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth
    }));
    assert(state.cards === state.controls, `${name}: narration control count mismatch`);
    assert(state.cards === state.audios.length, `${name}: audio count mismatch`);
    assert(state.autoControl, `${name}: auto narration control missing`);
    assert(state.audios.every((src, index) => src === `assets/audio/${state.ids[index]}.mp3`), `${name}: invalid audio mapping`);
    assert(state.overflow <= 1, `${name}: desktop horizontal overflow ${state.overflow}`);
    topicCount += state.cards;
  }
  assert(topicCount === 27, `Expected 27 topics, found ${topicCount}`);

  await page.goto(`${base}decision.html`, {waitUntil: 'domcontentloaded'});
  const assetReport = await page.evaluate(async () => {
    const ids = chapters.flatMap(chapter => chapter.topics.map(topic => topic.demo));
    const results = await Promise.all(ids.map(async id => {
      const response = await fetch(`assets/audio/${id}.mp3`);
      return {id, status: response.status, bytes: +(response.headers.get('content-length') || 0)};
    }));
    return {ids, narrations: Object.keys(topicNarrations), results};
  });
  assert(assetReport.ids.length === 27 && new Set(assetReport.ids).size === 27, 'Topic IDs are not 27 unique items');
  assert(assetReport.ids.every(id => assetReport.narrations.includes(id)) && assetReport.narrations.every(id => assetReport.ids.includes(id)), 'Narration scripts do not exactly cover topics');
  assert(assetReport.results.every(item => item.status === 200 && item.bytes > 1000), 'One or more narration assets failed HTTP validation');

  const cards = page.locator('.topic-card');
  const first = cards.nth(0);
  const second = cards.nth(1);
  await first.locator('[data-narration-action="toggle"]').click();
  await page.waitForTimeout(500);
  assert(await first.locator('audio').evaluate(audio => !audio.paused), 'Manual narration did not start');
  assert(await first.locator('.topic-narration').evaluate(box => box.classList.contains('playing')), 'Manual narration UI state did not start');
  await second.locator('[data-narration-action="toggle"]').click();
  await page.waitForTimeout(500);
  assert(await first.locator('audio').evaluate(audio => audio.paused), 'First narration did not pause when second started');
  assert(await second.locator('audio').evaluate(audio => !audio.paused), 'Second narration did not start');
  await second.locator('[data-narration-action="toggle"]').click();
  assert(await second.locator('audio').evaluate(audio => audio.paused), 'Manual narration did not pause');

  await first.scrollIntoViewIfNeeded();
  const autoButton = page.locator('[data-narration-auto]');
  await autoButton.click();
  await page.waitForTimeout(500);
  assert(await autoButton.getAttribute('aria-pressed') === 'true', 'Auto narration did not enable');
  assert(await first.locator('audio').evaluate(audio => !audio.paused), 'Auto narration did not start the visible topic');
  await second.scrollIntoViewIfNeeded();
  await page.waitForTimeout(900);
  assert(await first.locator('audio').evaluate(audio => audio.paused), 'Auto narration did not pause the previous topic');
  assert(await second.locator('audio').evaluate(audio => !audio.paused), 'Auto narration did not switch to the next visible topic');
  await autoButton.click();
  await page.waitForTimeout(150);
  assert(await autoButton.getAttribute('aria-pressed') === 'false', 'Auto narration did not disable');
  assert(await second.locator('audio').evaluate(audio => audio.paused), 'Disabling auto narration did not pause playback');

  await page.setViewportSize({width: 390, height: 844});
  for (const name of pages) {
    await page.goto(`${base}${name}`, {waitUntil: 'domcontentloaded'});
    await page.waitForSelector('.topic-card');
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    assert(overflow <= 1, `${name}: mobile horizontal overflow ${overflow}`);
  }

  assert(errors.length === 0, `Browser errors: ${errors.join('; ')}`);
  console.log(JSON.stringify({status: 'passed', topics: topicCount, assets: assetReport.results.length, errors}, null, 2));
  } finally {
    await browser.close();
  }
}

run().catch(error => {
  console.error(error.stack);
  process.exitCode = 1;
});
