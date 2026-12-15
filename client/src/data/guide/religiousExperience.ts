import type { Guide } from './types'

/** Religious experience. */
export const RELIGIOUS_EXPERIENCE: Guide = {
  nutshell: [
    'A religious experience is an experience a person believes puts them in contact with God or ultimate reality. The specification focuses on mystical and conversion experiences, and on corporate (group) experiences.',
    'William James, in The Varieties of Religious Experience (1902), studied hundreds of accounts. He identified four marks of mystical experience: ineffable, noetic, transient and passive.',
    'Conversion is a change from a divided, unhappy self to a unified one (James), as with Paul on the road to Damascus.',
    'There are three main ways of understanding these experiences: as union with a greater power, as a psychological effect such as illusion, or as the product of a physiological effect.',
    'Swinburne’s principles of credulity and testimony say we should believe people’s experiences unless we have reason not to.',
    'The exam asks whether testimony is enough, whether corporate experiences are more reliable than individual ones, and whether experience gives a basis for belief in God.',
  ],
  checklist: [
    'The nature and influence of mystical experience, with examples',
    'The nature and influence of conversion experience, with examples',
    'William James’ views and main conclusions (Varieties, lectures 9, 10, 16, 17, 20)',
    'Religious experience understood as union with a greater power',
    'Religious experience understood as a psychological effect, such as illusion',
    'Religious experience understood as the product of a physiological effect',
  ],
  sections: [
    {
      heading: '1. Mystical experience and William James',
      blocks: [
        { p: 'Mystical experience is a direct, inner awareness of God or ultimate reality, often a sense of union with it. St Teresa of Avila (1515–1582) described the “prayer of union”, in which the soul seems wholly taken up into God, and visions she was certain came from God.' },
        { p: 'William James (1842–1910), a psychologist and pragmatist, collected and analysed many accounts. He thought religion is rooted in experience, not doctrine: doctrines and churches are secondary.' },
        {
          table: {
            head: ['James’ four marks', 'Meaning'],
            rows: [
              ['Ineffable', 'Cannot be adequately described in words; must be experienced directly.'],
              ['Noetic', 'Gives knowledge: insight into truths not reachable by reason.'],
              ['Transient', 'Does not last long, though its effects do.'],
              ['Passive', 'The person feels taken over by a power beyond them.'],
            ],
          },
        },
        { p: 'James’ main conclusions (lecture 20): experiences are authoritative for the person who has them; they show that the conscious self is continuous with a “more” beyond it; and they are judged by their fruits, the changes they make to a person’s life. This is a pragmatic test.' },
        { scholar: 'Rudolf Otto (The Idea of the Holy, 1917)', view: 'The core of religion is the numinous: an experience of the “wholly other”, a mystery that is both terrifying and fascinating (mysterium tremendum et fascinans). The person feels like a creature before it.' },
      ],
    },
    {
      heading: '2. Conversion experience',
      blocks: [
        { p: 'Conversion is a change of belief or way of life, which can be sudden or gradual, and can be to a new religion, within a religion, or from no faith.' },
        { p: 'James defined it as a process by which a self that was “divided, and consciously wrong inferior and unhappy” becomes “unified and consciously right superior and happy”, because it now has a firmer hold on religious realities.' },
        { p: 'Example: Saul (Paul) on the road to Damascus (Acts 9, 22, 26). A light from heaven flashes; he falls to the ground and hears a voice: “Saul, Saul, why do you persecute me?” He is blinded for three days, then baptised, and becomes Christianity’s leading missionary.' },
        { p: 'Other examples: Augustine hearing a child’s voice say “take up and read”, and reading Romans 13; John Wesley feeling his heart “strangely warmed” in 1738.' },
        { tip: 'Use the long-term effects (Paul’s missionary journeys, Augustine’s theology) as evidence: James’ test is the fruits of the experience.' },
      ],
    },
    {
      heading: '3. Corporate religious experience',
      blocks: [
        { p: 'A corporate experience happens to a group at the same time. Examples: Pentecost (Acts 2), when the apostles spoke in tongues; the Toronto Blessing (1994), with laughter, weeping and people falling; Marian apparitions such as Fatima (1917).' },
        {
          strengths: [
            'Several witnesses agree, which is harder to explain as one person’s illusion.',
            'Can be checked against each other, like ordinary perceptions.',
          ],
          weaknesses: [
            'Group psychology, suggestion and expectation can produce shared behaviour (mass hysteria).',
            'Witnesses often share beliefs and an emotional setting, so they are not independent.',
            'Accounts of the same event often differ.',
          ],
        },
      ],
    },
    {
      heading: '4. Three ways to understand religious experience',
      blocks: [
        {
          table: {
            head: ['View', 'Claim', 'Example thinkers'],
            rows: [
              ['Union with a greater power', 'The experience is real contact with God or the divine.', 'James (the “more”), Otto, Teresa'],
              ['Psychological effect', 'The experience is produced by the mind: wish-fulfilment, illusion, emotion or suggestion.', 'Freud (religion as an illusion born of wishes for a father figure)'],
              ['Physiological effect', 'The experience is produced by the body: brain states, drugs, illness, fasting.', 'Persinger’s “God helmet”; temporal lobe epilepsy'],
            ],
          },
        },
        { p: 'Freud argued that religious belief is an illusion: a belief driven by a wish, here the wish for a protecting father. Religious experiences are projections of these wishes.' },
        { p: 'Michael Persinger claimed that stimulating the temporal lobes with magnetic fields gave some people a “sensed presence”. Drugs such as psilocybin can produce experiences close to mystical ones.' },
        { p: 'The religious response: if God made us, God may use the brain to communicate. Showing a physical process is involved does not show the experience is not of God, just as describing the eye does not show that what we see is unreal. James himself said the origin of an experience does not decide its value.' },
      ],
    },
    {
      heading: '5. Does experience justify belief? Swinburne',
      blocks: [
        { scholar: 'Richard Swinburne (The Existence of God)', view: 'The principle of credulity: if it seems to someone that X is present, then probably X is present, unless there are special reasons to doubt it. The principle of testimony: in the absence of special reasons, we should believe that others’ experiences are as they report.' },
        { p: 'Special reasons to doubt: the person is unreliable (drunk, ill), the circumstances are unreliable, or we have strong reason to think X is not present. Swinburne argues that for the atheist to reject all religious experiences, they need strong prior evidence that God does not exist.' },
        {
          strengths: [
            'We rely on credulity and testimony for almost all our knowledge.',
            'Experience is the reason most believers give for their faith.',
            'Effects on lives (James’ fruits) are real and often lasting.',
          ],
          weaknesses: [
            'Experiences conflict across religions: they cannot all be correct about God.',
            'They cannot be tested or repeated like ordinary perceptions.',
            'Natural explanations (Freud, Persinger) are available and simpler.',
          ],
        },
      ],
    },
  ],
  debates: [
    {
      question: 'Is personal testimony enough to support the validity of religious experience?',
      for: [
        'Swinburne: we accept testimony in almost every other area of life.',
        'The sheer number and consistency of mystical reports across cultures (James).',
        'Changed lives (Paul) are hard to explain if nothing happened.',
      ],
      against: [
        'Testimony about miracles and the supernatural needs stronger evidence (Hume).',
        'Experiences are interpreted through the person’s existing beliefs.',
        'Conflicting claims across religions undermine each other.',
      ],
      judgement: 'Testimony may justify the person who has the experience in believing, but it is not enough to justify belief for others, who lack it.',
    },
    {
      question: 'Are corporate experiences more reliable than individual ones?',
      for: [
        'Several witnesses rule out one person’s illusion.',
        'Pentecost had a lasting, public effect.',
      ],
      against: [
        'Group settings increase suggestion and emotional contagion.',
        'Witnesses share expectations, so they are not independent.',
      ],
      judgement: 'Corporate experiences remove some doubts but add others; neither kind is clearly more reliable.',
    },
    {
      question: 'Does religious experience provide a basis for belief in God?',
      for: [
        'Swinburne’s principle of credulity.',
        'James: the cumulative weight of experiences across history.',
      ],
      against: [
        'Psychological and physiological explanations.',
        'Experiences do not tell us they are of the God of Christianity in particular.',
      ],
      judgement: 'Experience gives the strongest basis for belief to the person who has it, and can add to a cumulative case, but cannot on its own prove God to others.',
    },
  ],
  essayPlan: {
    question: '“Religious experiences are just psychological.” Discuss.',
    thesis: 'Psychological explanations can account for how experiences happen, but not whether they are of anything real, so they do not show experiences are “just” psychological.',
    paragraphs: [
      'Mystical and conversion experiences and James’ four marks and conclusions.',
      'Psychological and physiological explanations: Freud, Persinger, drugs.',
      'Reply: a natural mechanism does not rule out God (James on origins and value). Swinburne’s credulity and testimony.',
      'Counter: conflicting experiences and simpler explanations shift the burden of proof.',
    ],
    conclusion: 'Experiences are certainly psychological events, but the claim that they are “just” psychological assumes atheism rather than proving it; they remain reasonable grounds for the person who has them.',
  },
  terms: [
    ['Ineffable', 'Beyond words.'],
    ['Noetic', 'Giving knowledge or insight.'],
    ['Transient', 'Short-lived.'],
    ['Passive', 'Felt as something that happens to you.'],
    ['Numinous', 'Otto: the experience of the holy, wholly other.'],
    ['Mysterium tremendum et fascinans', 'A mystery that terrifies and attracts.'],
    ['Corporate experience', 'Shared by a group at the same time.'],
    ['Principle of credulity', 'Swinburne: believe things are as they seem unless there is reason to doubt.'],
    ['Principle of testimony', 'Swinburne: believe others’ reports unless there is reason to doubt.'],
    ['Pragmatism', 'James: judge beliefs and experiences by their fruits.'],
  ],
}
