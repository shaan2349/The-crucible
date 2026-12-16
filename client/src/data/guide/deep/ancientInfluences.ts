import type { Upgrade } from './types'

export const ANCIENT_INFLUENCES: Upgrade = {
  exam: [
    { p: 'Ancient philosophical influences is a Year 12 topic on Paper 1 (Philosophy of Religion). Each essay is worth 40 marks: 16 for knowledge (AO1) and 24 for evaluation (AO2). It covers Plato (the Forms, the cave, the Form of the Good) and Aristotle (the four causes, the Prime Mover).' },
    {
      table: {
        head: ['The question asks…', 'What it is really testing'],
        rows: [
          ['‘Plato’s reliance on reason is more convincing than Aristotle’s use of the senses.’ Discuss.', 'Rationalism against empiricism, using each thinker’s own arguments'],
          ['‘The Form of the Good is a better explanation of reality than the Prime Mover.’ Discuss.', 'Comparing the two ultimate principles and what each explains'],
          ['Evaluate Aristotle’s four causes as an explanation of the universe.', 'Whether final causes and purpose belong in an account of reality'],
          ['To what extent is Plato’s allegory of the cave a convincing account of knowledge?', 'The theory of Forms tested against its critics'],
        ],
      },
    },
    { tip: 'This topic is about the foundations of later arguments. Show the examiner you know where Plato and Aristotle lead: Aquinas’ Five Ways, the design argument and natural law all build on Aristotle.' },
  ],
  quotes: [
    ['Plato: the cave', 'Prisoners chained in a cave take shadows on the wall for reality; the freed prisoner sees the sun, the source of all.', 'Plato, Republic, Book VII'],
    ['Plato: the sun analogy', 'As the sun gives visible things their visibility and growth, the Form of the Good gives the Forms their being and makes them knowable.', 'Plato, Republic, Book VI'],
    ['Plato: knowledge as recollection', 'Learning is recollection (anamnesis): the soul knew the Forms before birth.', 'Plato, Meno and Phaedo'],
    ['The Third Man', 'If large things share in the Form of Largeness, a further Form is needed to explain what they and the Form share: an infinite regress.', 'Plato, Parmenides (later used by Aristotle)'],
    ['Aristotle: four causes', 'To explain a thing is to give its material, efficient, formal and final cause.', 'Aristotle, Physics, Book II'],
    ['Aristotle: the Prime Mover', 'The Prime Mover moves things as an object of desire, without itself being moved.', 'Aristotle, Metaphysics, Book XII'],
    ['Aristotle: thought thinking itself', 'The Prime Mover’s thinking is “a thinking on thinking”.', 'Aristotle, Metaphysics, Book XII'],
    ['Aristotle on the Form of the Good', 'Even if there were a single separate Good, it could not be achieved or possessed by human beings, so it is no use to ethics.', 'Aristotle, Nicomachean Ethics, Book I'],
    ['Plato’s influence', '“The safest general characterization of the European philosophical tradition is that it consists of a series of footnotes to Plato.”', 'A.N. Whitehead, Process and Reality (1929)'],
    ['Aquinas builds on Aristotle', 'The first three Ways (motion, causation, contingency) adapt Aristotle’s argument for an unmoved mover.', 'Aquinas, Summa Theologica, I, q.2, a.3'],
  ],
  deep: [
    {
      id: 'reason-senses',
      deck: 'reason or the senses?',
      question: 'Is Plato’s reliance on reason more convincing than Aristotle’s use of the senses?',
      asked: ['‘Plato’s reliance on reason is more convincing than Aristotle’s use of the senses.’ Discuss.', 'Evaluate whether knowledge comes from reason or experience, with reference to Plato and Aristotle.'],
      line: 'Plato is right that some knowledge (mathematics, concepts like perfect justice) goes beyond what the senses give. But Aristotle is more convincing overall: his empiricism explains how we learn about the world and became the basis of science, while Plato’s Forms are an unnecessary extra world.',
      moves: [
        {
          point: 'Plato: the senses show only changing, imperfect copies (shadows in the cave). True knowledge is of the unchanging Forms, reached by reason. We recognise imperfect equality because we already know perfect Equality.',
          reply: 'Aristotle: there is no need for a separate world of Forms. The form of a thing exists in the thing itself; we learn it by observing many examples and abstracting what they share.',
          counter: 'Plato’s point survives for mathematics: no one has seen a perfect circle, yet geometry gives certain knowledge about it. Some knowledge does go beyond observation.',
        },
        {
          point: 'Aristotle’s empiricism explains how knowledge grows: observation, classification and explanation through the four causes. It became the foundation of biology and, eventually, scientific method.',
          reply: 'The senses deceive (Plato’s cave; Descartes’ later doubts). Knowledge built only on experience can never be certain.',
          counter: 'Certainty may be the wrong standard. Aristotle gives reliable, improvable knowledge of the actual world, which is more useful than certainty about a world no one can show exists.',
        },
      ],
      judgement: 'Plato shows that reason contributes something the senses cannot, especially in mathematics and ethics. But Aristotle is more convincing overall: he explains how real knowledge of the world is gained, without postulating a separate world of Forms that has no independent evidence. The best answer combines them, as Aristotle himself did: knowledge starts in the senses, and reason works on what they give.',
      traps: [
        'Saying Aristotle rejects reason. He is an empiricist who uses reason on experience.',
        'Retelling the cave allegory instead of using it as an argument.',
      ],
      hint: 'Use mathematics as Plato’s best case, then show why Aristotle explains more of what we actually know.',
      model:
        'Plato argued that the senses show us only changing, imperfect copies, like the shadows on the cave wall, so that true knowledge must be of the unchanging Forms, reached by reason. His best evidence is that we recognise things as imperfectly equal or imperfectly just, which seems to require that we already know perfect Equality and Justice, a knowledge he explained as recollection. Aristotle replied that there is no need for a separate world of Forms: the form of a thing exists in the thing itself, and we come to know it by observing many examples and abstracting what they share. Plato’s strongest reply is mathematics, since no one has ever seen a perfect circle, yet geometry gives certain knowledge of it. This shows that reason contributes something experience cannot. But it does not show that the Forms exist as a separate reality, since abstraction may explain mathematical concepts just as well. Aristotle’s approach also explains how knowledge actually grows, through observation, classification and explanation by causes, and it became the foundation of biology and later of scientific method. Plato’s demand for certainty may simply be the wrong standard: reliable knowledge of the actual world is worth more than certainty about a world no one can show exists. Aristotle is therefore more convincing, though Plato is right that reason, not the senses alone, turns experience into knowledge.',
      why: [
        'It gives Plato his strongest case (mathematics) before answering it.',
        'It challenges the standard Plato assumes (certainty), which is a sophisticated AO2 move.',
        'The judgement is clear but gives each thinker what they get right.',
      ],
      cards: [
        ['term', 'Rationalism', 'Knowledge comes mainly from reason, independent of experience (Plato).'],
        ['term', 'Empiricism', 'Knowledge comes mainly from experience through the senses (Aristotle).'],
        ['term', 'Anamnesis', 'Plato: learning is recollection of Forms the soul knew before birth.'],
        ['argument', 'Plato’s argument from imperfect equality', 'We recognise things as imperfectly equal, so we must already know perfect Equality.'],
        ['argument', 'Aristotle’s alternative to separate Forms', 'Form exists in things; we abstract it by observing many examples.'],
        ['argument', 'Plato’s strongest example', 'Geometry: certain knowledge of perfect circles no one has seen.'],
        ['debate', 'The judgement: reason or the senses?', 'Aristotle more convincing overall; reason works on what the senses give.'],
      ],
    },
    {
      id: 'ultimate',
      deck: 'the Good or the Prime Mover?',
      question: 'Is the Form of the Good or the Prime Mover the better account of the ultimate source of reality?',
      asked: ['‘The Form of the Good is a better explanation of reality than the Prime Mover.’ Discuss.', 'Compare the Form of the Good and the Prime Mover as explanations of the universe.'],
      line: 'The Prime Mover is the better explanation, because it is reached by argument from observed change, which anyone can check, while the Form of the Good depends on accepting the whole theory of Forms. But both share the same weakness: neither is the personal, creating God of later religion, and each explains less than it seems.',
      moves: [
        {
          point: 'The Form of the Good is the source of all the Forms’ being and of our knowledge of them, as the sun is the source of light and growth. It explains why the world is intelligible and why goodness matters.',
          reply: 'It depends entirely on the theory of Forms, which faces the Third Man regress and has no independent evidence. Aristotle also objected that a separate Good is no help to human beings trying to live well.',
          counter: 'The Good still captures something the Prime Mover lacks: a reason why reality is ordered towards goodness, which later Christian thinkers (Augustine) found closer to God.',
        },
        {
          point: 'The Prime Mover is argued for from observation: things change, change needs a cause, and an infinite regress explains nothing, so there must be an unmoved mover, which moves things as an object of desire.',
          reply: 'Why can there not be an infinite regress? And even if there is a first mover, why must it be one, perfect and unchanging?',
          counter: 'Aristotle’s point is that a chain of movers with no first explains nothing about why there is any motion at all. Aquinas developed this into the first Way.',
        },
      ],
      judgement: 'The Prime Mover is the better account, because it is argued from something everyone can observe (change), while the Form of the Good depends on the disputed theory of Forms. But neither is a full explanation: the Prime Mover does not know or create the world, and the Good is not a person. Their real importance lies in how later thinkers built on them.',
      traps: [
        'Describing the Prime Mover as a creator. It moves things as an object of attraction and does not know the world.',
        'Comparing without a criterion. Say what makes an explanation better.',
      ],
      hint: 'Choose a criterion (evidence, explanatory power), then judge each by it.',
      model:
        'Whether the Form of the Good or the Prime Mover better explains reality depends on what we require of an explanation, and the most important requirement is that it rests on something we can check. By that standard the Prime Mover is stronger. Aristotle argued from observed change: things move, motion needs a cause, and an infinite chain of movers would explain nothing about why there is motion at all, so there must be an unmoved mover, which moves things as an object of desire. Critics ask why an infinite regress is impossible, but Aristotle’s point is that a chain with no first member leaves the existence of motion unexplained, which is why Aquinas built his first Way on it. The Form of the Good, by contrast, depends on accepting the whole theory of Forms. Plato compares it to the sun, giving the Forms their being and making them knowable, but the theory faces the Third Man regress and has no evidence independent of itself. The Good does capture something the Prime Mover lacks, a reason why reality is ordered towards goodness, which is why Augustine found it closer to the Christian God. Yet neither is a complete explanation: the Prime Mover neither knows nor creates the world. The Prime Mover is therefore the better account, though the importance of both lies in what later thinkers built on them.',
      why: [
        'It sets a criterion first and judges both by it.',
        'It defends Aristotle against the standard regress objection.',
        'It notes what the Good offers that the Prime Mover lacks, and links to Augustine and Aquinas.',
      ],
      cards: [
        ['argument', 'The sun analogy (Republic VI)', 'The Good gives the Forms their being and makes them knowable, as the sun gives light and growth.'],
        ['argument', 'Aristotle’s argument for the Prime Mover', 'Change needs a cause; an infinite regress explains nothing; so there is an unmoved mover.'],
        ['argument', 'How the Prime Mover moves things', 'As an object of desire or attraction, without itself moving.'],
        ['quote', 'Aristotle: the Prime Mover’s thinking is…', '…“a thinking on thinking” (Metaphysics XII).'],
        ['argument', 'The Third Man objection', 'Sharing in a Form needs a further Form to explain it, and so on to infinity.'],
        ['argument', 'Why the Prime Mover is not the God of classical theism', 'It does not create the world or know it.'],
        ['debate', 'The judgement: the Good or the Prime Mover?', 'The Prime Mover, because it rests on observed change.'],
      ],
    },
    {
      id: 'purpose',
      deck: 'final causes',
      question: 'Do Aristotle’s four causes, and especially the final cause, give a convincing explanation of the universe?',
      asked: ['Evaluate Aristotle’s four causes as an explanation of the universe.', '‘Everything in the universe has a purpose.’ Discuss with reference to Aristotle.'],
      line: 'The material, efficient and formal causes are still how we explain things. The final cause is the controversial one: modern science explains nature without purposes, but purpose remains the best explanation of human action and design, and Aristotle’s final cause underlies natural law and the design argument.',
      moves: [
        {
          point: 'Aristotle: to explain anything we must give four causes: what it is made of, what made it, what it is, and what it is for. A full explanation includes the final cause, its telos.',
          reply: 'Since Darwin, science explains the apparent purpose of living things by natural selection, without final causes. Bacon and Galileo set purposes aside, and science advanced.',
          counter: 'Science sets purposes aside for its own method, but that does not show there are none. Human actions plainly have final causes, and whether the universe does is a philosophical question science cannot settle.',
        },
        {
          point: 'The four causes are hugely influential: Aquinas used them for natural law (everything has a natural purpose) and for the fifth Way (things without minds act for an end).',
          reply: 'Influence is not truth. If final causes in nature are a mistake, natural law and the fifth Way inherit the mistake.',
          counter: 'Exactly why the question matters: judging the final cause is judging the foundation of much later philosophy of religion and ethics.',
        },
      ],
      judgement: 'Aristotle’s four causes remain a convincing account of explanation in general, and three of them are uncontroversial. The final cause is not proved for nature as a whole: science can explain apparent purpose without it. But it is not refuted either, and it remains indispensable for explaining human action. It is the most important and most disputed part of Aristotle’s legacy.',
      traps: [
        'Listing the four causes without evaluating them.',
        'Saying science has “disproved” final causes. It has set them aside, which is different.',
      ],
      hint: 'Accept three causes quickly, then focus your evaluation on the final cause.',
      model:
        'Aristotle held that to explain anything we must give four causes: its material cause (what it is made of), efficient cause (what brought it about), formal cause (what it is) and final cause (what it is for). The first three are uncontroversial and still structure explanation today. The real question is the final cause, the claim that things in nature have a telos. Modern science seems to count against it. Since Darwin, the apparent purposefulness of living things has been explained by natural selection without any appeal to purpose, and the success of science since Bacon and Galileo set final causes aside suggests nature can be explained without them. But this shows less than it seems. Science sets purposes aside as a matter of method, which is not the same as showing there are none, and some final causes are undeniable: a human action is explained by what it is for. Whether the universe as a whole has a purpose is a philosophical question that science, by its method, cannot settle. The stakes are high, because Aquinas built both natural law and the fifth Way on final causes, so if they are a mistake, those arguments inherit it. Aristotle’s four causes are therefore convincing as an account of explanation, but the final cause, though not refuted, is not established for nature as a whole.',
      why: [
        'It deals quickly with what is uncontroversial and spends its evaluation on the real issue.',
        'It distinguishes setting purposes aside from disproving them.',
        'It shows the stakes by linking to Aquinas, natural law and the fifth Way.',
      ],
      cards: [
        ['term', 'Material cause', 'What a thing is made of.'],
        ['term', 'Efficient cause', 'What brings a thing about.'],
        ['term', 'Formal cause', 'What a thing is: its form or structure.'],
        ['term', 'Final cause', 'What a thing is for: its purpose or telos.'],
        ['argument', 'The main challenge to final causes in nature', 'Natural selection explains apparent purpose without any purpose.'],
        ['argument', 'Two later ideas built on final causes', 'Aquinas’ natural law and the fifth Way.'],
        ['debate', 'The judgement on the four causes', 'Convincing as an account of explanation; final causes in nature unproved but not refuted.'],
      ],
    },
  ],
  essayPlan: {
    question: '‘Plato’s reliance on reason is more convincing than Aristotle’s use of the senses.’ Discuss.',
    thesis: 'Aristotle is more convincing overall, though Plato rightly shows that reason contributes what the senses cannot.',
    paragraphs: [
      'Plato: the cave, the Forms, recollection; the argument from imperfect equality.',
      'Aristotle: forms in things, abstraction, the four causes.',
      'Plato’s best case: mathematics; reply: abstraction may explain it.',
      'The Third Man and the lack of independent evidence for the Forms.',
      'Aristotle’s legacy in science; challenging Plato’s demand for certainty.',
    ],
    conclusion: 'Knowledge starts in the senses and is completed by reason, which is closer to Aristotle than to Plato.',
  },
}
