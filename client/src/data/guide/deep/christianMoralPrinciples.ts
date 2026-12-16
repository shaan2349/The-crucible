import type { Upgrade } from './types'

export const CHRISTIAN_MORAL_PRINCIPLES: Upgrade = {
  exam: [
    { p: 'Christian moral principles is a Year 12 topic on Paper 3 (Developments in Christian Thought). Each essay is worth 40 marks: 16 for knowledge (AO1) and 24 for evaluation (AO2). It covers the sources of Christian ethics: the Bible alone (theonomous), the Bible, Church and reason (heteronomous), and love alone (autonomous).' },
    {
      table: {
        head: ['The question asks…', 'What it is really testing'],
        rows: [
          ['‘Christian ethics are distinctive.’ Discuss.', 'Whether Christian morality differs from secular morality in content or only in motive'],
          ['‘The Bible is a comprehensive moral guide.’ Discuss.', 'Biblical authority against modern issues and difficult texts'],
          ['‘The principle of love is sufficient to live a good life.’ Discuss.', 'Love alone (Fletcher, Augustine) against the need for rules and community'],
          ['To what extent are Christian ethics personal rather than communal?', 'Individual conscience against Church authority and community (Hauerwas)'],
        ],
      },
    },
    { tip: 'Use the three approaches as a frame: Bible alone, Bible plus Church and reason, love alone. Most questions ask you to judge which source of authority is best.' },
  ],
  quotes: [
    ['Scripture’s authority', '“All Scripture is God-breathed and is useful for teaching, rebuking, correcting and training in righteousness.”', '2 Timothy 3:16'],
    ['The greatest commandments', 'Love God with all your heart, soul, mind and strength, and “love your neighbour as yourself”.', 'Mark 12:30–31'],
    ['The new commandment', '“A new command I give you: Love one another. As I have loved you, so you must love one another.”', 'John 13:34'],
    ['Fulfilling the Law', '“I have not come to abolish them but to fulfil them.”', 'Matthew 5:17'],
    ['Turn the other cheek', '“If anyone slaps you on the right cheek, turn to them the other cheek also.”', 'Matthew 5:39'],
    ['The law on the heart', 'Gentiles show “that the requirements of the law are written on their hearts”.', 'Romans 2:15'],
    ['Augustine: love', '“Love, and do what you will.”', 'Augustine, Homilies on the First Epistle of John, 7.8'],
    ['Fletcher: love alone', 'Love is the only norm; all other rules are maxims to be followed only if they serve love.', 'Joseph Fletcher, Situation Ethics (1966)'],
    ['A difficult law', '“Do not wear clothing woven of two kinds of material.”', 'Leviticus 19:19'],
    ['Scripture and tradition', 'Scripture and sacred tradition form one sacred deposit of the word of God, interpreted by the Church.', 'Second Vatican Council, Dei Verbum (1965)'],
    ['Hauerwas: the Church', '“The church does not have a social ethic; the church is a social ethic.”', 'Stanley Hauerwas, The Peaceable Kingdom (1983)'],
    ['Equality in Christ', '“There is neither Jew nor Gentile, neither slave nor free, nor is there male and female, for you are all one in Christ Jesus.”', 'Galatians 3:28'],
  ],
  deep: [
    {
      id: 'distinctive',
      deck: 'are Christian ethics distinctive?',
      question: 'Are Christian ethics distinctive?',
      asked: ['‘Christian ethics are distinctive.’ Discuss.', 'Evaluate whether Christian ethics differ from secular ethics.'],
      line: 'Much Christian moral content overlaps with secular ethics (do not kill, do not steal, care for others), as Paul himself expected (Romans 2:15). But Christian ethics are distinctive in their foundation (love as response to God’s love), in certain demands (love of enemies, forgiveness without limit) and in being lived in a community of worship.',
      moves: [
        {
          point: 'Content overlaps: most of the Ten Commandments appear in every moral code; Romans 2:15 says the law is written on all hearts; natural law holds morality is knowable by reason. So Christian ethics are not distinctive in content.',
          reply: 'Some demands are distinctive: “love your enemies”, “turn the other cheek”, forgiveness “seventy times seven”. These go beyond what reason or reciprocity require.',
          counter: 'Secular ethics can also demand forgiveness and non-violence (Gandhi drew on Jesus but also on Hindu and Jain sources). Distinctiveness of content is limited.',
        },
        {
          point: 'Distinctive foundation: Christians love because “as I have loved you, so you must love one another” (John 13:34). Ethics responds to grace, not just duty or happiness.',
          reply: 'A different motive does not make a different morality: if a Christian and an atheist both help the poor, their ethics are the same in practice.',
          counter: 'Hauerwas: Christian ethics is lived in a community shaped by worship and the story of Jesus, which produces distinctive character and practices (forgiveness, hospitality, non-violence).',
        },
      ],
      judgement: 'Christian ethics are not distinctive in most of their content, which overlaps with secular morality, as Christians themselves expect. But they are distinctive in their foundation (a response to God’s love in Christ), in some demands (love of enemies, unlimited forgiveness) and in being formed within a worshipping community. Their distinctiveness is real, but lies more in why and how than in what.',
      traps: [
        'Saying Christian ethics are distinctive just because they come from the Bible.',
        'Ignoring Romans 2:15, which shows Christianity itself expects overlap.',
      ],
      hint: 'Judge distinctiveness separately in content, foundation and practice.',
      model:
        'Whether Christian ethics are distinctive depends on whether we look at their content, their foundation or their practice. In content, much overlaps with secular morality: prohibitions on killing, stealing and lying appear in every moral code, and Paul himself expected this, writing that the requirements of the law are “written on their hearts” even among those without scripture. Some demands do go further: “love your enemies”, “turn the other cheek”, forgiveness without limit. Yet even these appear outside Christianity, and Gandhi’s non-violence drew on Hindu and Jain sources as well as Jesus, so distinctiveness of content is limited. The foundation is more clearly distinctive. Christians love because, as Jesus said, “as I have loved you, so you must love one another”: their ethics is a response to grace, not only a matter of duty or happiness. A critic may reply that motive does not change morality, since a Christian and an atheist helping the poor are doing the same thing. But Hauerwas argues that Christian ethics is lived in a community shaped by worship and by the story of Jesus, which forms distinctive character and practices of forgiveness, hospitality and non-violence. Christian ethics are therefore distinctive, though less in what they require than in why Christians act and in the community in which their character is formed.',
      why: [
        'It sets out three dimensions and judges each.',
        'It uses Romans 2:15 to show overlap is expected, not embarrassing.',
        'It answers the “same in practice” objection with Hauerwas.',
      ],
      cards: [
        ['quote', 'Romans 2:15: Gentiles show that the requirements of the law…', '…“are written on their hearts”.'],
        ['quote', 'John 13:34: “A new command I give you: Love one another…', '…As I have loved you, so you must love one another.”'],
        ['argument', 'Distinctive Christian demands', 'Love your enemies; turn the other cheek; unlimited forgiveness.'],
        ['argument', 'Why content is not very distinctive', 'Most moral rules are shared by all codes; Christianity expects this.'],
        ['quote', 'Hauerwas: “The church does not have a social ethic…', '…the church is a social ethic.”'],
        ['argument', 'The objection that motive changes nothing', 'If Christian and atheist both help the poor, their ethics are the same in practice.'],
        ['debate', 'The judgement on distinctiveness', 'Distinctive in foundation and practice more than content.'],
      ],
    },
    {
      id: 'love-enough',
      deck: 'is love enough?',
      question: 'Is the principle of love sufficient to live a good life?',
      asked: ['‘The principle of love is sufficient to live a good life.’ Discuss.', 'Evaluate the autonomous approach to Christian ethics.'],
      line: 'Love is the centre of Christian ethics, as Jesus’ summary of the Law shows. But love alone is not sufficient as a guide: it needs rules, wisdom and community to say what love requires, and to stop it being confused with feeling or self-interest.',
      moves: [
        {
          point: 'Jesus summarised the Law as love of God and neighbour (Mark 12); Paul said love fulfils the Law. Augustine: “Love, and do what you will.” Fletcher: love is the only norm, and rules are guidelines to serve it.',
          reply: 'Love does not tell us what to do in hard cases: people disagree about what love requires on euthanasia or abortion. And people can rationalise almost anything as loving.',
          counter: 'Augustine’s phrase assumes a love already shaped by God: for him, a person who truly loves will want what God wants. The maxim does not work for love understood as feeling.',
        },
        {
          point: 'Rules protect love: the commandments name actions (adultery, theft) that love never requires. Jesus said he came “not to abolish” the Law but to fulfil it (Matthew 5:17).',
          reply: 'Rules applied without love become legalism, like the Pharisees Jesus criticised for keeping the Sabbath but neglecting mercy.',
          counter: 'So love and rules need each other: love gives rules their purpose; rules give love its shape.',
        },
      ],
      judgement: 'Love is necessary to a good life, and is the heart of Christian ethics. But it is not sufficient on its own: it needs rules to name what love never does, wisdom to apply it, and a community to form people capable of it. Augustine’s “love, and do what you will” works only for a love already shaped by God.',
      traps: [
        'Quoting Augustine’s maxim without explaining what he meant by love.',
        'Ignoring Jesus’ own statement that he came to fulfil, not abolish, the Law.',
      ],
      hint: 'Show love and rules need each other, using Jesus’ own teaching.',
      model:
        'Love has a strong claim to be the whole of Christian ethics. Jesus summarised the Law as love of God and neighbour, Paul wrote that love fulfils the Law, and Augustine’s maxim “Love, and do what you will” suggests that a loving person needs no further rules. Fletcher developed this into situation ethics, holding love to be the only norm and treating all other rules as guidelines. But love alone does not tell us what to do in hard cases: Christians who all seek to love disagree deeply about euthanasia or war, and people can persuade themselves that almost anything, including an affair, is loving. Augustine’s maxim is often misread here, since he meant a love already shaped by God, so that someone who truly loves will want what God wants; it was never a licence for feeling. Rules, meanwhile, protect love, since commandments against adultery and theft name actions that love never requires, and Jesus said he came “not to abolish” the Law but to fulfil it. Yet rules without love become legalism, like keeping the Sabbath while neglecting mercy, which Jesus condemned. Love and rules therefore need each other: love gives rules their purpose, and rules give love its shape. The principle of love is necessary for a good life, but not sufficient on its own; it must be formed by rules, wisdom and community to know what it requires.',
      why: [
        'It explains what Augustine actually meant, which avoids a common misuse.',
        'It uses Jesus’ teaching on both sides (love and the Law).',
        'The judgement shows how love and rules depend on each other.',
      ],
      cards: [
        ['argument', 'Jesus’ summary of the Law (Mark 12)', 'Love God with all your heart, and love your neighbour as yourself.'],
        ['quote', 'Augustine: “Love…', '…and do what you will.”'],
        ['argument', 'What Augustine meant by his maxim', 'A love shaped by God, which wants what God wants; not mere feeling.'],
        ['term', 'Autonomous Christian ethics', 'Love alone as the source of moral decisions.'],
        ['quote', 'Matthew 5:17: “I have not come to abolish them…', '…but to fulfil them.”'],
        ['argument', 'The danger of rules without love', 'Legalism, like the Pharisees keeping the Sabbath but neglecting mercy.'],
        ['debate', 'The judgement on love', 'Necessary but not sufficient: love and rules need each other.'],
      ],
    },
    {
      id: 'bible-guide',
      deck: 'is the Bible enough?',
      question: 'Is the Bible a comprehensive moral guide?',
      asked: ['‘The Bible is a comprehensive moral guide.’ Discuss.', 'Evaluate the theonomous approach to Christian ethics.'],
      line: 'The Bible is authoritative for Christians, but not comprehensive: it does not address many modern issues, and it contains laws that Christians themselves do not follow. It needs interpretation, which requires reason and the Church, so the Bible alone (theonomous ethics) cannot work in practice.',
      moves: [
        {
          point: 'Theonomous ethics: scripture is “God-breathed” and useful for “training in righteousness” (2 Timothy 3:16), so it is a sufficient moral guide. Luther’s sola scriptura made it the final authority.',
          reply: 'The Bible says nothing directly on IVF, genetic engineering, nuclear weapons or climate change. And it contains laws Christians ignore, such as the ban on mixed fabrics (Leviticus 19:19), and texts that accepted slavery.',
          counter: 'Christians distinguish moral law from ceremonial and civil law. But making this distinction itself requires interpretation beyond scripture.',
        },
        {
          point: 'Heteronomous ethics: the Bible must be read with the Church’s tradition and with reason (Dei Verbum; Aquinas’ natural law). This allows principles to be applied to new issues.',
          reply: 'The Church has interpreted scripture wrongly before, for example in defending slavery; tradition can preserve error.',
          counter: 'Then interpretation must be open to correction, which is how Christians came to oppose slavery, using biblical principles (Galatians 3:28) against biblical texts.',
        },
      ],
      judgement: 'The Bible is not a comprehensive moral guide: it does not address many modern issues, and Christians do not follow all its laws. But it provides authoritative principles (love, justice, the dignity of persons) that can be applied to new questions through reason and the Church’s interpretation. The Bible is foundational, but not sufficient alone.',
      traps: [
        'Listing difficult texts without explaining how Christians interpret them.',
        'Assuming all Christians are theonomous. Most combine Bible, Church and reason.',
      ],
      hint: 'Show the Bible needs interpretation, then judge which interpretive approach works best.',
      model:
        'Theonomous Christian ethics holds that the Bible is a sufficient moral guide, since “all Scripture is God-breathed and is useful for teaching…and training in righteousness”, and Luther’s principle of sola scriptura made it the final authority. But there are two serious problems with calling it comprehensive. The first is that it does not address many modern issues: it says nothing directly about IVF, genetic engineering or climate change. The second is that it contains laws Christians do not follow, such as the ban on wearing clothing woven of two materials, and texts that accepted slavery. Christians reply that they distinguish moral law, which binds, from ceremonial and civil law, which was fulfilled in Christ. But deciding which laws are which is itself an act of interpretation that scripture does not perform for us. This is why most Christians are heteronomous, reading the Bible together with the Church’s tradition and with reason, as the Catholic Church teaches in Dei Verbum. Tradition can preserve error, as when the Church defended slavery, but interpretation can also correct itself: Christians came to oppose slavery by applying the principle that in Christ there is “neither slave nor free” against texts that tolerated it. The Bible is therefore not a comprehensive moral guide, but it is a foundational one: its principles guide Christians in every area of life when applied through reason and community.',
      why: [
        'It gives two separate reasons the Bible is not comprehensive.',
        'It shows the moral/ceremonial distinction itself requires interpretation.',
        'It uses the slavery example to show interpretation correcting itself.',
      ],
      cards: [
        ['quote', '2 Timothy 3:16: “All Scripture is God-breathed and is useful for…', '…teaching, rebuking, correcting and training in righteousness.”'],
        ['term', 'Theonomous ethics', 'The Bible alone as the source of moral authority.'],
        ['term', 'Heteronomous ethics', 'Bible, Church tradition and reason together.'],
        ['term', 'Sola scriptura', 'Luther: scripture alone is the final authority.'],
        ['argument', 'Two problems for “the Bible alone”', 'It does not address many modern issues; Christians ignore some of its laws.'],
        ['argument', 'How Christians came to oppose slavery', 'Applying Galatians 3:28 (“neither slave nor free”) against texts that tolerated it.'],
        ['debate', 'The judgement on the Bible as a guide', 'Foundational, but not comprehensive or sufficient alone.'],
      ],
    },
  ],
  essayPlan: {
    question: '‘The Bible is a comprehensive moral guide.’ Discuss.',
    thesis: 'The Bible is foundational but not comprehensive; it must be interpreted with reason and the Church.',
    paragraphs: [
      'Theonomous ethics: 2 Timothy 3:16; sola scriptura.',
      'Gaps (modern issues) and difficult laws (Leviticus 19:19, slavery).',
      'The moral/ceremonial distinction needs interpretation.',
      'Heteronomous ethics: Dei Verbum, natural law; correcting error (slavery).',
      'Love alone (Fletcher, Augustine) as the alternative, and its limits.',
    ],
    conclusion: 'Christian ethics needs the Bible’s principles, but also reason and community, to apply them.',
  },
}
