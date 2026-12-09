const app = document.getElementById('app');
const viewport = document.getElementById('viewport');
const pages = document.querySelectorAll('.page');
const tabbar = document.getElementById('tabbar');
const topbar = document.getElementById('topbar');
const btnBack = document.getElementById('btnBack');
const btnMore = document.getElementById('btnMore');
const topbarTitle = document.getElementById('topbarTitle');

const sheetMask = document.getElementById('sheetMask');
const sheetBody = document.getElementById('sheetBody');

const state = {
  page: 'home',
  history: ['home'],
  category: null,
  stateText: '',
  question: '',
  cards: [],
  drawPhase: 'idle',
  deckPool: [],
  fanRotation: 0,
  fanZoom: 1,
  cutCount: 0,
  washCount: 0,
  drawnCards: [],
  washHoldTimer: null,
  washHeld: false,
  washSuppressClick: false,
  cutPointer: null,
  fanPointer: null,
  fanDragged: false,
  revealTimer: null,
};

const PAGE_TITLES = {
  home: '塔罗牌自我探索 / Tarot Reflection',
  choose: '选择方向',
  ask: '你的问题',
  drawing: '洗牌与抽牌 / Draw cards',
  result: '解读结果 / Reading',
  archive: '牌意图鉴',
  records: '我的记录',
};

const PAGE_TABS = {
  home: 'home',
  choose: 'choose',
  ask: 'choose',
  drawing: 'choose',
  result: 'choose',
  archive: 'archive',
  records: 'records',
};

// ==================== 路由 ====================
function showPage(name, push = true) {
  if (!document.getElementById('page-' + name)) return;

  pages.forEach(p => p.classList.remove('active'));
  document.getElementById('page-' + name).classList.add('active');

  state.page = name;
  if (push) state.history.push(name);

  updateTopbar();
  updateTabbar();
  viewport.scrollTop = 0;

  if (name === 'archive') renderArchive();
  if (name === 'records') renderRecords();
}

function goBack() {
  if (state.page === 'drawing') cancelDrawSession();
  if (state.history.length > 1) {
    state.history.pop();
    const prev = state.history[state.history.length - 1];
    showPage(prev, false);
  } else {
    showPage('home');
  }
}

function updateTopbar() {
  topbarTitle.textContent = PAGE_TITLES[state.page] || '塔罗牌自我探索 / Tarot Reflection';
  const needBack = ['choose','ask','drawing','result'].includes(state.page);
  btnBack.style.visibility = needBack ? 'visible' : 'hidden';
  btnMore.style.visibility = state.page === 'result' ? 'visible' : 'hidden';
}

function updateTabbar() {
  const tabKey = PAGE_TABS[state.page] || 'home';
  document.querySelectorAll('.tab').forEach(t => {
    t.classList.toggle('active', t.dataset.page === tabKey);
  });
}

// ==================== 首页 ====================
document.getElementById('btnStart').addEventListener('click', () => showPage('choose'));
document.querySelectorAll('.entry-card').forEach(el => {
  el.addEventListener('click', () => {
    const target = el.dataset.goto;
    if (target === 'archive') showPage('archive');
    if (target === 'records') showPage('records');
  });
});

// ==================== 分类选择 ====================
document.querySelectorAll('.cat-card').forEach(el => {
  el.addEventListener('click', () => {
    state.category = el.dataset.cat;
    setupAskPage();
    showPage('ask');
  });
});

// ==================== 输入问题 ====================
const askTitle = document.getElementById('askTitle');
const askDesc = document.getElementById('askDesc');
const stateChips = document.getElementById('stateChips');
const questionInput = document.getElementById('questionInput');
const charCount = document.getElementById('charCount');
const quickSamples = document.getElementById('quickSamples');
const btnDraw = document.getElementById('btnDraw');

function setupAskPage() {
  const cat = state.category;
  const cfg = SPREADS[cat];
  askTitle.textContent = cfg.title + ' · 你的问题';
  askDesc.textContent = '用一句话描述你当下的困惑即可';

  // 状态标签
  stateChips.innerHTML = '';
  const samples = CAT_STATE_SAMPLES[cat];
  state.stateText = samples[0];
  samples.forEach((s, i) => {
    const b = document.createElement('button');
    b.className = 'chip' + (i === 0 ? ' active' : '');
    b.textContent = s;
    b.addEventListener('click', () => {
      stateChips.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
      b.classList.add('active');
      state.stateText = s;
    });
    stateChips.appendChild(b);
  });

  // 快速问题
  quickSamples.innerHTML = '';
  QUICK_SAMPLES[cat].forEach(q => {
    const b = document.createElement('button');
    b.className = 'chip';
    b.textContent = q;
    b.addEventListener('click', () => {
      questionInput.value = q;
      updateCharCount();
    });
    quickSamples.appendChild(b);
  });

  questionInput.value = '';
  updateCharCount();
}

