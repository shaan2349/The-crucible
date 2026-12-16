import type { Upgrade } from './types'

export const RELIGIOUS_EXPERIENCE: Upgrade = {
  exam: [
    { p: 'Religious experience is a Year 12 topic on Paper 1 (Philosophy of Religion). Each essay is worth 40 marks: 16 for knowledge (AO1) and 24 for evaluation (AO2). It covers mystical and conversion experiences, corporate experience, William James, and challenges to the objectivity of experience, with Swinburne’s principles of credulity and testimony.' },
    {
      table: {
        head: ['The question asks…', 'What it is really testing'],
        rows: [
          ['‘Personal testimony is enough to support the validity of religious experience.’ Discuss.', 'Swinburne’s principles against the problems of private, unverifiable experience'],
          ['‘Corporate religious experiences are more reliable than individual ones.’ Discuss.', 'Whether shared experiences escape the objections to private ones'],
          ['‘Religious experience provides a basis for belief in God.’ Discuss.', 'James, Swinburne and the cumulative case, against naturalistic explanations'],
          ['Evaluate William James’ account of mystical experience.', 'His four marks and his pragmatic test of experience by its fruits'],
        ],
      },
    },
    { tip: 'Use a named example in every paragraph (St Paul, Teresa of Avila, Pentecost, the Toronto Blessing). Examiners reward experiences used as evidence.' },
  ],
  quotes: [
    ['James: the definition of religion', 'Religion is “the feelings, acts, and experiences of individual men in their solitude, so far as they apprehend themselves to stand in relation to whatever they may consider the divine”.', 'William James, The Varieties of Religious Experience (1902)'],
    ['James: four marks of mysticism', 'Mystical experiences are ineffable, noetic, transient and passive.', 'James, Varieties (1902)'],
    ['James: judge by fruits', 'Experiences should be judged “by their fruits…not by their roots”.', 'James, Varieties (1902)'],
    ['Otto: the numinous', 'The holy is experienced as mysterium tremendum et fascinans: a mystery that is terrifying and fascinating.', 'Rudolf Otto, The Idea of the Holy (1917)'],
    ['Swinburne: credulity', 'If it seems to a person that something is present, it probably is, unless there are special reasons for doubt.', 'Richard Swinburne, The Existence of God (1979)'],
    ['Swinburne: testimony', 'In the absence of special reasons, we should believe that the experiences of others are probably as they report them.', 'Swinburne, The Existence of God (1979)'],
    ['St Paul’s conversion', 'A light from heaven and a voice: “Saul, Saul, why do you persecute me?”', 'Acts 9:3–4'],
    ['Pentecost', 'The disciples, gathered together, were filled with the Holy Spirit and spoke in other languages.', 'Acts 2:1–4'],
    ['Russell: the man who drinks', '“We can make no distinction between the man who eats little and sees heaven and the man who drinks much and sees snakes.”', 'Bertrand Russell, Religion and Science (1935)'],
    ['Freud: religion as illusion', 'Religious beliefs are illusions: fulfilments of the oldest, strongest wishes of humanity.', 'Sigmund Freud, The Future of an Illusion (1927)'],
    ['The cumulative case', 'Religious experiences, though individually weak, may together form strong evidence.', 'Caroline Franks Davis, The Evidential Force of Religious Experience (1989)'],
  ],
  deep: [
    {
      id: 'testimony',
      deck: 'is testimony enough?',
      question: 'Is personal testimony enough to support the validity of religious experience?',
      asked: ['‘Personal testimony is enough to support the validity of religious experience.’ Discuss.', 'Evaluate Swinburne’s principles of credulity and testimony.'],
      line: 'Swinburne is right that we normally trust experience and testimony, and that refusing to do so in religion alone would be special pleading. But religious experience meets several of his own “special reasons for doubt”, so testimony gives some support, not enough on its own.',
      moves: [
        {
          point: 'Swinburne’s principle of credulity: if it seems to me that something is present, it probably is, unless there is special reason to doubt it. His principle of testimony: we should normally believe others’ reports. Without these, we could know almost nothing.',
          reply: 'Special reasons for doubt apply. Religious experiences cannot be checked by others; they occur under unusual conditions (fasting, prayer, drugs); and they could be produced by the brain (Persinger’s “God helmet”). Russell: no distinction between the man who fasts and sees heaven and the man who drinks and sees snakes.',
          counter: 'A natural cause does not rule out God: if God exists, he may work through the brain. The challenge must show the experience is caused only naturally, which it cannot.',
        },
        {
          point: 'Testimony is strengthened by its fruits. St Paul’s conversion transformed his life and early Christianity; James argues experiences should be judged by their fruits, not their roots.',
          reply: 'Good fruits show that an experience was beneficial, not that it was of God. People are transformed by false beliefs too.',
          counter: 'Then fruits are supporting evidence, not proof, which is consistent with Swinburne’s claim that experience gives probability.',
        },
      ],
      judgement: 'Personal testimony gives real support, because we trust experience everywhere else and refusing to here needs a reason. But it is not enough on its own: religious experiences cannot be checked, they are explained in rival ways, and they conflict between religions. Testimony makes belief reasonable for the person who has the experience; for others it is one piece of evidence among many.',
      traps: [
        'Stating Swinburne’s principles without his own qualification (“special reasons for doubt”).',
        'Assuming that a natural cause disproves a divine one.',
      ],
      hint: 'Use Swinburne’s own “special reasons for doubt” to test his principles.',
      model:
        'Swinburne’s principle of credulity holds that if it seems to me that something is present, it probably is, unless there is special reason to doubt it; his principle of testimony holds that we should normally believe others’ reports of their experiences. These principles are not special pleading for religion: without them, we could know almost nothing, since most of our knowledge rests on our own experience and on what others tell us. Refusing to apply them to religious experience alone would itself need a reason. But Swinburne admits that special reasons for doubt can override them, and religious experience meets several. It cannot be checked by others as ordinary perception can; it often occurs under unusual conditions, such as fasting or intense prayer; and similar experiences can be produced by stimulating the brain, so that Russell could say we cannot distinguish the man who fasts and sees heaven from the man who drinks and sees snakes. The believer has a strong reply: a natural cause does not rule out a divine one, since God might work through the brain, so the critic must show the experience is caused only naturally. Yet this keeps religious experience possible rather than making it probable. Personal testimony therefore gives real support to religious experience, and may make belief reasonable for the person who has it, but it is not enough on its own to establish its validity for others.',
      why: [
        'It shows why Swinburne’s principles are not special pleading.',
        'It uses Swinburne’s own qualification to evaluate him, which is the precise move.',
        'It distinguishes the person who has the experience from others.',
      ],
      cards: [
        ['term', 'Principle of credulity (Swinburne)', 'If it seems that something is present, it probably is, unless there is special reason to doubt.'],
        ['term', 'Principle of testimony (Swinburne)', 'We should normally believe others’ reports of their experiences.'],
        ['argument', 'Special reasons for doubt that apply to religious experience', 'Uncheckable, unusual conditions, and possible brain causes.'],
        ['quote', 'Russell: “We can make no distinction between the man who eats little and sees heaven…', '…and the man who drinks much and sees snakes.”'],
        ['argument', 'The reply that natural causes do not rule out God', 'God might work through the brain; the critic must show the cause is only natural.'],
        ['argument', 'James’ test of experiences', 'Judge them by their fruits, not their roots.'],
        ['debate', 'The judgement on testimony', 'Real support, but not enough on its own.'],
      ],
    },
    {
      id: 'corporate',
      deck: 'corporate or individual?',
      question: 'Are corporate religious experiences more reliable than individual ones?',
      asked: ['‘Corporate religious experiences are more reliable than individual ones.’ Discuss.', 'Evaluate the significance of corporate religious experience.'],
      line: 'Corporate experiences answer one objection (that experience is private and unchecked), but they raise others (suggestion and group psychology). They are not straightforwardly more reliable; their strength is different, not greater.',
      moves: [
        {
          point: 'Corporate experiences, like Pentecost (Acts 2) or the Toronto Blessing (1994), are shared by many people at once. Like ordinary perception, they can be cross-checked, which answers the charge that religious experience is private and unverifiable.',
          reply: 'Group settings create powerful psychological effects: expectation, suggestion and emotional contagion. People in crowds can share an experience without its having an external cause. The Toronto Blessing was criticised as emotional hysteria.',
          counter: 'This applies to some corporate experiences, but not obviously to all, and the same suspicion applies to many individual experiences too.',
        },
        {
          point: 'Individual experiences such as Teresa of Avila’s visions or St Paul’s conversion often happen without expectation (Paul was persecuting Christians), which counts against suggestion, and James’ four marks describe them in detail.',
          reply: 'They cannot be checked by anyone else, which is the central difficulty for their reliability.',
          counter: 'Then each kind has the strength the other lacks: corporate experiences can be shared; individual ones can occur against expectation. Neither is simply more reliable.',
        },
      ],
      judgement: 'Corporate experiences are not more reliable than individual ones; they are reliable in a different way. Being shared answers the problem of privacy but exposes them to suggestion; being unexpected protects some individual experiences from suggestion but leaves them unchecked. The most reliable experiences are those that combine strengths, such as unexpected, life-changing experiences with lasting fruits.',
      traps: [
        'Assuming “more people” simply means “more reliable”.',
        'Using only the Toronto Blessing. Pentecost is the key biblical example.',
      ],
      hint: 'Find one strength and one weakness for each kind, then judge the comparison.',
      model:
        'Corporate religious experiences, shared by many people at once, have an obvious advantage over individual ones. The central objection to religious experience is that it is private and cannot be checked, but when the disciples at Pentecost were together filled with the Holy Spirit, or when many people at the Toronto Blessing in 1994 reported the same effects, the experience was shared, as ordinary perception is. Yet group settings raise a problem individual ones avoid: suggestion. Expectation and emotional contagion can lead a crowd to share an experience with no external cause, and the Toronto Blessing was widely criticised as hysteria. Individual experiences have the opposite profile. They cannot be checked by others, which is their central weakness, but some occur against all expectation: Paul was travelling to persecute Christians when he was converted, which makes suggestion an unlikely explanation. So each kind has a strength the other lacks. Corporate experiences can be shared but are vulnerable to group psychology; some individual experiences resist suggestion but remain private. A supporter of corporate experience might say that shared reports at least rule out individual delusion, and this is true, but they do not rule out collective delusion. Corporate experiences are therefore not more reliable than individual ones, but reliable in a different way, and the strongest experiences of either kind are those whose fruits last.',
      why: [
        'It sets up the comparison by the main objection (privacy) and its counterpart (suggestion).',
        'Named examples are used as evidence on both sides.',
        'The judgement rejects the simple ranking the question offers, with a reason.',
      ],
      cards: [
        ['term', 'Corporate religious experience', 'An experience shared by a group at the same time.'],
        ['argument', 'Pentecost (Acts 2)', 'The disciples together were filled with the Holy Spirit and spoke in other languages.'],
        ['argument', 'The Toronto Blessing (1994)', 'Laughter, shaking and falling at a Toronto church; criticised as mass hysteria.'],
        ['argument', 'The strength of corporate experience', 'Shared, so less vulnerable to the charge of private delusion.'],
        ['argument', 'The weakness of corporate experience', 'Suggestion, expectation and emotional contagion.'],
        ['argument', 'Why St Paul’s conversion resists suggestion', 'It happened against expectation: he was persecuting Christians.'],
        ['debate', 'The judgement: corporate or individual?', 'Not more reliable; reliable in a different way.'],
      ],
    },
    {
      id: 'basis',
      deck: 'a basis for belief?',
      question: 'Does religious experience provide a basis for belief in God?',
      asked: ['‘Religious experience provides a basis for belief in God.’ Discuss.', 'Evaluate whether religious experience can be explained naturally.'],
      line: 'Religious experience can provide a basis for belief for the person who has it, and adds weight to a cumulative case. But it cannot be the sole basis for others, because naturalistic explanations are always available and experiences conflict between religions.',
      moves: [
        {
          point: 'James: mystical experiences are “noetic”: they feel like knowledge, and carry authority for the person who has them. Otto: the experience of the numinous is unlike any other feeling, suggesting a unique object.',
          reply: 'Freud: religious experience is wish-fulfilment, the projection of a father figure. Neuroscience can produce similar experiences by stimulating the brain.',
          counter: 'Explaining why people want God does not show there is no God. And if God exists, the brain is how anyone would experience him.',
        },
        {
          point: 'Caroline Franks Davis: individual experiences may be weak evidence, but together with other arguments (design, cosmological) they form a cumulative case.',
          reply: 'Experiences conflict: Christians experience the Trinity, Hindus Brahman or Krishna, Muslims Allah. They cannot all be correct as described.',
          counter: 'Hick’s reply: they may be experiences of the same ultimate reality, interpreted through different traditions. But this moves away from belief in any specific God.',
        },
      ],
      judgement: 'Religious experience provides a basis for belief for the person who has it, as perception provides a basis for belief in the world. For others, it is weaker: naturalistic explanations are always possible and experiences conflict. Its real strength is as part of a cumulative case, where it adds personal weight to other arguments.',
      traps: [
        'Treating naturalistic explanations as automatically defeating religious experience.',
        'Ignoring conflicting experiences across religions, the strongest objection to a specific God.',
      ],
      hint: 'Distinguish a basis for the experiencer from a basis for others, then use the cumulative case.',
      model:
        'Whether religious experience provides a basis for belief in God depends on whose belief is in question. For the person who has it, the case is strong. James describes mystical experiences as noetic, feeling like knowledge rather than emotion, and Otto’s account of the numinous, a mystery both terrifying and fascinating, suggests an experience unlike any other, which points to a unique object. Just as my perception of the world gives me a basis for belief in it, an overwhelming experience of God can give the experiencer a basis for belief. For others, the case is weaker. Freud argued that religious experience is wish-fulfilment, the projection of a longing for a father, and neuroscience can produce similar experiences by stimulating the brain. But explaining why people want God, or how the brain experiences him, does not show he is absent, since if God exists, the brain is how anyone would experience him. The more serious problem is conflict: Christians experience the Trinity, Hindus Brahman, Muslims Allah. Hick suggests these are experiences of one reality through different traditions, but this moves away from support for any specific God. Religious experience therefore provides a basis for belief for the person who has it, and, as Franks Davis argues, it adds weight to a cumulative case, but on its own it cannot ground belief for others.',
      why: [
        'It asks “a basis for whom?”, structuring the answer.',
        'It answers naturalistic explanations precisely, then identifies a stronger objection.',
        'It uses the cumulative case as the measured conclusion.',
      ],
      cards: [
        ['term', 'Noetic (James)', 'Mystical experience feels like knowledge, not just feeling.'],
        ['term', 'Ineffable (James)', 'The experience cannot be adequately put into words.'],
        ['term', 'Numinous (Otto)', 'The experience of the holy: mysterium tremendum et fascinans.'],
        ['argument', 'Freud on religious experience', 'Wish-fulfilment: the projection of a longing for a father figure.'],
        ['argument', 'The problem of conflicting experiences', 'Different religions experience different, incompatible ultimate realities.'],
        ['term', 'Cumulative case', 'Weak arguments that together give strong support (Franks Davis).'],
        ['debate', 'The judgement on religious experience as a basis for belief', 'A basis for the experiencer; for others, part of a cumulative case.'],
      ],
    },
  ],
  essayPlan: {
    question: '‘Religious experience provides a basis for belief in God.’ Discuss.',
    thesis: 'It provides a basis for the experiencer, and adds weight to a cumulative case, but cannot ground belief for others on its own.',
    paragraphs: [
      'Types of experience (mystical, conversion, corporate); James’ four marks; Otto’s numinous.',
      'Swinburne’s principles of credulity and testimony; why they are not special pleading.',
      'Special reasons for doubt: unverifiable, unusual conditions, brain causes (Russell, Persinger).',
      'Freud and naturalistic explanation; reply that natural causes do not rule out God.',
      'Conflicting experiences; Hick; the cumulative case (Franks Davis).',
    ],
    conclusion: 'Religious experience justifies belief for those who have it and strengthens a cumulative case, but is not a sufficient basis on its own.',
  },
}
