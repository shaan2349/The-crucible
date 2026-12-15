import type { Guide } from './types'

/** Death and the afterlife. */
export const DEATH_AFTERLIFE: Guide = {
  nutshell: [
    'Christianity teaches that death is not the end: there will be judgement, and a life beyond death in heaven or hell, and, for Catholics, purgatory first for many.',
    'There are three ways of understanding heaven, hell and purgatory: as actual places; as spiritual states after death; or as symbols of a person’s moral and spiritual life on Earth.',
    'Election: limited election (only a few, chosen by God, will be saved); unlimited election (all are called, but not all respond); universalism (all will be saved).',
    'The parable of the Sheep and the Goats (Matthew 25:31–46): at the Last Judgement, people are judged by how they treated “the least of these”: the hungry, strangers, the sick and prisoners.',
    'Judgement may be immediate (particular judgement at death) or at the end of time (general judgement), or both.',
    'The exam asks when judgement happens, whether heaven and hell are eternal, whether heaven is the transformation of all creation, and whether everyone goes through purgatory.',
  ],
  checklist: [
    'Heaven, hell and purgatory as actual places of happiness, punishment or purification',
    'Heaven, hell and purgatory as spiritual states after death',
    'Heaven, hell and purgatory as symbols of moral and spiritual life on Earth',
    'Limited election',
    'Unlimited election',
    'Universalism',
    'The Sheep and the Goats (Matthew 25:31–46)',
  ],
  sections: [
    {
      heading: '1. Three ways of understanding the afterlife',
      blocks: [
        {
          table: {
            head: ['View', 'Heaven', 'Hell', 'Purgatory'],
            rows: [
              ['Actual places', 'A place of physical and emotional happiness with God', 'A place of physical and emotional punishment (fire)', 'A place of purification by suffering'],
              ['Spiritual states', 'The state of being with God (the beatific vision)', 'The state of self-chosen separation from God', 'A process of being made ready for God'],
              ['Symbols of life on Earth', 'A life of love and wholeness now', 'A life of selfishness and alienation now', 'Growth and change in this life'],
            ],
          },
        },
        { tip: 'The specification lists these three interpretations explicitly. Use them as the backbone of any essay on what heaven, hell or purgatory are.' },
      ],
    },
    {
      heading: '2. Heaven',
      blocks: [
        { p: 'Heaven is eternal life with God. The Catechism (1023–1029) describes it as the “beatific vision”: seeing God face to face. It is the fulfilment of human longing (Augustine: our heart is restless until it rests in God).' },
        { p: 'The Bible speaks of resurrection of the body (1 Corinthians 15: a “spiritual body”), and of a new heaven and a new earth, where God will wipe away every tear (Revelation 21:1–4).' },
        { p: 'So heaven may be not just souls going somewhere, but the transformation and perfection of the whole of creation. N. T. Wright stresses this: Christian hope is “life after life after death”, in a renewed creation.' },
      ],
    },
    {
      heading: '3. Hell',
      blocks: [
        { p: 'Traditionally, hell is eternal punishment for those who reject God. Jesus speaks of “eternal fire” (Matthew 25:41) and Gehenna (the rubbish dump outside Jerusalem). Revelation 20 describes a “lake of fire”.' },
        { p: 'The Catechism (1033–1035) defines hell as a state of “definitive self-exclusion from communion with God”: God does not send people there; they choose it.' },
        { p: 'Other views: annihilationism (the wicked simply cease to exist) and the view that hell is a metaphor for the pain of rejecting love.' },
        {
          strengths: ['Takes human freedom and justice seriously.', 'Grounded in Jesus’ teaching.'],
          weaknesses: ['Eternal punishment for finite sins seems disproportionate.', 'Hard to square with a loving God (Hick).'],
        },
      ],
    },
    {
      heading: '4. Purgatory',
      blocks: [
        { p: 'Catholic teaching (Catechism 1030–1032): those who die in God’s grace but are not fully purified go through purgatory to achieve the holiness needed for heaven. The living can help them by prayer and the Mass.' },
        { p: 'Biblical support is limited: 2 Maccabees 12:46 (prayer for the dead) and 1 Corinthians 3:15 (“saved, but only as through fire”). Protestant Reformers rejected purgatory as unbiblical, and attacked the sale of indulgences.' },
        { p: 'John Hick (Death and Eternal Life) suggested something like purgatory for everyone: a process of continued growth after death in other worlds, until all reach God.' },
      ],
    },
    {
      heading: '5. Judgement',
      blocks: [
        {
          table: {
            head: ['', 'Particular judgement', 'General (Last) judgement'],
            rows: [
              ['When?', 'Immediately after death', 'At the end of time, at Christ’s second coming'],
              ['Who?', 'Each individual', 'All humanity together'],
              ['Evidence', 'Luke 23:43 (“today you will be with me in paradise”); the rich man and Lazarus (Luke 16)', 'Matthew 25:31–46; Revelation 20:11–15'],
            ],
          },
        },
        { p: 'Catholic teaching holds both: an immediate particular judgement and a final general judgement, when the body is raised.' },
        { p: 'The Sheep and the Goats (Matthew 25:31–46): the Son of Man separates people as a shepherd separates sheep from goats. The sheep fed the hungry, welcomed the stranger, clothed the naked, and visited the sick and prisoners: “just as you did it to one of the least of these … you did it to me”. The goats did not, and go to “eternal punishment”.' },
        { p: 'Key ideas: judgement is by actions, especially care for the poor; the sheep did not know they were serving Christ; it seems to suggest salvation by works, which Protestants interpret as showing faith through deeds.' },
      ],
    },
    {
      heading: '6. Election: who is saved?',
      blocks: [
        {
          table: {
            head: ['View', 'Meaning', 'Associated with'],
            rows: [
              ['Limited election', 'Only a few, chosen by God, will be saved; God’s choice does not depend on merit.', 'Augustine; Calvin (double predestination: some chosen for heaven, some for hell)'],
              ['Unlimited election', 'All people are called to salvation, but not all accept it.', 'Catholic Church; Arminius; most mainstream churches. 1 Timothy 2:4: God “desires everyone to be saved”'],
              ['Universalism', 'All people will be saved in the end.', 'Origen; John Hick; Karl Barth (in part)'],
            ],
          },
        },
        { p: 'Problems: limited election seems unfair and makes God arbitrary; unlimited election raises the question of those who never hear the gospel; universalism seems to make faith and moral choice pointless, and conflicts with texts about judgement.' },
      ],
    },
  ],
  debates: [
    {
      question: 'Does judgement happen immediately after death or at the end of time?',
      for: [
        'Immediately: Luke 23:43; the soul continues after death.',
      ],
      against: [
        'End of time: Matthew 25; the resurrection of the body is needed for complete judgement.',
      ],
      judgement: 'The Catholic solution, both particular and general judgement, fits the most biblical evidence, though it depends on believing in a soul separate from the body.',
    },
    {
      question: 'Are heaven and hell eternal?',
      for: [
        'Matthew 25:46 uses “eternal” for both.',
        'Freedom: some may choose separation forever.',
      ],
      against: [
        'A loving God would not punish forever (Hick, universalism).',
        'Annihilationism: the wicked cease to exist.',
      ],
      judgement: 'Heaven as eternal union with God is central to Christian hope; eternal hell is harder to justify, unless understood as freely chosen self-exclusion.',
    },
    {
      question: 'Is heaven the transformation of the whole of creation?',
      for: [
        'Revelation 21: a new heaven and a new earth.',
        'Romans 8: creation will be set free; resurrection of the body.',
      ],
      against: [
        'Traditional focus on souls going to heaven.',
      ],
      judgement: 'The biblical evidence supports a transformed creation rather than an escape from it, as N. T. Wright argues.',
    },
    {
      question: 'Is purgatory a state everyone goes through?',
      for: [
        'Almost nobody dies perfect, so almost all need purification.',
        'Hick: continued growth after death for all.',
      ],
      against: [
        'Protestants: Christ’s sacrifice is enough; purgatory is unbiblical.',
        'Saints and martyrs go directly to heaven (Catholic teaching).',
      ],
      judgement: 'If purgatory exists, it is likely to be the experience of most people, but its existence rests on tradition more than scripture.',
    },
  ],
  essayPlan: {
    question: '“Heaven and hell are best understood as symbols, not places.” Discuss.',
    thesis: 'Heaven and hell are best understood as spiritual states rather than places or mere symbols, because this keeps their reality while avoiding crude pictures.',
    paragraphs: [
      'Places: biblical imagery (fire, the new Jerusalem); problems with physical location.',
      'Spiritual states: the beatific vision and self-exclusion (Catechism).',
      'Symbols: meaning in this life; strength (relevance), weakness (loses the hope of life after death).',
      'Election and judgement: what the Sheep and the Goats shows about how we reach these states.',
    ],
    conclusion: 'Heaven and hell are best understood as spiritual states: more than symbols, because Christianity hopes for real life beyond death, but not physical places, which is a picture rather than a doctrine.',
  },
  terms: [
    ['Beatific vision', 'Seeing God face to face in heaven.'],
    ['Purgatory', 'A state of purification after death before heaven.'],
    ['Particular judgement', 'Judgement of each person at death.'],
    ['General judgement', 'Judgement of all at the end of time.'],
    ['Parousia', 'The second coming of Christ.'],
    ['Limited election', 'Only some chosen by God are saved.'],
    ['Unlimited election', 'All are called, but not all are saved.'],
    ['Universalism', 'All will be saved.'],
    ['Predestination', 'God decides in advance who is saved.'],
    ['Annihilationism', 'The wicked cease to exist rather than suffer forever.'],
  ],
}