function updateCharCount() {
  const len = questionInput.value.length;
  charCount.textContent = `${len}/120`;
  btnDraw.disabled = len < 4;
}

questionInput.addEventListener('input', updateCharCount);

btnDraw.addEventListener('click', () => {
  if (state.page !== 'ask') return;
  state.question = questionInput.value.trim();
  startDrawAnimation();
});

// ==================== 洗牌与用户抽牌 ====================
function startDrawAnimation() {
  cancelDrawSession();
  state.deckPool = shuffleDeck(TAROT_CARDS);
  state.cutCount = 0;
  state.washCount = 0;
  state.drawPhase = 'washing';
  showPage('drawing');
  document.getElementById('washStage').hidden = false;
  document.getElementById('cutStage').hidden = true;
  document.getElementById('selectionStage').hidden = true;
  document.getElementById('btnBeginCut').disabled = true;
  document.getElementById('btnReveal').disabled = true;
  document.getElementById('spreadSlots').innerHTML = '';
  createWashCards();
}

function shuffleDeck(cards) {
  const deck = [...cards];
  for (let index = deck.length - 1; index > 0; index--) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [deck[index], deck[swapIndex]] = [deck[swapIndex], deck[index]];
  }
  return deck;
}

function createWashCards() {
  const deck = document.getElementById('washDeck');
  deck.classList.remove('mixing');
  deck.innerHTML = Array.from({ length: 24 }, (_, index) => {
    const x = Math.round((Math.random() - 0.5) * 160);
    const y = Math.round((Math.random() - 0.5) * 150);
    const rotate = Math.round((Math.random() - 0.5) * 70);
    return `<i style="--scatter-x:${x}px;--scatter-y:${y}px;--scatter-rotate:${rotate}deg;--card-depth:${index}"></i>`;
  }).join('');
  applyWashGather(0);
}

function beginCutting() {
  if (state.page !== 'drawing' || state.drawPhase !== 'washing' || state.washCount < 1) return;
  stopWashHold();
  state.drawPhase = 'cutting';
  document.getElementById('washStage').hidden = true;
  document.getElementById('cutStage').hidden = false;
  document.getElementById('btnBeginSelection').disabled = true;
  document.getElementById('cutStatus').textContent = '还没有切牌';
  document.getElementById('cutDeck').classList.remove('cutting');
}

function cutDeck() {
  if (state.drawPhase !== 'cutting') return;
  const cutAt = 1 + Math.floor(Math.random() * (state.deckPool.length - 1));
  state.deckPool = [...state.deckPool.slice(cutAt), ...state.deckPool.slice(0, cutAt)];
  state.cutCount += 1;
  const deck = document.getElementById('cutDeck');
  deck.classList.remove('cutting');
  void deck.offsetWidth;
  deck.classList.add('cutting');
  const direction = deck.style.getPropertyValue('--cut-direction') === '-1' ? -1 : 1;
  deck.style.setProperty('--cut-out', `${direction * 58}px`);
  deck.style.setProperty('--cut-in', `${direction * -50}px`);
  deck.dataset.cutCount = String(state.cutCount);
  document.getElementById('cutStatus').textContent = `已切牌 ${state.cutCount} 次。还可以继续滑动，或开始选牌。`;
  document.getElementById('btnBeginSelection').disabled = false;
}

function beginCardSelection() {
  if (state.page !== 'drawing' || state.drawPhase !== 'cutting' || state.cutCount < 1) return;
  state.drawPhase = 'selecting';
  document.getElementById('cutStage').hidden = true;
  state.drawnCards = [];
  state.fanRotation = 0;
  state.fanZoom = 1;
  document.getElementById('fanZoom').value = '1';
  renderSelectionStage();
}

