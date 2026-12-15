import type { Guide } from './types'

/** The nature or attributes of God. */
export const NATURE_OF_GOD: Guide = {
  nutshell: [
    'The classical attributes of God are omnipotence, omniscience, omnibenevolence and eternity. Put together, they seem to clash with each other and with human free will.',
    'The central problem: if God knows today what I will freely do tomorrow, how can I be free to do otherwise? And if I am not free, how can God justly reward or punish me?',
    'Boethius: God is eternal, outside time, and sees all times in one “eternal present”, like someone on a hill watching travellers on a road. God sees our free choices; he does not cause them.',
    'Anselm extends this with a four-dimensional picture: all times are equally real and all present to God at once.',
    'Swinburne: God is everlasting, in time. A timeless God could not act or respond. God knows everything logically possible to know, which does not include future free choices.',
    'The exam asks whether the attributes can (or need to) be reconciled, which thinker best explains God and time, and whether God’s power is limited by logic or by God’s own choice.',
  ],
  checklist: [
    'Omnipotence: divine power and self-imposed limitation',
    'Omniscience: divine knowledge, its interaction with time and free will',
    'Benevolence and just judgement, including Boethius on foreknowledge, eternity and free will',
    'Eternity and divine action in time, including Anselm’s four-dimensionalist approach',
    'How far human free will coexists with these attributes',
    'Alternative views of Boethius (Consolation V), Anselm (De Concordia) and Swinburne (Coherence of Theism, Part II)',
  ],
  sections: [
    {
      heading: '1. The attributes and the problem',
      blocks: [
        {
          table: {
            head: ['Attribute', 'Meaning', 'Problem it raises'],
            rows: [
              ['Omnipotence', 'All-powerful', 'Can God do the logically impossible? Can God make a stone too heavy to lift?'],
              ['Omniscience', 'All-knowing', 'If God knows the future, are we free?'],
              ['Omnibenevolence', 'All-good, just', 'Is it just to judge us if our actions are foreknown?'],
              ['Eternity', 'Timeless or everlasting', 'How can a timeless God act in time?'],
            ],
          },
        },
        { p: 'The free will problem as Boethius sets it out: God’s knowledge cannot be wrong. If God foreknows that I will do X, I must do X. So I am not free, and rewarding or punishing me would be unjust. That would conflict with God’s goodness.' },
      ],
    },
    {
      heading: '2. Omnipotence',
      blocks: [
        { p: 'There are three main views of what “all-powerful” means:' },
        {
          list: [
            'God can do absolutely anything, even the logically impossible (Descartes leaned towards this). Problem: it makes talk about God incoherent.',
            'God can do anything that is logically possible (Aquinas). A square circle is not a “thing” at all, so being unable to make one is no limit. Matthew 19:26: “with God all things are possible”.',
            'Self-limitation: God chooses to limit his power, for example to give humans free will, or in the incarnation, when Christ “emptied himself” (kenosis, Philippians 2:7).',
          ],
        },
        { p: 'The stone paradox: if God cannot make a stone too heavy to lift, there is something he cannot do; if he can, there is something he cannot lift. The logical-possibility view answers that “a stone too heavy for an omnipotent being to lift” is a contradiction, so it is not a real task.' },
        { tip: 'The specification debate is whether the attributes are limited by logic or by self-limitation. Name both and choose.' },
      ],
    },
    {
      heading: '3. Boethius: the eternal present',
      blocks: [
        { p: 'Boethius (c. 480–524) wrote The Consolation of Philosophy in prison, awaiting execution. In Book V, Lady Philosophy answers the problem of foreknowledge.' },
        { quote: 'Eternity, then, is the complete possession all at once of illimitable life.', source: 'Boethius, Consolation of Philosophy V.6' },
        {
          list: [
            'God is eternal: not just lasting forever, but outside time altogether. God does not foreknow; God sees all times in one present.',
            'The way something is known depends on the nature of the knower, not the thing known. God’s mode of knowing is eternal.',
            'Two kinds of necessity: simple necessity (all humans die) and conditional necessity (if I see you walking, you must be walking, but my seeing does not make you walk). God’s knowledge only gives conditional necessity.',
            'The image often used: God is like someone on a mountain seeing the whole road at once, watching travellers freely choose their way.',
          ],
        },
        { p: 'So God’s knowledge does not cause our choices, and just reward and punishment, and prayer, still make sense.' },
        {
          strengths: [
            'Solves the foreknowledge problem without limiting God’s knowledge.',
            'Fits a perfect, unchanging God.',
          ],
          weaknesses: [
            'A timeless God cannot act, respond to prayer or have relationships (Swinburne).',
            'Hard to understand: what is it to exist outside time?',
            'If God’s knowledge is unchanging and certain, many argue our actions are still fixed.',
          ],
        },
      ],
    },
    {
      heading: '4. Anselm: four-dimensionalism',
      blocks: [
        { p: 'Anselm, in De Concordia, develops Boethius. All times (past, present and future) are equally real, and God is present to all of them at once, in the way the whole of a room is present to us. Time is a dimension like the three dimensions of space.' },
        { p: 'So God knows our free choices as they really are: as free. His knowledge is of what we do, not a cause of it. Knowing that you sat down yesterday does not mean you were forced to sit; God knowing your future choice does not force it either.' },
        {
          strengths: [
            'Gives a clearer picture of how all times can be present to God.',
            'Fits modern physics, where space and time form one “block”.',
          ],
          weaknesses: [
            'Shares Boethius’ difficulty about how God acts in time.',
            'If the future is already real, it seems fixed, which threatens freedom in another way.',
          ],
        },
      ],
    },
    {
      heading: '5. Swinburne: an everlasting God',
      blocks: [
        { p: 'Richard Swinburne, in The Coherence of Theism (Part II), argues that God is everlasting: in time, without beginning or end.' },
        {
          list: [
            'A timeless God is incoherent: he could not act, respond to prayer, or relate to people. The Bible shows God acting in history and responding.',
            'Omniscience means knowing everything that is logically possible to know. Future free choices are not yet there to be known, so not knowing them is no limit, any more than being unable to make a square circle.',
            'God may also choose to limit his knowledge to leave us free.',
          ],
        },
        {
          strengths: [
            'Fits scripture and a personal God who answers prayer.',
            'Protects human freedom.',
          ],
          weaknesses: [
            'A God who does not know the future seems less than perfect, and less able to keep his promises.',
            'An everlasting God changes, which conflicts with God’s perfection and immutability.',
          ],
        },
        {
          table: {
            head: ['', 'Boethius', 'Anselm', 'Swinburne'],
            rows: [
              ['God and time', 'Timeless', 'Timeless, all times present', 'Everlasting, in time'],
              ['Knows our future?', 'Yes, as present', 'Yes, as real', 'No, not free choices'],
              ['How is freedom kept?', 'Conditional necessity', 'Knowledge is not cause', 'The future is open'],
              ['Main weakness', 'God cannot act', 'Future seems fixed', 'God seems limited'],
            ],
          },
        },
      ],
    },
  ],
  debates: [
    {
      question: 'Is it possible, or necessary, to resolve the conflicts between the divine attributes?',
      for: [
        'Christian belief needs a coherent God; otherwise theism is irrational.',
        'Boethius and Swinburne show that careful definitions can resolve the problems.',
      ],
      against: [
        'Every solution costs something: Boethius loses God’s action in time, Swinburne loses full foreknowledge.',
        'Some theologians say God is beyond full human understanding (the via negativa), so complete resolution is not needed.',
      ],
      judgement: 'Some resolution is necessary for belief to be rational, but it is reasonable to accept that a complete one is beyond us.',
    },
    {
      question: 'Who gives the most useful account of God and time?',
      for: [
        'Boethius: keeps God perfect and all-knowing while protecting freedom.',
        'Anselm: improves Boethius with a clear model.',
      ],
      against: [
        'Swinburne: only an everlasting God can be the personal, acting God of the Bible.',
      ],
      judgement: 'Swinburne is most useful for the God of religious practice and prayer; Boethius is most useful for the God of classical philosophy. Choose and defend which matters more.',
    },
    {
      question: 'Are the attributes limited by logic or by divine self-limitation?',
      for: [
        'Logic: Aquinas and Swinburne; contradictions are not real tasks.',
      ],
      against: [
        'Self-limitation: kenosis and free will show God choosing not to use his full power.',
      ],
      judgement: 'Both: logic defines what omnipotence means, and self-limitation explains how God relates to free creatures.',
    },
  ],
  essayPlan: {
    question: '“Boethius successfully shows that God’s foreknowledge does not remove human free will.” Discuss.',
    thesis: 'Boethius succeeds in showing that God’s knowledge need not cause our actions, but only at the cost of a God who cannot act in time.',
    paragraphs: [
      'The problem: foreknowledge, necessity and just judgement.',
      'Boethius: the eternal present and the two kinds of necessity.',
      'Anselm’s four-dimensionalism as a strengthening, and its cost (a fixed future).',
      'Swinburne’s objection: a timeless God is incoherent, and his everlasting alternative.',
    ],
    conclusion: 'Boethius shows that foreknowledge and freedom are compatible in principle, but Swinburne is right that a timeless God sits awkwardly with the God of the Bible, so the solution succeeds philosophically but not religiously.',
  },
  terms: [
    ['Omnipotence', 'All-powerful.'],
    ['Omniscience', 'All-knowing.'],
    ['Omnibenevolence', 'All-good.'],
    ['Eternal', 'Timeless: outside time.'],
    ['Everlasting', 'In time, without beginning or end.'],
    ['Simple necessity', 'Boethius: what must be by nature (humans die).'],
    ['Conditional necessity', 'Boethius: what must be, given that it is known (if I see you walk, you walk).'],
    ['Four-dimensionalism', 'Anselm: all times are equally real and present to God.'],
    ['Kenosis', 'Self-emptying; God limiting himself in Christ (Philippians 2:7).'],
    ['Immutable', 'Unchanging.'],
  ],
}
