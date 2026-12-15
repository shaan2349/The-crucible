import type { Guide } from './types'

/** Arguments based on observation: teleological and cosmological. */
export const ARGUMENTS_OBSERVATION: Guide = {
  nutshell: [
    'These are a posteriori, inductive arguments: they start from what we observe in the world and argue to God as the best explanation. The conclusion is probable, not certain.',
    'The teleological (design) argument: the world shows order and purpose, so it needs a designer. Aquinas’ Fifth Way uses the arrow and the archer; Paley uses the watch found on a heath.',
    'The cosmological argument: the world exists and changes, so something must have started it. Aquinas’ first three Ways argue from motion, cause and contingency to an unmoved mover, uncaused cause and necessary being.',
    'Hume attacks both: we have no experience of universes being made, the analogy with machines is weak, the designer need not be the God of Christianity, and order could arise by chance.',
    'Darwin’s evolution by natural selection explains apparent design without a designer (Dawkins’ “blind watchmaker”).',
    'The exam asks whether a posteriori beats a priori, whether design survives “chance”, whether cosmological arguments jump to a transcendent creator, and whether their fallacies can be overcome.',
  ],
  checklist: [
    'The teleological argument, including Aquinas’ Fifth Way',
    'The teleological argument, including Paley',
    'The cosmological argument, including Aquinas’ first three Ways',
    'Hume’s criticisms of arguments from natural religion (Dialogues, Part II)',
    'The challenge of evolution',
  ],
  sections: [
    {
      heading: '1. How these arguments work',
      blocks: [
        { p: 'An a posteriori argument depends on experience: it starts from facts we observe (the world is ordered; things change; things exist). An a priori argument (such as the ontological argument) works from definitions alone.' },
        { p: 'These arguments are inductive: the premises make the conclusion likely, but do not guarantee it. Their supporters say this is a strength, because they start from evidence everyone can see.' },
        {
          table: {
            head: ['', 'A posteriori (observation)', 'A priori (reason)'],
            rows: [
              ['Starts from', 'Experience of the world', 'Definitions and logic'],
              ['Type', 'Usually inductive', 'Usually deductive'],
              ['Conclusion', 'Probable', 'Certain, if valid and premises true'],
              ['Examples', 'Teleological, cosmological', 'Ontological'],
            ],
          },
        },
      ],
    },
    {
      heading: '2. Aquinas’ Fifth Way (teleological)',
      blocks: [
        { p: 'Thomas Aquinas (1225–1274) gives five ways of showing God exists in the Summa Theologiae (I.2.3). The Fifth Way is from the governance of the world.' },
        {
          list: [
            'Things without intelligence (natural bodies) act for an end: they behave regularly to achieve the best result.',
            'Things without intelligence cannot move towards an end by themselves.',
            'An arrow reaches its target only because an archer directs it.',
            'So some intelligent being directs all natural things to their end, “and this being we call God”.',
          ],
        },
        { p: 'Aquinas’ argument is about regularity and purpose in how things behave (design qua regularity), not just about complex parts. It draws on Aristotle’s final cause.' },
      ],
    },
    {
      heading: '3. Paley’s watch',
      blocks: [
        { p: 'William Paley, in Natural Theology (1802, chapters 1–2), imagines crossing a heath. If he struck his foot against a stone, he might think it had always been there. But if he found a watch, he would conclude it had a maker, because its parts are put together for a purpose: to tell the time.' },
        { p: 'The world, and especially living things such as the eye, show the same complex arrangement of parts for a purpose, far more than a watch. So the world must also have a designer: God.' },
        { p: 'Paley anticipates objections. It does not matter if we have never seen a watch made; if the watch were imperfect, it was still designed; and if it could make copies of itself, that would only add to our admiration of its maker.' },
        { p: 'Paley also argues from regularity: the planets move in regular orbits held by gravity, which suggests a designer of the laws of nature.' },
      ],
    },
    {
      heading: '4. Aquinas’ first three Ways (cosmological)',
      blocks: [
        {
          table: {
            head: ['Way', 'Starts from', 'Argument', 'Concludes'],
            rows: [
              ['1. Motion', 'Things change', 'Change is moving from potentiality to actuality, and needs something already actual (fire makes wood hot). There cannot be an infinite chain of movers.', 'An unmoved mover'],
              ['2. Cause', 'Things are caused', 'Nothing causes itself. There cannot be an infinite regress of efficient causes, or there would be no first cause and so no later ones.', 'An uncaused first cause'],
              ['3. Contingency', 'Things come into and go out of existence', 'If everything were contingent, at some time nothing would have existed, and nothing would exist now. So something must exist necessarily.', 'A necessary being'],
            ],
          },
        },
        { tip: 'Aquinas’ infinite regress is about a chain of dependence now (like a hand moving a stick moving a stone), not necessarily a chain back in time. Saying this impresses examiners.' },
        { p: 'Frederick Copleston defended the argument from contingency against Bertrand Russell in a 1948 BBC radio debate. Copleston said the universe needs a sufficient reason outside itself; Russell refused the question:' },
        { quote: 'I should say that the universe is just there, and that’s all.', source: 'Bertrand Russell, BBC radio debate with Copleston (1948)' },
      ],
    },
    {
      heading: '5. Hume’s criticisms',
      blocks: [
        { p: 'David Hume (1711–1776), in Dialogues Concerning Natural Religion (1779), attacks arguments from “natural religion”. The sceptic Philo makes most of the criticisms.' },
        {
          list: [
            'The analogy is weak: the universe is not very like a machine. It is as much like an animal or a vegetable, which grow rather than being made.',
            'We have no experience of universes being made, so we cannot judge what causes them. We know watches have makers because we have seen them made.',
            'The designer need not be the God of Christianity: it could be a team of gods, an infant god, or an old and failing one. Like effects prove only like causes.',
            'Imperfection and suffering in the world suggest, if anything, a limited or careless designer.',
            'The Epicurean hypothesis: given infinite time, matter in random motion could settle by chance into a stable, ordered state.',
            'Against the cosmological argument: we cannot move from causes within the universe to a cause of the whole universe (the fallacy of composition), and if each part is explained, there is nothing left to explain.',
          ],
        },
      ],
    },
    {
      heading: '6. The challenge of evolution',
      blocks: [
        { p: 'Charles Darwin’s On the Origin of Species (1859) explains how living things come to seem designed. Random variation, competition and the survival of the fittest, over vast time, produce complex organs such as the eye without anyone planning them.' },
        { scholar: 'Richard Dawkins, The Blind Watchmaker (1986)', view: 'Natural selection is a “blind watchmaker”: it has no foresight or purpose, yet produces the appearance of design. Paley’s argument is defeated.' },
        { p: 'Responses:' },
        {
          list: [
            'F. R. Tennant’s anthropic argument: the conditions for life (the right planet, the right physics) are so finely balanced that they suggest a designer. His aesthetic argument: beauty has no survival value, so it points to a God who wanted us to enjoy the world.',
            'Fine-tuning: the constants of physics fall in a very narrow range that allows life.',
            'Evolution may be the way God designs: the laws that make evolution possible still need explaining (this answers Paley, not Aquinas).',
          ],
        },
        {
          strengths: [
            'Starts from evidence anyone can observe.',
            'Fine-tuning gives the argument new life against “chance”.',
            'Fits ordinary reasoning: we infer designers from design.',
          ],
          weaknesses: [
            'Evolution explains biological design naturally.',
            'Even if it works, it does not show the God of classical theism.',
            'The multiverse could explain fine-tuning without God.',
          ],
        },
      ],
    },
  ],
  debates: [
    {
      question: 'Is a posteriori more persuasive than a priori?',
      for: [
        'It starts from evidence everyone shares, not definitions some may reject.',
        'It matches how we reason in science and daily life.',
      ],
      against: [
        'Its conclusions are only probable, and the evidence can be read in other ways.',
        'A valid a priori argument would give certainty, which is what belief in God claims.',
      ],
      judgement: 'A posteriori arguments are more persuasive to most people, but only as a cumulative case: none proves God on its own.',
    },
    {
      question: 'Can the design argument be defended against “chance”?',
      for: [
        'Fine-tuning makes chance extremely improbable.',
        'Tennant: beauty and the fitness of the universe for life are not explained by natural selection.',
      ],
      against: [
        'Hume’s Epicurean hypothesis and natural selection both show order arising without a designer.',
        'The multiverse and the anthropic principle: we could only observe a universe that permits us.',
      ],
      judgement: 'Paley’s biological argument fails after Darwin, but an argument from the laws and constants of the universe still has force, though it falls short of proof.',
    },
    {
      question: 'Do cosmological arguments jump to a transcendent creator?',
      for: [
        'The fallacy of composition: what is true of parts need not be true of the whole.',
        'Even a first cause need not be personal, good or the God of Christianity.',
        'Russell: the universe may simply be a brute fact.',
      ],
      against: [
        'Aquinas argues that the first cause must be pure actuality, so unchanging and unlimited, which matches God.',
        'Leibniz’s principle of sufficient reason: refusing to explain the universe is arbitrary.',
      ],
      judgement: 'The argument shows at most that there is a necessary being. Calling it God needs further argument or faith, so the critics are right about the gap.',
    },
  ],
  essayPlan: {
    question: '“Hume’s criticisms defeat the teleological argument.” Discuss.',
    thesis: 'Hume and Darwin defeat the teleological argument as a proof, but not as a reasonable inference from the fine-tuning of the universe.',
    paragraphs: [
      'Set out Aquinas’ Fifth Way and Paley’s watch, and the inference from order to designer.',
      'Hume: weak analogy, no experience of universes being made, the designer need not be God. Strong against Paley’s machine analogy.',
      'Evolution adds what Hume lacked: a mechanism. Dawkins’ blind watchmaker.',
      'Counter: Tennant and fine-tuning move the argument from organisms to the laws of nature, which evolution cannot explain.',
    ],
    conclusion: 'Hume’s criticisms, with Darwin, defeat the argument as proof of the Christian God, but they do not defeat an argument from fine-tuning, which keeps design a reasonable, if unproven, conclusion.',
  },
  terms: [
    ['A posteriori', 'Known from experience.'],
    ['Inductive', 'Premises make the conclusion probable, not certain.'],
    ['Teleological', 'From telos, purpose: the design argument.'],
    ['Cosmological', 'From cosmos: the argument from the existence of the universe.'],
    ['Infinite regress', 'An endless chain of causes with no first.'],
    ['Contingent', 'Could have not existed; depends on something else.'],
    ['Necessary being', 'A being that cannot not exist.'],
    ['Fallacy of composition', 'Assuming what is true of the parts is true of the whole.'],
    ['Epicurean hypothesis', 'Hume: order could arise by chance over infinite time.'],
    ['Fine-tuning', 'The constants of physics fall in the narrow range that allows life.'],
  ],
}
