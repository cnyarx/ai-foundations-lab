import fs from 'node:fs/promises';

const base = process.env.SITE_BASE_URL || 'http://127.0.0.1:8876/';
const cdpPort = Number(process.env.CDP_PORT || 9337);
const outputDir = '/home/admin/ai/ai-foundations-lab';

class CDP {
  constructor(url) {
    this.ws = new WebSocket(url);
    this.id = 0;
    this.pending = new Map();
    this.events = [];
  }

  async open() {
    await new Promise((resolve, reject) => {
      this.ws.addEventListener('open', resolve, {once: true});
      this.ws.addEventListener('error', reject, {once: true});
    });
    this.ws.addEventListener('message', event => {
      const message = JSON.parse(event.data);
      if (message.id) {
        const request = this.pending.get(message.id);
        if (!request) return;
        this.pending.delete(message.id);
        if (message.error) request.reject(new Error(message.error.message));
        else request.resolve(message.result);
      } else {
        this.events.push(message);
      }
    });
  }

  send(method, params = {}) {
    const id = ++this.id;
    this.ws.send(JSON.stringify({id, method, params}));
    return new Promise((resolve, reject) => this.pending.set(id, {resolve, reject}));
  }

  async waitFor(method, timeout = 10000) {
    const started = Date.now();
    while (Date.now() - started < timeout) {
      const index = this.events.findIndex(event => event.method === method);
      if (index >= 0) return this.events.splice(index, 1)[0].params;
      await new Promise(resolve => setTimeout(resolve, 20));
    }
    throw new Error(`Timed out waiting for ${method}`);
  }

  close() {
    this.ws.close();
  }
}

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

async function createPage() {
  const target = await fetch(`http://127.0.0.1:${cdpPort}/json/new?about:blank`, {method: 'PUT'}).then(response => response.json());
  const cdp = new CDP(target.webSocketDebuggerUrl);
  await cdp.open();
  await Promise.all([
    cdp.send('Page.enable'),
    cdp.send('Runtime.enable'),
    cdp.send('Network.enable')
  ]);
  return {cdp, target};
}

async function evaluate(cdp, expression) {
  const response = await cdp.send('Runtime.evaluate', {
    expression,
    awaitPromise: true,
    returnByValue: true
  });
  if (response.exceptionDetails) {
    throw new Error(response.exceptionDetails.exception?.description || response.exceptionDetails.text);
  }
  return response.result.value;
}

async function setViewport(cdp, width, height, mobile = false) {
  await cdp.send('Emulation.setDeviceMetricsOverride', {
    width,
    height,
    deviceScaleFactor: 1,
    mobile,
    screenWidth: width,
    screenHeight: height
  });
}

async function navigate(cdp, page) {
  await cdp.send('Page.navigate', {url: `${base}${page}`});
  await cdp.waitFor('Page.loadEventFired');
  await sleep(500);
}

async function click(cdp, demo, action) {
  return evaluate(cdp, `(() => {
    const card = document.querySelector('.demo[data-demo="${demo}"]');
    const button = card?.querySelector('[data-action="${action}"]');
    if (!button) throw new Error('Missing ${demo}/${action}');
    card.closest('.topic-card').scrollIntoView({block:'center'});
    button.click();
    return true;
  })()`);
}

async function setRange(cdp, value) {
  return evaluate(cdp, `(() => {
    const range = document.querySelector('.demo[data-demo="threshold"] input[type="range"]');
    if (!range) throw new Error('Missing threshold range');
    range.value = '${value}';
    range.dispatchEvent(new Event('input', {bubbles:true}));
    return document.querySelector('[data-threshold-action]').textContent;
  })()`);
}

async function cardSnapshot(cdp, demo, filename) {
  await evaluate(cdp, `(() => {
    const card = document.querySelector('.demo[data-demo="${demo}"]').closest('.topic-card');
    card.scrollIntoView({block:'center'});
    card.classList.add('visible');
  })()`);
  await sleep(350);
  const clip = await evaluate(cdp, `(() => {
    const rect = document.querySelector('.demo[data-demo="${demo}"]').closest('.topic-card').getBoundingClientRect();
    return {x: rect.left + scrollX, y: rect.top + scrollY, width: rect.width, height: rect.height, scale: 1};
  })()`);
  const image = await cdp.send('Page.captureScreenshot', {format: 'png', captureBeyondViewport: true, clip});
  await fs.writeFile(`${outputDir}/${filename}`, Buffer.from(image.data, 'base64'));
}

