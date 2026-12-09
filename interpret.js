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
  const cleanQuestion = String(question || "").trim();
  const cleanState = String(state || "").trim();
  const firstCard = cards[0];
  const lastCard = cards[cards.length - 1];
  const firstLabel = cfg.labels[0] || "起点";
  const lastLabel = cfg.labels[cards.length - 1] || "下一步";
  const firstLabelEn = cfg.labelsEn[0] || "starting point";
  const lastLabelEn = cfg.labelsEn[cards.length - 1] || "next step";
  const overview = buildOverview(category, cleanQuestion, cleanState, firstCard, lastCard, firstLabel, lastLabel, firstLabelEn, lastLabelEn);
  const sections = [{ title: "整组来看", titleEn: "The spread as a whole", body: overview.zh, bodyEn: overview.en, kind: "overview" }];
  sections.push(...cards.map((card, index) => buildCardSection(category, cleanState, card, index, cfg)));
  sections.push(buildPatternSection(cards));
  sections.push(buildAdviceSection(category, cleanState));
  return { spreadTitle: cfg.title, spreadTitleEn: cfg.titleEn, sections };
}

function buildOverview(category, question, state, firstCard, lastCard, firstLabel, lastLabel, firstLabelEn, lastLabelEn) {
  const questionText = question ? `你问的是「${question}」。` : "你带着心里的疑问来到这里。";
  const stateText = state ? `你把现在的状态选为「${state}」。` : "";
  const zh = `${questionText}${stateText}我们先不急着替你下结论。整组牌从${firstLabel}的${firstCard.name}，走到${lastLabel}的${lastCard.name}。可以沿着这个顺序看看，哪些内容和你眼下的处境对得上；不贴合的部分，也不用勉强套进现实。牌只是多给你一个观察角度，怎么选择仍可以慢慢按自己的感受和实际情况来。`;
  const enQuestion = question ? `You asked, “${question}.” ` : "You came here with a question on your mind. ";
  const en = `${enQuestion}You chose “${stateInEnglish(category, state)}” as your current situation. ${firstCard.nameEn} appears in ${firstLabelEn}, followed by ${lastCard.nameEn} in ${lastLabelEn}. Take the cards in order and notice what fits your circumstances. You do not have to force a meaning that does not feel true. They offer another perspective; your choices remain yours.`;
  return { zh, en };
}

function stateInEnglish(category, state) {
  const translations = {
    career: { "考虑变化": "Considering a change", "推进受阻": "Facing a roadblock", "适应新阶段": "Adjusting to a new phase" },
    love: { "单身探索": "Exploring while single", "关系发展中": "In a developing relationship", "需要重新沟通": "Needing a new conversation" },
    study: { "稳定准备": "Studying steadily", "进度受阻": "Feeling stuck", "临近重要考试": "Preparing for an important exam" },
    general: { "事情较多": "A lot is happening", "正在调整": "Going through an adjustment", "希望找到方向": "Looking for direction" },
  };
  return translations[category]?.[state] || "the state you selected";
}

function categoryPrompt(category, state) {
  if (category === "career") return { zh: "现在挡路的具体是资源、优先级，还是需要等别人回应？", en: "Is the main obstacle a lack of resources, unclear priorities, or waiting on someone else?" };
  if (category === "love" && state === "单身探索") return { zh: "你真正想靠近的关系是什么样，哪些感受和边界对你很重要？", en: "What kind of connection do you want, and which feelings or boundaries matter most to you?" };
  if (category === "love") return { zh: "先确认自己的感受和边界，再看双方有没有把话说开。", en: "Start with your own feelings and boundaries, then notice whether both people are speaking openly." };
  if (category === "study") return { zh: "最影响进度的是哪一个知识点或习惯，而不是笼统地怪自己不够努力？", en: "Which topic or habit is actually slowing your progress, instead of blaming yourself in general?" };
  return { zh: "先挑一件你能影响的事，再把暂时改变不了的部分放到一边。", en: "Choose one thing you can influence, and set aside what you cannot change for now." };
}

