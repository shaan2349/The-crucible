import type { Upgrade } from './types'

export const RELIGIOUS_LANGUAGE_1: Upgrade = {
  exam: [
    { p: 'Religious language: negative, analogical or symbolic is a Year 13 topic on Paper 1 (Philosophy of Religion). Each essay is worth 40 marks: 16 for knowledge (AO1) and 24 for evaluation (AO2). It covers the problem of speaking about a transcendent God, the via negativa (Pseudo-Dionysius, Maimonides), analogy (Aquinas) and symbol (Tillich).' },
    {
      table: {
        head: ['The question asks…', 'What it is really testing'],
        rows: [
          ['‘The via negativa is the best way to understand religious language.’ Discuss.', 'Whether saying what God is not gives any real understanding'],
          ['‘Aquinas’ analogy enables effective language about God.’ Discuss.', 'Attribution and proportion, and whether they avoid both univocal and equivocal'],
          ['‘Religious language is meaningful only as symbol.’ Discuss.', 'Tillich’s symbols tested against the charge that they say nothing'],
          ['Evaluate the problem of speaking about a transcendent God.', 'Univocal, equivocal and the middle ways'],
        ],
      },
    },
    { tip: 'Begin with the problem: words are made for finite things, God is infinite. Univocal language makes God too small; equivocal language makes talk of him empty. Every theory in this topic is a way between the two.' },
  ],
  quotes: [
    ['The divine darkness', 'God is reached in the “darkness of unknowing”, beyond all assertion and all denial.', 'Pseudo-Dionysius, The Mystical Theology'],
    ['Maimonides: the ship', 'Someone told by successive negations that a thing is not a mineral, not a plant, not an animal, and so on, comes close to knowing it is a ship.', 'Maimonides, The Guide for the Perplexed'],
    ['Aquinas: neither univocal nor equivocal', 'Words are applied to God and creatures neither univocally nor purely equivocally, but analogically.', 'Aquinas, Summa Theologica, I, q.13, a.5'],
    ['Aquinas: the healthy example', '“Healthy” is said of medicine because it causes health, and of urine because it is a sign of health; so words are said of God by relation to him as cause.', 'Aquinas, Summa Theologica, I, q.13, a.5'],
    ['Tillich: symbols participate', 'A symbol “participates in that to which it points”, unlike a sign.', 'Paul Tillich, Dynamics of Faith (1957)'],
    ['Tillich: ultimate concern', 'Faith is “the state of being ultimately concerned”.', 'Tillich, Dynamics of Faith (1957)'],
    ['Tillich: the ground of being', 'God is not a being alongside others, but being-itself, the ground of being.', 'Tillich, Systematic Theology, vol.1 (1951)'],
    ['Edwards on Tillich', 'Tillich’s talk of symbols has no clear literal content, so it cannot be true or false.', 'Paul Edwards, “Professor Tillich’s Confusions” (1965)'],
    ['Barth against analogy of being', '“I regard the analogia entis as the invention of Antichrist.”', 'Karl Barth, Church Dogmatics, I/1 (1932)'],
    ['God beyond human words', '“My thoughts are not your thoughts, neither are your ways my ways.”', 'Isaiah 55:8'],
  ],
  deep: [
    {
      id: 'negative-way',
      deck: 'is the via negativa effective?',
      question: 'Does the via negativa enable effective understanding of God?',
      asked: ['‘The via negativa is the best way to understand religious language.’ Discuss.', 'Evaluate the via negativa as an account of religious language.'],
      line: 'The via negativa protects God’s transcendence better than any other approach, and fits mystical experience. But on its own it gives too little: negation only narrows things down if we already know the positive category, and believers need to say God is good and loving. It works as a corrective, not a complete account.',
      moves: [
        {
          point: 'Pseudo-Dionysius: God is beyond all human concepts, reached in the “darkness of unknowing”. Saying what God is not avoids making him a large version of a creature; it respects Isaiah’s “my thoughts are not your thoughts”.',
          reply: 'Negation tells us nothing positive. Maimonides’ ship works only because the hearer already knows what ships are; with God, we have no positive concept to narrow towards. Saying God is “not evil” fits a stone too.',
          counter: 'Pseudo-Dionysius himself says God is beyond both assertion and denial: the via negativa is a path towards silent union with God, not a description of him.',
        },
        {
          point: 'It fits religious experience: mystics like Teresa of Avila describe God as beyond words (James’ ineffability). For worship and prayer, silence before God may be the right response.',
          reply: 'Christianity is a religion of positive claims: God is love (1 John 4:8), God became incarnate. A God who can only be described negatively cannot be loved, trusted or worshipped.',
          counter: 'This is why most theologians combine the via negativa with a positive way (analogy) rather than using it alone.',
        },
      ],
      judgement: 'The via negativa does enable a kind of understanding: it stops us mistaking God for a creature, and it fits the mystical experience of God as beyond words. But it cannot stand alone, because negation narrows only towards a known category, and Christianity needs to say positive things about God. Its value is as a corrective to positive language, not as a complete account.',
      traps: [
        'Saying the via negativa is “meaningless”. Its defenders claim a non-conceptual understanding.',
        'Forgetting the Maimonides ship example, the key illustration for evaluation.',
      ],
      hint: 'Credit what negation protects (transcendence), then test whether it says enough.',
      model:
        'The via negativa begins from the problem that human words are made for finite things, so applying them to an infinite God risks turning him into a large version of a creature. Pseudo-Dionysius argued that God is beyond all concepts, reached in a “darkness of unknowing”, so that the safest way to speak of him is to say what he is not. This protects God’s transcendence better than any other approach, and it fits the testimony of mystics who describe God as beyond words. The difficulty is that negation seems to tell us nothing. Maimonides compared it to identifying a ship by saying it is not a mineral, not a plant, and so on; but this works only because the hearer already knows what ships are. With God there is no positive category to narrow towards, and saying God is “not evil” fits a stone as well. Defenders reply that Pseudo-Dionysius places God beyond both assertion and denial, so that negation is a path towards silent union with God rather than a description. But Christianity is a religion of positive claims, that God is love and became incarnate, and a God described only negatively could not be loved or trusted. The via negativa therefore enables a real but limited understanding: it is an essential corrective to positive language about God, but not an adequate account of religious language on its own.',
      why: [
        'It starts from the underlying problem, which frames the whole answer.',
        'It uses the Maimonides example as evaluation, not just description.',
        'The judgement gives the via negativa a precise role.',
      ],
      cards: [
        ['term', 'Via negativa (apophatic way)', 'Speaking of God only by saying what he is not.'],
        ['term', 'Univocal language', 'Words with the same meaning for God and creatures; makes God too small.'],
        ['term', 'Equivocal language', 'Words with entirely different meanings; makes talk of God empty.'],
        ['argument', 'Maimonides’ ship', 'Negations narrow towards a ship, but only because we already know what ships are.'],
        ['argument', 'The stone objection', '“God is not evil” is also true of a stone; negation alone says too little.'],
        ['argument', 'What the via negativa protects', 'God’s transcendence: it stops us mistaking him for a creature.'],
        ['debate', 'The judgement on the via negativa', 'A necessary corrective, but not a complete account.'],
      ],
    },
    {
      id: 'analogy-test',
      deck: 'is analogy effective?',
      question: 'Does Aquinas’ analogy support effective language about God?',
      asked: ['‘Aquinas’ analogy enables effective language about God.’ Discuss.', 'Evaluate Aquinas’ doctrine of analogy.'],
      line: 'Analogy is the most effective middle way between univocal and equivocal language: it lets believers say positive things about God without making him a creature. But it tells us that God’s goodness is related to ours, not what it is like, so its content is thinner than it seems.',
      moves: [
        {
          point: 'Aquinas: words such as “good” are used of God analogically. By attribution, God is called good because he is the cause of goodness in creatures, as medicine is called “healthy” because it causes health. By proportion, God is good in the way proper to God, as a human is good in the way proper to a human.',
          reply: 'Attribution only says God causes goodness, not that he is good: a bull is not “healthy” in the way its urine is a sign of health, and a cause need not resemble its effect.',
          counter: 'Aquinas holds that perfections exist in God first and in creatures derivatively, because creatures resemble their creator. But that resemblance is itself something faith must accept, not something analogy proves.',
        },
        {
          point: 'Analogy keeps both God’s transcendence and the possibility of positive speech: “God is good” means something, but not exactly what “Jane is good” means.',
          reply: 'If we do not know what God’s goodness is like, analogy reduces to saying “God is good, in a way we cannot understand”, which is close to the via negativa or to equivocation.',
          counter: 'Barth went further, rejecting analogy of being as presumptuous: knowledge of God comes only from God’s self-revelation, not from creatures.',
        },
      ],
      judgement: 'Analogy is the most effective of the traditional approaches, because it lets believers say positive things about God without collapsing into univocal or equivocal language. But its content is thin: it shows that God’s goodness is related to ours, not what it is like, and it depends on the faith claim that creatures resemble God. It supports meaningful language, but not detailed knowledge.',
      traps: [
        'Confusing attribution and proportion. Learn one clear example of each.',
        'Saying analogy proves God exists. It assumes God and asks how to speak of him.',
      ],
      hint: 'Explain the two kinds of analogy, then test what content they actually give.',
      model:
        'Aquinas’ doctrine of analogy aims to steer between univocal language, which makes God a large creature, and equivocal language, which makes talk of God empty. It has two forms. By attribution, God is called good because he is the cause of goodness in creatures, just as medicine is called “healthy” because it causes health. By proportion, God is good in the way proper to God, as a human is good in the way proper to a human. This seems to give believers what they need: “God is good” means something, but not exactly what “Jane is good” means. The weakness of attribution is that a cause need not resemble its effect, so calling God good because he causes goodness tells us what he does, not what he is. Aquinas replies that perfections exist first in God and only derivatively in creatures, since creatures resemble their creator, but this resemblance is accepted by faith, not shown by analogy. Proportion faces a deeper problem: if we do not know what God’s goodness is like, saying he is good in the way proper to him amounts to saying he is good in a way we cannot understand, which drifts back towards equivocation. Analogy is therefore the most effective middle way for religious language, since it makes positive speech meaningful, but it tells us that God’s goodness is related to ours, not what it is like.',
      why: [
        'It sets up the problem (univocal/equivocal) analogy is meant to solve.',
        'It explains both forms precisely and finds a separate weakness in each.',
        'The judgement credits analogy while stating its exact limit.',
      ],
      cards: [
        ['term', 'Analogy of attribution', 'A word applies to God because he causes the quality in creatures (“healthy” medicine).'],
        ['term', 'Analogy of proportion', 'A quality belongs to each thing in the way proper to its nature.'],
        ['argument', 'Aquinas’ “healthy” example', 'Medicine is healthy as a cause of health; urine as a sign of it.'],
        ['argument', 'The weakness of attribution', 'A cause need not resemble its effect.'],
        ['argument', 'The weakness of proportion', 'If we do not know God’s nature, we do not know what his goodness is like.'],
        ['quote', 'Barth on the analogy of being', '“I regard the analogia entis as the invention of Antichrist.”'],
        ['debate', 'The judgement on analogy', 'The most effective middle way, but its content is thin.'],
      ],
    },
    {
      id: 'symbol',
      deck: 'is symbolic language comprehensible?',
      question: 'Is religious discourse comprehensible if it is symbolic?',
      asked: ['‘Religious language is meaningful only as symbol.’ Discuss.', 'Evaluate Tillich’s view of religious language as symbolic.'],
      line: 'Tillich’s symbols explain how religious language works in worship and why it moves people: symbols participate in what they point to. But if nothing can be said literally about God, there is no way to tell which symbols are true, so symbolic language is comprehensible as expression, but not as a claim about God.',
      moves: [
        {
          point: 'Tillich: religious language is symbolic. Unlike a sign (a traffic light), a symbol “participates in that to which it points”, as a flag carries the power of a nation. Symbols open up levels of reality and of the soul that nothing else can.',
          reply: 'Edwards: if no statement about God is literal, symbolic statements have no literal content and cannot be true or false. We cannot check whether a symbol is apt.',
          counter: 'Tillich does allow one literal statement: that God is being-itself. But many critics think “being-itself” is too abstract to ground anything.',
        },
        {
          point: 'Symbolic language fits how religious people actually speak: “God is my rock”, “the Lamb of God”. It explains why such language moves people and survives cultural change.',
          reply: 'Tillich says symbols can die when they lose their power. But then their value depends on their effect on people, not on truth about God: this is close to treating religion as non-cognitive.',
          counter: 'A believer might accept that: religious language expresses ultimate concern. But most believers think they are saying something true about God, so this changes what religious language is.',
        },
      ],
      judgement: 'Symbolic religious language is comprehensible as expression: Tillich explains its power and how it works in worship. But as a claim about God it is hard to understand, because without some literal content there is no way to judge which symbols are true. The best view is that religious language needs symbol, but also analogy, to say something about God and not only about the believer.',
      traps: [
        'Confusing symbol and sign. The distinction is Tillich’s starting point.',
        'Ignoring Tillich’s one literal statement (God as being-itself).',
      ],
      hint: 'Separate “comprehensible as expression” from “comprehensible as a claim about God”.',
      model:
        'Tillich argued that religious language is symbolic, and distinguished symbols from signs. A sign, such as a red traffic light, points to something without sharing in it; a symbol “participates in that to which it points”, as a national flag carries some of the power and dignity of the nation. Religious symbols, Tillich held, open up levels of reality and of the human soul that literal language cannot reach. This captures something true about how religious language works: phrases such as “God is my rock” or “the Lamb of God” move people and shape their lives in a way no literal description could. Whether such language is comprehensible as a claim about God is a different matter. Paul Edwards argued that if nothing about God can be said literally, symbolic statements have no literal content, so there is no way to say whether they are true or false, or which symbols are apt. Tillich does allow one literal statement, that God is being-itself, but this is so abstract that it can hardly ground the meaning of “rock” or “Lamb”. Tillich also says symbols die when they lose their power, which makes their value depend on their effect on people rather than on truth about God. Symbolic religious language is therefore comprehensible as expression of ultimate concern, but needs something like analogy if it is to say anything true about God.',
      why: [
        'It explains the sign/symbol distinction before evaluating.',
        'It anticipates Tillich’s reply (being-itself) and judges it.',
        'The judgement distinguishes two senses of “comprehensible”.',
      ],
      cards: [
        ['argument', 'Tillich: sign and symbol', 'A sign points; a symbol “participates in that to which it points”.'],
        ['argument', 'Tillich’s example of a symbol', 'A national flag, which carries the power of the nation.'],
        ['quote', 'Tillich: faith is…', '…“the state of being ultimately concerned”.'],
        ['term', 'Ground of being', 'Tillich: God is not a being but being-itself.'],
        ['argument', 'Edwards’ objection to Tillich', 'Without literal content, symbols cannot be true or false.'],
        ['argument', 'Why symbols dying is a problem', 'It ties their value to their effect on people, not truth about God.'],
        ['debate', 'The judgement on symbolic language', 'Comprehensible as expression, but not as a claim about God on its own.'],
      ],
    },
  ],
  essayPlan: {
    question: '‘Aquinas’ analogy enables effective language about God.’ Discuss.',
    thesis: 'Analogy is the most effective middle way, but tells us that God’s goodness is related to ours, not what it is like.',
    paragraphs: [
      'The problem: univocal language makes God too small; equivocal makes talk empty.',
      'Analogy of attribution (healthy medicine) and proportion; strengths.',
      'Weaknesses: a cause need not resemble its effect; proportion drifts to equivocation.',
      'The via negativa as alternative: protects transcendence, says too little.',
      'Tillich’s symbols: powerful as expression, but no literal content (Edwards).',
    ],
    conclusion: 'Analogy makes positive speech about God meaningful, but only thinly; combined with the via negativa it gives the best account of religious language.',
  },
}
