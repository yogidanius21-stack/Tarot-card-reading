// 本地双语解读模板：中文以现代生活中的自我观察为主，英文保留牌面原文。
const SPREADS = {
  career: {
    title: "事业", titleEn: "Career",
    labels: ["当下状态", "潜藏阻碍", "行动方向"],
    labelsEn: ["Current situation", "Hidden obstacle", "Next step"],
    positionHints: ["看看最近的工作状态、手头资源和精力够不够用。", "找找哪些事在拖慢进度：是现实限制，还是习惯使然？", "把注意力放到接下来能做的一小步。"],
    positionHintsEn: ["Look at your current work experience, resources, and pace.", "Notice practical obstacles or habits slowing progress.", "Turn the card's perspective into a practical next step."],
    positionReadings: ["先从眼下的工作处境看起，别急着下结论。", "如果最近进展不顺，可以看看卡住你的具体是什么。", "不用一次解决所有问题，先挑一件你现在能推进的事。"],
    positionReadingsEn: ["In the current position, this card helps frame the work situation you are actually facing.", "As a hidden obstacle, this card points to factors that may be slowing progress.", "As a next step, this card can serve as a prompt for an action you choose."],
  },
  love: {
    title: "感情", titleEn: "Relationships",
    labels: ["关系现状", "自己的需要", "沟通状态", "合适做法"],
    labelsEn: ["Relationship now", "Your needs", "Communication", "A grounded approach"],
    positionHints: ["看实际发生的互动，不替对方猜没说出口的想法。", "想想你在这段关系里需要什么，哪些事让你舒服或为难。", "留意你们有没有把话说清楚，也有没有认真听对方说。", "从一件你能做到、也尊重彼此选择的小事开始。"],
    positionHintsEn: ["Notice how the relationship currently works without guessing unspoken thoughts.", "Identify your emotional needs, expectations, and boundaries.", "Focus on what is actually expressed and how you communicate.", "Consider a practical step that respects both people's choices."],
    positionReadings: ["先看看你们最近真实的相处情况。", "这里先把注意力放回你自己：你希望这段关系带给你什么？", "重点是你们实际怎么说、怎么听，而不是猜彼此心里想什么。", "先从你能决定的一小步开始，不必一个人扛起整段关系。"],
    positionReadingsEn: ["In the relationship position, this card helps you notice interactions that have actually taken place.", "This position centers your own needs, expectations, and boundaries.", "In the communication position, notice what is expressed and how each person listens.", "As a next step, focus on a practical action within your control."],
  },
  study: {
    title: "学业", titleEn: "Study",
    labels: ["当下状态", "薄弱环节", "提升方案"],
    labelsEn: ["Current situation", "Area to strengthen", "Study approach"],
    positionHints: ["看看目前的学习节奏，哪些部分做得起来，哪些总被拖延。", "找出最近具体卡住你的知识点或学习习惯。", "选一个能坚持下去的调整，先试一周看看。"],
    positionHintsEn: ["Review your current study state and consistency.", "Notice a topic or habit that needs strengthening.", "Turn the guidance into a sustainable study approach."],
    positionReadings: ["先看看你现在的学习节奏和基础，不用拿自己跟别人比。", "如果进度卡住了，先找出是哪一类题或哪个习惯在拖后腿。", "不必一下子改掉所有方法，挑一个小调整试起来。"],
    positionReadingsEn: ["In the current position, this card reflects your study rhythm and foundation.", "As an area to strengthen, this card helps identify where focused work may help.", "As a study approach, this card points to an adjustment you can put into practice."],
  },
  general: {
    title: "综合运势", titleEn: "Life overview",
    labels: ["当下能量", "未被看见的因素", "近期关注点", "可以放下的事", "长期指引"],
    labelsEn: ["Current energy", "What may be overlooked", "Near-term focus", "What to release", "Long-term guidance"],
    positionHints: ["看看最近的精力都花在哪儿，什么让你觉得累或踏实。", "留意有没有哪个影响或习惯一直存在，却容易被忽略。", "把注意力放回眼下能改变的事，不用一次解决全部。", "想想哪些期待或做法现在可以先松一松。", "看看接下来你想守住什么、慢慢建立什么。"],
    positionHintsEn: ["Notice your present state and where your energy is going.", "Identify an influence, habit, or resource that may be overlooked.", "Focus near-term attention on what you can affect.", "Consider releasing an approach or expectation that no longer serves you.", "Find values and principles to carry into the next phase."],
    positionReadings: ["先从你最近的状态和精力分配看起。", "这里想提醒你看看，有没有什么一直在影响你，却被忙碌盖过去了。", "眼下不必顾到所有事情，先选一件你能影响的事。", "有些旧期待可能已经不合现在的情况，可以重新想想还要不要继续背着它。", "把目光放长一点：你希望接下来坚持什么、建立什么？"],
    positionReadingsEn: ["In the current energy position, this card helps name the state you are in.", "As an overlooked factor, this card invites you to examine what may be easy to miss.", "As a near-term focus, this card directs attention to what you can affect now.", "In the release position, this card invites you to review expectations that may no longer fit.", "As long-term guidance, this card helps you consider values you want to keep."],
  },
};

