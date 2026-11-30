import type { Notes } from './types'

/** Revision notes: Developments in Christian Thought (H573/03), Year 12 topics. */
export const CHRISTIANITY_NOTES: Record<string, Notes> = {
  'augustine-human-nature': {
    overview:
      'Augustine (354–430) taught that human nature was created good but damaged by the Fall. Since then, humans are torn by desires they cannot control, and can only be saved by God’s grace.',
    sections: [
      {
        heading: 'Before and after the Fall',
        points: [
          'Before the Fall, Adam and Eve lived as friends and companions (societas), with their wills fully in control of their bodies; even sex was without lust.',
          'The Fall (Genesis 3) came from pride and disobedience. Afterwards, human will is divided: we want the good but are pulled towards sin.',
          'Concupiscence is uncontrolled desire, especially sexual lust, which no longer obeys the will.',
          'In the Confessions, Augustine describes stealing pears just for the thrill of it, and praying “make me chaste, but not yet”.',
        ],
      },
      {
        heading: 'Original sin and grace',
        points: [
          'All humans were “seminally present” in Adam, so all inherit original sin and its guilt (Romans 5:12).',
          'Humans cannot become good by their own efforts; they need God’s grace. Augustine believed God predestines some, the elect, to salvation.',
          'In The City of God, he contrasts the earthly city, built on love of self, with the heavenly city, built on love of God.',
        ],
      },
    ],
    terms: [
      ['Concupiscence', 'uncontrolled desire, especially sexual'],
      ['Original sin', 'the sinful state inherited from Adam'],
      ['Grace', 'God’s free, undeserved love and help'],
      ['Societas', 'the friendship of Adam and Eve before the Fall'],
      ['Elect', 'those chosen by God for salvation'],
    ],
    evaluation: {
      forLabel: 'Support for Augustine',
      againstLabel: 'Criticisms',
      for: [
        'It is realistic about human wrongdoing, including the evils of the twentieth century.',
        'It explains the inner conflict people feel between what they want and what they know is right.',
        'It emphasises God’s grace and love rather than human pride.',
      ],
      against: [
        'Pelagius argued that humans can choose good without special grace.',
        'Evolution undermines a historical Adam and Eve and a perfect beginning.',
        'Inheriting guilt for someone else’s sin seems unjust.',
        'It is too pessimistic, especially about sex and the body, and has shaped harmful attitudes.',
      ],
    },
    examTips: [
      'Spec debates: is the teaching on the Fall and original sin wrong? can humans ever be morally good? pessimistic or optimistic? is there a distinctive human nature?',
      'Note the optimism in Augustine too: grace makes real goodness possible.',
    ],
  },

  'death-afterlife': {
    overview:
      'Christian teaching on what happens after death: judgement, heaven, hell and purgatory, and the debate about who will be saved.',
    sections: [
      {
        heading: 'Heaven, hell and purgatory',
        points: [
          'Heaven: being with God for ever. Aquinas described it as the beatific vision, seeing God directly. Some see it as a new, transformed creation (Revelation 21).',
          'Hell: separation from God. Traditionally eternal punishment; some see it as a state of mind or as annihilation.',
          'Purgatory (Catholic teaching): a state of cleansing for those who die in God’s grace but not yet perfected. Protestants reject it as unbiblical.',
        ],
      },
      {
        heading: 'Judgement and election',
        points: [
          'The particular judgement takes place immediately after death; the general judgement at the end of time.',
          'The parable of the sheep and the goats (Matthew 25:31–46): people are judged by how they treated the hungry, strangers, the sick and prisoners.',
          'Calvin taught double predestination: God has chosen the elect for salvation and others for damnation (limited election). Others hold that all are called (unlimited election), and universalists that all will be saved.',
        ],
      },
    ],
    terms: [
      ['Beatific vision', 'seeing God face to face in heaven'],
      ['Purgatory', 'a state of cleansing before heaven'],
      ['Particular judgement', 'judgement immediately after death'],
      ['General judgement', 'judgement of all at the end of time'],
      ['Predestination', 'God deciding in advance who will be saved'],
    ],
    evaluation: {
      forLabel: 'Arguments for traditional teaching',
      againstLabel: 'Challenges',
      for: [
        'Judgement and hell take moral choices seriously and show that justice will be done.',
        'Purgatory makes sense of growth after death and of praying for the dead.',
        'Heaven as a transformed creation gives hope for the whole world, not just souls.',
      ],
      against: [
        'Eternal hell seems incompatible with a loving God.',
        'Predestination seems to remove free will and to be unjust.',
        'Heaven and hell may be better understood as states of being than as places.',
      ],
    },
    examTips: [
      'Spec debates: judgement immediately or at the end of time? are heaven and hell eternal? is heaven the transformation of creation? does everyone go through purgatory?',
      'Use the parable of the sheep and goats as evidence, then interpret it.',
    ],
  },

  'knowledge-of-god': {
    overview:
      'Can humans know God? Natural knowledge comes through reason, nature and an innate sense of God; revealed knowledge comes through God’s self-revelation in scripture, faith and Jesus Christ.',
    sections: [
      {
        heading: 'Natural knowledge',
        points: [
          'An innate sense of God: Calvin’s sensus divinitatis, a “seed of religion” in every person.',
          'The order of creation: “the heavens declare the glory of God” (Psalm 19); “God’s invisible qualities have been clearly seen, being understood from what has been made” (Romans 1:20).',
          'Reason: Aquinas thought reason can show that God exists, though not everything about him.',
        ],
      },
      {
        heading: 'Revealed knowledge',
        points: [
          'Faith and grace: knowing God is a gift, not only a conclusion of reason.',
          'Scripture: Calvin compared the Bible to spectacles that bring a blurred knowledge of God into focus.',
          'Jesus Christ: “Anyone who has seen me has seen the Father” (John 14:9).',
          'Calvin thought the Fall damaged our natural knowledge of God; Karl Barth went further and rejected natural theology entirely, famously saying “Nein!” to Emil Brunner.',
        ],
      },
    ],
    terms: [
      ['Natural theology', 'knowing God through reason and nature'],
      ['Revealed theology', 'knowing God through his self-revelation'],
      ['Sensus divinitatis', 'Calvin’s innate sense of God'],
      ['Grace', 'God’s free gift'],
    ],
    evaluation: {
      forLabel: 'For natural knowledge',
      againstLabel: 'For revealed knowledge only',
      for: [
        'Scripture itself says God can be known through creation (Romans 1:20).',
        'Belief in God is found in almost every culture, which suggests an innate sense.',
        'It allows dialogue with non-believers on shared, reasonable ground.',
      ],
      against: [
        'The Fall has damaged reason, so natural knowledge is unreliable (Calvin, Barth).',
        'Natural knowledge can only reach a vague creator, not the God revealed in Jesus.',
        'Knowing that God exists is not the same as trusting him, which needs faith.',
      ],
    },
    examTips: [
      'Spec debates: can God be known through reason alone? is faith sufficient? has the Fall removed natural knowledge? is natural the same as revealed knowledge? is belief enough to trust?',
      'Distinguish knowing that God exists from knowing God personally.',
    ],
  },

  'person-of-jesus': {
    overview:
      'The course looks at Jesus as a source of authority in three ways: as the Son of God, as a teacher of wisdom, and as a liberator.',
    sections: [
      {
        heading: 'Son of God',
        points: [
          'Christians believe Jesus is God incarnate: “the Word became flesh” (John 1:14). The Council of Chalcedon (451) declared him fully God and fully human.',
          'Evidence Christians point to: his miracles, his resurrection, and claims like “I and the Father are one” (John 10:30).',
        ],
      },
      {
        heading: 'Teacher of wisdom',
        points: [
          'His teaching in the Sermon on the Mount (Matthew 5–7) and in parables such as the Good Samaritan.',
          'He taught a radical ethic: love your enemies, forgive, put others first.',
          'Some see him only as a great moral teacher. C. S. Lewis argued this is not an option: his claims make him either a liar, a lunatic or Lord.',
        ],
      },
      {
        heading: 'Liberator',
        points: [
          'He challenged religious and political authority, ate with outcasts and sinners, and cleared the temple of traders.',
          'At Nazareth he announced “good news to the poor” and “freedom for the prisoners” (Luke 4:18).',
          'Liberation theology sees him as standing with the poor against oppression.',
        ],
      },
    ],
    terms: [
      ['Incarnation', 'God becoming human in Jesus'],
      ['Son of God', 'Jesus’ unique relationship to God'],
      ['Messiah', 'the anointed one, the Christ'],
      ['Liberation theology', 'theology centred on freeing the poor and oppressed'],
    ],
    evaluation: {
      forLabel: 'For a high view of Jesus',
      againstLabel: 'For a more limited view',
      for: [
        'The resurrection and his claims suggest he was more than a teacher.',
        'His authority to forgive sins was something only God could do, according to his critics.',
        'Lewis’ trilemma challenges the idea of a merely good teacher.',
      ],
      against: [
        'Scholars debate whether Jesus himself claimed to be divine; in Mark he often keeps his identity secret.',
        'His teaching can be valued on its own, without beliefs about his divinity.',
        'Seeing him mainly as a political liberator may ignore his spiritual message.',
      ],
    },
    examTips: [
      'Spec debates: only a teacher of wisdom? more than a political liberator? special or truly unique relationship with God? did he think he was divine?',
      'Use specific passages as evidence, then evaluate what they show.',
    ],
  },

  'christian-moral-principles': {
    overview:
      'Where do Christians get their ethics from? The course compares three approaches: the Bible alone, the Bible with Church and reason, and love as the only principle.',
    sections: [
      {
        heading: 'Three approaches',
        points: [
          'Theonomous ethics: the Bible is the only authority (“sola scriptura”). God’s revealed law tells Christians how to live.',
          'Heteronomous ethics: the Bible, Church tradition and reason work together, as in Catholic natural law, or Richard Hooker’s Anglican “three-legged stool”.',
          'Autonomous ethics: love is the only principle. Augustine said “love, and do what you will”; Fletcher’s situation ethics is an example.',
        ],
      },
      {
        heading: 'The Bible as a guide',
        points: [
          'The Ten Commandments and the Sermon on the Mount give clear guidance.',
          'But texts need interpreting, reflect their own cultures, and do not address modern issues like IVF or social media.',
        ],
      },
    ],
    terms: [
      ['Theonomous', 'governed by God’s law alone'],
      ['Heteronomous', 'drawing on several sources of authority'],
      ['Autonomous', 'self-governed, here by love alone'],
      ['Sola scriptura', 'scripture alone'],
    ],
    evaluation: {
      forLabel: 'For a distinctive Christian ethic',
      againstLabel: 'Challenges',
      for: [
        'Christian ethics rests on God’s revelation, which gives it authority.',
        'Love of enemies and forgiveness are distinctive teachings.',
        'Using tradition and reason allows Christian ethics to address new issues.',
      ],
      against: [
        'The Bible needs interpretation, so it is not a complete guide on its own.',
        'Love alone may be too vague to guide decisions.',
        'Many Christian values are shared with secular ethics, so they may not be distinctive.',
      ],
    },
    examTips: [
      'Spec debates: are Christian ethics distinctive? personal or communal? is love sufficient? is the Bible a comprehensive guide?',
      'Link autonomous ethics to Fletcher, and heteronomous to natural law, to show connections across papers.',
    ],
  },

  'christian-moral-action': {
    overview:
      'Dietrich Bonhoeffer (1906–1945), a German Lutheran pastor, shows Christian ethics in action: he resisted the Nazi state, and was executed for it.',
    sections: [
      {
        heading: 'Duty to God and to the state',
        points: [
          'Christians normally obey the state, but when it becomes unjust, the Church must act: not just bandage the victims under the wheel, but put a spoke in the wheel itself.',
          'He criticised the Führer principle on the radio in 1933, and helped lead the Confessing Church, which refused Nazi control (Barmen Declaration, 1934).',
          'He joined the resistance and was linked to the plot to kill Hitler. Arrested in 1943, he was hanged at Flossenbürg on 9 April 1945.',
        ],
      },
      {
        heading: 'Discipleship and community',
        points: [
          'The Cost of Discipleship (1937): cheap grace is forgiveness without repentance or change; costly grace calls people to follow Christ, whatever it costs. “When Christ calls a man, he bids him come and die.”',
          'He ran the Confessing Church’s underground seminary at Finkenwalde, and wrote Life Together about Christian community.',
          'In Letters and Papers from Prison he explored a “religionless Christianity”, living faith in a world that no longer needs religion.',
        ],
      },
    ],
    terms: [
      ['Cheap grace', 'grace that costs nothing and changes nothing'],
      ['Costly grace', 'grace that calls a person to follow Christ'],
      ['Confessing Church', 'Protestants who refused Nazi control of the Church'],
      ['Civil disobedience', 'deliberately breaking an unjust law'],
    ],
    evaluation: {
      forLabel: 'Bonhoeffer’s strengths',
      againstLabel: 'Questions and criticisms',
      for: [
        'He shows faith must lead to action, especially against injustice; he influenced later movements such as civil rights.',
        'His example gives his theology authority: he lived and died by it.',
        'Costly grace challenges comfortable, nominal Christianity.',
      ],
      against: [
        'Using violence, even against Hitler, is hard to square with Jesus’ teaching on loving enemies.',
        'It is not always possible to know God’s will with confidence (a spec debate).',
        'He may put too much emphasis on suffering (a spec debate), and his situation was extreme, so it may be less relevant to everyday life.',
      ],
    },
    examTips: [
      'Spec debates: should Christians practise civil disobedience? can God’s will always be known? too much emphasis on suffering? relevant today?',
      'Separate Bonhoeffer the theologian from Bonhoeffer the example, and judge both.',
    ],
  },
}
