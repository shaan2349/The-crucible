import type { Guide } from './types'

/** Religious language: negative, analogical or symbolic. */
export const RELIGIOUS_LANGUAGE_1: Guide = {
  nutshell: [
    'The problem: our words are made for describing things in the world. God is said to be infinite, transcendent and unlike anything else, so how can ordinary words describe God?',
    'The via negativa (apophatic way): we can only say what God is not. God is not limited, not changing, not physical. Pseudo-Dionysius and Maimonides.',
    'The via positiva (cataphatic way): we can say positive things about God, if we use language carefully. Aquinas says language about God is analogical: neither univocal (the same meaning) nor equivocal (a completely different meaning).',
    'Aquinas’ two analogies: attribution (God is the cause of the good in creatures, so “good” applies to God first) and proper proportion (each thing has a quality in proportion to its nature: a dog’s life, a human’s life, God’s life).',
    'Tillich: religious language is almost entirely symbolic. Symbols point beyond themselves and participate in what they point to. God is not a being but “being-itself”, the object of ultimate concern.',
    'The exam asks you to compare the usefulness of these approaches, and whether each actually enables understanding.',
  ],
  checklist: [
    'The apophatic way (via negativa): theological language as best approached by negation',
    'The cataphatic way (via positiva): religious language as analogy',
    'Aquinas’ analogy of attribution and analogy of proper proportion (Summa Theologiae I.13)',
    'Religious language as symbol: Tillich’s view of theological language as almost entirely symbolic (Dynamics of Faith, Part 3)',
  ],
  sections: [
    {
      heading: '1. The problem of religious language',
      blocks: [
        {
          table: {
            head: ['Term', 'Meaning', 'Example'],
            rows: [
              ['Univocal', 'A word means exactly the same in two uses', '“Good dog” and “good God” mean the same: makes God too like us (anthropomorphism)'],
              ['Equivocal', 'A word means something completely different', 'A cricket “bat” and an animal “bat”: then we know nothing about God'],
              ['Analogical', 'Related but not identical meanings', '“Good” said of God is connected to, but greater than, “good” said of people'],
            ],
          },
        },
        { p: 'Cognitive language makes factual claims that can be true or false. Non-cognitive language expresses attitudes, feelings or commitments. Most traditional theology treats religious language as cognitive.' },
      ],
    },
    {
      heading: '2. The via negativa (apophatic way)',
      blocks: [
        { p: 'Because God is beyond all human concepts, any positive description limits God. So the only accurate way to speak of God is by negation: saying what God is not.' },
        { scholar: 'Pseudo-Dionysius (c. 500)', view: 'In The Mystical Theology, God is beyond being and beyond all names. The soul rises to God by stripping away every concept, into a “cloud of unknowing” or “divine darkness”, where God is met in silence.' },
        { scholar: 'Moses Maimonides (1138–1204)', view: 'Each negation brings us closer to God. His example: someone who learns by negations that a ship is not an animal, not a mineral, not flat, and so on, comes close to knowing what a ship is.' },
        {
          strengths: [
            'Respects God’s transcendence and avoids anthropomorphism.',
            'Fits mystical experience, which is ineffable (James).',
            'Has a long tradition in Christianity, Judaism and Islam.',
          ],
          weaknesses: [
            'Gives no positive content: saying what God is not does not tell us what God is.',
            'Maimonides’ ship example only works because the person already knows what a ship is (Brian Davies).',
            'Not how believers speak: scripture says God is love, a shepherd, a father.',
            'Negations can be applied to nothing: “not physical, not changing” fits an empty concept too.',
          ],
        },
      ],
    },
    {
      heading: '3. The via positiva and Aquinas’ analogy',
      blocks: [
        { p: 'The via positiva makes positive statements about God, based on revelation and on reason. Aquinas (Summa Theologiae I.13) argued that words about God are used analogically.' },
        {
          table: {
            head: ['Analogy', 'How it works', 'Example'],
            rows: [
              ['Attribution', 'God is the cause of good things in creation, so qualities in creatures belong primarily to God, their cause.', 'Urine is “healthy” because it shows a healthy bull; the bull is healthy in the primary sense. Bread can be “good” because the baker is good.'],
              ['Proper proportion', 'A quality belongs to each thing in proportion to its nature.', 'A plant is alive, a dog is alive, a human is alive, God is alive: each in the way proper to what it is. God’s goodness is infinitely greater, in proportion to God’s nature.'],
            ],
          },
        },
        { p: 'Ian Ramsey later developed analogy with “models and qualifiers”: a model (God is good) is qualified (God is infinitely good) until it produces a disclosure, a moment when “the penny drops”.' },
        {
          strengths: [
            'Allows meaningful positive speech about God without anthropomorphism.',
            'Fits how scripture and believers actually talk.',
            'Grounded in a theory of creation: creatures reflect their creator.',
          ],
          weaknesses: [
            'Relies on belief in God as creator: an unbeliever will not accept attribution.',
            'We still do not know what “infinitely good” means; analogy may collapse into equivocal language.',
            'Swinburne: “good” is not a special analogical word; it is used univocally but applied to a greater being.',
          ],
        },
        { tip: 'The specification asks whether Aquinas’ analogy “remains valuable” today: this links to the comparison with Wittgenstein in Religious language: twentieth-century perspectives.' },
      ],
    },
    {
      heading: '4. Tillich: religious language as symbol',
      blocks: [
        { p: 'Paul Tillich (1886–1965), in Dynamics of Faith (Part 3), argued that religious language is almost entirely symbolic. The only non-symbolic statement about God is that God is “being-itself”, the ground of being.' },
        { quote: 'Faith is the state of being ultimately concerned.', source: 'Tillich, Dynamics of Faith (1957)' },
        {
          list: [
            'A sign points to something but has no connection with it (a red traffic light). A symbol points beyond itself and participates in what it points to (a national flag shares in the power and dignity of the nation).',
            'Symbols open up levels of reality otherwise closed to us, and unlock dimensions of our own soul.',
            'Symbols cannot be invented at will; they grow out of the collective unconscious of a group, and they die when they no longer speak to people.',
            'God is not a being who exists alongside others; God is being-itself, the object of our ultimate concern. Talk of God as father, king or shepherd is symbolic.',
          ],
        },
        {
          strengths: [
            'Explains the power religious language has for believers.',
            'Fits the poetry, imagery and ritual of religion.',
            'Avoids treating God as an object among others.',
          ],
          weaknesses: [
            'Symbols are vague: what does a symbol participate in, and how?',
            'John Hick: the idea of “participation” is unclear, and a symbol cannot be true or false, so it gives no knowledge.',
            'Believers mean that God really is loving, not just that “love” is a symbol; Tillich may turn religion into psychology.',
            'Symbols can be interpreted in many incompatible ways.',
          ],
        },
      ],
    },
  ],
  debates: [
    {
      question: 'Does the via negativa enable effective understanding of God?',
      for: [
        'It preserves God’s mystery and transcendence.',
        'It matches the experience of mystics.',
      ],
      against: [
        'It gives no positive content to believe or worship.',
        'It cannot explain scripture’s positive claims.',
      ],
      judgement: 'The via negativa is a useful corrective, reminding us that God exceeds our concepts, but it cannot be the only way to speak of God.',
    },
    {
      question: 'Does Aquinas’ analogy support effective language about God?',
      for: [
        'It finds a middle path between univocal and equivocal.',
        'It explains how believers can speak meaningfully.',
      ],
      against: [
        'Analogy of attribution only works if you already believe God is the creator.',
        'The content of “infinitely good” is unclear.',
      ],
      judgement: 'Analogy works well within faith, but gives little to those who do not already believe.',
    },
    {
      question: 'Is religious discourse comprehensible if it is symbolic?',
      for: [
        'Symbols communicate meaning that literal language cannot.',
        'Tillich explains why religious language moves people.',
      ],
      against: [
        'Symbols are vague and cannot be true or false (Hick).',
        'Believers usually think they are making factual claims.',
      ],
      judgement: 'Symbolic language is comprehensible as expressing and shaping faith, but it struggles to make truth claims, so it is incomplete.',
    },
  ],
  essayPlan: {
    question: 'Critically compare the via negativa and analogy as ways of talking about God.',
    thesis: 'Analogy is more useful than the via negativa because it allows positive speech, but the via negativa is a necessary corrective to its limits.',
    paragraphs: [
      'The problem: univocal and equivocal language, transcendence.',
      'The via negativa: Pseudo-Dionysius and Maimonides; strengths (transcendence) and weaknesses (no content, Davies on the ship).',
      'Analogy: attribution and proportion; strengths (meaningful positive speech) and weaknesses (relies on faith, vague).',
      'Comparison: both accept God is beyond us; analogy fits scripture and worship. Tillich as a third option.',
    ],
    conclusion: 'Analogy is the more useful approach because believers need to say what God is, but it works best alongside the via negativa, which reminds them that all such language falls short.',
  },
  terms: [
    ['Apophatic', 'Speaking of God by negation (via negativa).'],
    ['Cataphatic', 'Speaking of God positively (via positiva).'],
    ['Univocal', 'A word with the same meaning in two uses.'],
    ['Equivocal', 'A word with different meanings in two uses.'],
    ['Analogy of attribution', 'Qualities belong to God as their cause.'],
    ['Analogy of proper proportion', 'Qualities belong to each thing in proportion to its nature.'],
    ['Symbol', 'Tillich: points beyond itself and participates in what it points to.'],
    ['Ultimate concern', 'Tillich: what matters most to a person; the object of faith.'],
    ['Being-itself', 'Tillich: God as the ground of all being, not one being among others.'],
    ['Anthropomorphism', 'Describing God in human terms.'],
  ],
}
