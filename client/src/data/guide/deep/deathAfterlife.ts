import type { Upgrade } from './types'

export const DEATH_AFTERLIFE: Upgrade = {
  exam: [
    { p: 'Death and the afterlife is a Year 12 topic on Paper 3 (Developments in Christian Thought). Each essay is worth 40 marks: 16 for knowledge (AO1) and 24 for evaluation (AO2). It covers Christian teaching on heaven, hell and purgatory, election (limited, unlimited, universalist), and the parable of the sheep and the goats.' },
    {
      table: {
        head: ['The question asks…', 'What it is really testing'],
        rows: [
          ['‘Judgement takes place immediately after death.’ Discuss.', 'Particular judgement against a final judgement at the end of time, and how they fit together'],
          ['‘Heaven and hell are not eternal.’ Discuss.', 'Eternal punishment against universalism and annihilationism'],
          ['‘Purgatory is a state everyone goes through.’ Discuss.', 'Catholic teaching against Protestant objections, and purgatory as purification'],
          ['Evaluate the view that heaven is a transformation of the whole of creation.', 'Heaven as a place, a state, or a new creation (Revelation 21)'],
        ],
      },
    },
    { tip: 'Ground every claim in a text: Matthew 25, Luke 23:43, 1 Thessalonians 4, Revelation 21, the Catechism. Paper 3 rewards precise use of sources.' },
  ],
  quotes: [
    ['The sheep and the goats', '“Whatever you did for one of the least of these brothers and sisters of mine, you did for me.”', 'Matthew 25:40'],
    ['Eternal punishment', '“Then they will go away to eternal punishment, but the righteous to eternal life.”', 'Matthew 25:46'],
    ['Today in paradise', '“Truly I tell you, today you will be with me in paradise.”', 'Luke 23:43'],
    ['The dead will rise', 'The Lord will come down from heaven, “and the dead in Christ will rise first”.', '1 Thessalonians 4:16'],
    ['New creation', '“Then I saw ‘a new heaven and a new earth’.” God will wipe every tear; “there will be no more death or mourning or crying or pain”.', 'Revelation 21:1, 4'],
    ['Face to face', '“For now we see only a reflection as in a mirror; then we shall see face to face.”', '1 Corinthians 13:12'],
    ['Immediate vision of God', 'The souls of the saved see God face to face immediately after death (or after purification).', 'Pope Benedict XII, Benedictus Deus (1336)'],
    ['Purgatory', 'Those who die in God’s grace and friendship, but still imperfectly purified, undergo purification after death.', 'Catechism of the Catholic Church, 1030'],
    ['Hell as self-exclusion', 'Hell is “the state of definitive self-exclusion from communion with God and the blessed”.', 'Catechism of the Catholic Church, 1033'],
    ['Heaven as relationship', 'Heaven is “neither an abstraction nor a physical place in the clouds, but a living, personal relationship with the Holy Trinity”.', 'Pope John Paul II, general audience (1999)'],
    ['Lewis: two kinds of people', '“There are only two kinds of people in the end: those who say to God, ‘Thy will be done,’ and those to whom God says, in the end, ‘Thy will be done.’”', 'C.S. Lewis, The Great Divorce (1945)'],
    ['Luther against indulgences', 'The Ninety-five Theses attacked the sale of indulgences to shorten time in purgatory.', 'Martin Luther (1517)'],
  ],
  deep: [
    {
      id: 'when-judged',
      deck: 'when is judgement?',
      question: 'Does judgement happen immediately after death, or at the end of time?',
      asked: ['‘Judgement takes place immediately after death.’ Discuss.', 'Evaluate the view that there is only one final judgement.'],
      line: 'Both: the strongest Christian position holds a particular judgement at death and a final, public judgement at the end of time. The texts point both ways, and the two-stage view fits them best, though it raises the question of what the final judgement adds.',
      moves: [
        {
          point: 'Immediate judgement: Jesus tells the thief, “today you will be with me in paradise” (Luke 23:43); in the parable of the rich man and Lazarus, both go immediately to their fates (Luke 16). Benedictus Deus (1336) teaches that the saved see God immediately after death.',
          reply: 'Final judgement: Matthew 25 describes all nations gathered before the Son of Man at the end; 1 Thessalonians 4 says the dead will rise when the Lord returns. Judgement is a public, end-time event.',
          counter: 'The Catholic Church combines them: a particular judgement at death settles each person’s destiny; the general judgement at the end reveals it publicly and includes the resurrection of the body.',
        },
        {
          point: 'If destiny is settled at death, what does the final judgement add? It seems redundant.',
          reply: 'It adds the resurrection of the body (Christianity hopes for whole persons, not disembodied souls) and the public vindication of justice, revealing the full effects of each life.',
          counter: 'Some Protestants avoid the problem with “soul sleep”: the dead rest unconscious until the resurrection, so there is only one judgement. But Luke 23:43 counts against this.',
        },
      ],
      judgement: 'Judgement happens both immediately after death and at the end of time. The texts support both, and the two-stage view, with a particular judgement settling destiny and a final judgement bringing bodily resurrection and public justice, fits them best. The final judgement is not redundant, because Christianity hopes for the resurrection of the whole person.',
      traps: [
        'Presenting only one view as “the Christian view”. Christians disagree.',
        'Forgetting the resurrection of the body, which explains why the final judgement matters.',
      ],
      hint: 'Show the texts support both timings, then explain what each judgement does.',
      model:
        'The New Testament seems to point in two directions about when judgement happens. Some texts suggest it is immediate: Jesus tells the dying thief, “today you will be with me in paradise”, and in the parable of the rich man and Lazarus both go straight to their fates. Pope Benedict XII’s Benedictus Deus taught that the saved see God immediately after death. Other texts describe a final, public judgement: in Matthew 25 all nations are gathered before the Son of Man, and in 1 Thessalonians the dead rise when the Lord returns. The Catholic Church resolves this with two judgements. A particular judgement at death settles each person’s destiny; a general judgement at the end of time reveals it publicly and brings the resurrection of the body. The obvious objection is that, if destiny is settled at death, the final judgement seems redundant. But it adds two things Christianity cares about: the resurrection of the whole person, since Christian hope is not for disembodied souls, and the public vindication of justice, when the full effects of each life are revealed. Some Protestants avoid the problem by holding that the dead sleep until the resurrection, but Jesus’ words to the thief count against this. Judgement therefore happens both at death and at the end of time, and the two-stage view fits the texts best.',
      why: [
        'It shows the textual evidence on both sides before reaching a view.',
        'It answers the redundancy objection with the resurrection of the body.',
        'It weighs the alternative (soul sleep) against a text.',
      ],
      cards: [
        ['term', 'Particular judgement', 'Each person’s judgement immediately after death.'],
        ['term', 'General (final) judgement', 'The public judgement of all at the end of time.'],
        ['quote', 'Luke 23:43: “Truly I tell you, today…', '…you will be with me in paradise.”'],
        ['argument', 'Benedictus Deus (1336)', 'The saved see God face to face immediately after death.'],
        ['argument', 'What the final judgement adds', 'Bodily resurrection and the public vindication of justice.'],
        ['term', 'Soul sleep', 'The dead rest unconscious until the resurrection.'],
        ['debate', 'The judgement on timing', 'Both: particular judgement at death, general judgement at the end.'],
      ],
    },
    {
      id: 'eternal-hell',
      deck: 'are heaven and hell eternal?',
      question: 'Are heaven and hell eternal?',
      asked: ['‘Heaven and hell are not eternal.’ Discuss.', 'Evaluate the view that a loving God would not punish anyone eternally.'],
      line: 'Heaven being eternal is uncontroversial; hell is the real question. Eternal conscious punishment is hard to reconcile with a loving God, but hell as freely chosen self-exclusion (Lewis, the Catechism) can be eternal without being cruel. Universalism is attractive but harder to fit the texts.',
      moves: [
        {
          point: 'Matthew 25:46: “eternal punishment” and “eternal life” are set side by side, so if heaven is eternal, so is hell. Augustine and the tradition held hell to be everlasting.',
          reply: 'Eternal punishment for finite sins seems unjust and unloving. Universalists (Origen, Hick) argue that God’s love will eventually win everyone; annihilationists argue the wicked cease to exist.',
          counter: 'The Greek word aionios may mean “of the age to come” rather than “endless”, but it describes heaven too, so reinterpreting it for hell alone is inconsistent.',
        },
        {
          point: 'The Catechism defines hell as “self-exclusion from communion with God”, not a torture chamber. Lewis: hell’s doors are “locked on the inside”; God says to the damned, “Thy will be done”.',
          reply: 'Would anyone, seeing God clearly, freely choose eternal separation? If not, hell would be empty.',
          counter: 'Lewis’s answer is that people can become so turned in on themselves that they no longer want God. Free will makes hell possible, even if God hopes it is empty.',
        },
      ],
      judgement: 'Heaven is eternal, and hell may be too, but not as punishment imposed by a vengeful God. The most defensible view is hell as freely chosen self-exclusion, which respects both God’s love and human freedom. Universalism is morally attractive but sits uneasily with Matthew 25, so the best answer is that hell is possible and eternal, but chosen.',
      traps: [
        'Assuming “hell” must mean fire and torture. Modern teaching describes self-exclusion.',
        'Ignoring free will, which is the key to the self-exclusion view.',
      ],
      hint: 'Compare three views of hell: punishment, annihilation, self-exclusion; judge which best fits love and texts.',
      model:
        'Christian tradition has held that both heaven and hell are eternal, and the case rests on texts such as Matthew 25:46, where “eternal punishment” and “eternal life” are set side by side, so that if one is endless, so is the other. The strongest objection is moral: eternal punishment for sins committed in a finite life seems unjust, and hard to reconcile with a loving God. Universalists such as Origen and Hick argue that God’s love will eventually reconcile everyone, and annihilationists that the wicked simply cease to exist. Some argue that the Greek aionios means “of the age to come” rather than “endless”, but since the same word describes heaven, reinterpreting it for hell alone is inconsistent. The most persuasive response changes what hell is. The Catechism describes it as “the state of definitive self-exclusion from communion with God”, and C.S. Lewis said its doors are “locked on the inside”: in the end God says to those who reject him, “Thy will be done.” Hell is then not imposed but chosen. Critics ask whether anyone who saw God clearly would choose separation, but Lewis’s answer is that people can become so turned in on themselves that they no longer want him. Heaven and hell are therefore best understood as eternal, but hell as a freely chosen state rather than a punishment, which preserves both God’s love and human freedom.',
      why: [
        'It deals with the textual argument and the aionios reply precisely.',
        'It presents three views of hell and judges them.',
        'It uses Lewis to answer the moral objection, then tests his answer.',
      ],
      cards: [
        ['quote', 'Matthew 25:46: “Then they will go away to eternal punishment…', '…but the righteous to eternal life.”'],
        ['term', 'Universalism', 'All will eventually be saved (Origen, Hick).'],
        ['term', 'Annihilationism', 'The wicked cease to exist rather than suffering forever.'],
        ['quote', 'Catechism 1033: hell is “the state of definitive self-exclusion…', '…from communion with God and the blessed”.'],
        ['quote', 'C.S. Lewis: “There are only two kinds of people in the end…', '…those who say to God, ‘Thy will be done,’ and those to whom God says…‘Thy will be done.’”'],
        ['argument', 'The moral objection to eternal punishment', 'Endless punishment for finite sins seems unjust and unloving.'],
        ['debate', 'The judgement on heaven and hell', 'Both eternal, but hell as freely chosen self-exclusion.'],
      ],
    },
    {
      id: 'purgation',
      deck: 'purgatory for everyone?',
      question: 'Is purgatory a state everyone goes through?',
      asked: ['‘Purgatory is a state everyone goes through.’ Discuss.', 'Evaluate the Christian teaching on purgatory.'],
      line: 'Purgatory makes good sense as a process of purification: almost no one dies ready to see God face to face. But Catholic teaching does not say everyone goes through it, and Protestants reject it as unscriptural. The strongest version treats it as the transforming encounter with God that most people need.',
      moves: [
        {
          point: 'Catechism 1030: those who die in God’s grace but “still imperfectly purified” undergo purification. Since almost no one dies perfectly holy, most of the saved will pass through purgatory. 2 Maccabees 12:46 and the practice of praying for the dead support it.',
          reply: 'Luther and the Reformers rejected purgatory as unscriptural (2 Maccabees is not in the Protestant canon) and as linked to the abuse of indulgences. Christ’s death is sufficient; nothing more is needed.',
          counter: 'Purgatory need not add to Christ’s work; it can be understood as the completion of his transforming grace in the person.',
        },
        {
          point: 'Not everyone: saints and martyrs, who die perfectly united with God, go straight to heaven; those who reject God do not enter purgatory at all.',
          reply: 'Modern theologians such as Benedict XVI describe purgatory as the encounter with Christ himself, whose gaze purifies; it may be a moment of transformation rather than a place or period of time.',
          counter: 'On this view, it may be something nearly everyone undergoes, since nearly everyone needs to be made ready to see God.',
        },
      ],
      judgement: 'Official Catholic teaching does not say everyone goes through purgatory: saints go straight to heaven. But understood as the purifying encounter with God, purgatory may be something nearly all the saved experience, since few die ready to see God face to face. Protestant objections are strong against purgatory as a place of punishment, weaker against it as transformation.',
      traps: [
        'Confusing purgatory with hell. Everyone in purgatory is saved.',
        'Forgetting the Reformation context, which explains Protestant rejection.',
      ],
      hint: 'Separate purgatory as a place of punishment from purgatory as purification, then judge each.',
      model:
        'The Catechism teaches that those who die in God’s grace and friendship, but “still imperfectly purified”, undergo purification after death so as to achieve the holiness needed to enter heaven. Since few people die perfectly holy, this suggests most of the saved pass through purgatory. The doctrine draws support from 2 Maccabees 12:46, where prayers are offered for the dead, and from the ancient practice of praying for them. But official teaching does not say everyone goes through it: saints and martyrs who die wholly united with God go straight to heaven, and those who reject God do not enter it at all. The Reformers rejected purgatory entirely. Luther’s attack on the sale of indulgences in 1517 targeted the idea that time in purgatory could be shortened by payment, and Protestants argue that 2 Maccabees is not scripture and that Christ’s death is fully sufficient. This objection is powerful against purgatory as a place of punishment that adds to Christ’s work. It is weaker against the view, developed by Benedict XVI, that purgatory is the encounter with Christ himself, whose loving gaze transforms us. On this view purgatory completes grace rather than adding to it, and nearly everyone needs it. Purgatory is therefore not, in official teaching, a state everyone goes through, but understood as purification it may be what almost all the saved experience.',
      why: [
        'It states official teaching precisely, including who is excluded.',
        'It places Protestant objections in their Reformation context.',
        'It distinguishes two understandings of purgatory and judges each.',
      ],
      cards: [
        ['quote', 'Catechism 1030 on purgatory', 'Those who die in God’s grace but “still imperfectly purified” undergo purification.'],
        ['argument', 'The textual basis for purgatory', '2 Maccabees 12:46: prayers for the dead.'],
        ['argument', 'Who does not go through purgatory', 'Saints and martyrs (straight to heaven); those who reject God.'],
        ['argument', 'Luther’s objection (1517)', 'Against indulgences; purgatory is unscriptural; Christ’s death is sufficient.'],
        ['argument', 'Purgatory as encounter (Benedict XVI)', 'The purifying gaze of Christ, not a place of punishment.'],
        ['argument', 'Why purgatory is not hell', 'Everyone in purgatory is saved.'],
        ['debate', 'The judgement on purgatory', 'Not for everyone in official teaching, but as purification, for nearly all the saved.'],
      ],
    },
  ],
  essayPlan: {
    question: '‘Heaven and hell are not eternal.’ Discuss.',
    thesis: 'Both are eternal, but hell is best understood as freely chosen self-exclusion rather than imposed punishment.',
    paragraphs: [
      'The sheep and the goats (Matthew 25); eternal life and eternal punishment.',
      'Heaven: place, state or new creation (Revelation 21; John Paul II).',
      'The moral objection to eternal hell; universalism and annihilationism.',
      'Hell as self-exclusion (Catechism 1033; Lewis); the free will reply.',
      'Purgatory as purification for those not yet ready.',
    ],
    conclusion: 'Eternal heaven and a possible eternal hell are consistent with a loving God, if hell is chosen rather than imposed.',
  },
}
