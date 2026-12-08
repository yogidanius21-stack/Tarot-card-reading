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
  deckPage: 0,
  drawnCards: [],
  washTimer: null,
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
  topbarTitle.textContent = PAGE_TITLES[state.page] || '塔罗牌AI测试';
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
const DECK_PAGE_SIZE = 20;

function startDrawAnimation() {
  cancelDrawSession();
  state.deckPool = shuffleDeck(TAROT_CARDS);
  state.drawPhase = 'washing';
  showPage('drawing');
  document.getElementById('washStage').hidden = false;
  document.getElementById('selectionStage').hidden = true;
  document.getElementById('btnShowResult').hidden = true;
  document.getElementById('btnReveal').disabled = true;
  document.getElementById('spreadSlots').innerHTML = '';
  animateWashDeck();
  const delay = matchMedia('(prefers-reduced-motion: reduce)').matches ? 900 : 4200;
  state.washTimer = setTimeout(beginCardSelection, delay);
}

function shuffleDeck(cards) {
  const deck = [...cards];
  for (let index = deck.length - 1; index > 0; index--) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [deck[index], deck[swapIndex]] = [deck[swapIndex], deck[index]];
  }
  return deck;
}

function animateWashDeck() {
  const deck = document.getElementById('washDeck');
  deck.classList.remove('mixing');
  void deck.offsetWidth;
  deck.classList.add('mixing');
}

function beginCardSelection() {
  if (state.page !== 'drawing' || state.drawPhase !== 'washing') return;
  state.washTimer = null;
  state.drawPhase = 'selecting';
  state.drawnCards = [];
  state.deckPage = 0;
  renderSelectionStage();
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
  renderDeckPage();
  document.getElementById('btnUndoDraw').disabled = step === 0 || state.drawPhase !== 'ready-to-reveal' && state.drawPhase !== 'selecting';
  updateRevealButton(complete);
}

function renderDeckPage() {
  const fan = document.getElementById('fanArea');
  fan.innerHTML = '';
  const start = state.deckPage * DECK_PAGE_SIZE;
  const cards = state.deckPool.slice(start, start + DECK_PAGE_SIZE);
  cards.forEach((card, index) => {
    const selected = state.drawnCards.some(drawn => drawn.id === card.id);
    const button = document.createElement('button');
    button.type = 'button';
    button.className = `fan-card${selected ? ' selected' : ''}`;
    button.disabled = selected || state.drawPhase !== 'selecting';
    button.setAttribute('aria-label', selected ? `第 ${start + index + 1} 张，已放入牌阵` : `选择完整牌库中的第 ${start + index + 1} 张牌`);
    button.dataset.cardId = card.id;
    button.addEventListener('click', () => selectFaceDownCard(card.id));
    fan.appendChild(button);
  });
  renderDeckPager();
}

function renderDeckPager() {
  const pager = document.getElementById('deckPager');
  const pageCount = Math.ceil(state.deckPool.length / DECK_PAGE_SIZE);
  const pageStart = state.deckPage * DECK_PAGE_SIZE;
  const pageTotal = Math.min(DECK_PAGE_SIZE, state.deckPool.length - pageStart);
  pager.innerHTML = `<button type="button" data-page="prev" aria-label="上一页" ${state.deckPage === 0 ? 'disabled' : ''}>‹</button><span>第 ${state.deckPage + 1} / ${pageCount} 页 · 本页 ${pageTotal} 张 · 已选 ${state.drawnCards.length} 张</span><button type="button" data-page="next" aria-label="下一页" ${state.deckPage >= pageCount - 1 ? 'disabled' : ''}>›</button>`;
  pager.querySelector('[data-page="prev"]').addEventListener('click', () => changeDeckPage(-1));
  pager.querySelector('[data-page="next"]').addEventListener('click', () => changeDeckPage(1));
}

function changeDeckPage(offset) {
  const next = state.deckPage + offset;
  const maxPage = Math.ceil(state.deckPool.length / DECK_PAGE_SIZE) - 1;
  if (next < 0 || next > maxPage) return;
  state.deckPage = next;
  renderDeckPage();
}

function selectFaceDownCard(cardId) {
  if (state.drawPhase !== 'selecting') return;
  const card = state.deckPool.find(item => item.id === cardId);
  if (!card || state.drawnCards.some(drawn => drawn.id === cardId)) return;
  state.drawnCards.push({ ...card, reversed: Math.random() < 0.25 });
  const count = SPREADS[state.category].labels.length;
  if (state.drawnCards.length === count) state.drawPhase = 'ready-to-reveal';
  renderSelectionStage();
}

function undoLastDraw() {
  if (state.drawPhase !== 'selecting' && state.drawPhase !== 'ready-to-reveal') return;
  if (!state.drawnCards.length) return;
  const card = state.drawnCards.pop();
  state.deckPage = Math.floor(state.deckPool.findIndex(item => item.id === card.id) / DECK_PAGE_SIZE);
  state.drawPhase = 'selecting';
  renderSelectionStage();
}

document.getElementById('btnUndoDraw').addEventListener('click', undoLastDraw);

function updateRevealButton(complete) {
  const button = document.getElementById('btnReveal');
  button.disabled = !complete || state.drawPhase !== 'ready-to-reveal';
  button.textContent = complete ? '统一揭牌' : `已选 ${state.drawnCards.length} / ${SPREADS[state.category].labels.length} 张`;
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
    document.getElementById('fanInstruction').textContent = '你的牌阵已经展开。';
    document.getElementById('btnShowResult').hidden = false;
    state.revealTimer = null;
  }, 1900);
}

document.getElementById('btnReveal').addEventListener('click', revealDrawnCards);
document.getElementById('btnShowResult').addEventListener('click', () => {
  if (state.drawPhase !== 'complete') return;
  state.cards = [...state.drawnCards];
  showResult();
});

function cancelDrawSession() {
  clearTimeout(state.washTimer);
  clearTimeout(state.revealTimer);
  state.washTimer = null;
  state.revealTimer = null;
  state.drawPhase = 'idle';
  state.deckPool = [];
  state.deckPage = 0;
  state.drawnCards = [];
  state.cards = [];
}

// ==================== 结果页 ====================
function showResult() {
  showPage('result');
  const html = renderResultHTML(state.category, state.question, state.stateText, state.cards);
  document.getElementById('resultContent').innerHTML = html;

  document.getElementById('btnRetry').addEventListener('click', () => showPage('choose'));
  document.getElementById('btnSave').addEventListener('click', () => {
    saveRecord();
    const btn = document.getElementById('btnSave');
    btn.textContent = '已保存';
    btn.disabled = true;
  });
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