const CAT_STATE_SAMPLES = {
  career: ["考虑变化", "推进受阻", "适应新阶段"],
  love: ["单身探索", "关系发展中", "需要重新沟通"],
  study: ["稳定准备", "进度受阻", "临近重要考试"],
  general: ["事情较多", "正在调整", "希望找到方向"],
};

const QUICK_SAMPLES = {
  career: ["我该如何评估目前的职业选择？", "怎样更好地应对工作中的阻碍？", "我可以从哪一步开始改善职场沟通？"],
  love: ["我如何看清自己在这段关系中的需要？", "我们可以怎样改善彼此的沟通？", "我该如何设定更合适的关系边界？"],
  study: ["我该怎样调整目前的学习计划？", "如何找到影响我进度的关键问题？", "我可以怎样更有效地准备考试？"],
  general: ["我现在最值得优先关注什么？", "面对近期变化，我可以先做什么？", "怎样让生活节奏更符合自己的需要？"],
};

const ADVICES = {
  career: [
    ["挑一件这周最重要的事，今天先完成其中一步。", "Choose this week's most important task and finish one part of it today."],
    ["做职业决定前，先写下还要确认的事实、自己能承担的风险和备选方案。", "Before a career decision, note what facts you need, which risks you can accept, and your alternatives."],
    ["工作沟通不顺时，先说清发生了什么、造成什么影响，再提出具体请求。", "When work communication feels difficult, explain what happened and its impact, then make a clear request."],
  ],
  love: [
    ["问问自己：在这段关系里，我感到自在、被尊重吗？", "Ask yourself: do I feel at ease and respected in this relationship?"],
    ["试着从“我希望……”说起，把需求说具体，也听听对方怎么想。", "Try starting with “I would like…,” be specific about your needs, and hear the other person's view."],
    ["找个合适的时机聊聊彼此的期待和边界，不必一次谈完所有事。", "Find a good time to talk about expectations and boundaries; you do not have to cover everything at once."],
  ],
  study: [
    ["把目标缩小到一个看得见的结果，比如合上书讲清一个知识点。", "Make the goal concrete, such as explaining one topic from memory with your book closed."],
    ["翻翻最近的错题，看看总卡在哪一类，再优先补这一块。", "Review recent mistakes, find the type you keep getting stuck on, and work on that first."],
    ["试着安排固定的专注和休息时间，一周后看看这个节奏适不适合你。", "Try setting regular focus and break times, then see after a week whether the rhythm suits you."],
  ],
  general: [
    ["把最困扰你的事写成一句话，再挑一个今天能做的小动作。", "Put what's weighing on you into one sentence, then choose one small thing you can do today."],
    ["看看时间和精力最近花在哪儿，给重要却总被挤掉的事留一点位置。", "Notice where your time and energy go, and make room for what matters but keeps getting pushed aside."],
    ["暂时拿不准时，先补些信息，约个时间再回头看，不用现在逼自己决定。", "If you are unsure, gather more information and set a time to revisit it instead of forcing a decision now."],
  ],
};

function isPositive(card) {
  const good = ["太阳", "星星", "世界", "魔术师", "女皇", "皇帝", "力量", "命运之轮", "节制", "审判", "圣杯一", "圣杯二", "圣杯九", "圣杯十", "星币一", "星币六", "星币九", "星币十", "权杖三", "权杖四", "权杖六"];
  const heavy = ["高塔", "恶魔", "死神", "月亮", "宝剑三", "宝剑五", "宝剑九", "宝剑十", "星币五"];
  if (good.includes(card.name) && !card.reversed) return true;
  if (heavy.includes(card.name) || card.reversed) return false;
  return true;
}

