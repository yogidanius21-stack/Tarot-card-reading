const TAROT_CARDS = [
  {
    "id": "ar00",
    "name": "愚人",
    "nameEn": "The Fool",
    "type": "major",
    "number": 0,
    "suit": null,
    "suitEn": null,
    "element": null,
    "image": "https://archive.org/download/rider-waite-small-jpeg/major_arcana_fool.jpeg",
    "up": "Folly, mania, extravagance, intoxication, delirium, frenzy, bewrayment.",
    "rev": "Negligence, absence, distribution, carelessness, apathy, nullity, vanity."
  },
  {
    "id": "ar01",
    "name": "魔术师",
    "nameEn": "The Magician",
    "type": "major",
    "number": 1,
    "suit": null,
    "suitEn": null,
    "element": null,
    "image": "https://archive.org/download/rider-waite-small-jpeg/major_arcana_magician.jpeg",
    "up": "Skill, diplomacy, address, subtlety; sickness, pain, loss, disaster, snares of enemies; self-confidence, will; the Querent, if male.",
    "rev": "Physician, Magus, mental disease, disgrace, disquiet."
  },
  {
    "id": "ar02",
    "name": "女祭司",
    "nameEn": "Priestess",
    "type": "major",
    "number": 2,
    "suit": null,
    "suitEn": null,
    "element": null,
    "image": "https://archive.org/download/rider-waite-small-jpeg/major_arcana_priestess.jpeg",
    "up": "Secrets, mystery, the future as yet unrevealed; the woman who interests the Querent, if male; the Querent herself, if female; silence, tenacity; mystery, wisdom, science.",
    "rev": "Passion, moral or physical ardour, conceit, surface knowledge."
  },
  {
    "id": "ar03",
    "name": "女皇",
    "nameEn": "The Empress",
    "type": "major",
    "number": 3,
    "suit": null,
    "suitEn": null,
    "element": null,
    "image": "https://archive.org/download/rider-waite-small-jpeg/major_arcana_empress.jpeg",
    "up": "Fruitfulness, action, initiative, length of days; the unknown, clandestine; also difficulty, doubt, ignorance.",
    "rev": "Light, truth, the unravelling of involved matters, public rejoicings; according to another reading, vacillation."
  },
  {
    "id": "ar04",
    "name": "皇帝",
    "nameEn": "The Emperor",
    "type": "major",
    "number": 4,
    "suit": null,
    "suitEn": null,
    "element": null,
    "image": "https://archive.org/download/rider-waite-small-jpeg/major_arcana_emperor.jpeg",
    "up": "Stability, power, protection, realization; a great person; aid, reason, conviction; also authority and will.",
    "rev": "Benevolence, compassion, credit; also confusion to enemies, obstruction, immaturity."
  },
  {
    "id": "ar05",
    "name": "教皇",
    "nameEn": "The Hierophant",
    "type": "major",
    "number": 5,
    "suit": null,
    "suitEn": null,
    "element": null,
    "image": "https://archive.org/download/rider-waite-small-jpeg/major_arcana_hierophant.jpeg",
    "up": "Marriage, alliance, captivity, servitude; by another account, mercy and goodness; inspiration; the man to whom the Querent has recourse.",
    "rev": "Society, good understanding, concord, overkindness, weakness."
  },
  {
    "id": "ar06",
    "name": "恋人",
    "nameEn": "The Lovers",
    "type": "major",
    "number": 6,
    "suit": null,
    "suitEn": null,
    "element": null,
    "image": "https://archive.org/download/rider-waite-small-jpeg/major_arcana_lovers.jpeg",
    "up": "Attraction, love, beauty, trials overcome.",
    "rev": "Failure, foolish designs. Another account speaks of marriage frustrated and contrarieties of all kinds."
  },
  {
    "id": "ar07",
    "name": "战车",
    "nameEn": "The Chariot",
    "type": "major",
    "number": 7,
    "suit": null,
    "suitEn": null,
    "element": null,
    "image": "https://archive.org/download/rider-waite-small-jpeg/major_arcana_chariot.jpeg",
    "up": "Succour, providence also war, triumph, presumption, vengeance, trouble.",
    "rev": "Riot, quarrel, dispute, litigation, defeat."
  },
  {
    "id": "ar08",
    "name": "力量",
    "nameEn": "The Strength",
    "type": "major",
    "number": 8,
    "suit": null,
    "suitEn": null,
    "element": null,
    "image": "https://archive.org/download/rider-waite-small-jpeg/major_arcana_strength.jpeg",
    "up": "Power, energy, action, courage, magnanimity; also complete success and honours.",
    "rev": "Despotism, abuse of power, weakness, discord, sometimes even disgrace."
  },
  {
    "id": "ar09",
    "name": "隐士",
    "nameEn": "The Hermit",
    "type": "major",
    "number": 9,
    "suit": null,
    "suitEn": null,
    "element": null,
    "image": "https://archive.org/download/rider-waite-small-jpeg/major_arcana_hermit.jpeg",
    "up": "Prudence, circumspection; also and especially treason, dissimulation, roguery, corruption.",
    "rev": "Concealment, disguise, policy, fear, unreasoned caution."
  },
  {
    "id": "ar10",
    "name": "命运之轮",
    "nameEn": "Fortune",
    "type": "major",
    "number": 10,
    "suit": null,
    "suitEn": null,
    "element": null,
    "image": "https://archive.org/download/rider-waite-small-jpeg/major_arcana_fortune.jpeg",
    "up": "Destiny, fortune, success, elevation, luck, felicity.",
    "rev": "Increase, abundance, superfluity."
  },
  {
    "id": "ar11",
    "name": "正义",
    "nameEn": "The Justice",
    "type": "major",
    "number": 11,
    "suit": null,
    "suitEn": null,
    "element": null,
    "image": "https://archive.org/download/rider-waite-small-jpeg/major_arcana_justice.jpeg",
    "up": "Equity, rightness, probity, executive; triumph of the deserving side in law.",
    "rev": "Law in all its departments, legal complications, bigotry, bias, excessive severity."
  },
  {
    "id": "ar12",
    "name": "倒吊人",
    "nameEn": "Hanged",
    "type": "major",
    "number": 12,
    "suit": null,
    "suitEn": null,
    "element": null,
    "image": "https://archive.org/download/rider-waite-small-jpeg/major_arcana_hanged.jpeg",
    "up": "Wisdom, circumspection, discernment, trials, sacrifice, intuition, divination, prophecy.",
    "rev": "Selfishness, the crowd, body politic."
  },
  {
    "id": "ar13",
    "name": "死神",
    "nameEn": "The Death",
    "type": "major",
    "number": 13,
    "suit": null,
    "suitEn": null,
    "element": null,
    "image": "https://archive.org/download/rider-waite-small-jpeg/major_arcana_death.jpeg",
    "up": "End, mortality, destruction, corruption; also, for a man, the loss of a benefactor; for a woman, many contrarieties; for a maid, failure of marriage projects.",
    "rev": "Inertia, sleep, lethargy, petrifaction, somnambulism; hope destroyed."
  },
  {
    "id": "ar14",
    "name": "节制",
    "nameEn": "The Temperance",
    "type": "major",
    "number": 14,
    "suit": null,
    "suitEn": null,
    "element": null,
    "image": "https://archive.org/download/rider-waite-small-jpeg/major_arcana_temperance.jpeg",
    "up": "Economy, moderation, frugality, management, accommodation.",
    "rev": "Things connected with churches, religions, sects, the priesthood, sometimes even the priest who will marry the Querent; also disunion, unfortunate combinations, competing interests."
  },
  {
    "id": "ar15",
    "name": "恶魔",
    "nameEn": "The Devil",
    "type": "major",
    "number": 15,
    "suit": null,
    "suitEn": null,
    "element": null,
    "image": "https://archive.org/download/rider-waite-small-jpeg/major_arcana_devil.jpeg",
    "up": "Ravage, violence, vehemence, extraordinary efforts, force, fatality; that which is predestined but is not for this reason evil.",
    "rev": "Evil fatality, weakness, pettiness, blindness."
  },
  {
    "id": "ar16",
    "name": "高塔",
    "nameEn": "The Tower",
    "type": "major",
    "number": 16,
    "suit": null,
    "suitEn": null,
    "element": null,
    "image": "https://archive.org/download/rider-waite-small-jpeg/major_arcana_tower.jpeg",
    "up": "Misery, distress, indigence, adversity, calamity, disgrace, deception, ruin. It is a card in particular of unforeseen catastrophe.",
    "rev": "According to one account, the same in a lesser degree; also oppression, imprisonment, tyranny."
  },
  {
    "id": "ar17",
    "name": "星星",
    "nameEn": "The Star",
    "type": "major",
    "number": 17,
    "suit": null,
    "suitEn": null,
    "element": null,
    "image": "https://archive.org/download/rider-waite-small-jpeg/major_arcana_star.jpeg",
    "up": "Loss, theft, privation, abandonment; another reading says-hope and bright prospects.",
    "rev": "Arrogance, haughtiness, impotence."
  },
  {
    "id": "ar18",
    "name": "月亮",
    "nameEn": "The Moon",
    "type": "major",
    "number": 18,
    "suit": null,
    "suitEn": null,
    "element": null,
    "image": "https://archive.org/download/rider-waite-small-jpeg/major_arcana_moon.jpeg",
    "up": "Hidden enemies, danger, calumny, darkness, terror, deception, occult forces, error.",
    "rev": "Instability, inconstancy, silence, lesser degrees of deception and error."
  },
  {
    "id": "ar19",
    "name": "太阳",
    "nameEn": "The Sun",
    "type": "major",
    "number": 19,
    "suit": null,
    "suitEn": null,
    "element": null,
    "image": "https://archive.org/download/rider-waite-small-jpeg/major_arcana_sun.jpeg",
    "up": "Material happiness, fortunate marriage, contentment.",
    "rev": "The same in a lesser sense."
  },
  {
    "id": "ar20",
    "name": "审判",
    "nameEn": "The Judgement",
    "type": "major",
    "number": 20,
    "suit": null,
    "suitEn": null,
    "element": null,
    "image": "https://archive.org/download/rider-waite-small-jpeg/major_arcana_judgement.jpeg",
    "up": "Change of position, renewal, outcome. Another account specifies total loss through lawsuit.",
    "rev": "Weakness, pusillanimity, simplicity; also deliberation, decision, sentence."
  },
  {
    "id": "ar21",
    "name": "世界",
    "nameEn": "The World",
    "type": "major",
    "number": 21,
    "suit": null,
    "suitEn": null,
    "element": null,
    "image": "https://archive.org/download/rider-waite-small-jpeg/major_arcana_world.jpeg",
    "up": "Assured success, recompense, voyage, route, emigration, flight, change of place.",
    "rev": "Inertia, fixity, stagnation, permanence."
  },
  {
    "id": "waac",
    "name": "权杖一",
    "nameEn": "Ace of Wands",
    "type": "minor",
    "number": 1,
    "suit": "权杖",
    "suitEn": "Wands",
    "element": "火",
    "image": "https://archive.org/download/rider-waite-small-jpeg/minor_arcana_wands_ace.jpeg",
    "up": "Creation, invention, enterprise, the powers which result in these; principle, beginning, source; birth, family, origin, and in a sense the virility which is behind them; the starting point of enterprises; according to another account, money, fortune, inheritance.",
    "rev": "Fall, decadence, ruin, perdition, to perish; also a certain clouded joy."
  },
  {
    "id": "wa02",
    "name": "权杖二",
    "nameEn": "Two of Wands",
    "type": "minor",
    "number": 2,
    "suit": "权杖",
    "suitEn": "Wands",
    "element": "火",
    "image": "https://archive.org/download/rider-waite-small-jpeg/minor_arcana_wands_2.jpeg",
    "up": "Between the alternative readings there is no marriage possible; on the one hand, riches, fortune, magnificence; on the other, physical suffering, disease, chagrin, sadness, mortification.",
    "rev": "Surprise, wonder, enchantment, emotion, trouble, fear."
  },
  {
    "id": "wa03",
    "name": "权杖三",
    "nameEn": "Three of Wands",
    "type": "minor",
    "number": 3,
    "suit": "权杖",
    "suitEn": "Wands",
    "element": "火",
    "image": "https://archive.org/download/rider-waite-small-jpeg/minor_arcana_wands_3.jpeg",
    "up": "Established strength, enterprise, effort, trade, commerce, discovery; able co-operation in business, as if the successful merchant prince were looking from his side towards yours with a view to help you.",
    "rev": "The end of troubles, suspension or cessation of adversity, toil and disappointment."
  },
  {
    "id": "wa04",
    "name": "权杖四",
    "nameEn": "Four of Wands",
    "type": "minor",
    "number": 4,
    "suit": "权杖",
    "suitEn": "Wands",
    "element": "火",
    "image": "https://archive.org/download/rider-waite-small-jpeg/minor_arcana_wands_4.jpeg",
    "up": "Country life, haven of refuge, a species of domestic harvest-home, repose, concord, harmony, prosperity, peace, and the perfected work of these.",
    "rev": "The meaning remains unaltered; it is prosperity, increase, felicity, beauty, embellishment."
  },
  {
    "id": "wa05",
    "name": "权杖五",
    "nameEn": "Five of Wands",
    "type": "minor",
    "number": 5,
    "suit": "权杖",
    "suitEn": "Wands",
    "element": "火",
    "image": "https://archive.org/download/rider-waite-small-jpeg/minor_arcana_wands_5.jpeg",
    "up": "Imitation, as, for example, sham fight, but also the strenuous competition and struggle of the search after riches and fortune; connects with the battle of life. Some attributions say it is a card of gold, gain, opulence.",
    "rev": "Litigation, disputes, trickery, contradiction."
  },
  {
    "id": "wa06",
    "name": "权杖六",
    "nameEn": "Six of Wands",
    "type": "minor",
    "number": 6,
    "suit": "权杖",
    "suitEn": "Wands",
    "element": "火",
    "image": "https://archive.org/download/rider-waite-small-jpeg/minor_arcana_wands_6.jpeg",
    "up": "On the surface, a victor triumphing, but also great news, such as might be carried in state by the King's courier; expectation crowned with its own desire, the crown of hope.",
    "rev": "Apprehension, fear, as of a victorious enemy at the gate; treachery, disloyalty; also indefinite delay."
  },
  {
    "id": "wa07",
    "name": "权杖七",
    "nameEn": "Seven of Wands",
    "type": "minor",
    "number": 7,
    "suit": "权杖",
    "suitEn": "Wands",
    "element": "火",
    "image": "https://archive.org/download/rider-waite-small-jpeg/minor_arcana_wands_7.jpeg",
    "up": "A card of valour—six are attacking one who has the vantage position. On the intellectual plane: discussion, wordy strife; in business: negotiations, war of trade, barter, competition. Also a card of success.",
    "rev": "Perplexity, embarrassments, anxiety; a caution against indecision."
  },
  {
    "id": "wa08",
    "name": "权杖八",
    "nameEn": "Eight of Wands",
    "type": "minor",
    "number": 8,
    "suit": "权杖",
    "suitEn": "Wands",
    "element": "火",
    "image": "https://archive.org/download/rider-waite-small-jpeg/minor_arcana_wands_8.jpeg",
    "up": "Activity in undertakings, the path of such activity, swiftness, as that of an express messenger; great haste, great hope, speed towards an end which promises assured felicity; the arrows of love.",
    "rev": "Arrows of jealousy, internal dispute, stingings of conscience, quarrels; domestic disputes for persons who are married."
  },
  {
    "id": "wa09",
    "name": "权杖九",
    "nameEn": "Nine of Wands",
    "type": "minor",
    "number": 9,
    "suit": "权杖",
    "suitEn": "Wands",
    "element": "火",
    "image": "https://archive.org/download/rider-waite-small-jpeg/minor_arcana_wands_9.jpeg",
    "up": "Strength in opposition. If attacked, the person will meet an onslaught boldly; may prove a formidable antagonist. Adjuncts: delay, suspension, adjournment.",
    "rev": "Obstacles, adversity, calamity."
  },
  {
    "id": "wa10",
    "name": "权杖十",
    "nameEn": "Ten of Wands",
    "type": "minor",
    "number": 10,
    "suit": "权杖",
    "suitEn": "Wands",
    "element": "火",
    "image": "https://archive.org/download/rider-waite-small-jpeg/minor_arcana_wands_10.jpeg",
    "up": "Chief meaning is oppression simply, but it is also fortune, gain, any kind of success, and then the oppression of these things. Also false-seeming, disguise, perfidy.",
    "rev": "Contrarieties, difficulties, intrigues, and their analogies."
  },
  {
    "id": "wapa",
    "name": "权杖侍从",
    "nameEn": "Page of Wands",
    "type": "minor",
    "number": 11,
    "suit": "权杖",
    "suitEn": "Wands",
    "element": "火",
    "image": "https://archive.org/download/rider-waite-small-jpeg/minor_arcana_wands_page.jpeg",
    "up": "Dark young man, faithful, a lover, an envoy, a postman. Beside a man, he will bear favourable testimony concerning him. A dangerous rival, if followed by the Page of Cups. Has the chief qualities of his suit. He may signify family intelligence.",
    "rev": "Anecdotes, announcements, evil news; also indecision and the instability which accompanies it."
  },
  {
    "id": "wakn",
    "name": "权杖骑士",
    "nameEn": "Knight of Wands",
    "type": "minor",
    "number": 12,
    "suit": "权杖",
    "suitEn": "Wands",
    "element": "火",
    "image": "https://archive.org/download/rider-waite-small-jpeg/minor_arcana_wands_knight.jpeg",
    "up": "Departure, absence, flight, emigration. A dark young man, friendly. Change of residence.",
    "rev": "Rupture, division, interruption, discord."
  },
  {
    "id": "waqu",
    "name": "权杖王后",
    "nameEn": "Queen of Wands",
    "type": "minor",
    "number": 13,
    "suit": "权杖",
    "suitEn": "Wands",
    "element": "火",
    "image": "https://archive.org/download/rider-waite-small-jpeg/minor_arcana_wands_queen.jpeg",
    "up": "A dark woman, countrywoman, friendly, chaste, loving, honourable. If the card beside her signifies a man, she is well disposed towards him; if a woman, she is interested in the Querent. Also, love of money, or a certain success in business.",
    "rev": "Good, economical, obliging, serviceable; also opposition, jealousy, even deceit and infidelity."
  },
  {
    "id": "waki",
    "name": "权杖国王",
    "nameEn": "King of Wands",
    "type": "minor",
    "number": 14,
    "suit": "权杖",
    "suitEn": "Wands",
    "element": "火",
    "image": "https://archive.org/download/rider-waite-small-jpeg/minor_arcana_wands_king.jpeg",
    "up": "Dark man, friendly, countryman, generally married, honest and conscientious. The card always signifies honesty, and may mean news concerning an unexpected heritage.",
    "rev": "Good, but severe; austere, yet tolerant."
  },
  {
    "id": "cuac",
    "name": "圣杯一",
    "nameEn": "Ace of Cups",
    "type": "minor",
    "number": 1,
    "suit": "圣杯",
    "suitEn": "Cups",
    "element": "水",
    "image": "https://archive.org/download/rider-waite-small-jpeg/minor_arcana_cups_ace.jpeg",
    "up": "House of the true heart, joy, content, abode, nourishment, abundance, fertility; Holy Table, felicity hereof.",
    "rev": "House of the false heart, mutation, instability, revolution."
  },
  {
    "id": "cu02",
    "name": "圣杯二",
    "nameEn": "Two of Cups",
    "type": "minor",
    "number": 2,
    "suit": "圣杯",
    "suitEn": "Cups",
    "element": "水",
    "image": "https://archive.org/download/rider-waite-small-jpeg/minor_arcana_cups_2.jpeg",
    "up": "Love, passion, friendship, affinity, union, concord, sympathy, the interrelation of the sexes; that desire which is not in Nature, but by which Nature is sanctified.",
    "rev": "Lust, cupidity, jealousy, wish, desire; may also give that desire which is not in nature, but by which nature is sanctified."
  },
  {
    "id": "cu03",
    "name": "圣杯三",
    "nameEn": "Three of Cups",
    "type": "minor",
    "number": 3,
    "suit": "圣杯",
    "suitEn": "Cups",
    "element": "水",
    "image": "https://archive.org/download/rider-waite-small-jpeg/minor_arcana_cups_3.jpeg",
    "up": "The conclusion of any matter in plenty, perfection and merriment; happy issue, victory, fulfilment, solace, healing.",
    "rev": "Expedition, dispatch, achievement, end; also the side of excess in physical enjoyment, and the pleasures of the senses."
  },
  {
    "id": "cu04",
    "name": "圣杯四",
    "nameEn": "Four of Cups",
    "type": "minor",
    "number": 4,
    "suit": "圣杯",
    "suitEn": "Cups",
    "element": "水",
    "image": "https://archive.org/download/rider-waite-small-jpeg/minor_arcana_cups_4.jpeg",
    "up": "Weariness, disgust, aversion, imaginary vexations, as if the wine of this world had caused satiety only; another wine, as if a fairy gift, is now offered the wastrel, but he sees no consolation therein. Also a card of blended pleasure.",
    "rev": "Novelty, presage, new instruction, new relations."
  },
  {
    "id": "cu05",
    "name": "圣杯五",
    "nameEn": "Five of Cups",
    "type": "minor",
    "number": 5,
    "suit": "圣杯",
    "suitEn": "Cups",
    "element": "水",
    "image": "https://archive.org/download/rider-waite-small-jpeg/minor_arcana_cups_5.jpeg",
    "up": "A card of loss, but something remains over; three have been taken, but two are left; a card of inheritance, patrimony, transmission, but not corresponding to expectations; with some interpreters, a card of marriage, but not without bitterness or frustration.",
    "rev": "News, alliances, affinity, consanguinity, ancestry, return, false projects."
  },
  {
    "id": "cu06",
    "name": "圣杯六",
    "nameEn": "Six of Cups",
    "type": "minor",
    "number": 6,
    "suit": "圣杯",
    "suitEn": "Cups",
    "element": "水",
    "image": "https://archive.org/download/rider-waite-small-jpeg/minor_arcana_cups_6.jpeg",
    "up": "A card of the past and of memories, looking back—as on childhood; happiness, enjoyment, but coming rather from the past; things that have vanished. Another reading reverses this, giving new relations, new knowledge, new environment.",
    "rev": "The future, renewal, that which will come to pass presently."
  },
  {
    "id": "cu07",
    "name": "圣杯七",
    "nameEn": "Seven of Cups",
    "type": "minor",
    "number": 7,
    "suit": "圣杯",
    "suitEn": "Cups",
    "element": "水",
    "image": "https://archive.org/download/rider-waite-small-jpeg/minor_arcana_cups_7.jpeg",
    "up": "Fairy favours, images of reflection, sentiment, imagination, things seen in the glass of contemplation; some attainment in these degrees, but nothing permanent or substantial is suggested.",
    "rev": "Desire, will, determination, project."
  },
  {
    "id": "cu08",
    "name": "圣杯八",
    "nameEn": "Eight of Cups",
    "type": "minor",
    "number": 8,
    "suit": "圣杯",
    "suitEn": "Cups",
    "element": "水",
    "image": "https://archive.org/download/rider-waite-small-jpeg/minor_arcana_cups_8.jpeg",
    "up": "The card speaks for itself on the surface, but other readings are entirely antithetical—giving joy, mildness, timidity, honour, modesty. In practice, the card shews the decline of a matter, or that a matter thought important is really of slight consequence.",
    "rev": "Great joy, happiness, feasting."
  },
  {
    "id": "cu09",
    "name": "圣杯九",
    "nameEn": "Nine of Cups",
    "type": "minor",
    "number": 9,
    "suit": "圣杯",
    "suitEn": "Cups",
    "element": "水",
    "image": "https://archive.org/download/rider-waite-small-jpeg/minor_arcana_cups_9.jpeg",
    "up": "Concord, contentment, physical bien-être; also victory, success, advantage; satisfaction for the Querent or person for whom the consultation is made.",
    "rev": "Truth, loyalty, liberty; but the readings vary and include mistakes, imperfections, etc."
  },
  {
    "id": "cu10",
    "name": "圣杯十",
    "nameEn": "Ten of Cups",
    "type": "minor",
    "number": 10,
    "suit": "圣杯",
    "suitEn": "Cups",
    "element": "水",
    "image": "https://archive.org/download/rider-waite-small-jpeg/minor_arcana_cups_10.jpeg",
    "up": "Contentment, repose of the entire heart; the perfection of that state; also perfection of human love and friendship; if with several picture-cards, a person taking charge of the Querent's interests; also the town, village or country inhabited by the Querent.",
    "rev": "Repose of the false heart, indignation, violence."
  },
  {
    "id": "cupa",
    "name": "圣杯侍从",
    "nameEn": "Page of Cups",
    "type": "minor",
    "number": 11,
    "suit": "圣杯",
    "suitEn": "Cups",
    "element": "水",
    "image": "https://archive.org/download/rider-waite-small-jpeg/minor_arcana_cups_page.jpeg",
    "up": "Fair young man, one impelled to render service and with whom the Querent will be connected; a studious youth; news, message; application, reflection, meditation; also these things directed to business.",
    "rev": "Taste, inclination, attachment, seduction, deception, artifice."
  },
  {
    "id": "cukn",
    "name": "圣杯骑士",
    "nameEn": "Knight of Cups",
    "type": "minor",
    "number": 12,
    "suit": "圣杯",
    "suitEn": "Cups",
    "element": "水",
    "image": "https://archive.org/download/rider-waite-small-jpeg/minor_arcana_cups_knight.jpeg",
    "up": "Arrival, approach—sometimes that of a messenger; advances, proposition, demeanour, invitation, incitement.",
    "rev": "Trickery, artifice, subtlety, swindling, duplicity, fraud."
  },
  {
    "id": "cuqu",
    "name": "圣杯王后",
    "nameEn": "Queen of Cups",
    "type": "minor",
    "number": 13,
    "suit": "圣杯",
    "suitEn": "Cups",
    "element": "水",
    "image": "https://archive.org/download/rider-waite-small-jpeg/minor_arcana_cups_queen.jpeg",
    "up": "Good, fair woman; honest, devoted woman, who will do service to the Querent; loving intelligence, and hence the gift of vision; success, happiness, pleasure; also wisdom, virtue; a perfect spouse and a good mother.",
    "rev": "The accounts vary; good woman; otherwise, distinguished woman but one not to be trusted; perverse woman; vice, dishonour, depravity."
  },
  {
    "id": "cuki",
    "name": "圣杯国王",
    "nameEn": "King of Cups",
    "type": "minor",
    "number": 14,
    "suit": "圣杯",
    "suitEn": "Cups",
    "element": "水",
    "image": "https://archive.org/download/rider-waite-small-jpeg/minor_arcana_cups_king.jpeg",
    "up": "Fair man, man of business, law, or divinity; responsible, disposed to oblige the Querent; also equity, art and science, including those who profess science, law and art; creative intelligence.",
    "rev": "Dishonest, double-dealing man; roguery, exaction, injustice, vice, scandal, pillage, considerable loss."
  },
  {
    "id": "swac",
    "name": "宝剑一",
    "nameEn": "Ace of Swords",
    "type": "minor",
    "number": 1,
    "suit": "宝剑",
    "suitEn": "Swords",
    "element": "风",
    "image": "https://archive.org/download/rider-waite-small-jpeg/minor_arcana_swords_ace.jpeg",
    "up": "Triumph, the excessive degree in everything, conquest, triumph of force. A card of great force, in love as well as in hatred. The crown may carry a much higher significance than comes usually within the sphere of fortune-telling.",
    "rev": "The same, but the results are disastrous; another account says—conception, childbirth, augmentation, multiplicity."
  },
  {
    "id": "sw02",
    "name": "宝剑二",
    "nameEn": "Two of Swords",
    "type": "minor",
    "number": 2,
    "suit": "宝剑",
    "suitEn": "Swords",
    "element": "风",
    "image": "https://archive.org/download/rider-waite-small-jpeg/minor_arcana_swords_2.jpeg",
    "up": "Conformity and the equipoise which it suggests, courage, friendship, concord in a state of arms; another reading gives tenderness, affection, intimacy.",
    "rev": "Imposture, falsehood, duplicity, disloyalty."
  },
  {
    "id": "sw03",
    "name": "宝剑三",
    "nameEn": "Three of Swords",
    "type": "minor",
    "number": 3,
    "suit": "宝剑",
    "suitEn": "Swords",
    "element": "风",
    "image": "https://archive.org/download/rider-waite-small-jpeg/minor_arcana_swords_3.jpeg",
    "up": "Removal, absence, delay, division, rupture, dispersion, and all that the design signifies naturally.",
    "rev": "Mental alienation, error, loss, distraction, disorder, confusion."
  },
  {
    "id": "sw04",
    "name": "宝剑四",
    "nameEn": "Four of Swords",
    "type": "minor",
    "number": 4,
    "suit": "宝剑",
    "suitEn": "Swords",
    "element": "风",
    "image": "https://archive.org/download/rider-waite-small-jpeg/minor_arcana_swords_4.jpeg",
    "up": "Vigilance, retreat, solitude, hermit's repose, exile, tomb and coffin.",
    "rev": "Wise administration, circumspection, economy, avarice, precaution, testament."
  },
  {
    "id": "sw05",
    "name": "宝剑五",
    "nameEn": "Five of Swords",
    "type": "minor",
    "number": 5,
    "suit": "宝剑",
    "suitEn": "Swords",
    "element": "风",
    "image": "https://archive.org/download/rider-waite-small-jpeg/minor_arcana_swords_5.jpeg",
    "up": "Degradation, destruction, revocation, infamy, dishonour, loss, with the variants and analogues of these.",
    "rev": "The same; burial and obsequies."
  },
  {
    "id": "sw06",
    "name": "宝剑六",
    "nameEn": "Six of Swords",
    "type": "minor",
    "number": 6,
    "suit": "宝剑",
    "suitEn": "Swords",
    "element": "风",
    "image": "https://archive.org/download/rider-waite-small-jpeg/minor_arcana_swords_6.jpeg",
    "up": "Journey by water, route, way, envoy, commissionary, expedient.",
    "rev": "Declaration, confession, publicity; one account says it is a proposal of love."
  },
  {
    "id": "sw07",
    "name": "宝剑七",
    "nameEn": "Seven of Swords",
    "type": "minor",
    "number": 7,
    "suit": "宝剑",
    "suitEn": "Swords",
    "element": "风",
    "image": "https://archive.org/download/rider-waite-small-jpeg/minor_arcana_swords_7.jpeg",
    "up": "Design, attempt, wish, hope, confidence; also quarrelling, a plan that may fail, annoyance. The design is uncertain in its import.",
    "rev": "Good advice, counsel, instruction, slander, babbling."
  },
  {
    "id": "sw08",
    "name": "宝剑八",
    "nameEn": "Eight of Swords",
    "type": "minor",
    "number": 8,
    "suit": "宝剑",
    "suitEn": "Swords",
    "element": "风",
    "image": "https://archive.org/download/rider-waite-small-jpeg/minor_arcana_swords_8.jpeg",
    "up": "Bad news, violent chagrin, crisis, censure, power in trammels, conflict, calumny; also sickness.",
    "rev": "Disquiet, difficulty, opposition, accident, treachery; what is unforeseen; fatality."
  },
  {
    "id": "sw09",
    "name": "宝剑九",
    "nameEn": "Nine of Swords",
    "type": "minor",
    "number": 9,
    "suit": "宝剑",
    "suitEn": "Swords",
    "element": "风",
    "image": "https://archive.org/download/rider-waite-small-jpeg/minor_arcana_swords_9.jpeg",
    "up": "Death, failure, miscarriage, delay, deception, disappointment, despair.",
    "rev": "Imprisonment, suspicion, doubt, reasonable fear, shame."
  },
  {
    "id": "sw10",
    "name": "宝剑十",
    "nameEn": "Ten of Swords",
    "type": "minor",
    "number": 10,
    "suit": "宝剑",
    "suitEn": "Swords",
    "element": "风",
    "image": "https://archive.org/download/rider-waite-small-jpeg/minor_arcana_swords_10.jpeg",
    "up": "Whatsoever is intimated by the design; also pain, affliction, tears, sadness, desolation. It is not especially a card of violent death.",
    "rev": "Advantage, profit, success, favour, but none of these are permanent; also power and authority."
  },
  {
    "id": "swpa",
    "name": "宝剑侍从",
    "nameEn": "Page of Swords",
    "type": "minor",
    "number": 11,
    "suit": "宝剑",
    "suitEn": "Swords",
    "element": "风",
    "image": "https://archive.org/download/rider-waite-small-jpeg/minor_arcana_swords_page.jpeg",
    "up": "Authority, overseeing, secret service, vigilance, spying, examination, and the qualities thereto belonging.",
    "rev": "More evil side of these qualities; what is unforeseen, unprepared state; sickness is also intimated."
  },
  {
    "id": "swkn",
    "name": "宝剑骑士",
    "nameEn": "Knight of Swords",
    "type": "minor",
    "number": 12,
    "suit": "宝剑",
    "suitEn": "Swords",
    "element": "风",
    "image": "https://archive.org/download/rider-waite-small-jpeg/minor_arcana_swords_knight.jpeg",
    "up": "Skill, bravery, capacity, defence, address, enmity, wrath, war, destruction, opposition, resistance, ruin. In proximity to other cards of fatality, may signify death.",
    "rev": "Imprudence, incapacity, extravagance."
  },
  {
    "id": "swqu",
    "name": "宝剑王后",
    "nameEn": "Queen of Swords",
    "type": "minor",
    "number": 13,
    "suit": "宝剑",
    "suitEn": "Swords",
    "element": "风",
    "image": "https://archive.org/download/rider-waite-small-jpeg/minor_arcana_swords_queen.jpeg",
    "up": "Widowhood, female sadness and embarrassment, absence, sterility, mourning, privation, separation.",
    "rev": "Malice, bigotry, artifice, prudery, bale, deceit."
  },
  {
    "id": "swki",
    "name": "宝剑国王",
    "nameEn": "King of Swords",
    "type": "minor",
    "number": 14,
    "suit": "宝剑",
    "suitEn": "Swords",
    "element": "风",
    "image": "https://archive.org/download/rider-waite-small-jpeg/minor_arcana_swords_king.jpeg",
    "up": "Whatsoever arises out of the idea of judgment and all its connexions—power, command, authority, militant intelligence, law, offices of the crown, and so forth.",
    "rev": "Cruelty, perversity, barbarity, perfidy, evil intention."
  },
  {
    "id": "peac",
    "name": "星币一",
    "nameEn": "Ace of Pentacles",
    "type": "minor",
    "number": 1,
    "suit": "星币",
    "suitEn": "Pentacles",
    "element": "土",
    "image": "https://archive.org/download/rider-waite-small-jpeg/minor_arcana_pentacles_ace.jpeg",
    "up": "Perfect contentment, felicity, ecstasy; also speedy intelligence; gold.",
    "rev": "The evil side of wealth, bad intelligence; also great riches. Shews prosperity, comfortable material conditions."
  },
  {
    "id": "pe02",
    "name": "星币二",
    "nameEn": "Two of Pentacles",
    "type": "minor",
    "number": 2,
    "suit": "星币",
    "suitEn": "Pentacles",
    "element": "土",
    "image": "https://archive.org/download/rider-waite-small-jpeg/minor_arcana_pentacles_2.jpeg",
    "up": "A card of gaiety, recreation and its connexions; but it is read also as news and messages in writing, as obstacles, agitation, trouble, embroilment.",
    "rev": "Enforced gaiety, simulated enjoyment, literal sense, handwriting, composition, letters of exchange."
  },
  {
    "id": "pe03",
    "name": "星币三",
    "nameEn": "Three of Pentacles",
    "type": "minor",
    "number": 3,
    "suit": "星币",
    "suitEn": "Pentacles",
    "element": "土",
    "image": "https://archive.org/download/rider-waite-small-jpeg/minor_arcana_pentacles_3.jpeg",
    "up": "Métier, trade, skilled labour; usually, however, regarded as a card of nobility, aristocracy, renown, glory.",
    "rev": "Mediocrity, in work and otherwise, puerility, pettiness, weakness."
  },
  {
    "id": "pe04",
    "name": "星币四",
    "nameEn": "Four of Pentacles",
    "type": "minor",
    "number": 4,
    "suit": "星币",
    "suitEn": "Pentacles",
    "element": "土",
    "image": "https://archive.org/download/rider-waite-small-jpeg/minor_arcana_pentacles_4.jpeg",
    "up": "The surety of possessions, cleaving to that which one has, gift, legacy, inheritance.",
    "rev": "Suspense, delay, opposition."
  },
  {
    "id": "pe05",
    "name": "星币五",
    "nameEn": "Five of Pentacles",
    "type": "minor",
    "number": 5,
    "suit": "星币",
    "suitEn": "Pentacles",
    "element": "土",
    "image": "https://archive.org/download/rider-waite-small-jpeg/minor_arcana_pentacles_5.jpeg",
    "up": "Foretells material trouble above all, whether in the form illustrated—that is, destitution—or otherwise. For some cartomancists, a card of love and lovers—wife, husband, friend, mistress; also concordance, affinities.",
    "rev": "Disorder, chaos, ruin, discord, profligacy."
  },
  {
    "id": "pe06",
    "name": "星币六",
    "nameEn": "Six of Pentacles",
    "type": "minor",
    "number": 6,
    "suit": "星币",
    "suitEn": "Pentacles",
    "element": "土",
    "image": "https://archive.org/download/rider-waite-small-jpeg/minor_arcana_pentacles_6.jpeg",
    "up": "Presents, gifts, gratification; another account says attention, vigilance; now is the accepted time, present prosperity, etc.",
    "rev": "Desire, cupidity, envy, jealousy, illusion."
  },
  {
    "id": "pe07",
    "name": "星币七",
    "nameEn": "Seven of Pentacles",
    "type": "minor",
    "number": 7,
    "suit": "星币",
    "suitEn": "Pentacles",
    "element": "土",
    "image": "https://archive.org/download/rider-waite-small-jpeg/minor_arcana_pentacles_7.jpeg",
    "up": "Exceedingly contradictory; in the main, a card of money, business, barter; but one reading gives altercation, quarrels—and another innocence, ingenuity, purgation.",
    "rev": "Cause for anxiety regarding money which it may be proposed to lend."
  },
  {
    "id": "pe08",
    "name": "星币八",
    "nameEn": "Eight of Pentacles",
    "type": "minor",
    "number": 8,
    "suit": "星币",
    "suitEn": "Pentacles",
    "element": "土",
    "image": "https://archive.org/download/rider-waite-small-jpeg/minor_arcana_pentacles_8.jpeg",
    "up": "Work, employment, commission, craftsmanship, skill in craft and business, perhaps in the preparatory stage.",
    "rev": "Voided ambition, vanity, cupidity, exaction, usury; may also signify possession of skill turned to cunning and intrigue."
  },
  {
    "id": "pe09",
    "name": "星币九",
    "nameEn": "Nine of Pentacles",
    "type": "minor",
    "number": 9,
    "suit": "星币",
    "suitEn": "Pentacles",
    "element": "土",
    "image": "https://archive.org/download/rider-waite-small-jpeg/minor_arcana_pentacles_9.jpeg",
    "up": "Prudence, safety, success, accomplishment, certitude, discernment.",
    "rev": "Roguery, deception, voided project, bad faith."
  },
  {
    "id": "pe10",
    "name": "星币十",
    "nameEn": "Ten of Pentacles",
    "type": "minor",
    "number": 10,
    "suit": "星币",
    "suitEn": "Pentacles",
    "element": "土",
    "image": "https://archive.org/download/rider-waite-small-jpeg/minor_arcana_pentacles_10.jpeg",
    "up": "Gain, riches; family matters, archives, extraction, the abode of a family.",
    "rev": "Chance, fatality, loss, robbery, games of hazard; sometimes gift, dowry, pension."
  },
  {
    "id": "pepa",
    "name": "星币侍从",
    "nameEn": "Page of Pentacles",
    "type": "minor",
    "number": 11,
    "suit": "星币",
    "suitEn": "Pentacles",
    "element": "土",
    "image": "https://archive.org/download/rider-waite-small-jpeg/minor_arcana_pentacles_page.jpeg",
    "up": "Application, study, scholarship, reflection; another reading says news, messages and the bringer thereof; also rule, management.",
    "rev": "Prodigality, dissipation, liberality, luxury; unfavourable news."
  },
  {
    "id": "pekn",
    "name": "星币骑士",
    "nameEn": "Knight of Pentacles",
    "type": "minor",
    "number": 12,
    "suit": "星币",
    "suitEn": "Pentacles",
    "element": "土",
    "image": "https://archive.org/download/rider-waite-small-jpeg/minor_arcana_pentacles_knight.jpeg",
    "up": "Utility, serviceableness, interest, responsibility, rectitude—all on the normal and external plane.",
    "rev": "Inertia, idleness, repose of that kind, stagnation; also placidity, discouragement, carelessness."
  },
  {
    "id": "pequ",
    "name": "星币王后",
    "nameEn": "Queen of Pentacles",
    "type": "minor",
    "number": 13,
    "suit": "星币",
    "suitEn": "Pentacles",
    "element": "土",
    "image": "https://archive.org/download/rider-waite-small-jpeg/minor_arcana_pentacles_queen.jpeg",
    "up": "Opulence, generosity, magnificence, security, liberty.",
    "rev": "Evil, suspicion, suspense, fear, mistrust."
  },
  {
    "id": "peki",
    "name": "星币国王",
    "nameEn": "King of Pentacles",
    "type": "minor",
    "number": 14,
    "suit": "星币",
    "suitEn": "Pentacles",
    "element": "土",
    "image": "https://archive.org/download/rider-waite-small-jpeg/minor_arcana_pentacles_king.jpeg",
    "up": "Valour, realizing intelligence, business and normal intellectual aptitude, sometimes mathematical gifts and attainments of this kind; success in these paths.",
    "rev": "Vice, weakness, ugliness, perversity, corruption, peril."
  }
];

