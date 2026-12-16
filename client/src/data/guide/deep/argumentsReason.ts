import type { Upgrade } from './types'

export const ARGUMENTS_REASON: Upgrade = {
  exam: [
    { p: 'Arguments based on reason is a Year 12 topic on Paper 1 (Philosophy of Religion). Each essay is worth 40 marks: 16 for knowledge (AO1) and 24 for evaluation (AO2). It covers the ontological argument (Anselm, Descartes) and its critics (Gaunilo, Kant).' },
    {
      table: {
        head: ['The question asks…', 'What it is really testing'],
        rows: [
          ['‘Existence cannot be treated as a predicate.’ Discuss.', 'Kant’s objection and whether it defeats Anselm and Descartes'],
          ['‘The ontological argument justifies belief in God.’ Discuss.', 'Whether the argument works, and what it could do for a believer or an atheist'],
          ['Evaluate Gaunilo’s criticism of Anselm.', 'The lost island and Anselm’s reply that God is a unique case'],
          ['To what extent is the ontological argument a successful a priori proof?', 'Whether God’s existence can be shown from the concept of God alone'],
        ],
      },
    },
    { tip: 'Learn the exact wording of Anselm’s definition: “that than which nothing greater can be conceived”. The whole argument and both main criticisms depend on it.' },
  ],
  quotes: [
    ['Anselm: the definition', 'God is “that than which nothing greater can be conceived”.', 'Anselm, Proslogion, ch.2 (1078)'],
    ['The fool', '“The fool says in his heart, ‘There is no God.’”', 'Psalm 14:1, quoted by Anselm'],
    ['Anselm: necessary existence', 'God cannot even be conceived not to exist, for a being that cannot be conceived not to exist is greater than one that can.', 'Anselm, Proslogion, ch.3'],
    ['Anselm: faith seeking understanding', '“I do not seek to understand in order that I may believe, but I believe in order to understand.”', 'Anselm, Proslogion, ch.1'],
    ['Gaunilo: the lost island', 'By Anselm’s logic, the most excellent island conceivable would have to exist, which is absurd.', 'Gaunilo, On Behalf of the Fool'],
    ['Descartes: triangle and mountain', 'Existence can no more be separated from God’s essence than the angles summing to two right angles from a triangle, or a valley from a mountain.', 'Descartes, Meditations, V (1641)'],
    ['Kant: existence is not a predicate', '“Being” is obviously not a real predicate: it adds nothing to the concept of a thing.', 'Kant, Critique of Pure Reason (1781)'],
    ['Kant: the hundred thalers', 'A hundred real thalers contain no more than a hundred possible thalers.', 'Kant, Critique of Pure Reason (1781)'],
    ['Kant: the triangle', 'If you reject the triangle together with its three angles, there is no contradiction.', 'Kant, Critique of Pure Reason (1781)'],
    ['Russell on the argument', '“It is easier to feel convinced that it must be fallacious than it is to find out precisely where the fallacy lies.”', 'Bertrand Russell, History of Western Philosophy (1945)'],
    ['Plantinga: no intrinsic maximum', 'However great an island is, a greater one could always be conceived, so there is no “greatest possible island”.', 'Alvin Plantinga, The Nature of Necessity (1974)'],
  ],
  deep: [
    {
      id: 'predicate',
      deck: 'is existence a predicate?',
      question: 'Can existence be treated as a predicate?',
      asked: ['‘Existence cannot be treated as a predicate.’ Discuss.', 'Evaluate Kant’s criticism of the ontological argument.'],
      line: 'Kant is right that ordinary existence adds nothing to a concept: a real hundred thalers are no more than imagined ones. This defeats Descartes’ version. But Anselm’s second form concerns necessary existence, which may be a real perfection, so Kant does not settle the argument entirely.',
      moves: [
        {
          point: 'Descartes treats existence as a perfection, part of God’s essence, as having angles summing to two right angles is part of a triangle’s. A God who did not exist would lack a perfection.',
          reply: 'Kant: existence is not a real predicate. It adds nothing to the concept of a thing; it says only that the concept is instantiated. A hundred real thalers contain no more than a hundred possible thalers.',
          counter: 'Kant also shows the deeper problem: even if existence is part of the concept, rejecting the whole thing (the triangle with its angles, or God with his existence) involves no contradiction.',
        },
        {
          point: 'Anselm’s Proslogion 3 is about necessary existence: a being that cannot be conceived not to exist is greater than one that can. Necessary existence, unlike ordinary existence, does seem to be a property (Malcolm, Plantinga).',
          reply: 'The concept of a necessary being shows only that if God exists, he exists necessarily; it cannot show that the concept applies to anything.',
          counter: 'Plantinga’s modal version argues that if it is possible that a maximally great being exists, it exists. But the premise “it is possible” may be exactly what is in question.',
        },
      ],
      judgement: 'Kant is right that existence is not a predicate in the ordinary sense, which defeats Descartes’ treatment of existence as a perfection. Necessary existence may be different, as Malcolm and Plantinga argue, but even it shows only what God would be like if he exists. So existence cannot be used as a predicate to prove God exists, though the debate about necessary existence remains open.',
      traps: [
        'Stating Kant’s objection without explaining what a predicate is.',
        'Ignoring Anselm’s second form, which Kant’s objection fits less well.',
      ],
      hint: 'Separate ordinary existence (Kant wins) from necessary existence (more open).',
      model:
        'A predicate is a property that adds to our concept of a thing, as “red” or “heavy” tell us more about an apple. Descartes treated existence as a predicate of this kind: as having angles that sum to two right angles belongs to the essence of a triangle, so existence belongs to the essence of a supremely perfect being, and a God who lacked it would lack a perfection. Kant’s objection is that existence adds nothing to a concept. A hundred real thalers contain no more than a hundred possible ones; to say they exist is to say the concept is instantiated, not to add a feature. Kant also exposes a deeper flaw: even if existence were part of the concept of God, rejecting the whole concept, God together with his existence, involves no contradiction, just as rejecting a triangle together with its angles does not. This seems decisive against Descartes. Anselm’s second form is harder to dismiss, because it concerns necessary existence: a being that cannot be conceived not to exist is greater than one that can. Malcolm and Plantinga argue that necessary existence, unlike ordinary existence, is a genuine perfection. Yet even this shows only that if God exists, he exists necessarily, not that he exists. Existence therefore cannot be treated as a predicate in a way that proves God exists, though necessary existence keeps the debate alive.',
      why: [
        'It defines a predicate before using the term.',
        'It gives both of Kant’s points, including the deeper one (rejecting the whole concept).',
        'It distinguishes Anselm’s second form and judges it separately.',
      ],
      cards: [
        ['term', 'Predicate', 'A property that adds to the concept of a thing (e.g. “red”).'],
        ['argument', 'Descartes’ triangle analogy', 'Existence belongs to God’s essence as angles summing to two right angles belong to a triangle’s.'],
        ['quote', 'Kant: “Being” is obviously not…', '…a real predicate.” (Critique of Pure Reason, 1781)'],
        ['argument', 'Kant’s hundred thalers', 'A hundred real thalers contain no more than a hundred possible ones.'],
        ['argument', 'Kant’s deeper point', 'Rejecting the whole concept (God with his existence) involves no contradiction.'],
        ['argument', 'Why necessary existence may be different', 'A being that cannot fail to exist seems greater: a real perfection (Malcolm, Plantinga).'],
        ['argument', 'The limit of the necessary existence argument', 'It shows only that if God exists, he exists necessarily.'],
        ['debate', 'The judgement on existence as a predicate', 'Not in the ordinary sense; necessary existence keeps the debate open.'],
      ],
    },
    {
      id: 'island',
      deck: 'Gaunilo’s island',
      question: 'Does Gaunilo’s lost island defeat Anselm’s argument?',
      asked: ['Evaluate Gaunilo’s criticism of Anselm’s ontological argument.', '‘Gaunilo shows that the ontological argument proves too much.’ Discuss.'],
      line: 'Gaunilo shows that something is wrong with the form of Anselm’s argument, but Anselm’s reply succeeds against the island itself: an island has no intrinsic maximum, while God, by definition, does. So Gaunilo fails to show where the argument goes wrong.',
      moves: [
        {
          point: 'Gaunilo, writing “on behalf of the fool”: imagine the most excellent island. By Anselm’s reasoning, it must exist, since an island existing in reality is greater than one in the mind. This is absurd, so the reasoning must be faulty.',
          reply: 'Anselm: the argument applies only to that than which nothing greater can be conceived, not to the greatest of a kind. An island is a contingent thing; it can always be conceived not to exist.',
          counter: 'Plantinga strengthens the reply: however great an island is, a greater one could be conceived (more palm trees, more coconuts), so “the greatest possible island” is an incoherent concept. God’s greatness has an intrinsic maximum.',
        },
        {
          point: 'Gaunilo’s deeper point: we cannot reason from a concept in our minds to a reality outside them; we have no adequate concept of God to reason from.',
          reply: 'Anselm: even the fool understands the definition when he hears it, so it exists in the understanding, which is all the argument needs.',
          counter: 'Understanding a phrase is not the same as having a coherent concept. Whether “that than which nothing greater can be conceived” is coherent is exactly what the argument must show.',
        },
      ],
      judgement: 'Gaunilo’s island fails as a parody: Anselm and Plantinga show that God, unlike an island, has an intrinsic maximum. But Gaunilo’s deeper point is stronger: reasoning from a concept to reality requires that the concept be coherent and that conceiving shows something about existence, which Anselm assumes rather than shows. So Gaunilo does not defeat the argument, but he points towards the objections (Kant’s) that do.',
      traps: [
        'Treating the island as the whole of Gaunilo’s argument. His point is about the logical form.',
        'Missing Anselm’s actual reply. It is the key evaluation point.',
      ],
      hint: 'Judge the island parody (it fails) separately from Gaunilo’s deeper point (stronger).',
      model:
        'Gaunilo, writing on behalf of the fool, tried to show that Anselm’s reasoning proves too much. Imagine the most excellent island: an island that exists in reality is greater than one that exists only in the mind, so by Anselm’s logic this island must exist, which is absurd. If the same form of argument yields an absurd conclusion, the form must be faulty. Anselm’s reply is that his argument applies only to that than which nothing greater can be conceived, not to the greatest member of a kind. An island is a contingent thing that can always be conceived not to exist. Plantinga strengthens this: however great an island is, a greater one could be conceived, with more palm trees or finer beaches, so “the greatest possible island” is an incoherent idea, while God’s greatness has an intrinsic maximum. As a parody, then, the island fails. But Gaunilo’s deeper point is stronger. Anselm claims that even the fool understands the definition, so God exists in the understanding. Yet understanding a phrase is not the same as having a coherent concept, and the argument assumes, rather than shows, that conceiving something can tell us what exists outside the mind. Gaunilo therefore does not defeat Anselm with the island, but his challenge to reasoning from concept to reality points towards Kant’s more decisive objection.',
      why: [
        'It explains why Gaunilo uses a parody (the form of the argument).',
        'It gives Anselm’s reply and Plantinga’s strengthening of it.',
        'It separates the failed parody from the stronger underlying point.',
      ],
      cards: [
        ['who', 'Who wrote On Behalf of the Fool?', 'Gaunilo, a monk of Marmoutier.'],
        ['argument', 'Gaunilo’s lost island', 'By Anselm’s logic, the most excellent island conceivable would have to exist.'],
        ['argument', 'Anselm’s reply to Gaunilo', 'The argument applies only to that than which nothing greater can be conceived, not the greatest of a kind.'],
        ['term', 'Intrinsic maximum', 'A limit beyond which greatness cannot increase; God has one, an island does not.'],
        ['argument', 'Plantinga on the island', 'A greater island could always be conceived, so the greatest island is incoherent.'],
        ['argument', 'Gaunilo’s deeper point', 'We cannot reason from a concept in the mind to a reality outside it.'],
        ['debate', 'The judgement on Gaunilo', 'The island fails, but his deeper point leads to Kant’s stronger objection.'],
      ],
    },
    {
      id: 'justify',
      deck: 'does it justify belief?',
      question: 'Does the ontological argument justify belief in God?',
      asked: ['‘The ontological argument justifies belief in God.’ Discuss.', 'Evaluate whether the ontological argument is more useful to believers than to atheists.'],
      line: 'The ontological argument does not justify belief for someone who does not already believe, because its central move (from concept to existence) fails. But it may justify belief in a different sense: as faith seeking understanding, it shows believers that their idea of God is coherent and that God, if real, exists necessarily.',
      moves: [
        {
          point: 'If valid, the argument would be the strongest of all: a priori, certain, and needing no evidence. Anselm’s definition is something even the fool must accept.',
          reply: 'Its central move fails: Kant shows existence adds nothing to a concept, and rejecting God together with his existence involves no contradiction. Russell: “easier to feel convinced that it must be fallacious than…to find out precisely where the fallacy lies”.',
          counter: 'Russell’s remark cuts both ways: if the fallacy is so hard to find, perhaps the argument is better than its critics admit.',
        },
        {
          point: 'Anselm wrote the Proslogion as a prayer, with the motto “faith seeking understanding”: “I believe in order to understand.” Barth argued it was never meant to convert unbelievers, but to deepen the faith of believers.',
          reply: 'Then it does not justify belief in God at all; it merely explores what believers already hold. An argument that persuades only those already persuaded justifies nothing.',
          counter: 'Showing that belief is coherent and that God would exist necessarily is a real justification of a kind: it answers the charge that belief in God is confused.',
        },
      ],
      judgement: 'As a proof for unbelievers, the ontological argument fails: its move from concept to existence is defeated by Kant. But it is not worthless: read as faith seeking understanding, it justifies believers in thinking their belief coherent, and it shows that if God exists, he exists necessarily. It justifies the rationality of belief, but not belief itself.',
      traps: [
        'Assuming “justify” means “prove”. It can mean showing that belief is reasonable.',
        'Forgetting the context: Anselm wrote the Proslogion as a prayer.',
      ],
      hint: 'Ask “justify for whom?”: for the unbeliever (no), for the believer (in a limited way).',
      model:
        'Whether the ontological argument justifies belief in God depends on whether it is read as a proof for unbelievers or as an exploration of faith. As a proof, it would be the strongest argument possible: a priori, certain, and starting from a definition, “that than which nothing greater can be conceived”, which even the fool understands. But its central move, from the concept of God to his existence, fails. Kant showed that existence adds nothing to a concept, and that rejecting God together with his existence involves no contradiction. Russell remarked that it is easier to feel convinced the argument is fallacious than to find out precisely where the fallacy lies, which might suggest it is stronger than its critics admit, but Kant’s analysis does locate the fallacy. Read as Anselm intended, however, the argument looks different. The Proslogion is written as a prayer under the motto “faith seeking understanding”, and Anselm says he believes in order to understand. Barth argued that it was never meant to convert anyone. An unbeliever may reply that an argument that persuades only the persuaded justifies nothing. But showing that belief in God is coherent, and that God, if real, would exist necessarily, answers the charge that faith is confused. The ontological argument therefore justifies the rationality of belief for believers, but not belief itself for anyone else.',
      why: [
        'It asks “justify for whom?”, which structures the whole answer.',
        'It uses Russell’s remark both ways before reaching a view.',
        'It uses the Proslogion’s context as evidence, not background.',
      ],
      cards: [
        ['quote', 'Anselm: God is “that than which…', '…nothing greater can be conceived” (Proslogion 2).'],
        ['quote', 'Anselm (Proslogion 1): “I do not seek to understand in order that I may believe…', '…but I believe in order to understand.”'],
        ['term', 'Fides quaerens intellectum', 'Faith seeking understanding: Anselm’s description of his project.'],
        ['quote', 'Russell (1945) on the ontological argument', '“It is easier to feel convinced that it must be fallacious than it is to find out precisely where the fallacy lies.”'],
        ['who', 'Who argued the Proslogion was never meant to convert unbelievers?', 'Karl Barth.'],
        ['argument', 'What the argument can show believers', 'That their idea of God is coherent, and God would exist necessarily.'],
        ['debate', 'The judgement: does it justify belief?', 'It justifies the rationality of belief for believers, not belief itself for others.'],
      ],
    },
  ],
  essayPlan: {
    question: '‘The ontological argument justifies belief in God.’ Discuss.',
    thesis: 'It fails as a proof for unbelievers, but justifies the rationality of belief for believers.',
    paragraphs: [
      'Anselm’s two forms; the definition and necessary existence.',
      'Gaunilo’s island and Anselm’s reply (intrinsic maximum).',
      'Descartes’ version and Kant’s objection: existence is not a predicate.',
      'Necessary existence (Malcolm, Plantinga): shows only what God would be.',
      'Faith seeking understanding: the argument’s purpose and what it can justify.',
    ],
    conclusion: 'The ontological argument cannot prove God exists, but it shows that belief in a necessary, supremely great God is coherent.',
  },
}