const washDeck = document.getElementById('washDeck');
const btnBeginCut = document.getElementById('btnBeginCut');
washDeck.addEventListener('click', () => {
  if (state.washSuppressClick) { state.washSuppressClick = false; return; }
  shuffleAgain();
});
washDeck.addEventListener('pointerdown', beginWashHold);
washDeck.addEventListener('pointerup', stopWashHold);
washDeck.addEventListener('pointercancel', stopWashHold);
washDeck.addEventListener('keydown', event => {
  if (event.key !== 'Enter' && event.key !== ' ') return;
  event.preventDefault();
  shuffleAgain();
});
btnBeginCut.addEventListener('click', beginCutting);
document.getElementById('btnBeginSelection').addEventListener('click', beginCardSelection);
document.getElementById('cutDeck').addEventListener('pointerdown', beginCutSwipe);
document.getElementById('cutDeck').addEventListener('pointerup', endCutSwipe);
document.getElementById('cutDeck').addEventListener('pointercancel', endCutSwipe);
document.getElementById('cutDeck').addEventListener('keydown', event => {
  if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
  event.preventDefault();
  cutDeck();
});

function beginWashHold(event) {
  if (event.button !== 0) return;
  event.currentTarget.setPointerCapture(event.pointerId);
  state.washHeld = false;
  state.washHoldTimer = setTimeout(() => {
    state.washHeld = true;
    state.washSuppressClick = true;
    shuffleAgain();
    state.washHoldTimer = setInterval(shuffleAgain, 650);
  }, 360);
}

function stopWashHold() {
  if (state.washHoldTimer && !state.washHeld) clearTimeout(state.washHoldTimer);
  if (state.washHeld) {
    clearInterval(state.washHoldTimer);
    setTimeout(() => { state.washSuppressClick = false; }, 0);
  }
  state.washHoldTimer = null;
  state.washHeld = false;
}

function shuffleAgain() {
  if (state.drawPhase !== 'washing') return;
  state.deckPool = shuffleDeck(state.deckPool);
  state.washCount += 1;
  applyWashGather(Math.min(state.washCount / 7, 1));
  washDeck.classList.remove('mixing');
  void washDeck.offsetWidth;
  washDeck.classList.add('mixing');
  document.getElementById('washPrompt').textContent = state.washCount < 7
    ? `洗牌 ${state.washCount} 次 · 牌堆正在慢慢收拢，继续轻触或长按。`
    : '牌堆已经收拢。准备好后，进入切牌。';
  btnBeginCut.disabled = false;
}

function applyWashGather(progress) {
  washDeck.querySelectorAll('i').forEach(card => {
    const x = Number.parseFloat(card.style.getPropertyValue('--scatter-x'));
    const y = Number.parseFloat(card.style.getPropertyValue('--scatter-y'));
    const rotate = Number.parseFloat(card.style.getPropertyValue('--scatter-rotate'));
    card.style.transform = `translate(${x * (1 - progress)}px,${y * (1 - progress)}px) rotate(${rotate * (1 - progress)}deg)`;
  });
  washDeck.style.setProperty('--gather-progress', String(progress));
}

function beginCutSwipe(event) {
  if (state.drawPhase !== 'cutting') return;
  state.cutPointer = { id: event.pointerId, x: event.clientX };
  event.currentTarget.setPointerCapture(event.pointerId);
}

function endCutSwipe(event) {
  if (!state.cutPointer || state.cutPointer.id !== event.pointerId) return;
  const distance = event.clientX - state.cutPointer.x;
  state.cutPointer = null;
  if (Math.abs(distance) < 42) return;
  const deck = document.getElementById('cutDeck');
  deck.style.setProperty('--cut-direction', distance > 0 ? '1' : '-1');
  cutDeck();
}

document.getElementById('fanZoom').addEventListener('input', event => {
  state.fanZoom = Number(event.target.value);
  updateFanZoom();
});

function updateFanZoom() {
  const fan = document.getElementById('fanArea');
  const radius = Math.min(fan.clientWidth * 0.43, 158);
  fan.style.setProperty('--fan-scale', String(state.fanZoom));
  fan.style.setProperty('--fan-focus-scale', String(state.fanZoom * 1.3));
  fan.style.height = `${Math.max(390, radius * 2 + 64 * state.fanZoom + 20)}px`;
  fan.querySelectorAll('.fan-card').forEach(button => button.style.setProperty('--fan-lift', `${-radius}px`));
}