function cardTheme(card) {
  if (!card) return { zh: "眼下的生活", en: "your present circumstances" };
  if (card.type === "major") return { zh: "重要选择或生活变化", en: "a major transition or choice" };
  const themes = {
    "圣杯": ["感情和人与人的相处", "emotions and relationships"],
    "宝剑": ["想法和说话方式", "thoughts, communication, and decisions"],
    "权杖": ["行动和动力", "action, motivation, and momentum"],
    "星币": ["钱、时间和生活安排", "practical resources, time, and stability"],
  };
  const theme = themes[card.suit] || ["眼下的生活重心", "your current priorities"];
  return { zh: theme[0], en: theme[1] };
}

function buildCardSection(category, state, card, index, cfg) {
  const label = cfg.labels[index] || `牌位 ${index + 1}`;
  const meaning = card.reversed ? card.revZh : card.upZh;
  const plainMeaning = makePlain(meaning, category, index, card);
  const positionLead = positionFirstLine(category, state, index);
  return {
    title: label,
    titleEn: cfg.labelsEn[index] || `Position ${index + 1}`,
    body: `${positionLead}${plainMeaning}`,
    bodyEn: `${cfg.positionReadingsEn[index]} You drew ${card.nameEn} ${card.reversed ? "reversed" : "upright"}. ${card.reversed ? card.rev : card.up}`,
  };
}

function positionFirstLine(category, state, index) {
  if (category === "love") {
    const lines = [
      "如果这段关系最近一直牵动着你，这张牌想陪你回到真实的相处里，看看彼此说过的话和做过的事。",
      "一直惦记着关系里的事，确实挺耗心力的。这张牌把注意力轻轻放回你自己：你希望被怎样对待？",
      "有些话放在心里久了，会让人很累。这张牌说的是表达和回应，也许可以从一次具体的对话想起。",
      "如果你已经想了很多，暂时不用逼自己把所有问题一次解决。这张牌先陪你看看，什么对你最重要。",
    ];
    return lines[index] || "先从你最近真实的感受和经历看起。";
  }
  if (category === "career") {
    const lines = ["工作如果最近让你有点喘不过气，先别急着怪自己。这张牌先陪你看看眼下的处境。", "进展不如预期，心里难免着急。卡住你的也许是时间、人手，或还没找到合适的开头。", "眼前的事很多时，不必一下全扛起来。这张牌提醒你，可以先从一件能推进的小事开始。"];
    return lines[index] || "从最近一件具体的工作小事看起。";
  }
  if (category === "study") {
    const lines = ["学得不顺时，很容易怀疑自己是不是不够努力。这张牌先陪你看看现在的基础和节奏。", "如果进度停住了，也许不是整门都不会，而是某个知识点或习惯让你反复卡住。", "计划不用一下全改。这张牌更像是在提醒你，先选一个这周做得到的小目标。"];
    return lines[index] || "从最近一次学习的实际情况看起。";
  }
  const lines = ["最近如果有点乱，不代表你做得不好。这张牌先陪你看看这阵子真实发生的事。", "有些影响可能一直都在，只是忙起来时，很容易顾不上它。", "眼前的事不必一口气全处理完，可以先从一件能动手的开始。", "暂时改不了的部分，先放一放也没关系。", "想到以后时，不必马上把计划想完整。这张牌邀请你留意，什么对你最重要。"];
  return lines[index] || "从最近发生的一件小事看起。";
}