function collectErrors(events) {
  const failures = [];
  for (const event of events) {
    if (event.method === 'Runtime.exceptionThrown') failures.push(`runtime: ${event.params.exceptionDetails.text}`);
    if (event.method === 'Runtime.consoleAPICalled' && event.params.type === 'error') {
      failures.push(`console: ${event.params.args.map(arg => arg.value || arg.description).join(' ')}`);
    }
    if (event.method === 'Network.loadingFailed' && !event.params.canceled) failures.push(`network: ${event.params.errorText}`);
    if (event.method === 'Network.responseReceived' && event.params.response.status >= 400) {
      failures.push(`http ${event.params.response.status}: ${event.params.response.url}`);
    }
  }
  return failures;
}

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

async function run() {
  const {cdp, target} = await createPage();
  const report = {desktop: {}, mobile: {}, screenshots: [], errors: []};
  try {
    await setViewport(cdp, 1440, 1000);
    for (const page of ['index.html', 'decision.html', 'structure.html', 'solve.html', 'uncertainty.html', 'relations.html', 'reliability.html', 'quiz.html']) {
      await navigate(cdp, page);
      const state = await evaluate(cdp, `({
        title: document.title,
        cards: document.querySelectorAll('.topic-card').length,
        uses: [...document.querySelectorAll('.topic-card')].map(card => ({
          topic: card.querySelector('h2')?.textContent,
          id: card.dataset.topic,
          label: card.querySelector('.topic-use span')?.textContent,
          text: card.querySelector('.topic-use strong')?.textContent,
          audio: card.querySelector('audio')?.getAttribute('src'),
          narrationControl: !!card.querySelector('[data-narration-action="toggle"]')
        })),
        autoNarration: !!document.querySelector('[data-narration-auto]'),
        overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        textLength: document.body.innerText.length
      })`);
      assert(state.overflow <= 1, `${page} desktop horizontal overflow: ${state.overflow}`);
      assert(state.textLength > 300, `${page} rendered too little content`);
      assert(state.uses.length === state.cards, `${page} core-use count does not match topic cards`);
      assert(state.uses.every(use => use.label === '核心用途' && use.text?.length >= 10), `${page} contains a missing or invalid core-use statement`);
      if (state.cards) {
        assert(state.autoNarration, `${page} is missing the auto narration control`);
        assert(state.uses.every(use => use.narrationControl && use.audio === `assets/audio/${use.id}.mp3`), `${page} contains an invalid narration control or audio mapping`);
      }
      report.desktop[page] = state;
    }

    await navigate(cdp, 'solve.html');
    const searchInitial = await evaluate(cdp, `({
      calculations: [...document.querySelectorAll('[data-route-calc] em')].map(x=>x.textContent),
      rule: document.querySelector('.route-rule').textContent,
      paths: document.querySelectorAll('.weighted-map .route-path').length,
      weights: [...document.querySelectorAll('.weighted-map .route-path text')].map(x=>x.textContent)
    })`);
    assert(searchInitial.paths === 3, 'Search demo does not render three graphical routes');
    assert(searchInitial.weights.join(',') === '2,2,3,4,1,5', `Unexpected search edge weights: ${searchInitial.weights}`);
    assert(searchInitial.calculations.every(value => value === '等待探索'), 'Search demo reveals calculations before click');
    assert(!searchInitial.rule.includes('4 最小') && !searchInitial.rule.includes('蓝线是最短'), 'Search demo reveals answer before click');
    await cardSnapshot(cdp, 'path', 'verify-search-graph-initial.png');
    report.screenshots.push('verify-search-graph-initial.png');
    await click(cdp, 'path', 'path');
    await sleep(2300);
    const searchDone = await evaluate(cdp, `({
      calculations: [...document.querySelectorAll('[data-route-calc] em')].map(x=>x.textContent),
      winner: document.querySelector('.route-path.winner')?.dataset.route,
      result: document.querySelector('.demo[data-demo="path"] .demo-result').textContent
    })`);
    assert(searchDone.calculations.join('|') === '2 + 2 = 4 分钟|3 + 4 = 7 分钟|1 + 5 = 6 分钟', `Search calculations failed: ${searchDone.calculations}`);
    assert(searchDone.winner === '0' && searchDone.result.includes('边权 2 + 2 = 4'), 'Search did not select graphical shortest path');
    await cardSnapshot(cdp, 'path', 'verify-search-graph-result.png');
    report.screenshots.push('verify-search-graph-result.png');

    await navigate(cdp, 'decision.html');
    const narrationAssets = await evaluate(cdp, `(async () => {
      const ids = chapters.flatMap(chapter => chapter.topics.map(topic => topic.demo));
      const results = await Promise.all(ids.map(async id => {
        const response = await fetch('assets/audio/' + id + '.mp3');
        return {id, status: response.status, type: response.headers.get('content-type'), bytes: +(response.headers.get('content-length') || 0)};
      }));
      return {ids, narrations: Object.keys(topicNarrations), results};
    })()`);
    assert(narrationAssets.ids.length === 27 && new Set(narrationAssets.ids).size === 27, 'Narration topic IDs are not 27 unique items');
    assert(narrationAssets.ids.every(id => narrationAssets.narrations.includes(id)) && narrationAssets.narrations.every(id => narrationAssets.ids.includes(id)), 'Narration scripts do not match all topic IDs');
    assert(narrationAssets.results.every(item => item.status === 200 && item.bytes > 1000), `Narration asset failed: ${JSON.stringify(narrationAssets.results.filter(item => item.status !== 200 || item.bytes <= 1000))}`);
    const audioInteraction = await evaluate(cdp, `(async () => {
      const cards = [...document.querySelectorAll('.topic-card')];
      const first = cards[0], second = cards[1];
      first.scrollIntoView({block:'center'});
      first.querySelector('[data-narration-action="toggle"]').click();
      await new Promise(resolve => setTimeout(resolve, 350));
      const firstPlaying = !first.querySelector('audio').paused && first.querySelector('.topic-narration').classList.contains('playing');
      second.querySelector('[data-narration-action="toggle"]').click();
      await new Promise(resolve => setTimeout(resolve, 350));
      const result = {
        firstPlaying,
        firstPausedAfterSecond: first.querySelector('audio').paused,
        secondPlaying: !second.querySelector('audio').paused,
        secondState: second.querySelector('.topic-narration').classList.contains('playing')
      };
      second.querySelector('[data-narration-action="toggle"]').click();
      return result;
    })()`);
    assert(audioInteraction.firstPlaying, 'Manual narration did not start');
    assert(audioInteraction.firstPausedAfterSecond && audioInteraction.secondPlaying && audioInteraction.secondState, 'Narration playback was not mutually exclusive');
    const autoNarration = await evaluate(cdp, `(async () => {
      const button = document.querySelector('[data-narration-auto]');
      const first = document.querySelector('.topic-card');
      first.scrollIntoView({block:'center'});
      button.click();
      await new Promise(resolve => setTimeout(resolve, 400));
      const enabled = button.getAttribute('aria-pressed') === 'true';
      const playing = !first.querySelector('audio').paused;
      button.click();
      await new Promise(resolve => setTimeout(resolve, 120));
      return {enabled, playing, pausedAfterDisable: first.querySelector('audio').paused};
    })()`);
    assert(autoNarration.enabled && autoNarration.playing && autoNarration.pausedAfterDisable, 'Auto narration enable/disable failed');
    report.narration = {assetCount: narrationAssets.results.length, audioInteraction, autoNarration};

    const fsmUse = await evaluate(cdp, `document.querySelector('.demo[data-demo="fsm"]').closest('.topic-card').querySelector('.topic-use strong').textContent`);
    assert(fsmUse === '根据当前状态和发生的事件，决定下一步允许做什么。', `Unexpected FSM core use: ${fsmUse}`);
    await click(cdp, 'fsm', 'fsm-push');
    let fsm = await evaluate(cdp, `({state: document.querySelector('.fsm-lab').dataset.state, log: document.querySelector('.fsm-event-log').textContent})`);
    assert(fsm.state === 'locked' && fsm.log.includes('非法事件'), 'FSM did not reject push while locked');
    await click(cdp, 'fsm', 'fsm-coin');
    fsm = await evaluate(cdp, `document.querySelector('.fsm-lab').dataset.state`);
    assert(fsm === 'unlocked', 'FSM coin transition failed');
    await click(cdp, 'fsm', 'fsm-push');
    fsm = await evaluate(cdp, `document.querySelector('.fsm-lab').dataset.state`);
    assert(fsm === 'locked', 'FSM push transition failed');
    await cardSnapshot(cdp, 'fsm', 'verify-fsm-redesign.png');
    report.screenshots.push('verify-fsm-redesign.png');

    await navigate(cdp, 'uncertainty.html');
    await click(cdp, 'bayes', 'bayes-red');
    await click(cdp, 'bayes', 'bayes-red');
    const bayes = await evaluate(cdp, `document.querySelector('[data-hypothesis="a"] strong').textContent`);
    assert(parseFloat(bayes) > 90, `Bayes posterior did not update enough: ${bayes}`);
    await cardSnapshot(cdp, 'bayes', 'verify-bayes-redesign.png');
    report.screenshots.push('verify-bayes-redesign.png');

    await click(cdp, 'calibrate', 'calibrate');
    const calibration = await evaluate(cdp, `({accuracy: document.querySelector('[data-accuracy]').textContent, verdict: document.querySelector('[data-verdict]').textContent})`);
    assert(calibration.accuracy === '60%' && calibration.verdict === '过度自信', 'Calibration batch did not expose overconfidence');
    await cardSnapshot(cdp, 'calibrate', 'verify-calibration-redesign.png');
    report.screenshots.push('verify-calibration-redesign.png');

    await click(cdp, 'bandit', 'bandit-a');
    await click(cdp, 'bandit', 'bandit-a');
    await click(cdp, 'bandit', 'bandit-a');
    await click(cdp, 'bandit', 'bandit-auto');
    const bandit = await evaluate(cdp, `({triesA: document.querySelector('[data-machine="0"]').dataset.tries, triesTotal: [...document.querySelectorAll('.slot-machine')].reduce((n,x)=>n+(+x.dataset.tries),0), log: document.querySelector('.bandit-log').textContent})`);
    assert(bandit.triesA === '3' && bandit.triesTotal === 4 && bandit.log.includes('第 4 轮'), 'Bandit statistics did not change across clicks');
    await cardSnapshot(cdp, 'bandit', 'verify-bandit-redesign.png');
    report.screenshots.push('verify-bandit-redesign.png');

    await navigate(cdp, 'relations.html');
    await click(cdp, 'graph', 'graph-sort');
    await sleep(1600);
    const topo = await evaluate(cdp, `[...document.querySelectorAll('[data-order]')].map(x=>x.textContent).join(' → ')`);
    assert(topo === '数学基础 → 编程基础 → 算法 → AI 应用', `Unexpected topological order: ${topo}`);
    await cardSnapshot(cdp, 'graph', 'verify-graph-redesign.png');
    report.screenshots.push('verify-graph-redesign.png');

    await click(cdp, 'causal', 'causal-observe');
    const observational = await evaluate(cdp, `document.querySelector('.demo[data-demo="causal"] .demo-result').textContent`);
    assert(observational.includes('混杂因素') && observational.includes('不能直接'), 'Causal observational explanation missing confounding');
    await click(cdp, 'causal', 'causal-experiment');
    const experiment = await evaluate(cdp, `document.querySelector('.demo[data-demo="causal"] .demo-result').textContent`);
    assert(experiment.includes('随机分组') && experiment.includes('因果效果'), 'Causal experiment explanation missing');
    await cardSnapshot(cdp, 'causal', 'verify-causal-redesign.png');
    report.screenshots.push('verify-causal-redesign.png');

    await navigate(cdp, 'reliability.html');
    const low = await setRange(cdp, 35);
    const middle = await setRange(cdp, 62);
    const high = await setRange(cdp, 90);
    assert(low.includes('拒识') && middle.includes('人工复核') && high.includes('自动执行'), 'Threshold regions failed');
    await cardSnapshot(cdp, 'threshold', 'verify-threshold-redesign.png');
    report.screenshots.push('verify-threshold-redesign.png');

    await click(cdp, 'vote', 'vote');
    const vote = await evaluate(cdp, `document.querySelector('.demo[data-demo="vote"] .demo-result').textContent`);
    assert(vote.includes('同级模型') && vote.includes('每一票权重相同'), 'Voting explanation is not equal-weight majority voting');

    await click(cdp, 'arbitrate', 'arbitrate');
    await sleep(900);
    const arbitration = await evaluate(cdp, `({name: document.querySelector('.arbitration-output b').textContent, result: document.querySelector('.demo[data-demo="arbitrate"] .demo-result').textContent})`);
    assert(arbitration.name === '王小明' && arbitration.result.includes('不是多数投票'), 'Arbitration did not differ from voting');
    await cardSnapshot(cdp, 'arbitrate', 'verify-arbitration-redesign.png');
    report.screenshots.push('verify-arbitration-redesign.png');

    await click(cdp, 'fallback', 'fallback-fail');
    let fallback = await evaluate(cdp, `document.querySelector('.fallback-lab').dataset.level`);
    assert(fallback === '1', 'Fallback level 1 failed');
    await click(cdp, 'fallback', 'fallback-more');
    fallback = await evaluate(cdp, `({level: document.querySelector('.fallback-lab').dataset.level, status: document.querySelector('.fallback-status').textContent})`);
    assert(fallback.level === '2' && fallback.status.includes('静态帮助页'), 'Fallback level 2 failed');
    await cardSnapshot(cdp, 'fallback', 'verify-fallback-redesign.png');
    report.screenshots.push('verify-fallback-redesign.png');
    await click(cdp, 'fallback', 'fallback-reset');
    fallback = await evaluate(cdp, `document.querySelector('.fallback-lab').dataset.level`);
    assert(fallback === '0', 'Fallback reset failed');

    await navigate(cdp, 'quiz.html');
    const bank = await evaluate(cdp, `({count: quizQuestions.length, ids: quizQuestions.map(q=>q.id), topics: chapters.flatMap(c=>c.topics.map(t=>t.demo))})`);
    assert(bank.count === 27 && new Set(bank.ids).size === 27, 'Quiz bank does not contain 27 unique questions');
    assert(bank.topics.every(id => bank.ids.includes(id)) && bank.ids.every(id => bank.topics.includes(id)), 'Quiz bank does not cover every topic exactly once');
    await evaluate(cdp, `document.querySelector('[data-quiz-action="start"]').click()`);
    const roundIds = [];
    for (let i = 0; i < 8; i++) {
      const question = await evaluate(cdp, `({id: document.querySelector('.quest-card').dataset.questionId, options: document.querySelectorAll('[data-quiz-option]').length})`);
      roundIds.push(question.id);
      assert(question.options === 4, `Quiz question ${question.id} does not have four options`);
      await evaluate(cdp, `document.querySelector('[data-quiz-option]').click()`);
      const feedback = await evaluate(cdp, `document.querySelector('.quest-feedback').textContent`);
      assert(feedback.includes('下一题') || feedback.includes('查看成绩'), `Quiz feedback missing on question ${i+1}`);
      await evaluate(cdp, `document.querySelector('[data-quiz-action="next"]').click()`);
    }
    assert(new Set(roundIds).size === 8, `Quiz round contains duplicate questions: ${roundIds}`);
    const quizSummary = await evaluate(cdp, `({score: document.querySelector('.score-ring strong')?.textContent, summary: document.querySelector('.quest-summary')?.textContent, restart: !!document.querySelector('[data-quiz-action="start"]')})`);
    assert(quizSummary.score !== undefined && quizSummary.summary.includes('本轮挑战完成') && quizSummary.restart, 'Quiz summary or restart control missing');
    await evaluate(cdp, `document.querySelector('.quest-shell').scrollIntoView({block:'start'})`);
    await sleep(300);
    const quizClip = await evaluate(cdp, `(() => {const rect=document.querySelector('.quest-shell').getBoundingClientRect();return {x:rect.left+scrollX,y:rect.top+scrollY,width:rect.width,height:rect.height,scale:1};})()`);
    const quizImage = await cdp.send('Page.captureScreenshot', {format:'png', captureBeyondViewport:true, clip:quizClip});
    await fs.writeFile(`${outputDir}/verify-random-quiz.png`, Buffer.from(quizImage.data,'base64'));
    report.screenshots.push('verify-random-quiz.png');
    report.quiz = {bankSize: bank.count, roundIds, uniqueInRound: new Set(roundIds).size, finalScore: quizSummary.score};

    await setViewport(cdp, 390, 844, true);
    for (const page of ['solve.html', 'decision.html', 'uncertainty.html', 'relations.html', 'reliability.html', 'quiz.html']) {
      await navigate(cdp, page);
      const state = await evaluate(cdp, `({
        cards: document.querySelectorAll('.topic-card').length,
        overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        viewport: innerWidth
      })`);
      assert(state.overflow <= 1, `${page} mobile horizontal overflow: ${state.overflow}`);
      report.mobile[page] = state;
    }

    report.errors = collectErrors(cdp.events);
    assert(report.errors.length === 0, `Browser errors: ${report.errors.join('; ')}`);
    report.status = 'passed';
  } catch (error) {
    report.status = 'failed';
    report.failure = error.stack;
    report.errors = collectErrors(cdp.events);
    throw error;
  } finally {
    await fs.writeFile(`${outputDir}/verify-browser-report.json`, JSON.stringify(report, null, 2));
    await fetch(`http://127.0.0.1:${cdpPort}/json/close/${target.id}`);
    cdp.close();
  }
  console.log(JSON.stringify(report, null, 2));
}

run().catch(error => {
  console.error(error.stack);
  process.exitCode = 1;
});