function setupFanDrag() {
  const fan = document.getElementById('fanArea');
  fan.onpointerdown = event => {
    state.fanPointer = { id: event.pointerId, x: event.clientX, rotation: state.fanRotation };
    state.fanDragged = false;
    event.target.setPointerCapture(event.pointerId);
  };
  fan.onpointermove = event => {
    if (!state.fanPointer || state.fanPointer.id !== event.pointerId) return;
    const delta = event.clientX - state.fanPointer.x;
    if (Math.abs(delta) > 4) state.fanDragged = true;
    state.fanRotation = state.fanPointer.rotation + delta * 0.55;
    updateFanRotation();
  };
  fan.onpointerup = () => { state.fanPointer = null; };
  fan.onpointercancel = () => { state.fanPointer = null; };
}

function updateFanRotation() {
  const fan = document.getElementById('fanArea');
  fan.querySelectorAll('.fan-card').forEach(button => {
    const angle = Number.parseFloat(button.style.getPropertyValue('--base-angle')) + state.fanRotation;
    button.style.setProperty('--fan-position-angle', `${angle}deg`);
    button.style.setProperty('--fan-counter-angle', `${-angle}deg`);
  });
}

function renderSelectionStage() {
  const cfg = SPREADS[state.category];
  const step = state.drawnCards.length;
  const complete = step === cfg.labels.length;
  document.getElementById('washStage').hidden = true;
  document.getElementById('selectionStage').hidden = false;
  document.getElementById('drawStep').textContent = complete ? `已选完 ${step} / ${cfg.labels.length} 张` : `第 ${step + 1} 张 / 共 ${cfg.labels.length} 张`;
  document.getElementById('positionTitle').textContent = complete ? '所有牌位已完成' : cfg.labels[step];
  document.getElementById('positionMeaning').textContent = complete ? '牌已按顺序放入牌阵，准备统一揭晓。' : cfg.positionHints[step];
  document.getElementById('fanInstruction').textContent = complete ? '牌面仍朝下；如需修改，可撤回最后一张。' : '专注于这个位置，从完整牌库选择一张';
  renderSpreadSlots(false);
  renderCardFan();
  setupFanDrag();
  document.getElementById('btnUndoDraw').disabled = step === 0 || state.drawPhase !== 'ready-to-reveal' && state.drawPhase !== 'selecting';
  updateRevealButton(complete);
}

function renderCardFan() {
  const fan = document.getElementById('fanArea');
  fan.innerHTML = '';
  const radius = Math.min(fan.clientWidth * 0.43, 158);
  fan.style.setProperty('--fan-scale', String(state.fanZoom));
  fan.style.setProperty('--fan-offset', `${state.fanRotation}deg`);
  fan.style.setProperty('--fan-focus-scale', String(state.fanZoom * 1.3));
  fan.style.height = `${Math.max(390, radius * 2 + 64 * state.fanZoom + 20)}px`;
  state.deckPool.forEach((card, index) => {
    const selected = state.drawnCards.some(drawn => drawn.id === card.id);
    const angle = -150 + index * (300 / (state.deckPool.length - 1));
    const button = document.createElement('button');
    button.type = 'button';
    button.className = `fan-card${selected ? ' selected' : ''}`;
    button.disabled = selected || state.drawPhase !== 'selecting';
    button.setAttribute('aria-label', selected ? `第 ${index + 1} 张，已放入牌阵` : `选择完整牌库中的第 ${index + 1} 张牌`);
    button.dataset.cardId = card.id;
    button.style.setProperty('--base-angle', String(angle));
    button.style.setProperty('--fan-angle', `${angle}deg`);
    button.style.setProperty('--fan-depth', String(index));
    button.style.setProperty('--fan-lift', `${-radius}px`);
    button.addEventListener('click', () => {
      if (state.fanDragged) { state.fanDragged = false; return; }
      selectFaceDownCard(card.id);
    });
    fan.appendChild(button);
  });
  updateFanRotation();
}

function selectFaceDownCard(cardId) {
  if (state.drawPhase !== 'selecting') return;
  const card = state.deckPool.find(item => item.id === cardId);
  if (!card || state.drawnCards.some(drawn => drawn.id === cardId)) return;
  state.fanDragged = false;
  state.drawnCards.push({ ...card, reversed: Math.random() < 0.25 });
  const count = SPREADS[state.category].labels.length;
  if (state.drawnCards.length === count) state.drawPhase = 'ready-to-reveal';
  renderSelectionStage();
}

