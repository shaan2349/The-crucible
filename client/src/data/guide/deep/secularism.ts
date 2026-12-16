import type { Upgrade } from './types'

export const SECULARISM: Upgrade = {
  exam: [
    { p: 'The challenge of secularism is a Year 13 topic on Paper 3 (Developments in Christian Thought). Each essay is worth 40 marks: 16 for knowledge (AO1) and 24 for evaluation (AO2). It covers the rise of secularism and secularisation, Freud’s and Dawkins’ view that Christianity is harmful, and debates about Christianity’s place in public life.' },
    {
      table: {
        head: ['The question asks…', 'What it is really testing'],
        rows: [
          ['‘Spiritual values are just human values.’ Discuss.', 'Whether Christian values need God, or are humanist values in religious dress'],
          ['‘Christianity is a major cause of personal and social problems.’ Discuss.', 'Freud and Dawkins against evidence of Christianity’s benefits'],
          ['‘Secularisation is an opportunity for Christianity.’ Discuss.', 'Decline as loss or as purification'],
          ['‘Christianity should have no role in public life.’ Discuss.', 'Programmatic against procedural secularism; faith schools and the established Church'],
        ],
      },
    },
    { tip: 'Distinguish secularism (a view about how society should be: religion kept out of public life) from secularisation (a process: religion declining in influence). Many answers confuse them.' },
  ],
  quotes: [
    ['Freud: neurosis', 'Religion is “the universal obsessional neurosis of humanity”.', 'Sigmund Freud, The Future of an Illusion (1927)'],
    ['Freud: illusion', 'Religious beliefs are illusions, fulfilments of humanity’s oldest and strongest wishes.', 'Freud, The Future of an Illusion (1927)'],
    ['Dawkins: faith', 'Faith “means blind trust, in the absence of evidence, even in the teeth of evidence”.', 'Richard Dawkins, The Selfish Gene (1976)'],
    ['Dawkins: delusion', 'Belief in God is a delusion: a persistent false belief held in the face of strong contrary evidence.', 'Richard Dawkins, The God Delusion (2006)'],
    ['Nietzsche', '“God is dead…And we have killed him.”', 'Friedrich Nietzsche, The Gay Science (1882)'],
    ['Believing without belonging', 'Many British people still hold some religious belief, but no longer belong to a church.', 'Grace Davie, Religion in Britain since 1945 (1994)'],
    ['Taylor: one option', 'In a secular age, belief in God is “one option among others”, and often not the easiest to embrace.', 'Charles Taylor, A Secular Age (2007)'],
    ['Two secularisms', 'Procedural secularism makes space for all faiths in public life; programmatic secularism seeks to exclude religion from it.', 'Rowan Williams, “Secularism, Faith and Freedom” (2006)'],
    ['Christian roots of Western values', 'Western ideals of human rights, equality and care for the weak have Christian roots.', 'Tom Holland, Dominion (2019)'],
    ['Religionless Christianity', '“The church is the church only when it exists for others.”', 'Bonhoeffer, Letters and Papers from Prison (1944)'],
    ['Census 2021', 'In England and Wales, 46% described themselves as Christian and 37% as having no religion.', 'Office for National Statistics, Census 2021'],
  ],
  deep: [
    {
      id: 'human-values',
      deck: 'just human values?',
      question: 'Are spiritual values just human values?',
      asked: ['‘Spiritual values are just human values.’ Discuss.', 'Evaluate whether Christian values need belief in God.'],
      line: 'Many values Christians hold (compassion, honesty, justice) are shared by humanists, and can be held without God. But Christian values are not just human values: their foundation (the image of God, grace, hope beyond death) gives them a different basis and sometimes a different shape, such as love of enemies and the dignity of the weakest.',
      moves: [
        {
          point: 'Humanists hold the same core values (kindness, fairness, honesty) without God. Secular societies are among the most peaceful and charitable. So spiritual values are human values expressed in religious language.',
          reply: 'Holland: Western values such as human rights and the equal worth of every person have Christian roots; secular humanism inherited them from Christianity rather than discovering them independently.',
          counter: 'Even if their origin is Christian, values can survive without their origin; humanists can hold them on their own grounds now.',
        },
        {
          point: 'Christian values have a distinctive basis: every person is made in God’s image, so dignity does not depend on usefulness or ability. This grounds care for the unborn, the disabled and the dying in a particular way.',
          reply: 'Secular ethics can ground dignity in reason (Kant) or in the capacity to suffer (utilitarianism).',
          counter: 'These groundings give different answers in hard cases: utilitarianism may value lives by their quality, which Christianity refuses to do. The foundation makes a difference.',
        },
      ],
      judgement: 'Many spiritual values are also human values, held by humanists without God, so the claim is partly true. But Christian values are not just human values: their foundation in the image of God and in grace gives them a distinctive basis, which sometimes leads to distinctive conclusions about the dignity of the weakest. Their shared content is real, but their grounding differs.',
      traps: [
        'Assuming “spiritual” means only religious. Many non-religious people describe themselves as spiritual.',
        'Missing the point that foundations can change conclusions in hard cases.',
      ],
      hint: 'Separate the content of values (often shared) from their foundation (distinctive).',
      model:
        'Secularists argue that spiritual values are simply human values expressed in religious language. The evidence is that humanists hold the same core values as Christians, kindness, fairness and honesty, without belief in God, and that many highly secular societies are peaceful and generous. On the level of content, this is largely true. But Tom Holland argues that Western values such as the equal worth of every person and care for the weak have Christian roots, so secular humanism inherited them from Christianity rather than discovering them independently. A secularist can reply that a value can outlive its origin, and that humanists can hold these values on their own grounds today. That is fair, but foundations do matter, because they can lead to different conclusions in hard cases. Christianity holds that every person is made in God’s image, so their dignity does not depend on their abilities or usefulness. Secular ethics can ground dignity in reason, as Kant did, or in the capacity to suffer, as utilitarians do, but these foundations may value lives differently, for example by their quality, in debates about disability or the end of life. Spiritual values are therefore partly human values, since their content is widely shared, but not just human values, since their foundation in the image of God gives them a distinctive basis that sometimes changes what they require.',
      why: [
        'It concedes the shared content clearly before arguing.',
        'It uses Holland, answers the reply, then shows foundations matter.',
        'The judgement distinguishes content from foundation.',
      ],
      cards: [
        ['term', 'Humanism', 'A non-religious worldview grounding ethics in human reason and welfare.'],
        ['argument', 'The case that spiritual values are human values', 'Humanists share Christians’ core values without God.'],
        ['who', 'Who argued in Dominion (2019) that Western values have Christian roots?', 'Tom Holland.'],
        ['argument', 'The reply to Holland', 'Values can survive without their origin.'],
        ['argument', 'The distinctive Christian foundation of dignity', 'Every person is made in God’s image, regardless of ability.'],
        ['argument', 'Why foundations matter in hard cases', 'Different groundings of dignity can give different answers (e.g. quality of life).'],
        ['debate', 'The judgement on spiritual values', 'Shared content, distinctive foundation.'],
      ],
    },
    {
      id: 'harm',
      deck: 'is Christianity harmful?',
      question: 'Is Christianity a major cause of personal and social problems?',
      asked: ['‘Christianity is a major cause of personal and social problems.’ Discuss.', 'Evaluate Freud’s and Dawkins’ critiques of Christianity.'],
      line: 'Christianity has caused real harm (guilt, abuse scandals, opposition to equality), and Freud and Dawkins identify genuine dangers. But it is not a major cause of personal and social problems overall: the evidence on well-being, charity and community points the other way, and much of the harm comes from betraying Christian teaching.',
      moves: [
        {
          point: 'Freud: religion is an illusion, a wish for a father’s protection, and “the universal obsessional neurosis of humanity”; it keeps people psychologically immature and burdened with guilt. Dawkins: faith discourages critical thinking, and religious upbringing can harm children.',
          reply: 'Research generally links religious participation with better mental health, lower suicide rates and stronger communities. Christian organisations run food banks, hospices and much of the UK’s voluntary sector.',
          counter: 'The benefits may come from community rather than belief; secular communities could provide them too.',
        },
        {
          point: 'Social harm: abuse scandals in churches, opposition to women’s and LGBT equality, and historic religious violence.',
          reply: 'These are betrayals of Christian teaching, not expressions of it; the same tradition produced Wilberforce, Bonhoeffer and Martin Luther King.',
          counter: 'Yet institutions cannot simply disown their failures: the abuse scandals were covered up by Church structures, which is a real institutional problem.',
        },
      ],
      judgement: 'Christianity has caused real harm, and some of Freud’s and Dawkins’ criticisms hit their targets, especially where faith is used to avoid questions or protect institutions. But it is not a major cause of personal and social problems overall: the evidence on well-being and service points the other way, and its worst failures betray its own teaching. The fair verdict is that Christianity is capable of great harm and great good.',
      traps: [
        'Using only Dawkins and Freud without evidence on the other side.',
        'Excusing all harm as “not real Christianity”. Institutional failures are real.',
      ],
      hint: 'Weigh the evidence on harm against evidence on benefit, and ask whether harm comes from teaching or its betrayal.',
      model:
        'Freud argued that religion is an illusion, a fulfilment of the wish for a protecting father, and called it “the universal obsessional neurosis of humanity”, keeping people psychologically immature and burdened with guilt. Dawkins adds that faith, which he calls “blind trust, in the absence of evidence”, discourages critical thinking, and that religious upbringing can harm children. These critiques have some force: excessive guilt, fear of hell and the suppression of questions are real experiences for some Christians. The evidence on the other side, however, is substantial. Research generally links religious participation with better mental health and stronger communities, and Christian organisations run food banks, hospices and much of Britain’s voluntary sector. A critic may reply that these benefits come from community rather than belief, which is possible, but it does not show that Christianity causes problems. Social harms are harder to dismiss. The abuse scandals were not only individual sins but were covered up by Church structures, and churches have opposed equality for women and LGBT people. Defenders argue that these betray Christian teaching, since the same tradition produced Wilberforce, Bonhoeffer and King. That is true, but institutions cannot simply disown their failures. Christianity is therefore not a major cause of personal and social problems overall, but it is capable of real harm when faith is used to avoid questions or to protect institutions.',
      why: [
        'It states Freud and Dawkins precisely, with their own words.',
        'It brings evidence on both sides and answers the “community” reply.',
        'It refuses the easy excuse that harm is “not real Christianity”.',
      ],
      cards: [
        ['quote', 'Freud: religion is…', '…“the universal obsessional neurosis of humanity” (The Future of an Illusion, 1927).'],
        ['argument', 'Freud’s view of religious belief', 'An illusion: wish-fulfilment for a protecting father.'],
        ['quote', 'Dawkins (The Selfish Gene, 1976): faith “means blind trust…', '…in the absence of evidence, even in the teeth of evidence”.'],
        ['argument', 'Evidence that Christianity benefits people', 'Links with better mental health; churches run food banks, hospices and charities.'],
        ['argument', 'The strongest evidence of harm', 'Abuse scandals covered up by Church structures.'],
        ['argument', 'The “betrayal” reply and its limit', 'Harm betrays Christian teaching, but institutions cannot disown their failures.'],
        ['debate', 'The judgement on harm', 'Not a major cause overall, but capable of real harm.'],
      ],
    },
    {
      id: 'opportunity',
      deck: 'is secularisation an opportunity?',
      question: 'Is secularisation an opportunity for Christianity?',
      asked: ['‘Secularisation is an opportunity for Christianity.’ Discuss.', 'Evaluate whether Christianity should contribute significantly to society’s culture and values.'],
      line: 'Secularisation is a real loss for Christianity in numbers and influence. But it is also an opportunity: freed from cultural power, the Church can be what Bonhoeffer called a Church “for others”, and belief becomes a free choice. Whether it is an opportunity depends on how the Church responds.',
      moves: [
        {
          point: 'Secularisation is decline: Census 2021 found under half of England and Wales identified as Christian; church attendance has fallen sharply; Christian influence on law and culture has weakened.',
          reply: 'Davie: many still believe without belonging; and decline in nominal Christianity may leave a smaller but more committed Church. Belief that is chosen (Taylor: “one option among others”) may be deeper than belief that is inherited.',
          counter: 'A smaller Church has less capacity to serve and less voice in public debate, so “opportunity” can be a way of making the best of real loss.',
        },
        {
          point: 'Bonhoeffer: “religionless Christianity”, a Church that exists “for others”, not for its own power. Secularisation can free Christianity from being a badge of social respectability and return it to service.',
          reply: 'Programmatic secularism seeks to remove religion from public life altogether, which threatens faith schools, chaplaincy and Christian contributions to debate.',
          counter: 'Rowan Williams argues for procedural secularism instead, where all faiths contribute to public debate on equal terms, which gives Christianity a real role without privilege.',
        },
      ],
      judgement: 'Secularisation is both a loss and an opportunity. The loss is real: fewer believers and less influence. But it frees Christianity from cultural privilege, so that belief is chosen and the Church can serve rather than rule, as Bonhoeffer hoped. It becomes an opportunity only if the Church accepts a procedural secular society and contributes to it, rather than mourning lost power.',
      traps: [
        'Confusing secularisation (decline) with secularism (exclusion from public life).',
        'Using “opportunity” as a comforting phrase without evidence.',
      ],
      hint: 'Admit the loss, then show what the Church gains, using Bonhoeffer and Taylor.',
      model:
        'Secularisation, the declining influence of religion in society, is first of all a loss for Christianity. The 2021 Census found that under half of people in England and Wales identified as Christian, church attendance has fallen sharply, and Christian influence on law and culture has weakened. Yet the picture is more complex than simple decline. Grace Davie observed that many British people believe without belonging, and Charles Taylor argues that in a secular age belief in God is “one option among others”. This changes the character of belief: faith that is chosen rather than inherited may be deeper and more committed. Bonhoeffer saw a further opportunity in his idea of “religionless Christianity”: a Church freed from social respectability and power could become what he called a Church that “exists for others”. The danger is that secularisation slides into programmatic secularism, which seeks to exclude religion from public life altogether, threatening faith schools, chaplaincy and Christian contributions to public debate. Rowan Williams argues for procedural secularism instead, in which all faiths contribute to public life on equal terms, without privilege but with a voice. A smaller Church also has less capacity to serve, so talk of opportunity can disguise real loss. Secularisation is therefore an opportunity for Christianity, but only if the Church accepts a plural, procedural society and contributes to it as servant rather than mourning the power it has lost.',
      why: [
        'It admits the loss with evidence before arguing for opportunity.',
        'It uses Davie, Taylor and Bonhoeffer to build the opportunity case.',
        'It uses Williams’ distinction to explain when the opportunity is real.',
      ],
      cards: [
        ['term', 'Secularisation', 'The process by which religion loses influence in society.'],
        ['term', 'Secularism', 'The view that religion should be kept separate from public life and the state.'],
        ['term', 'Believing without belonging (Davie)', 'Holding religious belief without belonging to a church.'],
        ['quote', 'Taylor: in a secular age, belief in God is…', '…“one option among others”.'],
        ['argument', 'Rowan Williams’ two secularisms', 'Procedural (space for all faiths) and programmatic (excluding religion).'],
        ['term', 'Religionless Christianity (Bonhoeffer)', 'A Church freed from power and respectability, existing for others.'],
        ['debate', 'The judgement on secularisation', 'Both loss and opportunity; the opportunity depends on the Church’s response.'],
      ],
    },
  ],
  essayPlan: {
    question: '‘Secularisation is an opportunity for Christianity.’ Discuss.',
    thesis: 'Secularisation is a real loss, but also an opportunity if the Church responds as servant rather than mourning lost power.',
    paragraphs: [
      'Secularism and secularisation defined; the evidence (Census 2021, attendance).',
      'Freud and Dawkins: is Christianity harmful? Evidence on both sides.',
      'Davie and Taylor: belief chosen rather than inherited.',
      'Bonhoeffer: religionless Christianity and the Church for others.',
      'Williams: procedural against programmatic secularism; Christianity in public life.',
    ],
    conclusion: 'A smaller, chosen and serving Christianity can flourish in a procedural secular society; secularisation is an opportunity only if taken.',
  },
}