function makePlain(text, category, index, card) {
  if (category === "love" && index === 1 && card.suit === "权杖") {
    return card.reversed
      ? "你很在意这段关系有没有往前走，可现在的进度让你有点拿不准。先允许自己有这样的期待，再慢慢看看你们想要的方向是不是接近。"
      : "你对这段关系是有期待的，也许已经开始想象之后的样子。可以留一点时间听听彼此怎么想，不必一个人把未来都想完。";
  }
  if (category === "love" && index === 2 && card.suit === "权杖" && card.reversed) {
    return "等不到回应的时候，心里容易悬着，也会忍不住猜是不是自己哪里做错了。与其一个人反复猜，不妨把你需要的回应轻轻说出来。";
  }
  const replacements = [
    [/新的开始、好奇心与尝试意愿正在出现。先允许自己探索，再用清醒的判断照顾好边界。/g, "你可能正对新的事物感到好奇，也愿意试试看。可以带着这份探索的心情往前走，同时给自己留一点保护和余地。"],
    [/冲动或分心可能让准备不足的问题浮现。暂停一下，确认风险与现实条件后再出发。/g, "冲动或分心，可能让准备还不够的问题冒出来。给自己一点时间，看看眼前的风险和条件，再决定什么时候出发。"],
    [/信息不完整或想法混乱时，不必急着下结论。区分已知事实与自己的猜测。/g, "信息还不完整、想法也有些乱时，不用急着下结论。把已经知道的事和心里的猜测分开看，可能会更踏实。"],
    [/检查哪些边界需要调整，哪些责任需要承担。/g, "也许可以慢慢想想，哪些边界需要调整，哪些责任需要自己接过来。"],
    [/重新审视哪些观念是自己认同的。/g, "也可以想想，哪些观念是你真正认同的。"],
    [/明确方向，同时给不同需求留出协调空间。/g, "方向清楚一些之后，也给彼此不同的需要留点协调的空间。"],
    [/整理证据和长期影响，再做出清楚的选择。/g, "先把相关事实和长远影响理一理，等心里更有数时再做选择。"],
    [/补齐事实，检查自己是否采用了同一标准。/g, "把还缺的信息补上，也留意自己衡量这件事的标准是否一致。"],
    [/重新调整投入和照顾自己的比例。/g, "也许可以重新看看，付出和照顾自己之间怎样安排会更舒服。"],
    [/温和而持续的勇气比压制更有力量。用耐心面对难题，也允许自己表达真实感受。/g, "不必靠压住情绪来证明自己坚强。带着耐心面对难题，也给真实感受留个位置。"],
    [/抓住可控部分，保持调整空间。/g, "先顾好自己能做的部分，也给之后的变化留些余地。"],
    [/把规则讲明白，再稳步推进。/g, "把彼此的规则和责任说清楚，事情会更容易一步步往前走。"],
    [/先从一处微调开始。/g, "可以先从一处小调整开始。"],
    [/已有努力开始延伸到更远的机会/g, "你之前做的事，可能正在带来新的机会"],
    [/过渡过程可能拖延，或旧问题仍随行/g, "你也许已经很想翻过这一页，只是之前的事还会时不时回来影响你"],
    [/对认可的期待或比较心理可能影响判断/g, "你可能很在意别人怎么看，也容易拿自己和别人比"],
    [/明确下一步和可依靠的支持，避免独自硬撑/g, "想想接下来能做什么，也看看有没有人能帮你，不必一个人扛"],
    [/保持观察，同时为长期目标安排实际资源/g, "先看看机会是否靠谱，再想想自己愿意投入多少时间和精力"],
    [/回看自己的进步，并确认成果是否建立在可持续的努力上/g, "别只看别人有没有夸你，也看看自己实际做到了什么"],
    [/平等、互相回应的连接值得发展/g, "这段关系有继续发展的空间，彼此的心意和行动都需要被看见"],
    [/坦诚表达需求，观察双方是否都愿意投入/g, "说说你期待怎样相处，也给对方机会表达他的想法"],
    [/清晰、活力与共享成果成为焦点/g, "最近可能会有些进展，也适合和重要的人分享好消息"],
    [/对认可的期待或比较心理可能影响判断/g, "你可能很在意别人怎么看，也容易拿自己和别人比"],
    [/失衡或沟通不畅/g, "一方说得多、另一方回应少，或者有些话一直没说开"],
    [/责任分配/g, "事情该由谁来做"], [/关系中的回应可能/g, "你们给彼此的回应可能"],
    [/价值观/g, "各自在意的事"],
    [/价值观/g, "你真正在意的事"], [/现实承载力/g, "实际能做到多少"],
    [/调整投入和照顾自己的比例/g, "别只顾着付出，也留些力气给自己"], [/建立稳定成果/g, "把事情稳稳做好"],
    [/稳步推进/g, "一步步做下去"], [/重新对齐目标与方法/g, "看看目标和做法是不是还合适"],
    [/精力透支/g, "累过头"], [/信息不完整/g, "还没弄清楚情况"], [/过度承诺/g, "答应了太多"],
    [/内在的时间差/g, "两个人想要的进度不一样"], [/真实需要/g, "自己真正想要的"],
    [/实际条件/g, "手头的时间和能力"], [/长期投入/g, "持续花时间去做"], [/优先级/g, "先后顺序"],
    [/情绪/g, "感受"], [/沟通/g, "把话说清楚"],
  ];
  return replacements.reduce((result, [pattern, replacement]) => result.replace(pattern, replacement), String(text));
}