function undoLastDraw() {
  if (state.drawPhase !== 'selecting' && state.drawPhase !== 'ready-to-reveal') return;
  if (!state.drawnCards.length) return;
  const card = state.drawnCards.pop();
  state.drawPhase = 'selecting';
  renderSelectionStage();
}

document.getElementById('btnUndoDraw').addEventListener('click', undoLastDraw);

function updateRevealButton(complete) {
  const button = document.getElementById('btnReveal');
  const alreadyRevealed = state.drawPhase === 'complete';
  button.disabled = !alreadyRevealed && (!complete || state.drawPhase !== 'ready-to-reveal');
  button.textContent = alreadyRevealed ? '返回解读结果' : complete ? '统一揭牌' : `已选 ${state.drawnCards.length} / ${SPREADS[state.category].labels.length} 张`;
}

function renderSpreadSlots(reveal) {
  const cfg = SPREADS[state.category];
  document.getElementById('spreadSlots').innerHTML = cfg.labels.map((label, index) => {
    const card = state.drawnCards[index];
    const face = reveal && card ? `<div class="slot-card-front ${card.reversed ? 'reversed' : ''}"><img src="${escapeHtml(card.image)}" alt="${escapeHtml(card.name)} / ${escapeHtml(card.nameEn)}"></div>` : '';
    const faceClass = reveal && card ? 'slot-card has-card is-revealing' : `slot-card ${card ? 'has-card' : ''}`;
    const delay = reveal ? `${index * 160}ms` : '0ms';
    return `<div class="spread-slot ${card ? 'filled' : ''}" style="--slot-delay:${delay}"><strong>${escapeHtml(label)}</strong><small>${escapeHtml(cfg.positionHints[index])}</small><div class="${faceClass}"><div class="slot-card-inner"><div class="slot-card-back">✦</div>${face}</div></div></div>`;
  }).join('');
}

function revealDrawnCards() {
  if (state.drawPhase === 'complete') {
    showResult();
    return;
  }
  if (state.drawPhase !== 'ready-to-reveal') return;
  state.drawPhase = 'revealing';
  const button = document.getElementById('btnReveal');
  button.disabled = true;
  document.getElementById('btnUndoDraw').disabled = true;
  document.getElementById('fanArea').innerHTML = '';
  document.getElementById('fanInstruction').textContent = '牌阵正在展开……';
  renderSpreadSlots(true);
  state.revealTimer = setTimeout(() => {
    state.drawPhase = 'complete';
    state.cards = [...state.drawnCards];
    state.revealTimer = null;
    updateRevealButton(true);
    showResult();
  }, 1900);
}

document.getElementById('btnReveal').addEventListener('click', revealDrawnCards);

function cancelDrawSession() {
  stopWashHold();
  clearTimeout(state.revealTimer);
  state.revealTimer = null;
  state.drawPhase = 'idle';
  state.deckPool = [];
  state.fanRotation = 0;
  state.fanZoom = 1;
  state.cutCount = 0;
  state.washCount = 0;
  state.drawnCards = [];
  state.cards = [];
}

// ==================== 结果页 ====================
function showResult() {
  showPage('result');
  const html = renderResultHTML(state.category, state.question, state.stateText, state.cards);
  document.getElementById('resultContent').innerHTML = html;

  document.getElementById('btnRetry').onclick = () => showPage('choose');
  document.getElementById('btnSave').onclick = () => {
    saveRecord();
    const btn = document.getElementById('btnSave');
    btn.textContent = '已保存';
    btn.disabled = true;
  };
}

// ==================== 记录 ====================
function saveRecord() {
  const rec = {
    id: Date.now(),
    category: state.category,
    state: state.stateText,
    question: state.question,
    time: new Date().toISOString(),
    cards: state.cards.map(c => ({ id: c.id, reversed: c.reversed })),
  };
  const list = JSON.parse(localStorage.getItem('tarot_records') || '[]');
  list.unshift(rec);
  localStorage.setItem('tarot_records', JSON.stringify(list.slice(0, 50)));
}

