import type { Upgrade } from './types'

export const PLURALISM_SOCIETY: Upgrade = {
  exam: [
    { p: 'Religious pluralism and society is a Year 13 topic on Paper 3 (Developments in Christian Thought). Each essay is worth 40 marks: 16 for knowledge (AO1) and 24 for evaluation (AO2). It covers the development of multi-faith societies, Christian responses to inter-faith dialogue (Catholic and Church of England documents), and scriptural reasoning.' },
    {
      table: {
        head: ['The question asks…', 'What it is really testing'],
        rows: [
          ['‘Inter-faith dialogue has contributed practically to social cohesion.’ Discuss.', 'Evidence of practical effects against the view that dialogue is mainly for elites'],
          ['‘Christians should not seek to convert people of other faiths.’ Discuss.', 'The Great Commission against respect and dialogue'],
          ['‘Scriptural reasoning relativises religious beliefs.’ Discuss.', 'Whether reading texts together weakens or deepens each faith’s claims'],
          ['Evaluate whether Christians should have a mission to those of no faith.', 'Mission in a secular society'],
        ],
      },
    },
    { tip: 'Name the documents: Nostra Aetate (1965), Redemptoris Missio (1990), and the Church of England’s Sharing the Gospel of Salvation (2010). Examiners reward knowing what each actually says.' },
  ],
  quotes: [
    ['The Great Commission', '“Go and make disciples of all nations.”', 'Matthew 28:19'],
    ['Gentleness and respect', '“Always be prepared to give an answer to everyone who asks you to give the reason for the hope that you have. But do this with gentleness and respect.”', '1 Peter 3:15–16'],
    ['Nostra Aetate', '“The Catholic Church rejects nothing that is true and holy in these religions.”', 'Second Vatican Council, Nostra Aetate, 2 (1965)'],
    ['Redemptoris Missio', 'Dialogue does not replace proclamation; both are part of the Church’s mission. “The Church proposes; she imposes nothing.”', 'Pope John Paul II, Redemptoris Missio (1990)'],
    ['Church of England', 'Christians should be ready to share their faith, including with people of other faiths, with sensitivity and respect.', 'Church of England, Sharing the Gospel of Salvation (2010)'],
    ['Pope Francis on proselytism', '“Proselytism is solemn nonsense.”', 'Pope Francis, interview (2013)'],
    ['A Common Word', '138 Muslim scholars wrote to Christian leaders proposing love of God and love of neighbour as common ground.', '“A Common Word Between Us and You” (2007)'],
    ['Scriptural reasoning', 'Jews, Christians and Muslims read their scriptures together, aiming not at agreement but at better disagreement and mutual understanding.', 'David Ford and Peter Ochs, Scriptural Reasoning'],
    ['Census 2021', 'In England and Wales, 46% described themselves as Christian and 37% as having no religion.', 'Office for National Statistics, Census 2021'],
    ['Cohesion', 'Some communities in Britain live parallel lives, with limited contact between faith and ethnic groups.', 'The Casey Review (2016)'],
  ],
  deep: [
    {
      id: 'cohesion',
      deck: 'does dialogue help cohesion?',
      question: 'Has inter-faith dialogue contributed practically to social cohesion?',
      asked: ['‘Inter-faith dialogue has contributed practically to social cohesion.’ Discuss.', 'Evaluate the practical impact of inter-faith dialogue.'],
      line: 'Inter-faith dialogue has made real practical contributions, especially local projects where people of different faiths work together. But its reach is limited: formal dialogue often involves leaders and scholars rather than ordinary communities, and it cannot by itself overcome the social causes of division.',
      moves: [
        {
          point: 'Dialogue builds trust: local inter-faith forums, shared responses after terrorist attacks, joint food banks and community projects bring people together. A Common Word (2007) opened conversation between Muslim and Christian leaders worldwide.',
          reply: 'The Casey Review (2016) found many communities still live parallel lives. Formal dialogue often involves religious leaders and academics, not the people most divided.',
          counter: 'The most effective dialogue is the “dialogue of action”: working together on shared problems, which reaches ordinary people more than formal discussion does.',
        },
        {
          point: 'Dialogue reduces misunderstanding and prejudice, as Nostra Aetate hoped, and models respect in a plural society.',
          reply: 'Division often has social and economic causes (poverty, segregated housing and schools) that dialogue cannot fix.',
          counter: 'Then dialogue is necessary but not sufficient: it changes attitudes, while policy must change conditions.',
        },
      ],
      judgement: 'Inter-faith dialogue has contributed practically to social cohesion, especially through local cooperation that builds trust between ordinary people. But its contribution is limited: formal dialogue often stays among elites, and the deepest causes of division are social and economic. Dialogue changes attitudes; it cannot by itself change the conditions that divide communities.',
      traps: [
        'Describing dialogue without evidence of practical effects.',
        'Treating all dialogue as formal discussion. The “dialogue of action” matters most.',
      ],
      hint: 'Distinguish formal dialogue (limited reach) from shared action (broader impact).',
      model:
        'Inter-faith dialogue has some clear practical achievements. Local inter-faith forums, joint food banks and shared community projects bring together people who might otherwise never meet, and after terrorist attacks, faith leaders standing together have helped prevent reprisals. Internationally, A Common Word, the 2007 letter from 138 Muslim scholars proposing love of God and neighbour as common ground, opened conversations between Christian and Muslim leaders. Yet the Casey Review found in 2016 that many British communities still live parallel lives, with limited contact between faith and ethnic groups. Part of the problem is that formal dialogue often involves religious leaders and academics rather than the people most divided. The most effective form is what the Catholic Church calls the dialogue of action, people of different faiths working together on shared problems, which reaches ordinary communities far more than discussion does. A further limit is that division often has social and economic causes, such as poverty, segregated housing and separate schools, which no amount of dialogue can remove. Dialogue can change attitudes and reduce prejudice, as Nostra Aetate hoped, but policy must change conditions. Inter-faith dialogue has therefore contributed practically to social cohesion, especially through shared action, but its contribution is necessary rather than sufficient, since the deepest divisions have causes that dialogue alone cannot reach.',
      why: [
        'It gives specific evidence on both sides (A Common Word, the Casey Review).',
        'It distinguishes formal dialogue from the dialogue of action.',
        'The judgement states precisely what dialogue can and cannot do.',
      ],
      cards: [
        ['term', 'Inter-faith dialogue', 'Conversation and cooperation between people of different religions.'],
        ['term', 'Dialogue of action', 'People of different faiths working together on shared problems.'],
        ['argument', 'A Common Word (2007)', '138 Muslim scholars proposed love of God and neighbour as common ground with Christians.'],
        ['argument', 'The Casey Review (2016)', 'Many communities still live parallel lives.'],
        ['argument', 'The limit of formal dialogue', 'It often involves leaders and scholars, not the most divided communities.'],
        ['argument', 'Why dialogue is not sufficient for cohesion', 'Division has social and economic causes dialogue cannot fix.'],
        ['debate', 'The judgement on dialogue and cohesion', 'A real practical contribution, but necessary rather than sufficient.'],
      ],
    },
    {
      id: 'convert',
      deck: 'should Christians convert others?',
      question: 'Should Christians seek to convert people of other faiths?',
      asked: ['‘Christians should not seek to convert people of other faiths.’ Discuss.', 'Evaluate the relationship between dialogue and mission.'],
      line: 'Christians should share their faith, since mission is part of Christianity (Matthew 28:19), and dialogue that forbids witness is not honest dialogue. But they should not seek conversion by pressure or as the condition of respect: sharing with “gentleness and respect” is different from proselytism.',
      moves: [
        {
          point: 'The Great Commission: “Go and make disciples of all nations.” If Christians believe Christ is the truth, sharing that belief is an act of love. Redemptoris Missio: dialogue does not replace proclamation.',
          reply: 'Seeking to convert treats other faiths as wrong and their followers as targets, damaging trust and cohesion. History links mission with colonialism and coercion.',
          counter: 'Redemptoris Missio also says “the Church proposes; she imposes nothing”. Mission without coercion is compatible with respect.',
        },
        {
          point: 'Honest dialogue requires each side to say what it believes, including that it thinks its faith is true. Hiding this would be dishonest.',
          reply: 'Pope Francis called proselytism “solemn nonsense”: the aim should be witness through life, not winning converts.',
          counter: 'Francis distinguishes proselytism (pressure, manipulation) from evangelisation (witness, invitation). Christians can share their faith without aggressive recruitment.',
        },
      ],
      judgement: 'Christians should share their faith with people of other faiths, because mission is central to Christianity and honest dialogue requires it. But they should not seek conversion by pressure, or make it the point of every relationship. The distinction between witness (proposing, with gentleness and respect) and proselytism (pressure) resolves most of the conflict.',
      traps: [
        'Treating mission and dialogue as simply opposed. Church documents hold them together.',
        'Ignoring the history of coercive mission, which explains the objection.',
      ],
      hint: 'Distinguish witness from proselytism, using Redemptoris Missio and Pope Francis.',
      model:
        'The case for seeking to convert others rests on the Great Commission, “Go and make disciples of all nations”, and on the belief that Christ is the truth: if Christians believe this, sharing it is an act of love rather than aggression. Redemptoris Missio insists that dialogue does not replace proclamation; both belong to the Church’s mission. Honest dialogue also requires each participant to say what they believe, including that they believe it is true, so a dialogue in which Christians hid their hope that others would come to Christ would be dishonest. The objection is that seeking converts treats other faiths as mistaken and their followers as targets, damaging trust in plural societies; the history of mission linked with colonialism and coercion makes this concern serious. But the same encyclical says that “the Church proposes; she imposes nothing”, and 1 Peter tells Christians to give the reason for their hope “with gentleness and respect”. Pope Francis called proselytism “solemn nonsense”, but he distinguished it, as pressure and manipulation, from evangelisation, as witness and invitation. Christians should therefore share their faith with people of other faiths, because both their mission and honest dialogue require it, but not seek conversion by pressure or make it the condition of friendship; the distinction between witness and proselytism resolves the apparent conflict.',
      why: [
        'It shows honest dialogue requires witness, which is an original point.',
        'It uses Church documents on both sides.',
        'The witness/proselytism distinction resolves the debate precisely.',
      ],
      cards: [
        ['quote', 'Matthew 28:19: the Great Commission', '“Go and make disciples of all nations.”'],
        ['quote', '1 Peter 3:15–16: give the reason for your hope…', '…“with gentleness and respect”.'],
        ['quote', 'Redemptoris Missio (1990)', '“The Church proposes; she imposes nothing.”'],
        ['argument', 'Redemptoris Missio on dialogue', 'Dialogue does not replace proclamation; both are part of mission.'],
        ['term', 'Proselytism', 'Seeking converts by pressure or manipulation.'],
        ['quote', 'Pope Francis (2013)', '“Proselytism is solemn nonsense.”'],
        ['debate', 'The judgement on conversion', 'Share faith as witness, not proselytism.'],
      ],
    },
    {
      id: 'relativise',
      deck: 'does scriptural reasoning relativise?',
      question: 'Does scriptural reasoning relativise religious beliefs?',
      asked: ['‘Scriptural reasoning relativises religious beliefs.’ Discuss.', 'Evaluate scriptural reasoning as a form of inter-faith dialogue.'],
      line: 'Scriptural reasoning does not relativise beliefs: it does not seek agreement or a common truth, but asks each participant to read from within their own faith. It aims at “better disagreement”, which keeps differences real, though it may still change how people hold their beliefs.',
      moves: [
        {
          point: 'In scriptural reasoning, Jews, Christians and Muslims read passages from the Tanakh, Bible and Qur’an together. Each speaks from their own tradition; no one claims to represent the others, and the aim is understanding, not agreement.',
          reply: 'Placing scriptures side by side may suggest they have equal authority, which implies relativism. Some conservative believers fear it blurs the uniqueness of their revelation.',
          counter: 'Scriptural reasoning explicitly does not claim equality: participants keep their own view of their scripture’s authority. Reading together is not the same as believing all are equally true.',
        },
        {
          point: 'It aims at “better disagreement”: understanding exactly where and why traditions differ, which respects differences instead of dissolving them, unlike Hick’s pluralism.',
          reply: 'Over time, close engagement may soften people’s convictions; familiarity can make exclusive claims harder to hold.',
          counter: 'Participants often report that it deepens their own faith, because they must explain it clearly. Changing how one holds a belief is not relativising it.',
        },
      ],
      judgement: 'Scriptural reasoning does not relativise religious beliefs: unlike pluralism, it does not claim that all religions are equally true or point to one hidden reality. It keeps each tradition’s claims and seeks to understand differences. It may change how people hold their beliefs, more humbly, but that is different from relativism.',
      traps: [
        'Confusing scriptural reasoning with Hick’s pluralism.',
        'Describing the practice without explaining its aim (understanding, not agreement).',
      ],
      hint: 'Compare scriptural reasoning with Hick’s pluralism to show what it does not claim.',
      model:
        'Scriptural reasoning brings Jews, Christians and Muslims together to read passages from the Tanakh, the Bible and the Qur’an side by side. Each participant speaks from within their own tradition, no one claims to represent the others, and the aim is not agreement but mutual understanding, sometimes described as “better disagreement”. The worry that this relativises belief comes from the setting: placing scriptures side by side may suggest that they have equal authority, and some conservative believers fear that it blurs the uniqueness of their own revelation. But the practice explicitly makes no such claim. Participants keep their own view of their scripture’s authority, and reading texts together is not the same as believing all are equally true. The contrast with Hick is instructive: pluralism claims that all religions are responses to one Real, which does relativise their claims, whereas scriptural reasoning makes no claim about a common truth and keeps each tradition’s distinctive beliefs. A critic might argue that close engagement will soften convictions over time. Yet participants often report that it deepens their own faith, since they must explain it clearly to people who do not share it. Changing how one holds a belief, with more humility and understanding, is not relativising it. Scriptural reasoning therefore does not relativise religious beliefs: it sharpens understanding of real differences rather than dissolving them.',
      why: [
        'It explains the practice precisely, including its aim.',
        'The contrast with Hick shows exactly why it is not relativism.',
        'It distinguishes changing how a belief is held from relativising it.',
      ],
      cards: [
        ['term', 'Scriptural reasoning', 'Jews, Christians and Muslims reading their scriptures together.'],
        ['argument', 'The aim of scriptural reasoning', 'Mutual understanding and “better disagreement”, not agreement.'],
        ['who', 'Who are associated with founding scriptural reasoning?', 'David Ford and Peter Ochs.'],
        ['argument', 'The relativism worry', 'Reading scriptures side by side may suggest equal authority.'],
        ['argument', 'How scriptural reasoning differs from Hick’s pluralism', 'It makes no claim about one Real behind all religions.'],
        ['argument', 'Evidence it deepens faith', 'Participants must explain their faith clearly to others.'],
        ['debate', 'The judgement on scriptural reasoning', 'It does not relativise; it sharpens understanding of differences.'],
      ],
    },
  ],
  essayPlan: {
    question: '‘Christians should not seek to convert people of other faiths.’ Discuss.',
    thesis: 'Christians should share their faith as witness, but not seek conversion by pressure.',
    paragraphs: [
      'The context: Britain as a multi-faith society (Census 2021).',
      'The Great Commission and Redemptoris Missio: mission and dialogue together.',
      'The objection: conversion damages trust; the history of coercive mission.',
      'Witness and proselytism: 1 Peter 3:15, Pope Francis, Sharing the Gospel of Salvation.',
      'Scriptural reasoning: dialogue that keeps differences real.',
    ],
    conclusion: 'Honest dialogue includes witness; respect rules out pressure. Christians should propose, not impose.',
  },
}
