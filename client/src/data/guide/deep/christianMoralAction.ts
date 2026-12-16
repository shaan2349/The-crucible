import type { Upgrade } from './types'

export const CHRISTIAN_MORAL_ACTION: Upgrade = {
  exam: [
    { p: 'Christian moral action is a Year 12 topic on Paper 3 (Developments in Christian Thought). Each essay is worth 40 marks: 16 for knowledge (AO1) and 24 for evaluation (AO2). It is a study of Dietrich Bonhoeffer: duty to God and the state, the Church as community and suffering, and the cost of discipleship.' },
    {
      table: {
        head: ['The question asks…', 'What it is really testing'],
        rows: [
          ['‘Christians should practise civil disobedience.’ Discuss.', 'Bonhoeffer’s resistance against Romans 13 and the Lutheran tradition of obedience'],
          ['‘Bonhoeffer puts too much emphasis on suffering.’ Discuss.', 'Costly grace and the cross against a Christianity of joy and grace'],
          ['‘Bonhoeffer’s theology is relevant today.’ Discuss.', 'Whether his thought applies outside the extreme situation of Nazi Germany'],
          ['To what extent is it possible always to know God’s will?', 'Bonhoeffer’s “responsible action” and the risk of acting wrongly'],
        ],
      },
    },
    { tip: 'Bonhoeffer’s life is evidence for his theology. Use the facts: the Confessing Church, Finkenwalde, the plot against Hitler, his execution at Flossenbürg in April 1945.' },
  ],
  quotes: [
    ['Cheap grace', '“Cheap grace is the deadly enemy of our Church.” It is “grace without discipleship, grace without the cross”.', 'Bonhoeffer, The Cost of Discipleship (1937)'],
    ['The call', '“When Christ calls a man, he bids him come and die.”', 'Bonhoeffer, The Cost of Discipleship (1937)'],
    ['Faith and obedience', '“Only he who believes is obedient, and only he who is obedient believes.”', 'Bonhoeffer, The Cost of Discipleship (1937)'],
    ['A spoke in the wheel', 'The Church may need not only to bandage the victims under the wheel, but to put a spoke in the wheel itself.', 'Bonhoeffer, “The Church and the Jewish Question” (1933)'],
    ['Who stands fast?', 'Only the person who is ready to sacrifice their own principles, conscience and virtue when called to obedient and responsible action in faith.', 'Bonhoeffer, “After Ten Years” (1942)'],
    ['The Church for others', '“The church is the church only when it exists for others.”', 'Bonhoeffer, Letters and Papers from Prison (1944)'],
    ['The suffering God', '“Only the suffering God can help.”', 'Bonhoeffer, Letters and Papers from Prison (1944)'],
    ['Obey the authorities', '“Let everyone be subject to the governing authorities, for there is no authority except that which God has established.”', 'Romans 13:1'],
    ['Obey God', '“We must obey God rather than human beings!”', 'Acts 5:29'],
    ['An unjust law', '“An unjust law is no law at all.”', 'Martin Luther King, Letter from Birmingham Jail (1963), quoting Augustine'],
  ],
  deep: [
    {
      id: 'disobedience',
      deck: 'civil disobedience',
      question: 'Should Christians practise civil disobedience?',
      asked: ['‘Christians should practise civil disobedience.’ Discuss.', 'Evaluate Bonhoeffer’s view of duty to God and the state.'],
      line: 'Christians should obey the state in general (Romans 13), but must disobey when the state commands evil, as Acts 5:29 and Bonhoeffer’s life show. Civil disobedience is a duty in extreme cases, not a normal practice; the hard question is where the line falls, and Bonhoeffer gives no rule for it.',
      moves: [
        {
          point: 'Romans 13:1: authorities are “established” by God. Luther’s two kingdoms teaching led many German Christians to obey the Nazi state. Order is a gift that protects the weak.',
          reply: 'Acts 5:29: “We must obey God rather than human beings.” When the state persecutes Jews and demands loyalty above God, obedience becomes complicity. Bonhoeffer: the Church must sometimes “put a spoke in the wheel”.',
          counter: 'Romans 13 describes the state’s proper role, to punish wrongdoing; a state that rewards evil has abandoned the authority Paul describes.',
        },
        {
          point: 'Bonhoeffer went further than protest: he joined the conspiracy to kill Hitler. He accepted that this was guilt, but judged it responsible action to stop greater evil.',
          reply: 'Violent resistance seems to contradict his own earlier pacifism and Jesus’ “love your enemies”. If Bonhoeffer could justify it, anyone might.',
          counter: 'Bonhoeffer did not justify it as right; he accepted guilt for it, trusting in God’s forgiveness. This is a refusal to keep clean hands while others die, not a general licence.',
        },
      ],
      judgement: 'Christians should practise civil disobedience when the state commands or commits grave evil, as in Nazi Germany or the segregated American South (Martin Luther King). But it is a duty for extreme cases, not a normal stance: Romans 13 still applies to legitimate states. Bonhoeffer shows the cost, and the guilt, of acting; he does not give a rule for when to begin.',
      traps: [
        'Treating Romans 13 as settling the question. Acts 5:29 is in the same New Testament.',
        'Calling Bonhoeffer simply a pacifist. His view changed under extreme circumstances.',
      ],
      hint: 'Hold Romans 13 and Acts 5:29 together, then use Bonhoeffer to show when disobedience becomes a duty.',
      model:
        'The New Testament seems to pull in two directions. Romans 13 tells Christians to be subject to the governing authorities, which are “established” by God, and Luther’s teaching on the two kingdoms led many German Christians to accept the Nazi state. Yet Acts 5:29 records the apostles’ answer to those who forbade them to preach: “We must obey God rather than human beings!” Bonhoeffer held both. He accepted that the state normally deserves obedience, since order protects the weak, but argued that when it persecutes the innocent, the Church must not only “bandage the victims under the wheel” but “put a spoke in the wheel itself”. He joined the Confessing Church, ran the illegal seminary at Finkenwalde, and eventually joined the conspiracy against Hitler, for which he was executed in 1945. Critics point out that violent resistance seems to contradict Jesus’ command to love enemies and Bonhoeffer’s own earlier pacifism. But he did not claim the plot was simply right: he accepted that it involved guilt, choosing responsible action over keeping his own hands clean while others died. Martin Luther King later made a similar case for non-violent disobedience, holding that “an unjust law is no law at all”. Christians should therefore practise civil disobedience when the state commits grave evil, but as a duty for extreme situations rather than a normal stance towards legitimate authority.',
      why: [
        'It holds the two texts together instead of choosing one.',
        'It uses Bonhoeffer’s life as evidence and answers the pacifism objection precisely.',
        'It adds King to show the principle beyond Bonhoeffer’s situation.',
      ],
      cards: [
        ['quote', 'Romans 13:1: “Let everyone be subject to the governing authorities…', '…for there is no authority except that which God has established.”'],
        ['quote', 'Acts 5:29: “We must obey God…', '…rather than human beings!”'],
        ['argument', 'Bonhoeffer’s “spoke in the wheel” (1933)', 'The Church must not only help victims but stop the wheel of injustice.'],
        ['term', 'Confessing Church', 'Protestants who rejected Nazi control of the Church (Barmen Declaration, 1934).'],
        ['argument', 'Bonhoeffer and the plot against Hitler', 'He joined the conspiracy, accepting the guilt of responsible action; executed April 1945.'],
        ['quote', 'Martin Luther King (1963), quoting Augustine', '“An unjust law is no law at all.”'],
        ['debate', 'The judgement on civil disobedience', 'A duty when the state commits grave evil; not a normal stance.'],
      ],
    },
    {
      id: 'suffering',
      deck: 'too much suffering?',
      question: 'Does Bonhoeffer put too much emphasis on suffering?',
      asked: ['‘Bonhoeffer puts too much emphasis on suffering.’ Discuss.', 'Evaluate Bonhoeffer’s teaching on costly grace.'],
      line: 'Bonhoeffer’s emphasis on suffering corrects a real danger, cheap grace, and fits the Gospels’ call to take up the cross. But taken out of his context, it can seem to make suffering an ideal. His point is that discipleship costs, not that suffering is good in itself.',
      moves: [
        {
          point: 'Cheap grace is “grace without discipleship, grace without the cross”: forgiveness without change. Costly grace calls people to follow Christ at personal cost: “When Christ calls a man, he bids him come and die.” Jesus said “take up your cross” (Mark 8:34).',
          reply: 'Christianity is also good news of joy and freedom: Jesus came that people “may have life, and have it to the full” (John 10:10). Emphasising suffering can make faith grim and can tell the oppressed to accept their suffering.',
          counter: 'Bonhoeffer was writing against a Church that accepted Nazism comfortably; his emphasis on cost was needed then, and is needed wherever faith demands nothing.',
        },
        {
          point: 'In prison Bonhoeffer wrote “Only the suffering God can help”: God is present in suffering, not distant from it, which gives meaning to the suffering of the persecuted.',
          reply: 'Feminist and liberation theologians warn that glorifying suffering has been used to keep women and the poor passive.',
          counter: 'Bonhoeffer’s suffering is chosen for others, as resistance to injustice, not passive acceptance of it; it is the opposite of telling victims to stay quiet.',
        },
      ],
      judgement: 'Bonhoeffer does not put too much emphasis on suffering for his context: costly grace was the answer to a Church that had made faith cost nothing under Nazism. His emphasis is on the cost of discipleship, not on suffering as good in itself, and the suffering he means is chosen for others. Taken out of context it can mislead, but read properly it is a necessary correction.',
      traps: [
        'Quoting “cheap grace” without defining it.',
        'Forgetting the context of a Church that accepted Nazism.',
      ],
      hint: 'Define cheap and costly grace, then judge the emphasis in its context.',
      model:
        'Bonhoeffer’s emphasis on suffering is rooted in his distinction between cheap and costly grace. Cheap grace is “grace without discipleship, grace without the cross”: forgiveness that requires no change of life. Costly grace calls people to follow Christ whatever it costs, which is why Bonhoeffer wrote that “when Christ calls a man, he bids him come and die”, echoing Jesus’ command to take up the cross. Critics object that Christianity is also good news of joy, since Jesus came that people might have life “to the full”, and that an emphasis on suffering can make faith grim. Liberation and feminist theologians add that glorifying suffering has been used to keep the poor and women passive. These are real dangers, but they misread Bonhoeffer. He was writing to a Church that had largely accepted Nazism, in which faith cost nothing and demanded nothing, so his emphasis on cost was exactly the correction needed. And the suffering he meant was chosen for others, in resistance to injustice, not passively accepted: it is the opposite of telling victims to stay quiet. In prison he wrote that “only the suffering God can help”, finding God present with those who suffer rather than distant from them. Bonhoeffer therefore does not put too much emphasis on suffering, because his point is the cost of discipleship rather than the value of suffering itself.',
      why: [
        'It defines cheap and costly grace precisely before evaluating.',
        'It gives the strongest objections (joy, liberation theology) a fair hearing.',
        'It shows why the objections misread him, with evidence.',
      ],
      cards: [
        ['quote', 'Cheap grace is…', '…“grace without discipleship, grace without the cross”.'],
        ['term', 'Costly grace', 'Grace that calls people to follow Christ at personal cost.'],
        ['quote', 'Bonhoeffer: “When Christ calls a man…', '…he bids him come and die.”'],
        ['quote', 'Bonhoeffer in prison (1944)', '“Only the suffering God can help.”'],
        ['argument', 'The liberation and feminist objection', 'Glorifying suffering has kept the poor and women passive.'],
        ['argument', 'Why Bonhoeffer’s suffering is different', 'It is chosen for others, in resistance to injustice.'],
        ['debate', 'The judgement on suffering', 'Not too much: his point is the cost of discipleship, not the value of suffering.'],
      ],
    },
    {
      id: 'relevance',
      deck: 'is Bonhoeffer relevant today?',
      question: 'Is Bonhoeffer’s theology relevant today?',
      asked: ['‘Bonhoeffer’s theology is relevant today.’ Discuss.', 'Evaluate whether Bonhoeffer’s teaching applies outside Nazi Germany.'],
      line: 'Bonhoeffer’s theology was shaped by an extreme situation, so some of it (tyrannicide) applies only in rare cases. But its core (costly grace, the Church “for others”, faith as action, and “religionless Christianity”) is highly relevant to a comfortable, secular West.',
      moves: [
        {
          point: 'Bonhoeffer’s most famous decision, joining the plot to kill Hitler, belonged to an extreme situation. Most Christians today do not live under totalitarian regimes.',
          reply: 'Many Christians do live under persecution today; and his principles inspired resistance to apartheid and civil rights movements.',
          counter: 'Even in democracies, Bonhoeffer’s question, when must faith become action against injustice, applies to issues like refugees and racism.',
        },
        {
          point: 'His critique of cheap grace fits a Western Church where faith often demands little; his “religionless Christianity” addresses a secular world where religion has lost its place, and “the church is the church only when it exists for others” speaks to a Church that must serve.',
          reply: 'His later prison ideas are fragmentary and unclear; “religionless Christianity” has been read in contradictory ways.',
          counter: 'Their incompleteness has made them fruitful: they invite each generation to ask what faith means without the support of a Christian culture.',
        },
      ],
      judgement: 'Bonhoeffer’s theology is highly relevant today. His most extreme decision belongs to rare situations, but his core ideas (costly grace, the Church for others, and faith as responsible action) speak directly to comfortable Western Christianity and to secularisation. His prison writings are fragmentary, but their questions are exactly those a secular age asks.',
      traps: [
        'Assuming relevance means applying the plot against Hitler to today.',
        'Leaving out Letters and Papers from Prison, which speak most to secular societies.',
      ],
      hint: 'Separate what belonged to Nazi Germany from what applies anywhere.',
      model:
        'Bonhoeffer’s theology was forged in an extreme situation, and its most dramatic expression, his decision to join the plot to kill Hitler, applies only in rare circumstances. Most Christians in the West do not live under a regime that demands that kind of choice. But it would be a mistake to judge his relevance by that decision alone. Many Christians today do live under persecution, and his example inspired opponents of apartheid and leaders of the civil rights movement. More importantly, his central ideas apply wherever faith is comfortable. His attack on cheap grace, faith that demands nothing, fits a Western Church in which belief often makes little difference to how people live. His statement that “the church is the church only when it exists for others” challenges churches to serve refugees, the poor and the marginalised rather than to protect themselves. And his prison reflections on “religionless Christianity” anticipate secularisation, asking what Christian faith means when religion no longer shapes society. Critics note that these later ideas are fragmentary and have been read in contradictory ways. But their openness has made them fruitful, inviting each generation to ask how to follow Christ without a Christian culture to lean on. Bonhoeffer’s theology is therefore highly relevant today, since its core concerns, costly discipleship and a Church for others, are exactly those of a comfortable and secular age.',
      why: [
        'It separates what belonged to Nazi Germany from what applies anywhere.',
        'It gives three specific ideas and connects each to today.',
        'It answers the “fragmentary” objection by turning it into a strength.',
      ],
      cards: [
        ['quote', 'Bonhoeffer: “The church is the church only…', '…when it exists for others.”'],
        ['term', 'Religionless Christianity', 'Bonhoeffer’s prison idea of faith without the trappings of religion, for a secular world.'],
        ['argument', 'What in Bonhoeffer belongs to extreme situations', 'The decision to join the plot against Hitler.'],
        ['argument', 'Where Bonhoeffer’s example was later used', 'Resistance to apartheid and the civil rights movement.'],
        ['argument', 'Why cheap grace is relevant today', 'Western faith often demands little and changes little.'],
        ['who', 'Where was Bonhoeffer executed, and when?', 'Flossenbürg concentration camp, April 1945.'],
        ['debate', 'The judgement on relevance', 'Highly relevant: costly discipleship and the Church for others.'],
      ],
    },
  ],
  essayPlan: {
    question: '‘Christians should practise civil disobedience.’ Discuss.',
    thesis: 'Civil disobedience is a Christian duty when the state commits grave evil, but not a normal stance.',
    paragraphs: [
      'Romans 13 and Luther’s two kingdoms: obedience to the state.',
      'Acts 5:29 and Bonhoeffer: the spoke in the wheel; the Confessing Church; Finkenwalde.',
      'The plot against Hitler: responsible action and accepted guilt.',
      'Costly grace: why faith that never resists is cheap.',
      'Beyond Bonhoeffer: Martin Luther King and the limits of the principle.',
    ],
    conclusion: 'Christians must obey God rather than human beings when the two conflict, but the threshold is grave evil, and the action carries its own cost and guilt.',
  },
}