function renderRecords() {
  const list = JSON.parse(localStorage.getItem('tarot_records') || '[]');
  const container = document.getElementById('recordsList');
  if (!list.length) {
    container.innerHTML = '<div class="empty-state">还没有占卜记录<br>去「占卜」抽一组牌吧</div>';
    return;
  }

  container.innerHTML = list.map(r => {
    const cfg = SPREADS[r.category];
    const date = new Date(r.time);
    const timeStr = `${date.getMonth()+1}/${date.getDate()} ${String(date.getHours()).padStart(2,'0')}:${String(date.getMinutes()).padStart(2,'0')}`;
    const imgs = r.cards.map(c => {
      const card = getCardById(c.id);
      return `<div class="r-card-img ${c.reversed ? 'reversed' : ''}"><img src="${card.image}" alt="${card.name}"></div>`;
    }).join('');
    return `
      <div class="record-card" data-id="${r.id}">
        <div class="r-top">
          <span class="r-cat">${cfg.title}</span>
          <span class="r-time">${timeStr}</span>
        </div>
        <div class="r-q">${escapeHtml(r.question)}</div>
        <div class="r-cards">${imgs}</div>
      </div>
    `;
  }).join('');
}

// ==================== 图鉴 ====================
let archiveFilter = 'all';
function renderArchive() {
  const grid = document.getElementById('archiveGrid');
  const cards = TAROT_CARDS.filter(c => {
    if (archiveFilter === 'all') return true;
    if (archiveFilter === 'major') return c.type === 'major';
    return c.suitEn && c.suitEn.toLowerCase() === archiveFilter;
  });

  grid.innerHTML = cards.map(c => `
    <button class="grid-card" data-id="${c.id}">
      <div class="thumb"><img src="${c.image}" alt="${c.name}" loading="lazy"></div>
      <div class="name">${escapeHtml(c.name)}<small lang="en">${escapeHtml(c.nameEn)}</small></div>
      <div class="suit">${c.type === 'major' ? '大阿卡纳 / Major Arcana' : escapeHtml(c.suit + ' · ' + c.element + '元素 / ' + c.suitEn)}</div>
    </button>
  `).join('');

  grid.querySelectorAll('.grid-card').forEach(el => {
    el.addEventListener('click', () => openCardSheet(el.dataset.id));
  });
}

document.querySelectorAll('#archiveFilter .filter-chip').forEach(el => {
  el.addEventListener('click', () => {
    document.querySelectorAll('#archiveFilter .filter-chip').forEach(c => c.classList.remove('active'));
    el.classList.add('active');
    archiveFilter = el.dataset.filter;
    renderArchive();
  });
});

// ==================== 卡牌详情弹层 ====================
function openCardSheet(id) {
  const c = getCardById(id);
  if (!c) return;
  sheetBody.innerHTML = `
    <div class="sheet-card"><img src="${escapeHtml(c.image)}" alt="${escapeHtml(c.name)} / ${escapeHtml(c.nameEn)}"></div>
    <div class="sheet-title">${escapeHtml(c.name)}<small lang="en">${escapeHtml(c.nameEn)}</small></div>
    <div class="sheet-sub">${c.type === 'major' ? '大阿卡纳 / Major Arcana' : escapeHtml(c.suit + ' · ' + c.element + '元素 / ' + c.suitEn)}</div>
    <div class="sheet-block">
      <h4>正位含义 <small lang="en">Upright meaning</small></h4>
      <p>${escapeHtml(c.upZh)}</p>
      ${renderEnglishDetails('英文原文 / English original', c.up)}
    </div>
    <div class="sheet-block">
      <h4>逆位含义 <small lang="en">Reversed meaning</small></h4>
      <p>${escapeHtml(c.revZh)}</p>
      ${renderEnglishDetails('英文原文 / English original', c.rev)}
    </div>
  `;
  sheetMask.classList.add('open');
}

function closeSheet() {
  sheetMask.classList.remove('open');
}

sheetMask.addEventListener('click', (e) => {
  if (e.target === sheetMask) closeSheet();
});

// ==================== 底部导航 & 返回 ====================
document.querySelectorAll('.tab').forEach(t => {
  t.addEventListener('click', () => {
    const target = t.dataset.page;
    if (state.page === 'drawing') cancelDrawSession();
    if (target === 'choose') state.category = null;
    state.history = ['home', target];
    showPage(target, false);
  });
});

btnBack.addEventListener('click', goBack);

// ==================== 初始化 ====================
updateTopbar();
updateTabbar();
showPage('home', false);

// 测试/预览入口：URL hash 如 #page-choose 可直接进入对应页
if (location.hash && location.hash.startsWith('#page-')) {
  const target = location.hash.replace('#page-', '');
  if (document.getElementById('page-' + target)) {
    state.history = ['home', target];
    showPage(target, false);
  }
}
