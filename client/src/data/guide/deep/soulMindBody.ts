import type { Upgrade } from './types'

export const SOUL_MIND_BODY: Upgrade = {
  exam: [
    { p: 'Soul, mind and body is a Year 12 topic on Paper 1 (Philosophy of Religion). Each essay is worth 40 marks: 16 for knowledge (AO1) and 24 for evaluation (AO2). It covers Plato and Descartes (substance dualism), Aristotle (the soul as form of the body), and materialist critiques (Ryle, Dawkins).' },
    {
      table: {
        head: ['The question asks…', 'What it is really testing'],
        rows: [
          ['‘Materialist critiques of dualism are convincing.’ Discuss.', 'Ryle and Dawkins against Plato and Descartes, and whether dualism survives'],
          ['‘The soul is best understood as a metaphor.’ Discuss.', 'Aristotle and Dawkins (soul two) against substance dualism'],
          ['Evaluate the view that the mind-body distinction is a category error.', 'Ryle’s argument tested against the problem of consciousness'],
          ['Compare Plato’s and Aristotle’s views of the soul.', 'Separable substance against the form of a living body'],
        ],
      },
    },
    { tip: 'Keep the positions distinct: Plato and Descartes are substance dualists; Aristotle is not a dualist; Ryle is a behaviourist critic; Dawkins is a materialist. Many weak answers blur them.' },
  ],
  quotes: [
    ['Plato: the soul imprisoned', 'The body is a prison of the soul, which longs to escape to the world of the Forms.', 'Plato, Phaedo'],
    ['Plato: the chariot', 'The soul is like a charioteer (reason) driving two horses, one noble (spirit), one unruly (appetite).', 'Plato, Phaedrus'],
    ['Aristotle: the soul as form', 'The soul is “the first actuality of a natural body that has life potentially”.', 'Aristotle, De Anima, Book II'],
    ['Aristotle: the eye', 'If the eye were an animal, sight would be its soul.', 'Aristotle, De Anima, Book II'],
    ['Descartes: certainty of the mind', '“I think, therefore I am.”', 'Descartes, Discourse on the Method (1637)'],
    ['Descartes: distinct from the body', 'I am really distinct from my body, and can exist without it.', 'Descartes, Meditations, VI (1641)'],
    ['The interaction problem', 'How can an immaterial soul move a material body, without being extended or touching it?', 'Princess Elisabeth of Bohemia, letter to Descartes (1643)'],
    ['Ryle: the ghost in the machine', 'Dualism is “the dogma of the Ghost in the Machine”, a category mistake.', 'Gilbert Ryle, The Concept of Mind (1949)'],
    ['Dawkins: survival machines', '“We are survival machines – robot vehicles blindly programmed to preserve the selfish molecules known as genes.”', 'Richard Dawkins, The Selfish Gene (1976)'],
    ['Dawkins: soul one and soul two', 'Soul one, a separate immaterial self, does not exist; soul two, our intellectual and spiritual capacity, does, as a way of speaking.', 'Richard Dawkins'],
    ['The hard problem', 'Why physical processes give rise to conscious experience at all is the hard problem of consciousness.', 'David Chalmers (1995)'],
  ],
  deep: [
    {
      id: 'dualism-test',
      deck: 'does materialism win?',
      question: 'Do materialist critiques defeat dualism?',
      asked: ['‘Materialist critiques of dualism are convincing.’ Discuss.', 'Evaluate the strengths of substance dualism.'],
      line: 'Materialism defeats Descartes’ version of dualism (the interaction problem and the evidence of brain science are decisive against a separate thinking substance), but it has not explained consciousness itself, so the deeper question dualism raises is still open.',
      moves: [
        {
          point: 'Descartes: I can doubt my body exists but not that I am thinking, and the mind is indivisible while the body is divisible, so mind and body are different substances.',
          reply: 'Conceiving that something is separable does not show it is: I could conceive of water without H2O. And Elisabeth’s interaction problem: how can an unextended mind move an extended body?',
          counter: 'Descartes suggested the pineal gland, but that only relocates the problem. The interaction problem is the strongest objection to substance dualism.',
        },
        {
          point: 'Materialism: brain damage changes personality, drugs change moods, and brain activity tracks every mental event. The simplest explanation is that the mind is what the brain does (Dawkins: we are survival machines built by genes).',
          reply: 'Correlation is not identity. That mental events depend on the brain does not show they are the brain; a radio depends on its parts, but the music comes from elsewhere.',
          counter: 'The radio analogy is possible but unsupported. Yet materialism still has no account of why brain processes are experienced at all (Chalmers’ hard problem).',
        },
      ],
      judgement: 'Materialist critiques defeat substance dualism as Descartes formulated it: the interaction problem and the dependence of mind on brain are too strong. But they do not settle the mind-body question, because no materialist account yet explains conscious experience. The fair verdict is that dualism is defeated as a theory of two substances, while the problem it points to remains.',
      traps: [
        'Treating Aristotle as a dualist. He held the soul is the form of the body, not a separate substance.',
        'Using neuroscience as if correlation proved identity without considering the reply.',
      ],
      hint: 'Separate Descartes’ substance dualism (defeated) from the problem of consciousness (unsolved).',
      model:
        'Descartes argued that he could doubt the existence of his body but not that he was thinking, and that the mind is indivisible while the body is divisible, so mind and body must be different substances. Both arguments are vulnerable. Being able to conceive of the mind without the body does not show that they are separable, just as one could once conceive of water without H2O. More seriously, Princess Elisabeth asked how an unextended mind could move an extended body at all, and Descartes’ suggestion of the pineal gland only relocated the problem. Materialists add the evidence of brain science: damage to the brain changes personality, drugs change moods, and every mental event has a corresponding brain event, which suggests, as Dawkins argues, that we are physical survival machines and the mind is what the brain does. The dualist can reply that correlation is not identity, as a radio depends on its parts while the music comes from elsewhere. But that analogy, though possible, has no evidence behind it. Where materialism is weakest is consciousness itself: as Chalmers argues, no account yet explains why brain processes are experienced at all. Materialist critiques therefore defeat Descartes’ dualism of two substances, but they have not solved the problem of consciousness that made dualism attractive.',
      why: [
        'It names the specific weakness in each of Descartes’ arguments.',
        'It gives the dualist the radio reply and judges it fairly.',
        'The judgement distinguishes what is defeated from what remains open.',
      ],
      cards: [
        ['term', 'Substance dualism', 'Mind (or soul) and body are two distinct kinds of substance (Plato, Descartes).'],
        ['argument', 'Descartes’ argument from doubt', 'I can doubt my body exists but not that I think, so I am distinct from my body.'],
        ['argument', 'Descartes’ argument from divisibility', 'The body is divisible; the mind is not; so they differ.'],
        ['who', 'Who raised the interaction problem with Descartes in 1643?', 'Princess Elisabeth of Bohemia.'],
        ['argument', 'The evidence for materialism from neuroscience', 'Brain damage and drugs change the mind; every mental event has a brain event.'],
        ['argument', 'The radio reply', 'Dependence is not identity: a radio’s parts affect the music, but do not produce it.'],
        ['term', 'The hard problem of consciousness', 'Why physical processes are experienced at all (Chalmers).'],
        ['debate', 'The judgement on materialism and dualism', 'Descartes’ dualism defeated; consciousness unexplained.'],
      ],
    },
    {
      id: 'metaphor',
      deck: 'is the soul a metaphor?',
      question: 'Is the soul best understood as a metaphor rather than a reality?',
      asked: ['‘The soul is best understood as a metaphor.’ Discuss.', 'Evaluate the claim that the soul is not a separate substance.'],
      line: 'The soul is best understood not as a separate thing but as a way of describing what makes a living person who they are, which is close to Aristotle and to Dawkins’ “soul two”. But “metaphor” undersells this: for Aristotle the soul is real, as the real organisation and capacities of a living body.',
      moves: [
        {
          point: 'Dawkins distinguishes soul one (a separate, immaterial self that survives death, which does not exist) from soul two (our intellectual and spiritual capacities, which do). “Soul” in the second sense is a way of speaking about the brain’s powers.',
          reply: 'For Plato, the soul is a real, immortal substance that existed before birth and knew the Forms (shown by recollection). Calling it a metaphor dismisses this without argument.',
          counter: 'Plato’s arguments (recollection, opposites) are weak: learning can be explained without prior knowledge, and life coming from death is not like hot from cold.',
        },
        {
          point: 'Aristotle: the soul is the form of the body, as sight is the “soul” of the eye. It is real, but not separable: when the body dies, its soul ends.',
          reply: 'Aristotle himself left open that the intellect (nous) might be separable, so even he did not fully reduce the soul to the body’s functions.',
          counter: 'This shows Aristotle’s view is not mere metaphor: the soul is a real principle of life, even if not a separate thing.',
        },
      ],
      judgement: 'The soul is not best understood as a separate substance, since Plato’s arguments for that fail and materialist evidence counts against it. But nor is it a mere metaphor: Aristotle shows it is real as the form and capacities of a living body. The best understanding is Aristotle’s, which keeps the soul real without making it a separate thing.',
      traps: [
        'Equating Aristotle with Dawkins. Aristotle’s soul is a real form; Dawkins’ soul two is a way of speaking.',
        'Ignoring religious implications: Christian belief in resurrection depends on what the soul is.',
      ],
      hint: 'Place three views on a line: Plato (real substance), Aristotle (real form), Dawkins (metaphor).',
      model:
        'Whether the soul is a metaphor depends on which of three views is right. Plato held that the soul is a real, immortal substance imprisoned in the body, shown by our ability to recollect Forms we could not have learned in this life. But the argument from recollection is weak, since learning can be explained without prior existence, and the dependence of mind on brain counts against a soul that can exist without a body. At the other extreme, Dawkins distinguishes soul one, a separate immaterial self, which he says does not exist, from soul two, our intellectual and spiritual capacities, which do. On this view “soul” is a way of speaking about the powers of the brain. Aristotle offers a middle position that is more convincing than either. The soul is the form of a living body, as sight is the soul of the eye: real, because it is the actual organisation and capacities of a living thing, but not a separate substance, so that it ends when the body dies. This is not a metaphor, because the form of a thing is as real as its matter. Aristotle’s possible exception for the intellect shows how hard it is to reduce persons entirely to biology. The soul is therefore best understood neither as a separate substance nor as a metaphor, but, with Aristotle, as the real form of a living person.',
      why: [
        'It organises the essay around three positions on a line.',
        'It explains why Aristotle’s soul is not a metaphor, which is the key distinction.',
        'Each position is evaluated with its own best argument.',
      ],
      cards: [
        ['term', 'Soul one (Dawkins)', 'A separate, immaterial self that survives death; Dawkins denies it exists.'],
        ['term', 'Soul two (Dawkins)', 'Our intellectual and spiritual capacities; real as a way of speaking.'],
        ['quote', 'Aristotle: the soul is…', '…“the first actuality of a natural body that has life potentially” (De Anima II).'],
        ['argument', 'Aristotle’s eye analogy', 'If the eye were an animal, sight would be its soul.'],
        ['argument', 'Plato’s argument from recollection', 'We know Forms we could not learn here, so the soul existed before birth.'],
        ['argument', 'Why Aristotle’s soul is not a metaphor', 'A thing’s form is as real as its matter.'],
        ['debate', 'The judgement on the soul', 'Neither separate substance nor metaphor: the real form of a living person.'],
      ],
    },
    {
      id: 'category-error',
      deck: 'a category error?',
      question: 'Is the mind-body distinction a category error?',
      asked: ['‘The mind-body distinction is a category error.’ Discuss.', 'Evaluate Ryle’s criticism of dualism.'],
      line: 'Ryle is right that Descartes treated the mind as a ghostly thing alongside the body, which is a category mistake. But his behaviourist alternative fails: mental life includes private experiences that are not just dispositions to behave, so the distinction is not entirely an error.',
      moves: [
        {
          point: 'Ryle: a visitor shown the colleges, libraries and laboratories of Oxford asks “But where is the University?” The University is not another building but how they are organised. Likewise the mind is not another thing besides the body’s behaviour; dualism is “the dogma of the Ghost in the Machine”.',
          reply: 'Pain, colours and thoughts are experienced from the inside. Someone can be in pain and show no sign of it, or act as if in pain without feeling it. Behaviour does not capture the mind.',
          counter: 'Ryle’s talk of dispositions (tendencies to behave if certain conditions arise) answers some of this, but not the experience itself: what it is like to feel pain.',
        },
        {
          point: 'Ryle’s critique fits Aristotle well: mind is what a living body does, as the University is how its colleges are organised. It removes the interaction problem entirely.',
          reply: 'It removes the problem by redefining the mind, not by explaining consciousness. Chalmers’ hard problem remains.',
          counter: 'This is the deepest objection: a theory that leaves out conscious experience has changed the subject rather than answered the question.',
        },
      ],
      judgement: 'Ryle exposes a real error in Descartes, the picture of the mind as a ghostly thing operating a machine. But his own behaviourism makes the opposite error, leaving out conscious experience. So the mind-body distinction is a category error in Descartes’ form, but there is a genuine distinction between experience and physical behaviour that Ryle cannot remove.',
      traps: [
        'Telling the University example without explaining what a category mistake is.',
        'Treating Ryle as a materialist like Dawkins. Ryle is a behaviourist; his point is about language and logic.',
      ],
      hint: 'Explain the category mistake precisely, then test Ryle’s alternative against private experience.',
      model:
        'Ryle argued that dualism rests on a category mistake: treating something as belonging to one logical category when it belongs to another. His example is a visitor shown the colleges, libraries and laboratories of Oxford who then asks where the University is, as if it were one more building rather than the way they are all organised. Descartes, Ryle claims, makes the same mistake with the mind, treating it as a ghostly thing alongside the body rather than as the body’s abilities and tendencies to behave, which is why he called dualism “the dogma of the Ghost in the Machine”. This dissolves the interaction problem, since there is no ghost to interact with the machine. But Ryle’s alternative, behaviourism, faces a serious objection: mental states are experienced from the inside. A person can be in agony while showing no sign of it, or act out pain while feeling nothing, so behaviour and mind come apart. Ryle’s appeal to dispositions handles some cases, but not the felt experience itself, which is exactly what Chalmers calls the hard problem. A theory that leaves out experience has changed the subject rather than answered the question. The mind-body distinction is therefore a category error in Descartes’ form, but Ryle cannot remove the real distinction between conscious experience and physical behaviour.',
      why: [
        'It defines “category mistake” before using the example.',
        'It tests Ryle’s positive theory, not just his criticism.',
        'The judgement agrees with Ryle on Descartes but not on behaviourism, which is precise.',
      ],
      cards: [
        ['term', 'Category mistake (Ryle)', 'Treating something as belonging to a logical category it does not belong to.'],
        ['argument', 'Ryle’s University example', 'The University is how the colleges and libraries are organised, not another building.'],
        ['quote', 'Ryle’s name for dualism', '“The dogma of the Ghost in the Machine” (The Concept of Mind, 1949).'],
        ['term', 'Behaviourism', 'Mental states are behaviour or dispositions to behave.'],
        ['argument', 'The objection from private experience', 'Pain can be felt without behaviour, or acted without being felt.'],
        ['argument', 'What Ryle’s view dissolves', 'The interaction problem: there is no ghost to interact with the machine.'],
        ['debate', 'The judgement on Ryle', 'Right about Descartes; behaviourism leaves out consciousness.'],
      ],
    },
  ],
  essayPlan: {
    question: '‘Materialist critiques of dualism are convincing.’ Discuss.',
    thesis: 'Materialist critiques defeat Descartes’ substance dualism, but not the problem of consciousness that dualism points to.',
    paragraphs: [
      'Plato and Descartes: arguments for a separate soul or mind (recollection, doubt, divisibility).',
      'The interaction problem (Elisabeth); conceivability does not prove separability.',
      'Materialism: neuroscience and Dawkins; the radio reply.',
      'Ryle’s category mistake: right about Descartes, but behaviourism leaves out experience.',
      'Aristotle as a middle way; the hard problem remains.',
    ],
    conclusion: 'Dualism as a theory of two substances is defeated, but materialism has not yet explained conscious experience.',
  },
}
