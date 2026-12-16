import type { Upgrade } from './types'

export const RELIGIOUS_LANGUAGE_2: Upgrade = {
  exam: [
    { p: 'Religious language: twentieth-century perspectives is a Year 13 topic on Paper 1 (Philosophy of Religion). Each essay is worth 40 marks: 16 for knowledge (AO1) and 24 for evaluation (AO2). It covers logical positivism and verification (Ayer), the falsification symposium (Flew, Hare, Mitchell) and Wittgenstein’s language games.' },
    {
      table: {
        head: ['The question asks…', 'What it is really testing'],
        rows: [
          ['‘The verification principle shows religious language is meaningless.’ Discuss.', 'Strong and weak verification, Hick’s eschatological verification, and self-refutation'],
          ['‘Mitchell gives the most convincing response to Flew.’ Discuss.', 'Comparing Hare’s bliks and Mitchell’s partisan as replies to falsification'],
          ['‘Religious language is best understood non-cognitively.’ Discuss.', 'Bliks, language games and Braithwaite against the believer’s claim to truth'],
          ['Evaluate Wittgenstein’s language games as an account of religious language.', 'Meaning as use, and whether it protects religion or isolates it'],
        ],
      },
    },
    { tip: 'Know each parable precisely: Flew’s invisible gardener, Hare’s paranoid student, Mitchell’s partisan and the stranger, Hick’s two travellers. Each makes a different point, and examiners reward exactness.' },
  ],
  quotes: [
    ['Ayer: verification', 'A sentence is factually significant to someone “if, and only if, he knows how to verify the proposition which it purports to express”.', 'A.J. Ayer, Language, Truth and Logic (1936)'],
    ['Ayer on God', 'Talk of a transcendent God is metaphysical: it cannot be verified, so is neither true nor false.', 'Ayer, Language, Truth and Logic (1936)'],
    ['Hick: two travellers', 'Two travellers on one road, one believing it leads to the Celestial City, one not; at the end, one will be proved right.', 'John Hick, “Theology and Verification” (1960)'],
    ['Flew: the invisible gardener', 'An explorer insists on an invisible, intangible, undetectable gardener: “How does what you call an invisible, intangible, eternally elusive gardener differ from an imaginary gardener or even from no gardener at all?”', 'Antony Flew, “Theology and Falsification” (1950)'],
    ['Flew: a thousand qualifications', 'A bold claim can be “killed by inches, the death by a thousand qualifications”.', 'Flew, “Theology and Falsification” (1950)'],
    ['Hare: bliks', 'A paranoid student is convinced the dons want to murder him; no evidence changes his mind. Everyone has bliks: unfalsifiable ways of seeing the world.', 'R.M. Hare, “Theology and Falsification” (1950)'],
    ['Mitchell: the partisan', 'A partisan trusts a stranger who claims to lead the resistance, even when the stranger seems to help the enemy; evidence counts against his faith, but does not overturn it.', 'Basil Mitchell, “Theology and Falsification” (1950)'],
    ['Swinburne: the toys', 'Toys that come out of the cupboard at night when no one is watching: unverifiable, but plainly meaningful.', 'Richard Swinburne'],
    ['Wittgenstein: meaning is use', '“The meaning of a word is its use in the language.”', 'Wittgenstein, Philosophical Investigations, §43 (1953)'],
    ['Wittgenstein: silence', '“Whereof one cannot speak, thereof one must be silent.”', 'Wittgenstein, Tractatus Logico-Philosophicus (1921)'],
    ['Braithwaite: a way of life', 'Religious statements express an intention to follow a way of life, backed by stories.', 'R.B. Braithwaite, “An Empiricist’s View of the Nature of Religious Belief” (1955)'],
  ],
  deep: [
    {
      id: 'verify-test',
      deck: 'does verification win?',
      question: 'Does any version of the verification principle make religious language meaningless?',
      asked: ['‘The verification principle shows religious language is meaningless.’ Discuss.', 'Evaluate Ayer’s challenge to religious language.'],
      line: 'No version succeeds. Strong verification excludes too much (history, scientific laws); weak verification either lets religious statements in (Hick) or excludes them only by fiat; and the principle itself cannot be verified. Ayer’s challenge was important, but it fails.',
      moves: [
        {
          point: 'Ayer: a statement is meaningful only if it is analytic (true by definition) or empirically verifiable. Statements about a transcendent God are neither, so they are not false, but meaningless.',
          reply: 'Strong verification excludes too much: statements about the past, and general laws of science (“all water boils at 100°C”), cannot be conclusively verified. Swinburne’s toys in the cupboard are unverifiable but clearly meaningful.',
          counter: 'Ayer moved to weak verification: a statement is meaningful if some experience would make it probable. This rescues history and science.',
        },
        {
          point: 'Weak verification still seems to exclude a transcendent God, since no experience in this life makes his existence probable.',
          reply: 'Hick: eschatological verification. Like two travellers on a road who discover at the end which was right, religious claims will be verified after death. They are verifiable in principle.',
          counter: 'Critics say post-mortem experience is hard to describe coherently. But the principle only requires verifiability in principle, which Hick supplies.',
        },
        {
          point: 'The deepest problem: the verification principle is neither analytic nor empirically verifiable, so by its own standard it is meaningless.',
          reply: 'Ayer treated it as a recommendation about how to use “meaningful”.',
          counter: 'A recommendation gives no reason for believers to accept it, so it cannot show religious language is meaningless.',
        },
      ],
      judgement: 'No version of the verification principle makes religious language meaningless. Strong verification excludes science and history; weak verification lets religious claims in through Hick’s eschatological verification; and the principle cannot meet its own test. Ayer forced believers to say what their claims mean, which was valuable, but he did not show they are meaningless.',
      traps: [
        'Saying Ayer called religious statements “false”. He said they are neither true nor false.',
        'Forgetting that the self-refutation objection applies to the principle, not just its application.',
      ],
      hint: 'Test strong and weak verification in turn, then the principle itself.',
      model:
        'Ayer’s verification principle holds that a statement is meaningful only if it is analytic, true by definition, or empirically verifiable. Statements about a transcendent God are neither, so Ayer concluded that they are not false but meaningless. In its strong form, requiring conclusive verification, the principle excludes far too much: statements about the past and general laws of science cannot be conclusively verified, and Swinburne points out that the claim that toys move about when no one is watching is unverifiable yet obviously meaningful. Ayer therefore weakened the principle, so that a statement is meaningful if some experience would make it probable. This rescues science and history, but it may also rescue religion. Hick’s parable of two travellers, one believing the road leads to the Celestial City, shows that religious claims are verifiable in principle, since after death one traveller will be proved right. Critics question whether post-mortem experience is coherent, but the principle requires only verifiability in principle, which Hick supplies. The deepest objection is that the principle is neither analytic nor verifiable, so by its own standard it is meaningless. Ayer called it a recommendation, but a recommendation gives believers no reason to accept it. No version of the verification principle therefore shows religious language to be meaningless, though Ayer rightly pressed believers to say what their claims mean.',
      why: [
        'It tests each version in turn, showing how each fails differently.',
        'It uses Hick and Swinburne as counter-examples, not just as names.',
        'The self-refutation point is used as the decisive final objection.',
      ],
      cards: [
        ['term', 'Logical positivism', 'The view (Vienna Circle, Ayer) that only analytic or verifiable statements are meaningful.'],
        ['term', 'Strong verification', 'A statement is meaningful only if conclusively verifiable by experience.'],
        ['term', 'Weak verification', 'A statement is meaningful if some experience would make it probable.'],
        ['argument', 'Why strong verification fails', 'It excludes the past and scientific laws.'],
        ['argument', 'Hick’s two travellers', 'At the end of the road, one is proved right: religious claims are verifiable after death.'],
        ['argument', 'Swinburne’s toys in the cupboard', 'Unverifiable, yet clearly meaningful.'],
        ['argument', 'The self-refutation objection', 'The principle is neither analytic nor verifiable.'],
        ['debate', 'The judgement on verification', 'No version shows religious language is meaningless.'],
      ],
    },
    {
      id: 'symposium',
      deck: 'the falsification symposium',
      question: 'Which participant in the falsification symposium is most convincing?',
      asked: ['‘Mitchell gives the most convincing response to Flew.’ Discuss.', 'Evaluate Flew’s challenge that religious claims are unfalsifiable.'],
      line: 'Mitchell is most convincing. Flew is right that a claim compatible with every possible state of affairs asserts nothing, but Mitchell shows that believers do let evidence count against their faith (the problem of evil), while trusting for reasons. Hare saves religious belief only by making it non-cognitive.',
      moves: [
        {
          point: 'Flew: an explorer insists an invisible, intangible, undetectable gardener tends a clearing. As each test fails, he qualifies the claim until it differs from “no gardener at all”. Religious claims die “the death by a thousand qualifications”: if nothing could count against them, they assert nothing.',
          reply: 'Hare: everyone has bliks, unfalsifiable ways of seeing the world, like the paranoid student certain the dons want to kill him. Bliks are not assertions but they matter: they shape how we live.',
          counter: 'Hare concedes too much: if religious belief is a blik, it is not a claim about God. Most believers think they are saying something true, and Hare cannot distinguish a sane blik from an insane one.',
        },
        {
          point: 'Mitchell: a partisan meets a stranger who claims to lead the resistance. Sometimes the stranger seems to help the enemy, yet the partisan keeps trusting him. Evidence counts against his faith, and he feels its force, but his trust rests on the earlier encounter.',
          reply: 'Flew: at some point the partisan must admit he was wrong; if he never will, the belief is unfalsifiable after all.',
          counter: 'Mitchell accepts that the partisan could in principle be wrong. The problem of evil is exactly the kind of evidence believers take seriously, which shows their claims are not empty.',
        },
      ],
      judgement: 'Mitchell is the most convincing. Flew identifies a real danger, but believers do treat evil as evidence against God, which shows their claims are meaningful. Hare protects belief only by turning it into a non-cognitive attitude, which most believers would reject. Mitchell keeps religious belief as a genuine claim that is held through difficulty, which is what faith actually is.',
      traps: [
        'Confusing the parables, or telling them at length without evaluating.',
        'Forgetting that Flew’s gardener came from John Wisdom’s parable (1944).',
      ],
      hint: 'Judge each reply by whether it keeps religious belief as a meaningful claim.',
      model:
        'Flew’s challenge, adapted from Wisdom’s parable, imagines an explorer who insists that an invisible gardener tends a clearing. As bloodhounds, fences and electric wires all fail to detect him, the believer qualifies the claim: the gardener is intangible, silent, undetectable. Flew asks how such a gardener differs from no gardener at all, and concludes that religious claims die “the death by a thousand qualifications”: if nothing could count against them, they assert nothing. Hare replied that everyone has bliks, unfalsifiable ways of seeing the world, like the paranoid student who interprets every kindness from the dons as part of a plot to kill him. Bliks are not assertions, but they matter, because they shape how we live. Yet Hare concedes too much: if religious belief is a blik, it is not a claim about God at all, and Hare cannot explain why a sane blik is better than an insane one. Mitchell’s parable is more convincing. A partisan trusts a stranger who claims to lead the resistance, even when the stranger seems to help the enemy. Evidence counts against his faith, and he feels its force, but his trust rests on an earlier encounter. This captures how believers actually respond to the problem of evil: they treat it as real evidence, which shows that their claims are not empty, while trusting God for reasons. Mitchell therefore gives the most convincing response, because he keeps religious belief as a meaningful claim held through difficulty.',
      why: [
        'Each parable is told briefly and precisely, then judged.',
        'It uses a consistent criterion: does the reply keep belief meaningful?',
        'It connects Mitchell to the problem of evil, showing how believers actually reason.',
      ],
      cards: [
        ['argument', 'Flew’s invisible gardener', 'An undetectable gardener does not differ from no gardener at all.'],
        ['quote', 'Flew: a bold claim can die…', '…“the death by a thousand qualifications”.'],
        ['term', 'Blik (Hare)', 'An unfalsifiable way of seeing the world that shapes how we live.'],
        ['argument', 'Hare’s paranoid student', 'Convinced the dons want to murder him; no evidence changes his mind.'],
        ['argument', 'Mitchell’s partisan and the stranger', 'Evidence counts against faith, but trust rests on an earlier encounter.'],
        ['argument', 'The main weakness of Hare’s reply', 'It makes belief non-cognitive, which most believers reject.'],
        ['who', 'Whose parable did Flew adapt for the invisible gardener?', 'John Wisdom’s, from “Gods” (1944).'],
        ['debate', 'The judgement on the symposium', 'Mitchell is most convincing: belief is a meaningful claim held through difficulty.'],
      ],
    },
    {
      id: 'cognitive',
      deck: 'cognitive or non-cognitive?',
      question: 'Is a cognitive or a non-cognitive approach better for understanding religious language?',
      asked: ['‘Religious language is best understood non-cognitively.’ Discuss.', 'Evaluate Wittgenstein’s language games as an account of religious language.'],
      line: 'Non-cognitive approaches (Wittgenstein, Braithwaite, Hare) explain how religious language functions in a believer’s life and protect it from the verificationist attack. But they misdescribe what most believers mean: believers think “God exists” is true. A cognitive approach is better, enriched by Wittgenstein’s insight that meaning depends on use.',
      moves: [
        {
          point: 'Wittgenstein: “the meaning of a word is its use in the language.” Religious language is a language game with its own rules, meaningful to those who play it. Applying scientific tests to it is a category mistake.',
          reply: 'Language games isolate religion: if religious statements can be judged only within the game, they cannot be shown to be true or false to anyone outside it, and believers cannot argue with atheists.',
          counter: 'Some (D.Z. Phillips) accept this. But many believers want to say their claims are true for everyone, which the language-game view does not allow.',
        },
        {
          point: 'Braithwaite: religious statements express an intention to follow a way of life (agape), supported by stories that need not be literally true. This explains why religion is about practice, not just belief.',
          reply: 'Most believers think the stories are true: that Jesus actually rose from the dead. Paul: “if Christ has not been raised, your faith is futile” (1 Corinthians 15:17). Non-cognitivism changes what religion is.',
          counter: 'A cognitive approach can still accept that religious language does more than state facts: it expresses commitment and shapes life, as Wittgenstein saw.',
        },
      ],
      judgement: 'A cognitive approach is better, because it matches what most believers mean: they claim that God exists and that Jesus rose from the dead, and treat these as true. Non-cognitive approaches rightly show that religious language also expresses commitment and is learned in a form of life, but they misdescribe its central claims. The best account is cognitive, enriched by Wittgenstein’s insight into use.',
      traps: [
        'Assuming Wittgenstein was a non-cognitivist in every sense. Interpreters disagree.',
        'Forgetting what believers themselves say they mean, which is the strongest evidence.',
      ],
      hint: 'Use what believers actually claim (the resurrection) as the test of each approach.',
      model:
        'Non-cognitive approaches to religious language hold that it does not state facts but does something else: expresses a way of seeing the world (Hare’s bliks), an intention to live a certain way (Braithwaite), or a move in a language game with its own rules (Wittgenstein). Wittgenstein’s view, that “the meaning of a word is its use in the language”, is the most powerful. It suggests religious language is meaningful to those who share the form of life in which it is used, so that applying scientific tests to it, as Ayer did, is a mistake. This protects religion from the verification principle and explains why religious language is learned through practice. But it comes at a cost: if religious statements are meaningful only within the game, believers cannot claim they are true for everyone, or argue with atheists about them. Braithwaite faces a similar problem. He treats Christian stories as supports for a way of life that need not be literally true, but most believers think they are true, and Paul wrote that “if Christ has not been raised, your faith is futile”. Non-cognitive approaches therefore misdescribe what religious language claims. A cognitive approach is better, because it takes believers at their word, but it should learn from Wittgenstein that religious language also expresses commitment and gains its meaning within a way of life.',
      why: [
        'It summarises three non-cognitive approaches before evaluating the strongest.',
        'It uses Paul as evidence of what believers actually mean.',
        'The judgement combines the two approaches rather than simply choosing.',
      ],
      cards: [
        ['term', 'Cognitive language', 'Statements that can be true or false: they make factual claims.'],
        ['term', 'Non-cognitive language', 'Statements that express attitudes, commitments or ways of life rather than facts.'],
        ['quote', 'Wittgenstein (PI §43): “The meaning of a word is…', '…its use in the language.”'],
        ['term', 'Language game', 'Wittgenstein: an activity with its own rules, in which words get their meaning.'],
        ['argument', 'Braithwaite’s account of religious statements', 'They express an intention to follow a way of life, supported by stories.'],
        ['quote', '1 Corinthians 15:17: “If Christ has not been raised…', '…your faith is futile.”'],
        ['argument', 'The main objection to language games', 'They isolate religion: claims cannot be true or false for outsiders.'],
        ['debate', 'The judgement: cognitive or non-cognitive?', 'Cognitive, enriched by Wittgenstein’s insight into use.'],
      ],
    },
  ],
  essayPlan: {
    question: '‘Mitchell gives the most convincing response to Flew.’ Discuss.',
    thesis: 'Mitchell is most convincing, because he keeps religious belief as a meaningful claim held through difficulty.',
    paragraphs: [
      'Background: Ayer’s verification principle; Flew turns to falsification.',
      'Flew’s invisible gardener and the death by a thousand qualifications.',
      'Hare’s bliks: meaningful, but non-cognitive; cannot tell sane from insane bliks.',
      'Mitchell’s partisan: evidence counts against faith; the problem of evil as an example.',
      'Alternatives: Hick’s eschatological verification; Wittgenstein’s language games.',
    ],
    conclusion: 'Flew is right that unfalsifiable claims say nothing, but Mitchell shows religious claims are not unfalsifiable: believers feel the force of evidence and trust for reasons.',
  },
}