function buildPatternSection(cards) {
  const suits = cards.filter(card => card.type === "minor").map(card => card.suit);
  const repeatedSuit = ["圣杯", "宝剑", "权杖", "星币"].find(suit => suits.filter(item => item === suit).length >= 2);
  const reversedCount = cards.filter(card => card.reversed).length;
  const theme = repeatedSuit ? cardTheme({ type: "minor", suit: repeatedSuit }) : null;
  const suitEn = { "圣杯": "Cups", "宝剑": "Swords", "权杖": "Wands", "星币": "Pentacles" };
  const pattern = repeatedSuit
    ? `这组里有 ${suits.filter(suit => suit === repeatedSuit).length} 张${repeatedSuit}牌，${theme.zh}这个主题在几个位置里都出现了。也许你最近确实常被它牵动。`
    : `这几张牌谈到的事情不完全一样，像是从不同角度照着你眼下的处境。暂时不用急着把它们拼成一个结论。`;
  const pacing = reversedCount > 0
    ? `其中有 ${reversedCount} 张逆位，像是有些事还在调整，也可能已经占了你不少心力。不用急着一次理顺，先照顾最让你挂心的那一处就好。`
    : "这些牌都是正位，不过不代表事情一定会顺利。它们更像在提醒你，眼下有些条件可以试着用起来，按自己的节奏往前走就好。";
  const patternEn = repeatedSuit
    ? `There are ${suits.filter(suit => suit === repeatedSuit).length} ${suitEn[repeatedSuit]} cards, so ${theme.en} is a recurring emphasis. Notice this area, then compare how each position changes its meaning.`
    : "The cards point to different parts of life. Their order and the way one position leads into the next matter more than judging any single card as simply good or bad.";
  const pacingEn = reversedCount > 0
    ? `${reversedCount} reversed card${reversedCount > 1 ? "s" : ""} add a note of something still being processed or adjusted. That does not mean failure; it may help to notice what is not ready yet.`
    : "All upright cards do not guarantee an easy outcome; they can be a reminder to make use of the options already available.";
  return {
    title: "牌与牌之间",
    titleEn: "How the cards connect",
    body: `${pattern}${pacing}`,
    bodyEn: `${patternEn} ${pacingEn}`,
  };
}

