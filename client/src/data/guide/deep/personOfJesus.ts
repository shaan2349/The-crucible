import type { Upgrade } from './types'

export const PERSON_OF_JESUS: Upgrade = {
  exam: [
    { p: 'The person of Jesus Christ is a Year 12 topic on Paper 3 (Developments in Christian Thought). Each essay is worth 40 marks: 16 for knowledge (AO1) and 24 for evaluation (AO2). It covers Jesus’ authority as the Son of God, as a teacher of wisdom, and as a liberator, with the key Gospel texts for each.' },
    {
      table: {
        head: ['The question asks…', 'What it is really testing'],
        rows: [
          ['‘Jesus was only a teacher of wisdom.’ Discuss.', 'Whether his teaching can be separated from his claims about himself'],
          ['‘Jesus was more than a political liberator.’ Discuss.', 'His challenge to religious and political power against the spiritual heart of his message'],
          ['‘Jesus’ relationship with God was unique.’ Discuss.', 'The Son of God texts, Chalcedon, and whether Jesus thought he was divine'],
          ['To what extent did Jesus think he was divine?', 'John’s high claims against the Synoptics and modern historical scholarship'],
        ],
      },
    },
    { tip: 'Distinguish the Gospels. John has the clearest divine claims (“I and the Father are one”); scholars often see the Synoptics (Mark, Matthew, Luke) as closer to the historical Jesus. Saying which text you use, and why, earns AO2.' },
  ],
  quotes: [
    ['The baptism', '“You are my Son, whom I love; with you I am well pleased.”', 'Mark 1:11'],
    ['One with the Father', '“I and the Father are one.”', 'John 10:30'],
    ['Before Abraham', '“Very truly I tell you…before Abraham was born, I am!”', 'John 8:58'],
    ['Forgiving sins', '“Who can forgive sins but God alone?”', 'Mark 2:7'],
    ['Before the high priest', 'Asked “Are you the Messiah?”, Jesus answers “I am.”', 'Mark 14:61–62'],
    ['The Nazareth manifesto', '“He has anointed me to proclaim good news to the poor…to set the oppressed free.”', 'Luke 4:18'],
    ['Love your enemies', '“Love your enemies and pray for those who persecute you.”', 'Matthew 5:44'],
    ['Caesar and God', '“Give back to Caesar what is Caesar’s and to God what is God’s.”', 'Matthew 22:21'],
    ['Not of this world', '“My kingdom is not of this world.”', 'John 18:36'],
    ['Lewis: the trilemma', '“A man who was merely a man and said the sort of things Jesus said would not be a great moral teacher.” He is a lunatic, a liar, or Lord.', 'C.S. Lewis, Mere Christianity (1952)'],
    ['Chalcedon', 'Christ is one person in two natures, fully God and fully human, “without confusion, without change, without division, without separation”.', 'Council of Chalcedon (451)'],
    ['Jesus the Jew', 'Jesus is best understood as a Galilean charismatic holy man, in the tradition of Jewish miracle-workers.', 'Geza Vermes, Jesus the Jew (1973)'],
  ],
  deep: [
    {
      id: 'wisdom',
      deck: 'only a teacher?',
      question: 'Was Jesus only a teacher of wisdom?',
      asked: ['‘Jesus was only a teacher of wisdom.’ Discuss.', 'Evaluate the view that Jesus’ authority came from his moral teaching.'],
      line: 'Jesus was a teacher of wisdom, but not only that: his teaching is bound up with claims about his own authority (forgiving sins, “but I say to you”) that a mere teacher would not make. Lewis’s trilemma overstates the case, but the point stands that the teaching cannot be cleanly separated from the teacher.',
      moves: [
        {
          point: 'Jesus’ teaching (the Sermon on the Mount, the parables, “love your enemies”) is admired far beyond Christianity. Jefferson cut the miracles from the Gospels and kept the ethics; for many, Jesus’ authority is moral, not divine.',
          reply: 'The teaching itself contains claims about Jesus: he forgives sins (“Who can forgive sins but God alone?”), sets his word above the Law (“You have heard…but I say to you”), and makes himself the standard of judgement (Matthew 25).',
          counter: 'Historical critics reply that some of these claims may have been added by the early Church. But they appear in Mark, the earliest Gospel, not only in John.',
        },
        {
          point: 'C.S. Lewis: someone who said what Jesus said and was “merely a man” would not be a great moral teacher; he would be a lunatic, a liar, or Lord.',
          reply: 'The trilemma ignores a fourth option: legend. The Gospels may report what the Church came to believe, not what Jesus said.',
          counter: 'Even allowing for legend, the earliest material presents a Jesus who taught with unusual personal authority; the “wisdom teacher only” view must cut out much of the evidence.',
        },
      ],
      judgement: 'Jesus was a teacher of wisdom, and his teaching has authority in itself. But he was not only that: even the earliest Gospel shows him claiming an authority over sin and the Law that no ordinary teacher claimed. Lewis’s trilemma ignores the possibility of legend, but the “only a teacher” view must remove too much of the evidence to work.',
      traps: [
        'Using John’s Gospel alone. The strongest argument uses Mark.',
        'Treating Lewis’s trilemma as decisive. The legend option is the standard reply.',
      ],
      hint: 'Show that the teaching contains claims about the teacher, using Mark as evidence.',
      model:
        'Jesus’ teaching, from the Sermon on the Mount to the parables, is admired far beyond Christianity, and many see his authority as purely moral. Thomas Jefferson famously cut the miracles out of the Gospels and kept the ethics. But the teaching cannot easily be separated from the teacher, because so much of it contains claims about Jesus himself. He forgives sins, provoking the question, “Who can forgive sins but God alone?”; he sets his own word above the Law, “You have heard that it was said…but I say to you”; and he makes response to himself the standard of judgement. Historical critics reply that the early Church may have added such claims. But they appear in Mark, generally thought the earliest Gospel, not only in John, whose high claims are often treated as later theology. C.S. Lewis pressed the point further: a man who said such things and was merely a man would not be a great moral teacher, but a lunatic or a liar, unless he is Lord. The trilemma overlooks a fourth option, that the Gospels contain legend, but even allowing for this, the earliest sources present a teacher with unusual personal authority. Jesus was therefore a teacher of wisdom, but not only one: the view that he was merely a moral teacher must remove too much of the evidence to be convincing.',
      why: [
        'It uses Mark deliberately, anticipating the “later addition” objection.',
        'It gives Lewis’s trilemma and its standard reply, then reaches a view.',
        'Each claim is supported with a precise text.',
      ],
      cards: [
        ['quote', 'Mark 2:7: when Jesus forgives sins, the teachers ask…', '…“Who can forgive sins but God alone?”'],
        ['argument', 'The “but I say to you” sayings', 'Jesus sets his own word above the Law (Matthew 5).'],
        ['quote', 'Matthew 5:44: “Love your enemies…', '…and pray for those who persecute you.”'],
        ['argument', 'C.S. Lewis’ trilemma', 'Jesus was a lunatic, a liar, or Lord: not merely a good teacher.'],
        ['argument', 'The standard reply to the trilemma', 'A fourth option: legend.'],
        ['argument', 'Why Mark matters in this debate', 'It is the earliest Gospel, so its claims are harder to dismiss as later additions.'],
        ['debate', 'The judgement: only a teacher?', 'A teacher of wisdom, but not only that.'],
      ],
    },
    {
      id: 'political',
      deck: 'more than a liberator?',
      question: 'Was Jesus more than a political liberator?',
      asked: ['‘Jesus was more than a political liberator.’ Discuss.', 'Evaluate the view that Jesus was primarily a liberator of the oppressed.'],
      line: 'Jesus was a liberator, and his challenge to religious and social power was real and costly. But he was more than a political liberator: he refused political leadership and violence, and his liberation includes freedom from sin. His message is spiritual and social together, not political alone.',
      moves: [
        {
          point: 'Luke 4:18: Jesus announces good news to the poor and freedom for the oppressed. He ate with outcasts, touched lepers, welcomed women and challenged the Temple authorities (driving out the money-changers). He was crucified by Rome, a punishment for rebels.',
          reply: 'He refused political power: “My kingdom is not of this world”; “Give back to Caesar what is Caesar’s”. He rejected violence (“Love your enemies”) when the Zealots sought armed revolt.',
          counter: 'Brandon argued Jesus was close to the Zealots, but most scholars find his non-violence too central for this. His challenge to power was real, but not a political programme.',
        },
        {
          point: 'Jesus’ liberation is from sin and death as well as from oppression: he forgives sins and preaches a kingdom of God that is both present and still to come.',
          reply: 'Liberation theologians reply that separating spiritual from social salvation lets Christianity ignore injustice; Jesus’ preference for the poor is the heart of his message.',
          counter: 'Both are true: Jesus’ liberation includes justice for the poor, but it is grounded in God’s kingdom, not in politics alone.',
        },
      ],
      judgement: 'Jesus was more than a political liberator. His challenge to religious and social power, and his care for the poor and outcast, were central and cost him his life. But he refused political leadership and violence, and his liberation includes freedom from sin. He was a liberator whose liberation was spiritual and social together.',
      traps: [
        'Reading liberation theology back into Jesus without evidence.',
        'Ignoring his challenge to the Temple, which is the strongest evidence for a political Jesus.',
      ],
      hint: 'Give the strongest evidence for a political Jesus, then show what it leaves out.',
      model:
        'The case for Jesus as a liberator is strong. In Luke he begins his ministry by announcing good news to the poor and freedom for the oppressed; he eats with tax collectors and sinners, touches lepers, welcomes women and challenges the Temple authorities by driving out the money-changers. He was executed by crucifixion, a Roman punishment for rebels, which shows the authorities saw him as a threat. But he was not a political liberator in the sense of seeking power or overthrowing Rome. He told Pilate “My kingdom is not of this world”, answered the question about taxes with “Give back to Caesar what is Caesar’s and to God what is God’s”, and taught “Love your enemies” at a time when the Zealots were seeking armed revolt. Brandon argued that Jesus was close to the Zealots, but most scholars find his non-violence too central for this. Jesus’ liberation also reaches beyond politics, since he forgives sins and preaches a kingdom of God both present and still to come. Liberation theologians warn that separating spiritual from social salvation lets Christians ignore injustice, and they are right that care for the poor is at the heart of his message. Jesus was therefore more than a political liberator: his challenge to power was real and costly, but his liberation was spiritual and social together, grounded in God’s kingdom rather than in politics.',
      why: [
        'It gives the strongest evidence for the political reading first.',
        'It uses Jesus’ own words to show the limits of that reading.',
        'It takes liberation theology’s warning seriously in the judgement.',
      ],
      cards: [
        ['quote', 'Luke 4:18: “He has anointed me to proclaim good news to the poor…', '…to set the oppressed free.”'],
        ['argument', 'The cleansing of the Temple', 'Jesus drove out the money-changers, challenging religious authorities.'],
        ['argument', 'Why crucifixion suggests a political threat', 'It was a Roman punishment for rebels.'],
        ['quote', 'John 18:36: Jesus tells Pilate…', '…“My kingdom is not of this world.”'],
        ['quote', 'Matthew 22:21: “Give back to Caesar what is Caesar’s…', '…and to God what is God’s.”'],
        ['term', 'Zealots', 'Jewish group seeking armed revolt against Rome.'],
        ['debate', 'The judgement: more than a liberator?', 'Yes: his liberation was spiritual and social together.'],
      ],
    },
    {
      id: 'unique',
      deck: 'unique relationship with God?',
      question: 'Was Jesus’ relationship with God unique, and did he think he was divine?',
      asked: ['‘Jesus’ relationship with God was unique.’ Discuss.', 'To what extent did Jesus think he was divine?'],
      line: 'Jesus’ relationship with God was unique: even the earliest sources show an unparalleled sense of sonship and authority. Whether he thought he was divine in the sense of Chalcedon is less clear: John says so explicitly, the Synoptics more implicitly, and historical scholarship cannot settle it.',
      moves: [
        {
          point: 'John’s Gospel: “I and the Father are one”; “before Abraham was born, I am” (echoing God’s name in Exodus 3:14). Jesus clearly claims divinity.',
          reply: 'Many scholars regard John as later theology, written around AD 90–100, presenting the Church’s belief rather than Jesus’ words. The Synoptics are more reserved.',
          counter: 'Even in Mark, Jesus is called God’s “beloved Son” at his baptism, forgives sins, and answers “I am” when asked if he is the Messiah. The Synoptics imply what John states.',
        },
        {
          point: 'Vermes: Jesus was a Galilean charismatic holy man, like other Jewish miracle-workers who addressed God intimately; “Son of God” could mean a righteous person, not a divine one. Hick (The Myth of God Incarnate) argued the incarnation is a metaphor.',
          reply: 'Jesus’ address to God as “Abba” and his claims to forgive sins and judge the world go beyond any other holy man of his time.',
          counter: 'This shows a unique relationship with God, but not necessarily that Jesus understood himself as the second person of the Trinity, which was defined only at Nicaea and Chalcedon.',
        },
      ],
      judgement: 'Jesus’ relationship with God was unique: his authority over sin, the Law and judgement has no parallel among other holy men. Whether he thought he was divine is harder to establish historically: John says so, the Synoptics imply it, and scholars such as Vermes and Hick doubt it. The safest conclusion is that he claimed a unique sonship, which the Church later expressed in the language of Chalcedon.',
      traps: [
        'Quoting John without acknowledging the scholarly debate about it.',
        'Assuming “Son of God” always meant divinity in first-century Judaism.',
      ],
      hint: 'Separate “unique relationship” (strong evidence) from “thought he was divine” (harder to show).',
      model:
        'The question combines two claims: that Jesus’ relationship with God was unique, and that he thought he was divine. John’s Gospel supports both directly: Jesus says “I and the Father are one” and “before Abraham was born, I am”, echoing God’s name in Exodus. But many scholars regard John, written perhaps sixty years after Jesus’ death, as the Church’s theology rather than Jesus’ own words, so the Synoptic Gospels matter more for historical judgement. Even there, the evidence for a unique relationship is strong. In Mark, God calls Jesus his “beloved Son” at the baptism; Jesus forgives sins, provoking the charge of blasphemy; and when the high priest asks if he is the Messiah, he answers “I am”. Vermes argued that Jesus was a Galilean charismatic holy man, like other Jewish miracle-workers who addressed God intimately, and that “Son of God” could describe any righteous person. But no other holy man of the time claimed to forgive sins or to be the standard of final judgement, so Jesus’ relationship with God does appear unique. Whether he thought of himself as divine in the sense later defined at Chalcedon, one person in two natures, is harder to show historically, since that language developed over centuries. Jesus’ relationship with God was therefore unique, but the claim that he thought himself divine depends heavily on how far John is trusted.',
      why: [
        'It separates the two claims and gives each its own verdict.',
        'It handles the debate about John’s reliability explicitly.',
        'It uses Vermes as a real alternative and answers him with evidence.',
      ],
      cards: [
        ['quote', 'John 10:30: Jesus says…', '…“I and the Father are one.”'],
        ['quote', 'John 8:58: “Very truly I tell you…', '…before Abraham was born, I am!”'],
        ['quote', 'Mark 1:11: at the baptism, the voice says…', '…“You are my Son, whom I love; with you I am well pleased.”'],
        ['argument', 'Why many scholars treat John with caution', 'It was written later (c. AD 90–100) and reflects developed theology.'],
        ['who', 'Who described Jesus as a Galilean charismatic holy man (1973)?', 'Geza Vermes, Jesus the Jew.'],
        ['term', 'Chalcedon (451)', 'Christ is one person in two natures, fully God and fully human.'],
        ['debate', 'The judgement on Jesus’ relationship with God', 'Unique; whether he thought himself divine depends on John.'],
      ],
    },
  ],
  essayPlan: {
    question: '‘Jesus was only a teacher of wisdom.’ Discuss.',
    thesis: 'Jesus was a teacher of wisdom, but his teaching contains claims about himself that no mere teacher made.',
    paragraphs: [
      'Jesus as teacher: the Sermon on the Mount, parables, love of enemies; Jefferson.',
      'Claims within the teaching: forgiving sins, “but I say to you”, judgement (Mark, Matthew).',
      'Lewis’s trilemma and the legend reply.',
      'Jesus as liberator: Luke 4:18 and the Temple; but refusal of political power.',
      'Son of God: John’s claims, the Synoptics, Vermes and Chalcedon.',
    ],
    conclusion: 'The “only a teacher” view must cut out too much of the earliest evidence; Jesus taught with a personal authority that points beyond wisdom alone.',
  },
}
