import type { Guide } from './types'

/** Religious language: twentieth-century perspectives. */
export const RELIGIOUS_LANGUAGE_2: Guide = {
  nutshell: [
    'Logical positivism (the Vienna Circle, A. J. Ayer) said a statement is meaningful only if it is true by definition or can be verified by experience. Statements about God are neither, so they are meaningless.',
    'Ayer’s weak verification: a statement is meaningful if some experience would make it more or less probable. Religious claims still fail.',
    'The falsification symposium (1950s): Flew said a meaningful claim must rule something out. Believers let nothing count against “God loves us”, so it dies “the death by a thousand qualifications”.',
    'Hare replied that religious beliefs are bliks: unfalsifiable but meaningful ways of seeing the world. Mitchell replied with the partisan: believers do accept evidence against their faith, but trust outweighs it.',
    'Wittgenstein: meaning is use. Religious language is a language game within a form of life. It can be meaningful to believers without being a factual (cognitive) claim.',
    'The exam asks whether verification makes religious language meaningless, which symposium view convinces, and compares Aquinas (cognitive) with Wittgenstein (non-cognitive).',
  ],
  checklist: [
    'Logical positivism and the verification principle, with Ayer’s approach',
    'Wittgenstein’s language games and forms of life: meaningful but not cognitive',
    'The falsification symposium: Flew, Hare and Mitchell and their parables',
    'Comparison of Aquinas (analogy, cognitive) and Wittgenstein (language games, non-cognitive)',
    'The influence of non-cognitive approaches on the interpretation of religious texts',
  ],
  sections: [
    {
      heading: '1. Cognitive and non-cognitive',
      blocks: [
        {
          table: {
            head: ['', 'Cognitive', 'Non-cognitive'],
            rows: [
              ['Claims', 'Facts that can be true or false', 'Attitudes, feelings, commitments, ways of life'],
              ['“God exists” means', 'There really is a God', 'I live my life in a certain way'],
              ['Examples', 'Aquinas, Mitchell, Hick', 'Hare, Wittgenstein (on some readings), Braithwaite'],
            ],
          },
        },
        { p: 'Realism holds that statements are true when they match an independent reality. Anti-realism holds that truth is what is agreed within a community or language game.' },
      ],
    },
    {
      heading: '2. Logical positivism and Ayer',
      blocks: [
        { p: 'The Vienna Circle (1920s) wanted philosophy to be as rigorous as science. Their verification principle: a statement is meaningful only if it is analytic (true by definition, as in maths) or empirically verifiable (testable by the senses).' },
        { p: 'A. J. Ayer brought these ideas to Britain in Language, Truth and Logic (1936). Statements about God, ethics and metaphysics are neither analytic nor verifiable, so they are literally meaningless. This rules out atheism and agnosticism too, since denying a meaningless statement is also meaningless.' },
        {
          table: {
            head: ['Version', 'Test', 'Problem'],
            rows: [
              ['Strong', 'Conclusively verified by experience', 'Rules out general laws (“all water boils at 100°C”) and history'],
              ['Weak (Ayer)', 'Some experience would make it probable', 'Religious claims still fail, but history and science pass'],
            ],
          },
        },
        {
          list: [
            'The principle is self-refuting: “only analytic or verifiable statements are meaningful” is neither analytic nor verifiable.',
            'John Hick’s eschatological verification: the parable of two travellers on a road, one believing it leads to a Celestial City. At the end, one will be shown right. Religious claims are verifiable in principle, after death.',
            'Swinburne’s toys in the cupboard: the claim that toys come out at night when no one is looking cannot be verified, but we understand it. So meaning does not depend on verification.',
            'Ayer himself later admitted the principle had serious difficulties.',
          ],
        },
      ],
    },
    {
      heading: '3. The falsification symposium',
      blocks: [
        { p: 'In 1950, at Oxford, Antony Flew, R. M. Hare and Basil Mitchell debated whether religious statements are factual. Each used a parable.' },
        { scholar: 'Antony Flew: the invisible gardener', view: 'Adapted from John Wisdom. Two explorers find a clearing with flowers and weeds. One says a gardener tends it. They watch, use electric fences and bloodhounds, but nothing ever shows a gardener. The believer qualifies the claim: the gardener is invisible, intangible, silent. What is left of the original claim? A meaningful assertion must rule something out (it must be falsifiable). Believers let nothing count against “God loves us”, even terrible suffering.' },
        { quote: 'A fine brash hypothesis may thus be killed by inches, the death by a thousand qualifications.', source: 'Antony Flew, “Theology and Falsification” (1950)' },
        { scholar: 'R. M. Hare: the paranoid student', view: 'A student is convinced his dons want to murder him. However kind they are, he sees it as part of the plot. His belief is a blik: an unfalsifiable way of seeing the world. Everyone has bliks (such as trusting that the steering of a car will work). Religious beliefs are bliks: not factual claims, but meaningful, because they shape how we live. There are sane and insane bliks.' },
        { scholar: 'Basil Mitchell: the partisan and the stranger', view: 'In wartime, a resistance fighter meets a stranger who says he is the leader of the resistance. Sometimes the stranger helps the resistance, sometimes he seems to help the enemy. The partisan keeps trusting him. Believers do accept that evil counts against God’s love (against Flew), but their trust, based on their encounter, outweighs it. Religious claims are factual, but held by faith.' },
        {
          table: {
            head: ['', 'Flew', 'Hare', 'Mitchell'],
            rows: [
              ['Parable', 'Invisible gardener', 'Paranoid student', 'Partisan and stranger'],
              ['Religious language is', 'Meaningless as assertion', 'Meaningful blik (non-cognitive)', 'Meaningful assertion (cognitive)'],
              ['Can evidence count against it?', 'Believers allow nothing to', 'No, bliks are unfalsifiable', 'Yes, but faith outweighs it'],
            ],
          },
        },
      ],
    },
    {
      heading: '4. Wittgenstein: language games',
      blocks: [
        { p: 'In his early work, Ludwig Wittgenstein thought language pictured facts. In his later Philosophical Investigations (1953), he argued that the meaning of a word is its use in a language game.' },
        {
          list: [
            'A language game is an activity governed by rules, like chess. Words get their meaning from the game: “check” means something in chess that it does not mean in a bank.',
            'Language games are embedded in forms of life: whole ways of living shared by a community.',
            'Religious language is its own game. “God is my shepherd” has meaning within the life of worship, prayer and trust. It is not a hypothesis like a scientific claim.',
            'So outsiders cannot judge it by science’s rules, just as you cannot judge football by the rules of tennis. Religious language is meaningful, but not cognitive in the scientific sense.',
          ],
        },
        { p: 'D. Z. Phillips developed this: belief in eternal life is not a prediction about the future but a way of living now.' },
        { p: 'Influence on reading texts: non-cognitive approaches read stories (creation, miracles, resurrection) for their meaning in the life of faith, not as factual history. Rudolf Bultmann’s demythologising has similar effects.' },
        {
          strengths: [
            'Explains why religious language is meaningful to believers.',
            'Avoids the verification and falsification attacks.',
            'Fits the variety of ways people use language.',
          ],
          weaknesses: [
            'Most believers think “God exists” is factually true, not just a move in a game.',
            'Fideism: it makes religion immune from criticism.',
            'Different religions’ games cannot be compared or judged.',
          ],
        },
      ],
    },
    {
      heading: '5. Aquinas and Wittgenstein compared',
      blocks: [
        {
          table: {
            head: ['', 'Aquinas', 'Wittgenstein'],
            rows: [
              ['Approach', 'Cognitive, realist', 'Non-cognitive, anti-realist (on most readings)'],
              ['Language about God', 'Analogy: true of God, in a higher way', 'Meaningful by its use in the religious form of life'],
              ['Truth', 'Corresponds to God as he really is', 'Internal to the language game'],
              ['Strength', 'Fits what believers mean', 'Avoids positivist attacks'],
              ['Weakness', 'Vague; needs faith in God as creator', 'Believers mean more than a game'],
            ],
          },
        },
        { tip: 'Both agree religious language is not ordinary empirical language. A strong essay shows this before showing how they differ on truth.' },
      ],
    },
  ],
  debates: [
    {
      question: 'Does any version of the verification principle make religious language meaningless?',
      for: [
        'Religious claims cannot be tested by experience.',
        'Even weak verification does not help them.',
      ],
      against: [
        'The principle is self-refuting.',
        'Hick: eschatological verification shows religious claims are verifiable in principle.',
        'Swinburne: we understand unverifiable claims (toys in the cupboard).',
      ],
      judgement: 'The verification principle fails as a theory of meaning, so it cannot show religious language is meaningless, though it rightly asks what religious claims commit us to.',
    },
    {
      question: 'Which participant in the falsification symposium is most convincing?',
      for: [
        'Flew: believers do seem to allow nothing to count against their claims.',
        'Mitchell: faith accepts evidence against it, like trust in people, which is how believers really think.',
      ],
      against: [
        'Hare: bliks make religion meaningful but not true or false, which believers reject.',
        'Flew applies scientific standards to personal trust.',
      ],
      judgement: 'Mitchell is most convincing, because he keeps religious claims factual while explaining why believers do not abandon them.',
    },
    {
      question: 'Is a cognitive or non-cognitive approach better for religious language?',
      for: [
        'Cognitive (Aquinas): matches what believers mean.',
      ],
      against: [
        'Non-cognitive (Wittgenstein): explains how religious language works in practice and avoids positivist attacks.',
      ],
      judgement: 'A cognitive approach is better because believers intend to make truth claims, but Wittgenstein is right that their meaning is learned within the life of faith.',
    },
  ],
  essayPlan: {
    question: '“Religious language is meaningless.” Discuss.',
    thesis: 'Religious language is meaningful: the verification and falsification challenges fail, though they show that its meaning differs from scientific language.',
    paragraphs: [
      'Ayer and verification: strong and weak; self-refuting; Hick’s eschatological verification.',
      'Flew and falsification: the gardener; responses from Hare (bliks) and Mitchell (the partisan).',
      'Wittgenstein: meaning as use; language games and forms of life.',
      'Aquinas: cognitive meaning through analogy, compared with Wittgenstein.',
    ],
    conclusion: 'Religious language is not meaningless: the positivist tests fail, and both Mitchell and Aquinas show it can make meaningful factual claims, while Wittgenstein explains how its meaning is lived.',
  },
  terms: [
    ['Logical positivism', 'Only analytic or empirically verifiable statements are meaningful.'],
    ['Verification principle', 'A statement is meaningful only if it can be verified.'],
    ['Strong / weak verification', 'Conclusively verifiable / made probable by experience.'],
    ['Eschatological verification', 'Hick: verified after death.'],
    ['Falsification', 'Flew: a meaningful claim must be capable of being shown false.'],
    ['Blik', 'Hare: an unfalsifiable way of seeing the world.'],
    ['Language game', 'Wittgenstein: an activity in which words gain meaning by use.'],
    ['Form of life', 'Wittgenstein: the shared way of living in which a language game is played.'],
    ['Cognitive', 'Making factual claims that are true or false.'],
    ['Non-cognitive', 'Expressing attitudes or ways of life, not facts.'],
  ],
}
