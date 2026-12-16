import type { Upgrade } from './types'

export const ARGUMENTS_OBSERVATION: Upgrade = {
  exam: [
    { p: 'Arguments based on observation is a Year 12 topic on Paper 1 (Philosophy of Religion). Each essay is worth 40 marks: 16 for knowledge (AO1) and 24 for evaluation (AO2). It covers the teleological (design) argument (Aquinas, Paley) and the cosmological argument (Aquinas’ first three Ways, Copleston), with Hume’s and Russell’s challenges.' },
    {
      table: {
        head: ['The question asks…', 'What it is really testing'],
        rows: [
          ['‘A posteriori arguments for God’s existence are more persuasive than a priori arguments.’ Discuss.', 'The strengths and limits of inductive reasoning, against the ontological argument'],
          ['‘The design argument fails because order could be the result of chance.’ Discuss.', 'Hume’s Epicurean hypothesis and Darwin, against Paley and modern design arguments'],
          ['‘The cosmological argument cannot prove a transcendent creator.’ Discuss.', 'Whether the argument jumps from a first cause to God'],
          ['Evaluate Hume’s criticisms of the design argument.', 'Analogy, the problem of evil, and whether design needs one perfect designer'],
        ],
      },
    },
    { tip: 'Do not just list Hume’s objections. Pick the two strongest, explain them, then give the best reply. Depth beats a checklist.' },
  ],
  quotes: [
    ['Paley: the watch', '“In crossing a heath, suppose I pitched my foot against a stone…” A watch found on the heath, unlike a stone, shows parts put together for a purpose, so it must have a maker.', 'William Paley, Natural Theology (1802)'],
    ['Aquinas: the fifth Way', 'Things without knowledge act for an end, as the arrow is directed by the archer, so “some intelligent being exists by whom all natural things are directed to their end; and this being we call God.”', 'Aquinas, Summa Theologica, I, q.2, a.3'],
    ['Aquinas: the third Way', 'If everything were contingent, at some time nothing would have existed, and nothing would exist now; so there must be a necessary being.', 'Aquinas, Summa Theologica, I, q.2, a.3'],
    ['Hume: the weak analogy', 'The universe is as much like an animal or a vegetable as like a machine.', 'David Hume, Dialogues Concerning Natural Religion (1779)'],
    ['Hume: the Epicurean hypothesis', 'Given infinite time, a finite number of particles could fall into an ordered arrangement by chance.', 'Hume, Dialogues (1779)'],
    ['Hume: the whole and its parts', 'If I explain the cause of each of twenty particles, it is unreasonable to ask for the cause of the whole twenty.', 'Hume, Dialogues, Part IX (1779)'],
    ['Russell: the universe is just there', '“I should say that the universe is just there, and that’s all.”', 'Bertrand Russell, BBC radio debate with Copleston (1948)'],
    ['Russell: the fallacy of composition', 'Every human being has a mother, but the human race does not have a mother.', 'Russell, debate with Copleston (1948)'],
    ['Copleston: a necessary being', 'The world is made of contingent beings, so there must be a being that contains within itself the reason for its own existence.', 'F.C. Copleston, debate with Russell (1948)'],
    ['Darwin and design', 'Natural selection explains the adaptation of living things without a designer.', 'Charles Darwin, On the Origin of Species (1859)'],
    ['Dawkins: the blind watchmaker', 'Natural selection is the blind watchmaker: it has no purpose and no foresight.', 'Richard Dawkins, The Blind Watchmaker (1986)'],
    ['Mill: nature’s cruelty', 'Nearly all the things which people are hanged or imprisoned for doing to one another are “nature’s every day performances”.', 'J.S. Mill, “Nature” (1874)'],
  ],
  deep: [
    {
      id: 'a-posteriori',
      deck: 'a posteriori or a priori?',
      question: 'Are a posteriori arguments for the existence of God more persuasive than a priori arguments?',
      asked: ['‘A posteriori arguments for God’s existence are more persuasive than a priori arguments.’ Discuss.', 'Evaluate the strengths of inductive arguments for the existence of God.'],
      line: 'A posteriori arguments are more persuasive, because they start from features of the world everyone accepts (order, existence) and ask a real question about them. But they can only make God probable, never prove him, and their conclusions fall short of the God of classical theism.',
      moves: [
        {
          point: 'A posteriori arguments start from experience (the order of nature, the existence of contingent things) and reason inductively to the best explanation. Their premises are accepted by believer and atheist alike.',
          reply: 'Induction gives only probability; its conclusions can always be false. A priori arguments, if valid, would give certainty.',
          counter: 'But the ontological argument’s certainty is bought at a price: most philosophers think it fails (Kant: existence is not a predicate). A probable argument that works beats a certain one that does not.',
        },
        {
          point: 'The cosmological argument asks a question that seems to need an answer: why is there something rather than nothing? Leibniz and Copleston argue that contingent things need an explanation outside themselves.',
          reply: 'Russell: the universe may be “just there”. Asking for its cause commits the fallacy of composition.',
          counter: 'Russell’s reply is possible, but it is a refusal to explain, not an explanation. Many find a necessary being a more satisfying answer than brute fact.',
        },
      ],
      judgement: 'A posteriori arguments are more persuasive, because they start from undeniable facts about the world and raise questions that seem to demand answers. But persuasiveness is not proof: at most they make a designer or necessary being probable, and they fall short of the personal, perfect God of theism. Their real strength is cumulative: together they can make belief reasonable.',
      traps: [
        'Confusing “persuasive” with “valid” or “proved”.',
        'Writing two separate essays on the cosmological and ontological arguments without comparing them.',
      ],
      hint: 'Compare the types of argument (probability against certainty), using one example of each.',
      model:
        'A posteriori arguments reason from experience, so their premises are facts that believer and atheist both accept: that nature is ordered, and that the things around us are contingent. The design and cosmological arguments then ask what best explains these facts. This gives them an important advantage over a priori arguments such as Anselm’s ontological argument, whose premises (that God is that than which nothing greater can be conceived) many people do not accept as telling them anything about reality. The obvious reply is that induction gives only probability, so a posteriori arguments can never prove God exists, while a valid a priori argument would give certainty. But the ontological argument’s certainty depends on its working, and most philosophers since Kant have judged that it does not, because existence is not a property that adds to a concept. A probable argument that succeeds is more persuasive than a certain one that fails. The cosmological argument also raises a question that seems to demand an answer: why is there something rather than nothing? Russell replied that the universe is “just there”, but this refuses to explain rather than offering an explanation. A posteriori arguments are therefore more persuasive, but only as a case for probability, and their conclusion, a first cause or designer, falls short of the God of classical theism.',
      why: [
        'It compares the two types of argument directly, rather than describing each.',
        'It turns the “only probable” objection into a point in favour.',
        'The judgement admits the limit (probability, not the God of theism).',
      ],
      cards: [
        ['term', 'A posteriori', 'Reasoning from experience; conclusions are probable, not certain.'],
        ['term', 'A priori', 'Reasoning independent of experience; a valid argument gives certainty.'],
        ['term', 'Inductive argument', 'Premises make the conclusion probable but do not guarantee it.'],
        ['argument', 'Why a posteriori premises are an advantage', 'Believers and atheists alike accept them.'],
        ['argument', 'Why certainty does not favour the ontological argument', 'A certain argument that fails is worse than a probable one that works.'],
        ['quote', 'Russell (1948): “I should say that the universe is just there…', '…and that’s all.”'],
        ['debate', 'The judgement: a posteriori or a priori?', 'A posteriori is more persuasive, but only as probability, and short of the God of theism.'],
      ],
    },
    {
      id: 'chance',
      deck: 'design or chance?',
      question: 'Can the design argument be defended against the challenge that order is the result of chance?',
      asked: ['‘The design argument fails because order could be the result of chance.’ Discuss.', 'Evaluate whether Darwin’s theory of evolution defeats the design argument.'],
      line: 'Darwin defeats Paley’s argument from the adaptation of living things: natural selection explains it without a designer. But the design argument can be restated at the level of the laws of nature and the conditions that make evolution possible, where chance is a far weaker explanation.',
      moves: [
        {
          point: 'Paley: a watch has parts put together for a purpose, so it has a maker; the eye is even more complex, so it too has a maker. Aquinas: things without minds act for an end, as an arrow is directed by an archer.',
          reply: 'Hume’s Epicurean hypothesis: given infinite time, matter could fall into order by chance. Darwin made this precise: natural selection produces adaptation without design (Dawkins’ blind watchmaker).',
          counter: 'Natural selection is not chance: it is a law-governed process. So the question moves back a step: why does the universe have laws that allow life and evolution at all?',
        },
        {
          point: 'Modern design arguments start from the laws themselves. Swinburne argues from the regularity of nature (temporal order); others argue that the physical constants are finely tuned for life.',
          reply: 'If there are many universes, one with life-permitting laws is unsurprising; and we could only observe one that permits observers (the anthropic principle).',
          counter: 'The multiverse is itself unobserved, and arguably less simple than one designer. Swinburne argues that God is the simplest explanation of why there are laws at all.',
        },
      ],
      judgement: 'The chance objection, made precise by Darwin, defeats the design argument in Paley’s form, since adaptation no longer needs a designer. But it does not defeat the argument at the level of the laws of nature: why there are stable laws, and laws that permit life, is not explained by evolution, which depends on them. There, design remains a serious explanation, though the multiverse is a real rival.',
      traps: [
        'Saying evolution is “chance”. Variation is random, but selection is not.',
        'Ignoring modern versions (Swinburne, fine-tuning) and attacking only Paley.',
      ],
      hint: 'Show Darwin defeats Paley, then move the argument to the laws of nature, where chance is weaker.',
      model:
        'The design argument in Paley’s form reasoned that, as a watch found on a heath shows parts put together for a purpose and so must have a maker, the far more complex eye must also have a maker. Hume had already suggested that given infinite time, matter might fall into order by chance, but it was Darwin who gave this objection its force. Natural selection explains the adaptation of living things without any designer: small variations that aid survival are preserved and accumulate, producing what Dawkins calls the work of a blind watchmaker. Against Paley’s argument from biology, this is decisive. But it is a mistake to call evolution chance. Variation is random, but selection is governed by laws, so Darwin moves the design question back a step rather than answering it: why does the universe have stable laws, and laws that permit life and evolution at all? Swinburne argues that God is the simplest explanation of the regularity of nature, and the apparent fine-tuning of physical constants for life strengthens the point. Critics reply that, if there are many universes, one with life-permitting laws is unsurprising. But the multiverse is itself unobserved, and arguably less simple than one designer. The chance objection therefore defeats Paley’s design argument, but not the argument from the laws of nature, where design remains a serious explanation.',
      why: [
        'It concedes Darwin’s victory over Paley clearly, which earns credibility.',
        'It corrects the common error of calling evolution “chance”.',
        'It moves the argument to its strongest modern form and weighs the multiverse reply.',
      ],
      cards: [
        ['argument', 'Paley’s watch analogy', 'A watch’s parts are put together for a purpose, so it has a maker; so does the eye.'],
        ['quote', 'Aquinas’ fifth Way concludes: “some intelligent being exists…', '…by whom all natural things are directed to their end; and this being we call God.”'],
        ['term', 'Epicurean hypothesis (Hume)', 'Given infinite time, matter could fall into order by chance.'],
        ['argument', 'Why natural selection is not chance', 'Variation is random, but selection follows laws.'],
        ['argument', 'Swinburne’s design argument', 'From temporal order: the regularity of natural laws is best explained by God.'],
        ['term', 'Fine-tuning', 'Physical constants appear set within narrow ranges that permit life.'],
        ['argument', 'The multiverse reply', 'Among many universes, one with life-permitting laws is unsurprising.'],
        ['debate', 'The judgement on design and chance', 'Darwin defeats Paley; the argument from laws of nature survives.'],
      ],
    },
    {
      id: 'jump',
      deck: 'first cause or God?',
      question: 'Do cosmological arguments make an unjustified jump to a transcendent creator?',
      asked: ['‘The cosmological argument cannot prove a transcendent creator.’ Discuss.', 'Evaluate whether the cosmological argument succeeds against Russell’s criticisms.'],
      line: 'The cosmological argument shows, at its strongest (Aquinas’ third Way, Copleston), that there is good reason to think a necessary being exists. But it does jump when it identifies this being with the God of Christianity: nothing in the argument shows the necessary being is personal, good or one.',
      moves: [
        {
          point: 'Aquinas’ third Way: if everything were contingent, at some time nothing would have existed, and nothing would exist now. So there must be a necessary being. Copleston: the world needs “a being which contains within itself the reason for its own existence”.',
          reply: 'Russell: the universe may be “just there”. Every human has a mother, but the human race does not; inferring a cause of the whole from causes of parts is the fallacy of composition. Hume: explaining each part explains the whole.',
          counter: 'Some wholes do need explanation beyond their parts: a pile of contingent things is still contingent. Copleston’s reply is that if every member could fail to exist, so could the whole.',
        },
        {
          point: 'Even if a necessary first cause exists, the argument says nothing about its nature. Aquinas ends each Way with “and this everyone understands to be God”, but this is an assumption, not a conclusion.',
          reply: 'Aquinas never intended the Five Ways as complete: later questions of the Summa argue for God’s simplicity, goodness and unity from the idea of a necessary being.',
          counter: 'Then the cosmological argument on its own does not reach God; it needs further arguments, which must be judged separately.',
        },
      ],
      judgement: 'The cosmological argument does not jump in arguing for a necessary being: Copleston’s answer to Russell, that a whole made of contingent things is itself contingent, keeps the argument alive. But it does jump in calling that being God. The argument establishes, at best, a necessary first cause; whether that is the personal God of theism needs further argument.',
      traps: [
        'Running together the first, second and third Ways. The third (contingency) is the strongest.',
        'Ignoring the Big Bang trap: Aquinas’ argument does not depend on the universe having a beginning in time.',
      ],
      hint: 'Separate two steps: from the world to a necessary being (defensible), and from that being to God (a jump).',
      model:
        'The cosmological argument has two steps, and the question of whether it jumps applies differently to each. The first is from the world to a necessary being. Aquinas’ third Way argues that if everything were contingent, at some time nothing would have existed, and nothing would exist now, so there must be a necessary being; Copleston restated this as the need for “a being which contains within itself the reason for its own existence”. Russell replied that the universe may be “just there”, and that inferring a cause of the whole from causes of its parts is like arguing that because every human has a mother, the human race has one. But some wholes do need explanation beyond their parts: if every member of a collection could fail to exist, so could the collection, so explaining each contingent thing by another still leaves the existence of the whole unexplained. Russell’s brute fact is possible, but it refuses to explain. The second step is from a necessary being to God, and here the argument does jump. Aquinas ends each Way with “and this everyone understands to be God”, but nothing in the argument shows that the necessary being is personal, good or one. His later arguments in the Summa try to fill the gap, but they must be judged separately. The cosmological argument therefore justifies belief in a necessary being, but makes an unjustified jump in identifying it with the God of theism.',
      why: [
        'It divides the argument into two steps and gives a different verdict on each.',
        'It answers Russell’s fallacy of composition with a precise counter-example structure.',
        'It notes Aquinas’ own later reply and judges it fairly.',
      ],
      cards: [
        ['term', 'Contingent being', 'A being that might not have existed and depends on something else.'],
        ['term', 'Necessary being', 'A being that cannot not exist and contains the reason for its own existence.'],
        ['argument', 'Aquinas’ third Way', 'If everything were contingent, once nothing would have existed, and nothing would exist now.'],
        ['argument', 'Russell’s fallacy of composition', 'Every human has a mother, but the human race does not.'],
        ['argument', 'Copleston’s reply to Russell', 'If every member could fail to exist, so could the whole, which therefore needs explaining.'],
        ['argument', 'Where the cosmological argument jumps', 'From a necessary being to a personal, good, single God.'],
        ['debate', 'The judgement on the cosmological argument', 'Justifies a necessary being, but not the God of theism.'],
      ],
    },
  ],
  essayPlan: {
    question: '‘The design argument fails because order could be the result of chance.’ Discuss.',
    thesis: 'The chance objection defeats Paley’s argument from biology, but not the design argument from the laws of nature.',
    paragraphs: [
      'Aquinas’ fifth Way and Paley’s watch; the argument from analogy.',
      'Hume: the weak analogy, the Epicurean hypothesis, and the problem of evil (Mill).',
      'Darwin and the blind watchmaker: decisive against Paley; but selection is not chance.',
      'Swinburne and fine-tuning: design at the level of laws.',
      'The multiverse and the anthropic principle; simplicity as the deciding criterion.',
    ],
    conclusion: 'Chance explains adaptation, but not the existence of laws that make adaptation possible; there the design argument remains reasonable, though not proved.',
  },
}
