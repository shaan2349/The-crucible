import type { Notes } from '../types'

/** Full notes: the person of Jesus Christ; Christian moral principles; Christian moral action. */
export const CHRISTIANITY12B: Record<string, Notes> = {
  'person-of-jesus': {
    overview:
      'Who was Jesus, and what kind of authority does he have? The course considers three understandings: Jesus as the Son of God, as a teacher of wisdom, and as a liberator. You need biblical evidence for each and the arguments about which best captures his authority.',
    sections: [
      {
        heading: 'Jesus as the Son of God',
        body: [
          'Christians believe Jesus is the incarnate Son of God: fully God and fully human, as the Council of Chalcedon (451) defined. His divine authority is shown in several ways.',
          'His miracles show power over nature, illness and death: calming the storm (Mark 4), healing the sick, and raising Lazarus (John 11). His claims to forgive sins provoked the accusation of blasphemy: “Who can forgive sins but God alone?” (Mark 2:7). In John’s Gospel he says “I and the Father are one” (John 10:30) and “before Abraham was, I am” (John 8:58).',
          'Above all, the resurrection is taken as God’s vindication of Jesus. Paul writes that “if Christ has not been raised, our preaching is useless” (1 Corinthians 15:14).',
          'Jesus also shows human features: he weeps (John 11:35), is tempted, and in Gethsemane prays for the cup to pass from him. Some scholars debate whether Jesus knew he was divine, or whether his self-understanding developed.',
        ],
        evaluate: [
          'Strength: it explains the early Christians’ worship of Jesus and the transformation of the disciples.',
          'Weakness: many scholars think the strongest claims, especially in John, reflect later Christian belief rather than Jesus’ own words.',
        ],
      },
      {
        heading: 'Jesus as a teacher of wisdom',
        body: [
          'Jesus taught as a rabbi, often in parables: short stories with spiritual and moral meaning, such as the Good Samaritan (Luke 10), which redefines “neighbour” across ethnic and religious divides, and the Prodigal Son (Luke 15), about God’s forgiveness.',
          'The Sermon on the Mount (Matthew 5–7) contains much of his moral teaching: the Beatitudes, loving one’s enemies, turning the other cheek, and the Lord’s Prayer. He taught with authority (“You have heard it said… but I say to you”), intensifying the law rather than abolishing it (Matthew 5:17).',
          'Many people, including non-Christians, regard Jesus as a great moral teacher. C. S. Lewis argued, however, that this is not an option: someone who claimed what Jesus claimed would be either mad, bad or God (often called the trilemma).',
        ],
        evaluate: [
          'Lewis’ argument assumes the Gospels report Jesus’ claims accurately.',
          'Jesus’ moral teaching is widely admired, but many of its commands (such as loving enemies) gain their force from his authority.',
        ],
      },
      {
        heading: 'Jesus as a liberator',
        body: [
          'In Luke 4:18–19, Jesus reads from Isaiah in the synagogue at Nazareth: “He has sent me to proclaim freedom for the prisoners and recovery of sight for the blind, to set the oppressed free.” Liberation theologians read this as a manifesto for social and political liberation.',
          'Jesus challenged religious and social barriers: eating with tax collectors and sinners (Zacchaeus, Luke 19), defending the woman caught in adultery (John 8), welcoming women, the sick and the poor, and overturning the money-changers’ tables in the Temple.',
          'Some see Jesus as challenging Roman and religious authority; others argue his kingdom was spiritual: “My kingdom is not of this world” (John 18:36).',
        ],
        evaluate: [
          'Strength: it highlights the social dimension of Jesus’ ministry, central for liberation theology.',
          'Weakness: it risks reducing his mission to politics, neglecting salvation from sin.',
        ],
      },
    ],
    terms: [
      ['Incarnation', 'God becoming human in Jesus'],
      ['Chalcedonian definition', 'Jesus is fully God and fully human (451)'],
      ['Parable', 'a short story teaching a spiritual or moral truth'],
      ['Sermon on the Mount', 'Jesus’ moral teaching in Matthew 5–7'],
      ['Liberator', 'one who frees people from oppression'],
      ['Lewis’ trilemma', 'Jesus was mad, bad or God'],
    ],
    evaluation: {
      forLabel: 'Jesus as Son of God',
      againstLabel: 'Other views',
      for: [
        'His claims to forgive sins and his resurrection imply divine authority.',
        'The early Church worshipped him.',
        'Lewis: he cannot be just a good teacher.',
      ],
      against: [
        'Divine claims may be later additions.',
        'His moral teaching stands without divinity.',
        'Liberation theology stresses his social mission.',
      ],
    },
    examTips: [
      'Specification debates: whether Jesus was more than a teacher of wisdom; whether Jesus’ teaching is relevant for today; whether Jesus was mainly concerned with the liberation of the poor and weak.',
      'Use specific Gospel passages as evidence.',
    ],
  },

  'christian-moral-principles': {
    overview:
      'Where do Christians find moral authority? The course distinguishes three approaches: theonomous (God’s law in the Bible alone), heteronomous (the Bible, Church teaching and reason together) and autonomous (love alone, as in situation ethics). You need to explain and evaluate each.',
    sections: [
      {
        heading: 'Theonomous ethics: the Bible alone',
        body: [
          'Theonomous ethics holds that God’s law, revealed in scripture, is the only authority for morality. Protestant reformers such as Luther and Calvin taught sola scriptura, scripture alone, rejecting the authority of Church tradition over the Bible.',
          'The Bible is seen as inspired by God (2 Timothy 3:16: “All scripture is God-breathed and is useful for teaching… and training in righteousness”). It gives clear commands, such as the Ten Commandments, and the moral teaching of Jesus.',
        ],
        evaluate: [
          'Strength: it gives a clear, shared authority rooted in God’s revelation.',
          'Weakness: the Bible must be interpreted, and Christians disagree about it; some commands (on slavery, or Leviticus’ food laws) seem culturally bound; it does not address modern issues such as IVF.',
        ],
      },
      {
        heading: 'Heteronomous ethics: Bible, Church and reason',
        body: [
          'Heteronomous ethics draws on several sources of authority together. The Catholic Church holds that scripture and tradition, interpreted by the Magisterium (the teaching authority of the Pope and bishops), are both authoritative. Anglicans often speak of a “three-legged stool” of scripture, tradition and reason (associated with Richard Hooker).',
          'Natural law is an example: reason, guided by faith, discovers God’s purposes in nature.',
        ],
        evaluate: [
          'Strength: it allows Christian ethics to develop and respond to new issues while staying rooted in scripture.',
          'Weakness: Church tradition can entrench mistakes and injustice, and reason can be used to justify almost anything.',
        ],
      },
      {
        heading: 'Autonomous ethics: love alone',
        body: [
          'Autonomous ethics holds that the individual, guided by love, decides what is right. Rules are secondary. The love commandment is central: “Love the Lord your God with all your heart… and love your neighbour as yourself” (Matthew 22:37–39).',
          'Joseph Fletcher’s situation ethics is the main example: agape is the only absolute.',
        ],
        evaluate: [
          'Strength: it reflects Jesus’ own priority of love and people over rules.',
          'Weakness: love alone is vague and may justify almost anything without rules to guide it.',
        ],
      },
    ],
    terms: [
      ['Theonomous', 'God’s law alone as moral authority'],
      ['Heteronomous', 'several sources of authority together'],
      ['Autonomous', 'the individual guided by love decides'],
      ['Sola scriptura', 'scripture alone'],
      ['Magisterium', 'the teaching authority of the Catholic Church'],
      ['Love commandment', 'love God and neighbour (Matthew 22:37–39)'],
    ],
    evaluation: {
      forLabel: 'For the Bible as the main authority',
      againstLabel: 'For other sources',
      for: ['It is God’s revelation.', 'It gives clear and shared guidance.', 'Protects against changing fashions.'],
      against: ['It always needs interpretation.', 'It does not address modern issues directly.', 'Love is the heart of Jesus’ teaching.'],
    },
    examTips: [
      'Specification debates: whether the Bible is a sufficient guide for moral decision-making; whether Christian ethics should be based on love alone; whether Christian ethics is personal or communal.',
      'Show how each approach would handle a specific issue.',
    ],
  },

  'christian-moral-action': {
    overview:
      'Dietrich Bonhoeffer (1906–1945), a German Lutheran pastor and theologian, is the course’s example of Christian moral action. He opposed the Nazi regime, taught that true discipleship is costly, and was executed for his links to the resistance against Hitler. The course covers his teaching on duty to God and the state, the Church as a community of costly discipleship, and his ethics of action and suffering.',
    sections: [
      {
        heading: 'Duty to God and duty to the state',
        body: [
          'Christians are traditionally taught to obey governing authorities (Romans 13:1). Bonhoeffer accepted that the state has authority from God, but only to serve justice and protect life. A state that persecutes the innocent has abandoned that role.',
          'In a radio broadcast in February 1933, days after Hitler became Chancellor, Bonhoeffer warned that a leader who makes himself an idol becomes a misleader (Verführer). The broadcast was cut off.',
          'In “The Church and the Jewish Question” (1933), he said the Church may have not only to bandage the victims under the wheel, but to jam a spoke in the wheel itself: in other words, directly resist the state.',
        ],
      },
      {
        heading: 'The Confessing Church and Finkenwalde',
        body: [
          'When the pro-Nazi “German Christians” took control of the Protestant Church, Bonhoeffer joined the Confessing Church, which rejected state control. Its Barmen Declaration (1934), written mainly by Karl Barth, affirmed that Jesus Christ alone, not the state, is Lord of the Church.',
          'Bonhoeffer ran an underground seminary for the Confessing Church at Finkenwalde, closed by the Gestapo in 1937. He described its shared life of prayer, scripture and service in Life Together (1939).',
        ],
      },
      {
        heading: 'Cheap grace and costly grace',
        body: [
          'In The Cost of Discipleship (1937), Bonhoeffer attacked “cheap grace”: grace without discipleship, forgiveness preached without repentance, baptism without church discipline. It is “the deadly enemy of our Church”.',
          'Costly grace calls people to follow Christ, whatever the cost. It is costly because it cost God the life of his Son, and because it demands obedience. Bonhoeffer drew heavily on the Sermon on the Mount.',
        ],
        quotes: [['When Christ calls a man, he bids him come and die.', 'Bonhoeffer, The Cost of Discipleship (1937)']],
      },
      {
        heading: 'Action and suffering',
        body: [
          'Bonhoeffer believed Christians must act responsibly in the world, even when that means taking on guilt. Discipleship is not just private piety but public action. Solidarity with those who suffer is part of following Christ.',
          'He became involved with the Abwehr (military intelligence) circle that plotted against Hitler. He was arrested in April 1943 and hanged at Flossenbürg concentration camp on 9 April 1945, weeks before the war ended.',
          'In letters from prison (published as Letters and Papers from Prison), he explored “religionless Christianity”: a faith lived out in a world “come of age”, focused on being for others, as Jesus was “the man for others”.',
        ],
        evaluate: [
          'His example shows faith leading to courageous action, which many find inspiring.',
          'But his participation in a violent plot sits uneasily with his earlier pacifism and the Sermon on the Mount; he did not claim to be justified, but accepted guilt.',
        ],
      },
    ],
    terms: [
      ['Cheap grace', 'grace without discipleship'],
      ['Costly grace', 'grace that calls to follow Christ at cost'],
      ['Confessing Church', 'Protestants who rejected Nazi control of the Church'],
      ['Barmen Declaration', '1934: Christ alone is Lord of the Church'],
      ['Finkenwalde', 'Bonhoeffer’s underground seminary'],
      ['Religionless Christianity', 'faith lived in the world without religious privilege'],
    ],
    evaluation: {
      forLabel: 'Bonhoeffer’s teaching is right',
      againstLabel: 'Challenges',
      for: [
        'Faith must lead to action, especially against injustice.',
        'Romans 13 grounds obedience in the state serving good.',
        'Costly grace challenges comfortable religion.',
      ],
      against: [
        'Resistance to the state could be justified by anyone sure of their own righteousness.',
        'Violence contradicts Jesus’ teaching on peace.',
        'His ideas were shaped by an extreme situation.',
      ],
    },
    examTips: [
      'Specification debates: whether Bonhoeffer’s teaching on the cost of discipleship has any value today; whether Christians should ever disobey the state; whether Bonhoeffer puts too much emphasis on suffering.',
      'Connect his life to his theology; do not just tell the story.',
    ],
  },
}
