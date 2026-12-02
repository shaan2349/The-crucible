import type { Notes } from '../types'

/** Full notes: Year 13 Philosophy of Religion. */
export const PHILOSOPHY13: Record<string, Notes> = {
  'nature-of-god': {
    overview:
      'Christian theism describes God as omnipotent, omniscient, omnibenevolent and eternal. But are these attributes coherent, together and with human free will? The specification focuses on God’s knowledge and our freedom, and on God’s relationship with time, comparing Boethius, Anselm and Swinburne.',
    sections: [
      {
        heading: 'Omnipotence',
        body: [
          'Omnipotence means unlimited power. A simple view says God can do absolutely anything, including the logically impossible (Descartes leaned towards this). But this leads to paradoxes: can God create a stone so heavy he cannot lift it? Either answer seems to limit God.',
          'Aquinas held that God can do anything that is logically possible. A square circle is not a “thing” God cannot make; it is a meaningless combination of words. So the logically impossible is no limit on God’s power. Aquinas also held that God cannot do what conflicts with his nature, such as sin.',
          'Another view is divine self-limitation: God freely limits his own power, for example to give humans genuine freedom, or in the incarnation, where Christ “emptied himself” (kenosis, Philippians 2:7).',
        ],
        evaluate: [
          'Aquinas’ view avoids the paradoxes, but some say it is a redefinition: God becomes “able to do what is possible”, which sounds less than omnipotent.',
          'Self-limitation fits Christian belief in love and freedom, but raises the question of why God does not intervene to prevent great evils.',
        ],
      },
      {
        heading: 'Omniscience and the problem of free will',
        body: [
          'Omniscience means knowing everything. If God knows today, infallibly, what I will choose tomorrow, then it seems I cannot choose otherwise, since God cannot be wrong. Then my choice is not free, and it seems unjust for God to reward or punish it.',
          'This problem is central to the topic: the specification asks you to consider how God’s knowledge relates to human free will and to God’s justice in judging.',
        ],
      },
      {
        heading: 'Boethius: the eternal present',
        body: [
          'Boethius (c. 480–524) wrote The Consolation of Philosophy in prison while awaiting execution. In Book V, Lady Philosophy answers his worry about foreknowledge and freedom.',
          'God is eternal, which Boethius defines as “the complete possession all at once of illimitable life”. God does not experience time as a sequence; all moments are present to him at once. So God does not, strictly, foreknow anything: he sees our choices as present, as someone on a high peak sees the whole road below.',
          'Seeing an action does not cause it. If I watch someone walking, my knowledge does not make them walk. Boethius distinguishes simple necessity (what must be so by nature, such as that humans are mortal) from conditional necessity (if I see you walking, you must be walking, but you walk freely). God’s knowledge only imposes conditional necessity on our choices, which is compatible with freedom.',
        ],
        quotes: [['Eternity, then, is the complete possession all at once of illimitable life.', 'Boethius, Consolation of Philosophy V.6']],
        evaluate: [
          'Strength: it seems to preserve both perfect knowledge and freedom, and fits the idea of God as unchanging.',
          'Weakness: a timeless God seems unable to act in time, respond to prayer or change in relationship with people, as the Bible describes.',
          'If my future choice is already “there” for God, it may seem already fixed, which still threatens freedom.',
        ],
      },
      {
        heading: 'Anselm: the four-dimensionalist approach',
        body: [
          'Anselm, in De Concordia (On the Harmony of Foreknowledge, Predestination and Grace with Free Choice), develops Boethius’ view. All times, past, present and future, are equally real; God is present to all of them at once, in the way that three-dimensional space is all present to us.',
          'So God knows our free choices as they actually are, as free. His knowledge is of what we freely do, not a cause of it. Just as my knowing that you sat down yesterday does not mean you were forced to sit, God’s knowledge of your future does not force it.',
        ],
        evaluate: [
          'It strengthens Boethius by giving a picture of how all times can be present to God.',
          'But it shares Boethius’ difficulty: a God outside time seems unable to interact with people in time.',
        ],
      },
      {
        heading: 'Swinburne: an everlasting God',
        body: [
          'Richard Swinburne, in The Coherence of Theism (Part II), argues that God is everlasting, not timeless: God exists in time, without beginning or end.',
          'He argues that a timeless God is incoherent: God could not act, respond to prayer, or have a relationship with people. The Bible portrays God acting in history, changing his mind and responding, which fits an everlasting God better.',
          'On omniscience, Swinburne argues that God knows everything that it is logically possible to know. Future free choices are not yet there to be known, so not knowing them is no more a limit on God than not being able to make a square circle. God may also choose to limit his knowledge to give us freedom.',
        ],
        evaluate: [
          'Strength: it fits scripture and protects human freedom.',
          'Weakness: a God who does not know the future seems less than perfect, and less able to guarantee his promises.',
        ],
      },
    ],
    terms: [
      ['Omnipotence', 'unlimited power; for Aquinas, power to do anything logically possible'],
      ['Omniscience', 'knowing everything (that can be known)'],
      ['Omnibenevolence', 'perfect goodness'],
      ['Eternal', 'timeless: outside time'],
      ['Everlasting', 'in time, without beginning or end'],
      ['Simple / conditional necessity', 'necessary by nature / necessary given something else'],
      ['Divine self-limitation', 'God freely limiting his power or knowledge'],
      ['Kenosis', 'self-emptying (Philippians 2:7)'],
    ],
    evaluation: {
      forLabel: 'A timeless, all-knowing God is coherent',
      againstLabel: 'Problems',
      for: [
        'Boethius’ eternal present separates knowledge from causation.',
        'Anselm explains how all times can be present to God.',
        'An unchanging God is perfect.',
      ],
      against: [
        'A timeless God cannot act in time or respond to prayer.',
        'Foreknown choices may still seem fixed.',
        'Swinburne’s alternative limits God’s knowledge.',
      ],
    },
    examTips: [
      'Specification debates: the extent to which the attributes of God can be held together; whether God’s knowledge and human free will are compatible; whether Boethius, Anselm or Swinburne gives the best account of God and time.',
      'Distinguish eternal and everlasting precisely.',
      'Always link back to justice: can God fairly judge foreknown actions?',
    ],
  },

  'religious-language-1': {
    overview:
      'God is said to be beyond human understanding, yet believers use ordinary words about him. Can those words mean anything? This topic covers three approaches: the via negativa (apophatic way), the via positiva (cataphatic way) through Aquinas’ analogy, and Tillich’s account of religious language as symbol.',
    sections: [
      {
        heading: 'The problem of religious language',
        body: [
          'Ordinary words get their meaning from finite things in our experience. God is believed to be infinite, transcendent and unlike anything else. So using words such as “good”, “wise” or “loving” of God seems either to make God too like us (anthropomorphism) or to say nothing at all.',
        ],
      },
      {
        heading: 'The via negativa (apophatic way)',
        body: [
          'The via negativa holds that we can only speak truly about God by saying what God is not. God is not finite, not changing, not material, not limited. Each negation removes a false idea, leading the mind towards God, who lies beyond all concepts.',
          'Pseudo-Dionysius (c. 500), in The Mystical Theology, described approaching God through darkness and unknowing, by stripping away all affirmations. Moses Maimonides (1138–1204), the Jewish philosopher, argued in The Guide for the Perplexed that negative statements bring us closer to God, whereas positive ones risk idolatry.',
        ],
        evaluate: [
          'Strength: it protects God’s transcendence and fits mystical experience, which is often ineffable.',
          'Weakness: saying only what God is not may say nothing; Brian Davies observes that a list of negations could fit something quite different from God.',
          'It clashes with scripture and worship, which speak positively of God as loving and faithful.',
        ],
      },
      {
        heading: 'The via positiva and Aquinas’ analogy',
        body: [
          'The via positiva (cataphatic way) holds that we can say positive things about God. Aquinas, in the Summa Theologica (I, q.13), argued that words are not used of God univocally (with exactly the same meaning as of humans) nor equivocally (with a completely different meaning), but analogically.',
          'Analogy of attribution: a quality can be attributed to God because God is its cause. Aquinas’ example: we call urine “healthy” because it is a sign of health in the animal; the health is really in the animal. Similarly, creatures are good because God is their source, so goodness is attributed to God as its cause, in a higher way.',
          'Analogy of proportion (proportionality): a quality belongs to each thing in proportion to its nature. A good dog and a good person are good in ways proper to each. So God is good in the way proper to God, which infinitely exceeds human goodness.',
        ],
        evaluate: [
          'Strength: it allows meaningful, positive talk about God while respecting his transcendence.',
          'Weakness: analogy of attribution only tells us what God causes, not what God is; analogy of proportion tells us God is good “in God’s way”, which we cannot know.',
          'It assumes a causal link between God and creation that only a believer would accept.',
        ],
      },
      {
        heading: 'Tillich: religious language as symbol',
        body: [
          'Paul Tillich (1886–1965), in Dynamics of Faith (1957), argued that religious language is symbolic. He distinguished signs from symbols. A sign points to something beyond itself by convention, like a road sign. A symbol also points beyond itself, but participates in what it points to: a national flag shares in the power and dignity of the nation.',
          'Symbols open up levels of reality otherwise closed to us, and unlock dimensions of our own soul. They cannot be invented at will; they grow out of the collective unconscious of a community and die when they lose their power.',
          'For Tillich, God is not a being among other beings, but being-itself, the ground of being, and the object of our ultimate concern. The only non-symbolic statement about God is that God is being-itself; everything else is symbol.',
        ],
        quotes: [['Faith is the state of being ultimately concerned.', 'Tillich, Dynamics of Faith (1957)']],
        evaluate: [
          'Strength: it explains the power religious language has to move and transform people.',
          'Weakness: “participation” is unclear; symbols are open to subjective interpretation and cannot be shown true or false.',
          'John Hick and others questioned whether symbols point to anything real at all.',
        ],
      },
    ],
    terms: [
      ['Apophatic / via negativa', 'speaking of God by negation'],
      ['Cataphatic / via positiva', 'speaking of God positively'],
      ['Univocal', 'same meaning in both uses'],
      ['Equivocal', 'different meaning in each use'],
      ['Analogical', 'related but not identical meanings'],
      ['Analogy of attribution', 'a quality said of God as its cause'],
      ['Analogy of proportion', 'a quality said of God in proportion to his nature'],
      ['Symbol', 'points to and participates in what it represents (Tillich)'],
      ['Ground of being', 'Tillich’s description of God as being-itself'],
    ],
    evaluation: {
      forLabel: 'Religious language can be meaningful',
      againstLabel: 'Doubts',
      for: [
        'Analogy allows true but limited statements.',
        'Symbols capture depth and power.',
        'The via negativa protects transcendence.',
      ],
      against: [
        'Negations alone say nothing.',
        'Analogy assumes what it needs (a link to God).',
        'Symbols are vague and untestable.',
      ],
    },
    examTips: [
      'Specification debates: which approach is most useful in understanding religious language; whether the via negativa enables meaningful understanding of God; whether analogy and symbol are comprehensible.',
      'Distinguish attribution and proportion with examples.',
    ],
  },

  'religious-language-2': {
    overview:
      'In the twentieth century, philosophers questioned whether religious statements are even meaningful. This topic covers logical positivism and Ayer’s verification principle, the falsification symposium (Flew, Hare and Mitchell), and Wittgenstein’s language games, and compares cognitive and non-cognitive views of religious language.',
    sections: [
      {
        heading: 'Cognitive and non-cognitive language',
        body: [
          'Cognitive language makes factual claims that can be true or false: “water boils at 100°C”. Non-cognitive language expresses attitudes, commands or ways of life, and is not true or false in the same way: “Hooray!”',
          'Aquinas treats religious language as cognitive: “God exists” is a factual claim. Others, including Wittgenstein on some readings, treat it as non-cognitive.',
        ],
      },
      {
        heading: 'Logical positivism and Ayer',
        body: [
          'The logical positivists of the Vienna Circle held that meaningful statements must be either analytic (true by definition) or empirically verifiable. A. J. Ayer brought these ideas to Britain in Language, Truth and Logic (1936).',
          'Strong verification: a statement is meaningful only if it can be conclusively verified by experience. Ayer accepted this was too strict, since it would rule out general laws and historical claims. He adopted weak verification: a statement is meaningful if some observation would be relevant to its truth, making it more or less probable.',
          'On either version, “God exists” is neither analytic nor verifiable, so Ayer concluded it is literally meaningless, not false. Atheism (“God does not exist”) is equally meaningless.',
        ],
        evaluate: [
          'The verification principle is itself neither analytic nor empirically verifiable, so by its own standard it is meaningless.',
          'It rules out much meaningful language, including ethics, aesthetics and statements about the distant past.',
          'John Hick replied with eschatological verification: religious claims could be verified after death. In his parable of the Celestial City, two travellers on a road disagree whether it leads anywhere; only at the end will one be proved right. The disagreement is meaningful now.',
        ],
      },
      {
        heading: 'The falsification symposium',
        body: [
          'In 1950, in the debate later published as “Theology and Falsification”, Antony Flew argued that a meaningful assertion must rule something out: we must be able to say what would count against it.',
          'Flew’s parable of the invisible gardener (adapted from John Wisdom): two explorers find a clearing with flowers and weeds. One says a gardener tends it; the other denies it. They watch, set up electric fences and bloodhounds, but no gardener appears. The believer insists the gardener is invisible, intangible and undetectable. Flew asks: how does this differ from no gardener at all? A claim qualified until nothing could count against it “dies the death of a thousand qualifications”.',
          'R. M. Hare replied with the idea of a blik: a fundamental, unfalsifiable way of seeing the world. His parable: a student is convinced the dons want to murder him; however kind they are, he takes it as a sign of their cunning. His blik is insane, but we all have bliks, such as trust in the regularity of nature, and they matter enormously because they shape how we live.',
          'Basil Mitchell replied with the parable of the partisan and the Stranger. In an occupied country, a partisan meets a Stranger who claims to lead the resistance. Sometimes the Stranger seems to help, sometimes to work with the enemy. The partisan admits these are trials of his faith, but keeps trusting because of his encounter. Mitchell argued that believers do let evidence count against their beliefs (the problem of evil troubles them), but have reasons to keep trusting.',
        ],
        quotes: [['A fine brash hypothesis may thus be killed by inches, the death by a thousand qualifications.', 'Antony Flew, “Theology and Falsification” (1950)']],
        evaluate: [
          'Flew presses a fair challenge: believers should say what their claims rule out.',
          'Hare shows everyone has unfalsifiable bliks, but his account seems to make religious belief non-cognitive, which many believers reject.',
          'Mitchell keeps religious belief cognitive and reasonable, and is often judged the strongest reply.',
        ],
      },
      {
        heading: 'Wittgenstein: language games',
        body: [
          'In his later work, the Philosophical Investigations (1953), Ludwig Wittgenstein rejected the idea that words get meaning by picturing facts. The meaning of a word is its use in a language game, a rule-governed activity embedded in a form of life.',
          'Religious language is one such game. Words such as “God” or “sin” get their meaning from their use in worship, prayer and moral life. Those outside the game may not understand them; it is a mistake to judge them by the rules of science.',
          'This approach (developed by D. Z. Phillips) protects religious language from verification and falsification, but at a cost: it may imply that religious claims are not about objective facts.',
        ],
        evaluate: [
          'Strength: it describes how religious language actually functions in believers’ lives.',
          'Weakness: most believers think “God exists” is a fact, not just a move in a game; language games may make religion immune from criticism.',
        ],
      },
    ],
    terms: [
      ['Cognitive / non-cognitive', 'fact-stating / expressing attitudes or ways of life'],
      ['Logical positivism', 'only analytic or verifiable statements are meaningful'],
      ['Strong / weak verification', 'conclusively verifiable / made probable by evidence'],
      ['Eschatological verification', 'Hick: verifiable after death'],
      ['Falsification', 'a meaningful claim must rule something out'],
      ['Blik', 'Hare: an unfalsifiable way of seeing the world'],
      ['Language game', 'Wittgenstein: language governed by the rules of a form of life'],
    ],
    evaluation: {
      forLabel: 'Religious language is meaningful',
      againstLabel: 'It is not (or not as fact)',
      for: [
        'The verification principle refutes itself.',
        'Mitchell: believers do let evidence count.',
        'Wittgenstein: meaning is use.',
        'Hick: claims may be verified after death.',
      ],
      against: [
        'Flew: unfalsifiable claims assert nothing.',
        'Ayer: unverifiable claims are meaningless.',
        'Language games may cut religion off from truth.',
      ],
    },
    examTips: [
      'Specification debates: whether any version of the verification principle makes religious language meaningless; whether the falsification symposium has any value; whether religious language is better understood as cognitive or non-cognitive.',
      'Do not confuse verification (Ayer) and falsification (Flew).',
    ],
  },
}