const TAROT_MEANINGS_ZH = {
  "ar00": [
    "新的开始、好奇心与尝试意愿正在出现。先允许自己探索，再用清醒的判断照顾好边界。",
    "冲动或分心可能让准备不足的问题浮现。暂停一下，确认风险与现实条件后再出发。"
  ],
  "ar01": [
    "你手上已有可用的能力、资源或沟通方式；把想法整理成具体步骤，会更容易开始。",
    "能力可能暂时没有发挥出来，也可能被过度承诺或分散注意力消耗。先聚焦一件能完成的事。"
  ],
  "ar02": [
    "先留意直觉、情绪和尚未说出口的信息。给自己一点安静空间，观察之后再判断。",
    "信息不完整或想法混乱时，不必急着下结论。区分已知事实与自己的猜测。"
  ],
  "ar03": [
    "适合照料正在成长的关系、创意或生活计划。给它稳定投入，也给自己留出休息和滋养。",
    "过度付出、忽略自身需要或期待立刻见效，可能让成长变得吃力。重新调整投入和照顾自己的比例。"
  ],
  "ar04": [
    "清晰的结构、责任分配和稳定边界能带来安全感。把规则讲明白，再稳步推进。",
    "控制过多或规则僵化会压缩弹性；也可能缺少稳定安排。检查哪些边界需要调整，哪些责任需要承担。"
  ],
  "ar05": [
    "经验、学习或群体支持可以提供参考。借鉴成熟方法时，也记得判断它是否适合你的处境。",
    "既有规则可能不再适用，或你正承受外界期待。重新审视哪些观念是自己认同的。"
  ],
  "ar06": [
    "重要选择与价值观、真诚沟通有关。看清自己真正重视什么，再决定如何靠近或承诺。",
    "关系或选择中的言行可能不一致。先厘清需求和界限，避免为了取悦他人而忽略自己。"
  ],
  "ar07": [
    "目标感和行动力能够帮助你穿过复杂局面。明确方向，同时给不同需求留出协调空间。",
    "推进受阻时，未必是努力不够，也可能是方向分散或节奏太急。重新对齐目标与方法。"
  ],
  "ar08": [
    "温和而持续的勇气比压制更有力量。用耐心面对难题，也允许自己表达真实感受。",
    "疲惫、自我怀疑或急于控制情绪，可能正在消耗你。先恢复精力，再选择适合的应对方式。"
  ],
  "ar09": [
    "独处、复盘和深入学习有助于听清自己的判断。暂时放慢脚步，寻找真正重要的问题。",
    "退回独处可能变成孤立或反复思虑。找一位可信任的人交流，让观察回到现实生活。"
  ],
  "ar10": [
    "环境正在变化，机会和不确定性可能同时出现。抓住可控部分，保持调整空间。",
    "变化不按预期发生时，先辨认哪些仍由自己决定。不要把一次波动当成永久定局。"
  ],
  "ar11": [
    "事实、责任与公平需要被认真对待。整理证据和长期影响，再做出清楚的选择。",
    "判断可能受到偏见、信息缺失或责任回避影响。补齐事实，检查自己是否采用了同一标准。"
  ],
  "ar12": [
    "换个角度观察，暂缓行动可能带来新的理解。接受短暂的不确定，但为等待设定边界。",
    "停滞若没有目的，容易变成无止境的拖延或牺牲。看看是否能调整视角，或采取一个小行动。"
  ],
  "ar13": [
    "某个阶段、习惯或关系模式正在结束，为新的安排腾出空间。允许变化发生，并照顾过渡中的感受。",
    "抗拒必要的结束可能让旧模式延长。先确认哪些已无法继续，再以安全、可执行的方式逐步调整。"
  ],
  "ar14": [
    "不同需求可以通过节奏和沟通逐步协调。减少极端做法，寻找更可持续的平衡。",
    "生活节奏或内在需求失衡时，先从一处微调开始。别要求自己一次解决所有问题。"
  ],
  "ar15": [
    "留意让你感到被困住的习惯、依赖或权力关系。看清代价后，逐步找回选择空间。",
    "限制可能开始松动，也可能仍被否认。诚实面对现实，并寻求可信赖的支持来建立边界。"
  ],
  "ar16": [
    "原有结构受到冲击，隐藏问题可能显现。先处理安全和眼前事实，再决定重建的方向。",
    "变化的信号可能被忽略，或你正担心失去稳定。检视哪些基础需要修补，尽早准备替代方案。"
  ],
  "ar17": [
    "在经历消耗后，恢复、希望和长期愿景值得重新照看。用小而稳定的行动支持自己。",
    "希望感暂时变弱或进展不明显时，不必强迫乐观。把注意力放回能带来一点恢复的事情。"
  ],
  "ar18": [
    "直觉和不安都值得留意，但感受不等于事实。给信息一点时间，避免在模糊中仓促判断。",
    "担忧或误解可能正在累积，也可能逐渐变得清楚。核实信息，照顾睡眠和情绪，再作决定。"
  ],
  "ar19": [
    "清晰、活力与共享成果成为焦点。坦然看见已有进展，也把喜悦分给重要的人。",
    "热情或自信可能暂时受挫。检查期待是否过高，回到简单、真实且能带来活力的事情。"
  ],
  "ar20": [
    "回顾过去的选择，辨认哪些经验值得带入下一阶段。回应内心的重要召唤，同时承担现实责任。",
    "旧事或自我评判可能让你难以翻篇。区分需要负责的部分与不必继续背负的部分。"
  ],
  "ar21": [
    "一个周期接近完成，适合整合经验、庆祝进展并规划下一步。完成感来自持续投入。",
    "收尾或过渡尚未完成，可能仍有一件关键事项需要处理。明确最后一步，避免因追求完美而迟迟不结束。"
  ],
  "waac": [
    "新的热情、创意或行动动力正在萌芽。先做一个小实验，看看它能否在现实中持续。",
    "灵感或能量暂时受阻，可能需要休息、准备或重新找回兴趣。先降低启动门槛。"
  ],
  "wa02": [
    "你正在评估不同方向。把愿景与资源、时间和风险放在一起比较，再选择下一步。",
    "计划可能受限于迟疑或视野狭窄。补充信息，确认自己是在谨慎评估还是害怕尝试。"
  ],
  "wa03": [
    "已有努力开始延伸到更远的机会。保持观察，同时为长期目标安排实际资源。",
    "等待回音或拓展计划遇到延迟时，检查准备是否充分，并设置可接受的等待期限。"
  ],
  "wa04": [
    "阶段性成果、归属感和共同庆祝值得珍惜。稳固支持关系，为下一阶段补充能量。",
    "团队气氛或家庭安排可能不够稳定。坦诚讨论期待，建立让每个人都能参与的方式。"
  ],
  "wa05": [
    "不同意见带来摩擦，也可能促使想法变得更清楚。把讨论聚焦在问题，避免把分歧变成人身对立。",
    "冲突可能被压下或演变为无效争执。设定沟通规则，确认哪些分歧值得继续处理。"
  ],
  "wa06": [
    "认可、进展或阶段性胜利值得肯定。分享成果，也保持脚踏实地的节奏。",
    "对认可的期待或比较心理可能影响判断。回看自己的进步，并确认成果是否建立在可持续的努力上。"
  ],
  "wa07": [
    "面对压力时，坚持核心立场并清楚表达边界。先选最重要的一件事投入精力。",
    "防御过度或精力透支可能让你难以应对。判断哪些挑战值得回应，哪些可以暂时放下。"
  ],
  "wa08": [
    "消息、灵感或进展可能加速出现。保持开放，也为快速变化留出核对和调整的空间。",
    "沟通延误、计划反复或急躁可能影响推进。逐一确认关键信息，减少多线同时启动。"
  ],
  "wa09": [
    "你已积累经验，也许正处在需要坚持与恢复并行的阶段。守住重要边界，别把警惕变成孤军奋战。",
    "疲惫或防备感可能正在累积。补充休息并寻求协作，检查是否还沿用过时的防御方式。"
  ],
  "wa10": [
    "责任和任务堆叠时，需要重新分配负担。明确优先级，放下不必由你独自承担的部分。",
    "有机会卸下一些压力，也可能仍在回避求助。具体说出需要谁提供什么支持。"
  ],
  "wapa": [
    "好奇心和新点子适合通过尝试来成长。先学习基础，再用低风险方式实践。",
    "热情可能散得快，或被害怕失败压住。选择一个小目标，给好奇心安排稳定的时间。"
  ],
  "wakn": [
    "行动热度和冒险精神增强。把勇气与计划配合，出发前确认目标和资源。",
    "冲动、反复或承诺过多可能带来消耗。先减速，确认是否愿意承担行动的后续责任。"
  ],
  "waqu": [
    "自信、热忱和创造力可以鼓励身边的人。以真实表达带动合作，也给他人留下空间。",
    "自我怀疑或过度争取关注可能让你失去自在。回到自己的价值和节奏，减少比较。"
  ],
  "waki": [
    "愿景和领导力适合转化为清楚的方向。把目标讲明白，并对团队和资源负责。",
    "控制欲或急于扩张可能超过现实承载力。重新估算资源，听取不同意见后再决定。"
  ],
  "cuac": [
    "情感、灵感或连接的空间正在打开。允许感受流动，也以合适的边界照顾自己。",
    "情绪可能堵塞、溢出或难以表达。先辨认自己的感受，再决定是否与谁分享。"
  ],
  "cu02": [
    "平等、互相回应的连接值得发展。坦诚表达需求，观察双方是否都愿意投入。",
    "关系中的回应可能失衡或沟通不畅。说清期待，确认彼此对关系的理解是否一致。"
  ],
  "cu03": [
    "朋友、社群和共同庆祝能带来支持。主动维系让你感到放松、被接纳的连接。",
    "社交过度、排斥感或第三方干扰可能让关系复杂。留意真实需求，必要时直接沟通。"
  ],
  "cu04": [
    "你可能需要时间辨认自己真正想要什么。不要因疲惫而立刻否定新的可能，也别勉强接受。",
    "长期冷淡或错过机会可能与精力不足有关。先恢复状态，再判断是否愿意重新参与。"
  ],
  "cu05": [
    "失落值得被承认，但它并不代表所有支持都消失了。给哀伤空间，也看看仍可依靠的资源。",
    "注意力可能被遗憾牢牢占据。逐步整理感受，寻找一项仍然存在的支持或选择。"
  ],
  "cu06": [
    "回忆、熟悉感和简单的善意能带来温暖。珍惜过去的经验，同时让当下关系保持真实。",
    "怀旧可能让过去显得过于完美，或旧事仍在影响现在。分辨值得保留的部分与需要更新的模式。"
  ],
  "cu07": [
    "想象力丰富，也伴随许多选项。把愿望分清轻重，再用现实信息筛选可行方向。",
    "选择过多或幻想替代行动会让人疲惫。缩小选项，核实事实，先尝试最可行的一步。"
  ],
  "cu08": [
    "离开已无法满足你的处境，可能是照顾自身需要的一部分。带着经验前行，安排好过渡支持。",
    "想离开却迟迟没有行动，或离开后感到不安。确认原因、风险与支持，再按自己的节奏决定。"
  ],
  "cu09": [
    "满足感和个人愿望来到眼前。享受成果，也留意快乐是否与更深层的需要相连。",
    "短暂满足可能掩盖未被照顾的需求。重新确认目标，给自己真实而持续的支持。"
  ],
  "cu10": [
    "情感支持、归属感和共同生活的愿景值得经营。通过日常沟通让关系更有安全感。",
    "对完美关系的期待或家庭张力可能带来落差。讨论真实需求，建立可持续的相处方式。"
  ],
  "cupa": [
    "情绪敏感度和想象力带来新的表达方式。以轻松、真诚的方式探索感受与创作。",
    "情绪起伏或不成熟的期待可能干扰表达。慢一点确认感受，不急着把想象当作承诺。"
  ],
  "cukn": [
    "浪漫、理想或创意邀请你表达内心。让真诚与行动一致，并尊重双方节奏。",
    "情绪化承诺或追逐理想形象可能令人失望。检查事实与行动是否匹配，再投入期待。"
  ],
  "cuqu": [
    "同理心和情绪理解力增强。温柔接住他人之前，也确认自己的界限与需要。",
    "过度共情、情绪淹没或忽略自身感受可能出现。暂时抽离，寻求让自己安定的支持。"
  ],
  "cuki": [
    "成熟的情绪调节有助于在复杂关系中保持稳定。理解感受，同时以清楚的方式表达立场。",
    "情绪压抑或反应失衡可能影响沟通。给感受命名，选择安全且合适的表达方式。"
  ],
  "swac": [
    "清晰的判断、新想法或重要沟通可以打开局面。用事实支持观点，也为复杂情况留出余地。",
    "表达可能被误解，或判断尚缺信息。补充证据，检查措辞，再决定是否采取行动。"
  ],
  "sw02": [
    "面对两难时，暂时平衡不同选项有其必要。寻找缺失信息，给决策设定期限。",
    "回避选择或压下情绪会延长僵局。承认真实顾虑，比较选项可能带来的实际影响。"
  ],
  "sw03": [
    "失望、分离或刺痛的事实需要被看见。允许自己感受，同时寻求可靠的陪伴与恢复方式。",
    "疗愈已经开始，但旧伤仍需时间。减少反复触发的因素，给自己稳定的照顾。"
  ],
  "sw04": [
    "休息、恢复和整理思绪是有效行动的一部分。给大脑留白，再用更好的状态回到问题。",
    "休息不足或长期回避正在消耗能量。安排具体的恢复时间，并选一个小步骤重新开始。"
  ],
  "sw05": [
    "竞争或冲突中要看清真正的代价。争取目标时，也考虑关系、原则和后续影响。",
    "冲突可能有机会缓和，或你需要承认自身也有责任。选择修复、道歉或退出其中一种实际行动。"
  ],
  "sw06": [
    "离开高压环境、过渡到较平稳阶段的可能性出现。带上经验，允许调整需要时间。",
    "过渡过程可能拖延，或旧问题仍随行。明确下一步和可依靠的支持，避免独自硬撑。"
  ],
  "sw07": [
    "策略、隐私和灵活应对成为重点。保持机敏，同时避免隐瞒关键信息伤害信任。",
    "秘密、回避或计划漏洞可能被发现。选择更直接诚实的方式，补救已经造成的影响。"
  ],
  "sw08": [
    "你感到受限，但部分限制也许可以重新检视。区分现实障碍与恐惧带来的假设，寻求可行支持。",
    "束缚感可能减轻，新的视角开始出现。一步步验证哪些选择其实已经存在。"
  ],
  "sw09": [
    "担忧和反复思考值得认真对待，但并非每个最坏设想都会发生。把担心写下来，寻找事实和支持。",
    "焦虑可能仍在，也可能开始松动。调整睡眠与信息摄入，必要时向可信赖的人或专业人士求助。"
  ],
  "sw10": [
    "一段困难可能到达尽头，恢复需要循序渐进。先接受现状，再把精力放在下一步照顾上。",
    "最沉重的部分可能正在过去，但身心仍需修复。不要催促自己立刻恢复，建立小而稳定的日常。"
  ],
  "swpa": [
    "观察、提问和新信息有助于厘清问题。保持好奇，也尊重隐私并核实来源。",
    "过度猜测、沟通尖锐或信息不实可能造成误会。核查事实，用更开放的方式提问。"
  ],
  "swkn": [
    "行动迅速、表达直接有助于推进明确目标。先确认重点，避免速度压过倾听和判断。",
    "急躁或争论可能导致不必要的冲突。放慢回应，确认信息，再选择值得投入的方向。"
  ],
  "swqu": [
    "清醒、独立的判断能够帮助你设立界限。既看事实，也用尊重的方式表达真实需要。",
    "尖锐防御或情感疏离可能影响连接。保持原则的同时，检查自己是否留有沟通空间。"
  ],
  "swki": [
    "逻辑、经验和公正原则有助于处理复杂事务。说明判断依据，并为自己的决定负责。",
    "偏执、滥用权力或思路混乱可能造成不公。重新核对证据，听取独立意见并修正结论。"
  ],
  "peac": [
    "新的工作、金钱或生活基础有成长空间。把机会转化为预算、学习或稳定执行的计划。",
    "实际机会可能尚未准备好，或被忽视。检查资源与条件，先补足一项关键准备。"
  ],
  "pe02": [
    "多项事务需要灵活协调。把时间、金钱与精力列出来，留出应对变化的余量。",
    "安排过载或收支失衡可能带来压力。减少同时处理的事项，优先稳定基本需求。"
  ],
  "pe03": [
    "合作、练习和专业能力共同影响成果。清楚分工、重视反馈，逐步提升完成质量。",
    "团队协作或技能基础存在落差。明确标准与责任，补充学习或及时寻求反馈。"
  ],
  "pe04": [
    "稳定和资源管理受到重视。守住重要基础，也留意安全感是否变成过度控制。",
    "对失去的担忧可能让你过度紧握资源，或基础不够稳固。建立合理储备并评估真实风险。"
  ],
  "pe05": [
    "资源不足或被排除的感受需要面对。看看可获得的实际帮助，并优先保障基本生活。",
    "困境可能开始缓解，支持也许比想象中更近。主动寻求协助，同时拟定现实的恢复步骤。"
  ],
  "pe06": [
    "给予与接受之间需要公平平衡。明确资源、时间或情感投入的边界，避免单方面承担。",
    "帮助关系可能附带条件，或付出失衡。重新协商公平方式，确认双方真实承受能力。"
  ],
  "pe07": [
    "长期投入需要阶段性复盘。看见已经累积的成果，也调整回报不理想的部分。",
    "等待可能令人急躁，也可能说明方法需要改进。设定可衡量节点，按证据决定继续或转向。"
  ],
  "pe08": [
    "专注练习和持续打磨能提升能力。把目标拆成重复可做的小步骤，重视过程质量。",
    "倦怠、敷衍或完美主义可能拖慢进度。恢复基本节律，先完成一个具体且可检查的任务。"
  ],
  "pe09": [
    "独立、稳定与享受个人成果成为重点。肯定自己的积累，也维持健康的支持网络。",
    "过度独立或对安全的担心可能让你难以享受成果。允许适度求助，检查生活是否仍有弹性。"
  ],
  "pe10": [
    "长期稳定、家庭资源或共同成果值得规划。把安全感落实到沟通、储备和可持续的安排中。",
    "家族期待或长期资源安排可能带来压力。重新讨论责任、归属和公平分配，按现实条件规划。"
  ],
  "pepa": [
    "学习新技能、管理资源或启动务实计划的机会出现。保持好奇，并用稳定练习打好基础。",
    "目标可能停留在想法阶段，或因缺乏准备而受阻。选择一项可执行的学习或实践任务。"
  ],
  "pekn": [
    "耐心、可靠和规律投入有助于推进长期目标。设定稳定节奏，持续检查实际进展。",
    "过度保守、拖延或固守旧方法可能限制成长。小幅调整计划，同时保留可靠的执行习惯。"
  ],
  "pequ": [
    "照料现实生活、资源与关系的能力值得信任。兼顾实际需求和身心舒适，建立稳固日常。",
    "过度担忧、承担太多或缺乏安全感可能显现。把责任分开，优先处理可控的现实问题。"
  ],
  "peki": [
    "务实判断、长期规划与可靠执行有助于建立稳定成果。让资源服务于真正重视的生活目标。",
    "僵化、过度追求物质安全或判断失衡可能带来代价。复核长期计划，让价值观和现实预算重新对齐。"
  ]
};
TAROT_CARDS.forEach(card => {
  const meanings = TAROT_MEANINGS_ZH[card.id];
  card.upZh = meanings[0];
  card.revZh = meanings[1];
});

function getCardById(id) { return TAROT_CARDS.find(c => c.id === id); }
function getMajorArcana() { return TAROT_CARDS.filter(c => c.type === 'major'); }
function getMinorArcana() { return TAROT_CARDS.filter(c => c.type === 'minor'); }
function drawRandomCards(n, seed) {
  const pool = [...TAROT_CARDS];
  const out = [];
  for (let i = 0; i < n; i++) {
    const idx = Math.floor(Math.random() * pool.length);
    const card = pool.splice(idx, 1)[0];
    const reversed = Math.random() < 0.25;
    out.push({ ...card, reversed });
  }
  return out;
}