function buildAdviceSection(category, state) {
  let advice = [...(ADVICES[category] || ADVICES.general).slice(0, 2)];
  if (category === "love" && state === "单身探索") {
    advice = [
      ["和人接触时，留意自己是放松、好奇，还是一直在迎合；这比急着判断有没有结果更有用。", "When meeting someone, notice whether you feel at ease, curious, or pressured to please. That matters more than rushing to predict an outcome."],
      ["写下你在关系里最看重的两件事，之后用真实相处去核对，而不是只靠想象补全。", "Write down the two things that matter most to you in a relationship, then compare them with real interactions instead of filling gaps with assumptions."],
    ];
  }
  const grounded = {
    career: [["可以挑一件具体的工作，把自己能决定的、需要别人配合的和暂时改变不了的分开看。先从自己能做的最小一步开始。", "Choose one work situation and separate what you can decide, what needs someone else's help, and what is outside your control. Start with the smallest step you can take."], ["如果需要沟通，不妨把请求说得具体一点：希望谁在什么时候提供什么信息或支持。", "If you need to talk something through, make the request specific: who could provide what information or support, and by when?"]],
    love: [["可以回想最近一次让你舒服或不舒服的相处，看看当时发生了什么、自己需要什么。先从事实说起，不急着替对方下结论。", "Think of a recent interaction that felt good or difficult. Note what happened and what you needed, without rushing to decide what the other person meant."], ["如果你想谈一谈，可以只聊一件最在意的事。说说自己的感受和期待，也给对方留出回应的空间。", "If you choose to talk, focus on one thing that matters most. Share how you feel and what you hope for, while leaving room for their response."]],
    study: [["可以拿最近一道做错或拖延的题，看看自己具体卡在哪一步。今天只补这一处，不用把它变成‘我就是学不好’。", "Pick a recent question you got wrong or put off, and find the exact step where you got stuck. Work on that part today without turning it into ‘I'm bad at this.’"], ["接下来一周，不妨试一个小目标，比如完成几道题或讲清一个知识点，再看看这个节奏适不适合你。", "Set one small goal for the coming week, such as finishing a few problems or explaining one topic from memory, then adjust based on how it goes."]],
    general: [["可以把最挂心的事分成‘今天能做的’和‘还需要时间或别人回应的’两部分，先从前一部分挑一件小事。", "Split what's weighing on you into what you can do today and what needs time or someone else's response. Start with one small step from the first list."], ["给自己留个回头看的时间，比如几天后再看看进展。现在不用逼自己一次想出所有答案。", "Set a time to check in again, perhaps in a few days. You do not have to figure everything out right now."]],
  };
  return {
    title: "接下来可以试试",
    titleEn: "A couple of next steps",
    body: (grounded[category] || advice).map(item => item[0]),
    bodyEn: (grounded[category] || advice).map(item => item[1]),
  };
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
  return `<div class="result-header"><div class="result-meta"><span class="result-tag">${escapeHtml(data.spreadTitle)} · ${escapeHtml(data.spreadTitleEn)} · ${cards.length} 张牌</span><span class="result-time">${timeStr}</span></div><div class="result-question">你的问题：${escapeHtml(question)}</div><div class="result-question-en" lang="en">Your question</div><div class="result-state">你选择的状态：${escapeHtml(state)}</div></div><div class="result-cards">${cardsHtml}</div>${sectionsHtml}<div class="result-actions"><button class="btn-ghost" id="btnRetry">再占一次 / Draw again</button><button class="btn-primary" id="btnSave">保存记录 / Save reading</button></div><div class="result-footer">这是一种象征性的自我观察，不是确定预言。<br>Tarot offers symbolic reflection, not a certain prediction.<br>选择与行动仍由你决定。 / Your choices and actions remain your own.</div>`;
}

function renderResultCard(card, index, cfg) {
  const position = `${cfg.labels[index] || `牌位 ${index + 1}`} / ${cfg.labelsEn[index] || `Position ${index + 1}`}`;
  const positionText = card.reversed ? "逆位 / Reversed" : "正位 / Upright";
  return `<div class="result-card"><div class="thumb ${card.reversed ? 'reversed' : ''}"><img src="${escapeHtml(card.image)}" alt="${escapeHtml(card.name)} / ${escapeHtml(card.nameEn)}" loading="lazy"><span class="badge">${escapeHtml(position)}</span></div><div class="name">${escapeHtml(card.name)}<small lang="en">${escapeHtml(card.nameEn)}</small></div><div class="pos ${card.reversed ? 'rev' : ''}">${positionText}</div></div>`;
}

function renderResultSection(section) {
  const heading = `<h3>${escapeHtml(section.title)}<small lang="en">${escapeHtml(section.titleEn)}</small></h3>`;
  if (Array.isArray(section.body)) {
    const english = `<ul lang="en">${section.bodyEn.map(item => `<li>${escapeHtml(item)}</li>`).join('')}</ul>`;
    const sectionClass = section.kind === "overview" ? "result-section result-overview" : "result-section";
    return `<div class="${sectionClass}">${heading}<ul>${section.body.map(item => `<li>${escapeHtml(item)}</li>`).join('')}</ul>${renderEnglishDetails("英文对照 / English version", english, true)}</div>`;
  }
  const sectionClass = section.kind === "overview" ? "result-section result-overview" : "result-section";
  return `<div class="${sectionClass}">${heading}<p>${escapeHtml(section.body)}</p>${renderEnglishDetails("英文对照 / English version", `<p>${escapeHtml(section.bodyEn)}</p>`, true)}</div>`;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
}