function generateInterpretation(category, question, state, cards) {
  const cfg = SPREADS[category] || SPREADS.general;
  const sections = cards.map((card, index) => ({
    title: cfg.labels[index] || `牌位 ${index + 1}`,
    titleEn: cfg.labelsEn[index] || `Position ${index + 1}`,
    body: `${cfg.positionReadings[index]} ${card.reversed ? card.revZh : card.upZh}`,
    positionReadingEn: cfg.positionReadingsEn[index],
    cardMeaningEn: card.reversed ? card.rev : card.up,
  }));
  const advice = ADVICES[category] || ADVICES.general;
  sections.push({ title: "可以尝试的行动", titleEn: "Practical suggestions", body: advice.map(item => item[0]), bodyEn: advice.map(item => item[1]) });
  return { spreadTitle: cfg.title, spreadTitleEn: cfg.titleEn, labels: cfg.labels, labelsEn: cfg.labelsEn, sections };
}

function renderEnglishDetails(title, body, isHtml = false) {
  const content = isHtml ? body : `<p lang="en">${escapeHtml(body)}</p>`;
  return `<details class="bilingual-original"><summary>${escapeHtml(title)}</summary>${content}</details>`;
}

function renderResultHTML(category, question, state, cards) {
  const data = generateInterpretation(category, question, state, cards);
  const cfg = SPREADS[category] || SPREADS.general;
  const now = new Date();
  const timeStr = `${now.getFullYear()}.${String(now.getMonth() + 1).padStart(2, '0')}.${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
  const cardsHtml = cards.map((card, index) => renderResultCard(card, index, cfg)).join('');
  const sectionsHtml = data.sections.map(renderResultSection).join('');
  return `<div class="result-header"><div class="result-meta"><span class="result-tag">${escapeHtml(data.spreadTitle)} · ${escapeHtml(data.spreadTitleEn)} · ${cards.length} 张牌 / cards</span><span class="result-time">${timeStr}</span></div><div class="result-question">${escapeHtml(question)}</div><div class="result-question-en" lang="en">Your question</div></div><div class="result-cards">${cardsHtml}</div>${sectionsHtml}<div class="result-actions"><button class="btn-ghost" id="btnRetry">再占一次 / Draw again</button><button class="btn-primary" id="btnSave">保存记录 / Save reading</button></div><div class="result-footer">本解读仅作为象征层面的自我观察参考，不代表确定预言。<br>Tarot offers symbolic reflection, not a certain prediction.<br>你的选择与行动仍由你决定。 / Your choices and actions remain your own.</div>`;
}

function renderResultCard(card, index, cfg) {
  const position = `${cfg.labels[index] || `牌位 ${index + 1}`} / ${cfg.labelsEn[index] || `Position ${index + 1}`}`;
  const positionText = card.reversed ? "逆位 / Reversed" : "正位 / Upright";
  return `<div class="result-card"><div class="thumb ${card.reversed ? 'reversed' : ''}"><img src="${escapeHtml(card.image)}" alt="${escapeHtml(card.name)} / ${escapeHtml(card.nameEn)}" loading="lazy"><span class="badge">${escapeHtml(position)}</span></div><div class="name">${escapeHtml(card.name)}<small lang="en">${escapeHtml(card.nameEn)}</small></div><div class="pos ${card.reversed ? 'rev' : ''}">${positionText}</div></div>`;
}

function renderResultSection(section) {
  const heading = `<h3>${escapeHtml(section.title)}<small lang="en">${escapeHtml(section.titleEn)}</small></h3>`;
  if (Array.isArray(section.body)) {
    const items = section.body.map((item, index) => `<li>${escapeHtml(item)}<small class="advice-en" lang="en">${escapeHtml(section.bodyEn[index])}</small></li>`).join('');
    return `<div class="result-section">${heading}<ul>${items}</ul></div>`;
  }
  const englishParts = [
    `<p>${escapeHtml(section.positionReadingEn)}</p>`,
    `<p><strong>Card meaning:</strong> ${escapeHtml(section.cardMeaningEn)}</p>`,
  ].join('');
  return `<div class="result-section">${heading}<p>${escapeHtml(section.body)}</p>${renderEnglishDetails("英文对照 / English version", englishParts, true)}</div>`;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
}
