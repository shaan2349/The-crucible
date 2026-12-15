import type { Guide } from './types'

/** Arguments based on reason: the ontological argument. */
export const ARGUMENTS_REASON: Guide = {
  nutshell: [
    'The ontological argument is a priori and deductive: it tries to prove God exists from the definition of God alone, without any appeal to experience.',
    'Anselm defines God as “that than which nothing greater can be conceived”. Something that exists in reality is greater than something that exists only in the mind, so God must exist in reality (Proslogion 2).',
    'His second form: a being that cannot be thought not to exist is greater than one that can, so God exists necessarily (Proslogion 3).',
    'Gaunilo replied with the perfect island: the same logic would prove a perfect island exists, which is absurd. Anselm answered that the argument only works for God, whose existence is necessary.',
    'Kant’s main criticism: existence is not a predicate. Saying something exists adds nothing to the concept of it; you cannot define something into existence.',
    'The exam asks whether existence is a predicate, whether a priori beats a posteriori, whether the argument justifies belief, and whether its fallacies can be overcome.',
  ],
  checklist: [
    'The ontological argument, including Anselm (Proslogion 2 and 3)',
    'Gaunilo’s criticisms (In behalf of the fool)',
    'Kant’s criticisms (Critique of Pure Reason)',
  ],
  sections: [
    {
      heading: '1. A priori and deductive',
      blocks: [
        { p: 'An a priori argument works from reason and definitions, not experience. A deductive argument aims to be valid: if the premises are true, the conclusion must be true.' },
        { p: 'If the ontological argument worked, it would give certainty, and denying God would be a contradiction, like a square with five sides. Psalm 14.1, which Anselm quotes, says: “The fool says in his heart, ‘There is no God.’”' },
        { tip: 'Anselm wrote the Proslogion as a prayer: “faith seeking understanding”. He already believed and wanted to understand. Mention this when you assess whether the argument “justifies belief”.' },
      ],
    },
    {
      heading: '2. Anselm’s first form (Proslogion 2)',
      blocks: [
        { quote: 'That than which nothing greater can be conceived.', source: 'Anselm, Proslogion 2' },
        {
          list: [
            'God is that than which nothing greater can be conceived.',
            'Even the fool understands this definition, so God exists in the understanding (in intellectu).',
            'It is greater to exist in reality (in re) as well as in the understanding than in the understanding alone.',
            'If God existed only in the understanding, we could conceive of something greater: the same being existing in reality.',
            'That is a contradiction, so God exists in reality.',
          ],
        },
        { p: 'Anselm’s analogy: a painter has a picture in mind before painting it, but once painted it exists in reality too, which is greater.' },
      ],
    },
    {
      heading: '3. Anselm’s second form (Proslogion 3)',
      blocks: [
        {
          list: [
            'A being that cannot be thought not to exist (a necessary being) is greater than one that can (a contingent being).',
            'God is that than which nothing greater can be conceived.',
            'So God cannot be thought not to exist: God exists necessarily.',
          ],
        },
        { p: 'This version is about necessary existence, not just existence. Norman Malcolm and Alvin Plantinga later developed it into modal versions (a maximally great being exists in some possible world, so in every world).' },
      ],
    },
    {
      heading: '4. Gaunilo and Anselm’s reply',
      blocks: [
        { p: 'Gaunilo, a monk, wrote In Behalf of the Fool. He asks us to imagine a lost island, more excellent than any other. By Anselm’s logic, an island that exists is greater than one that does not, so the perfect island must exist. That is absurd, so Anselm’s reasoning must be faulty.' },
        { p: 'Gaunilo also argued that we cannot truly understand God’s nature, so the definition does not really exist in our understanding in the way Anselm needs.' },
        { p: 'Anselm’s reply: the argument applies only to that than which nothing greater can be conceived. An island is contingent: it has parts and could always be bigger or better, so there is no intrinsic maximum. Only God has necessary existence. Plantinga adds that a “greatest island” is incoherent: you could always add more palm trees.' },
      ],
    },
    {
      heading: '5. Kant: existence is not a predicate',
      blocks: [
        { p: 'Descartes had argued that existence belongs to the essence of God, just as three angles belong to a triangle: a God without existence is as impossible as a mountain without a valley.' },
        { p: 'Immanuel Kant, in the Critique of Pure Reason, replies with two points:' },
        {
          list: [
            'Existence is not a real predicate. A predicate adds to our concept of a thing (red, heavy, wise). Saying it exists adds nothing to the concept; it says the concept has an instance in the world. A hundred real thalers (coins) contain no more than a hundred possible ones.',
            'Even if existence is part of the concept of God, that only tells us “if there is a God, God exists”. You can reject the subject and predicate together without contradiction: “a triangle has three angles” does not prove any triangle exists.',
          ],
        },
        { p: 'Bertrand Russell made a similar point: “exists” is not a property of things but tells us a description applies to something. “Cows exist” means “there are things that fit the description cow”.' },
        {
          strengths: [
            'If valid, it gives certainty, unlike inductive arguments.',
            'The second form (necessary existence) avoids some of Kant’s attack, since necessity may be a real perfection.',
            'Plantinga’s modal version is still debated by philosophers.',
          ],
          weaknesses: [
            'Kant: existence adds nothing to a concept, so the key premise fails.',
            'Seems to define things into existence (Gaunilo).',
            'Aquinas: we cannot know God’s essence, so the argument cannot work for us; it is self-evident only in itself.',
          ],
        },
      ],
    },
  ],
  debates: [
    {
      question: 'Can existence be treated as a predicate?',
      for: [
        'Necessary existence (Proslogion 3) is a real perfection: it does tell us something about what kind of being God is.',
        'Descartes: some concepts, such as triangle, have properties built in; God may be such a concept.',
      ],
      against: [
        'Kant’s thalers: existence adds nothing to a concept.',
        'Russell: existence is a feature of descriptions, not of things.',
      ],
      judgement: 'Kant is right that ordinary existence is not a predicate, but whether necessary existence is a property remains open, which is why the modal versions are still discussed.',
    },
    {
      question: 'Does the ontological argument justify belief?',
      for: [
        'For a believer, it shows that faith is rational (faith seeking understanding).',
        'If valid, it would justify belief completely.',
      ],
      against: [
        'Almost nobody is converted by it; it seems to rely on a trick of words.',
        'Even if it proves a greatest being, that is not the personal God of Christianity.',
      ],
      judgement: 'It does not justify belief for an unbeliever, but it can show that belief in God, once held, is internally consistent.',
    },
  ],
  essayPlan: {
    question: '“The ontological argument fails because existence is not a predicate.” Discuss.',
    thesis: 'Kant’s objection defeats Anselm’s first form and Descartes, but the second form, based on necessary existence, survives it more strongly.',
    paragraphs: [
      'Set out Anselm’s first form and Descartes’ triangle analogy: both treat existence as a perfection.',
      'Kant: existence is not a real predicate (the hundred thalers) and rejecting subject and predicate together is no contradiction. This defeats the first form.',
      'Gaunilo’s island and Anselm’s reply, showing that necessary existence is the key.',
      'Proslogion 3 and Plantinga: necessary existence may be a real property, so the argument is not finished by Kant.',
    ],
    conclusion: 'The ontological argument does not fail simply because existence is not a predicate, but it does fail to convince anyone who does not already accept that a necessary being is possible, so it does not prove God.',
  },
  terms: [
    ['A priori', 'Known independently of experience.'],
    ['Deductive', 'If the premises are true, the conclusion must be true.'],
    ['Analytic', 'True by definition.'],
    ['In intellectu / in re', 'In the understanding / in reality.'],
    ['Predicate', 'A property that describes a subject.'],
    ['Necessary existence', 'Existence that cannot fail; it is impossible for the being not to exist.'],
    ['Contingent', 'Could have failed to exist.'],
    ['Reductio ad absurdum', 'Showing that the opposite of a claim leads to a contradiction.'],
  ],
}
