import type { Notes } from '../types'

/** Full notes: Augustine on human nature; death and the afterlife; knowledge of God’s existence. */
export const CHRISTIANITY12A: Record<string, Notes> = {
  'augustine-human-nature': {
    overview:
      'Augustine of Hippo (354–430) shaped Western Christian thinking about human nature more than any other writer after Paul. He taught that humans were created good but, after the Fall, their will is divided and corrupted by original sin, so they cannot do good without God’s grace. The course covers human relationships before and after the Fall, concupiscence, original sin, the two cities, and grace.',
    sections: [
      {
        heading: 'Augustine’s life and the Confessions',
        body: [
          'Augustine was born in North Africa. As a young man he followed the Manichees, who held that the world was a battle between good and evil powers, and later Neoplatonism. In his Confessions (c. 400), written as a prayer to God, he describes his long struggle with sexual desire and ambition, and his conversion in a garden in Milan in 386, after hearing a child’s voice say “take up and read” and reading Romans 13:13–14.',
          'One famous episode is the theft of pears as a teenager. He and his friends stole pears they did not want and threw them to pigs. Augustine concluded that he did it simply for the thrill of doing wrong. For him, this showed something deeply disordered in the human will.',
        ],
        quotes: [['You have made us for yourself, and our heart is restless until it rests in you.', 'Augustine, Confessions I.1']],
      },
      {
        heading: 'Human relationships before and after the Fall',
        body: [
          'Before the Fall, Augustine believed Adam and Eve lived in harmony with God, each other and their own bodies. Their relationship was one of friendship (amicitia). Their will was in control of their bodies, including sexual desire; even sex, had they had it, would have been governed by reason and will.',
          'At the Fall (Genesis 3), Adam and Eve disobeyed God out of pride, turning from God to themselves. As a result, the will lost control: the body and its desires now rebel against reason. Augustine noted that after eating the fruit, Adam and Eve were ashamed of their nakedness (Genesis 3:7), which he took as a sign that sexual desire was no longer under control.',
          'Human relationships after the Fall are therefore marked by selfishness, lust and the desire to dominate. Augustine called this libido dominandi, the lust for power, which he saw throughout political life.',
        ],
      },
      {
        heading: 'Concupiscence and the divided will',
        body: [
          'Concupiscence is uncontrolled desire, especially sexual desire, which seeks lesser goods rather than God. It is not that sex or the body is evil: what is wrong is that desire no longer obeys the will.',
          'Augustine saw the human will as divided: we want to do good but find ourselves unable to, as Paul says in Romans 7:19: “For I do not do the good I want, but the evil I do not want is what I keep on doing.” Augustine recognised this in himself, praying before his conversion, “Grant me chastity and continence, but not yet.”',
        ],
        quotes: [['Grant me chastity and continence, but not yet.', 'Augustine, Confessions VIII.7']],
      },
      {
        heading: 'Original sin',
        body: [
          'Original sin is the sinful condition inherited by every human from Adam. Augustine understood Romans 5:12, which he read in a Latin version, as saying that all humanity sinned “in” Adam. All humans were seminally present in Adam, so all share his guilt and his punishment.',
          'Original sin is transmitted through sexual reproduction, because conception now involves concupiscence. Its effects are a weakened, disordered will, ignorance, suffering and death. Even infants are affected, which is why Augustine supported infant baptism.',
          'Pelagius, a British monk, opposed Augustine. He held that humans can choose good by their own efforts, that Adam’s sin set a bad example but was not inherited, and that grace helps but is not essential. The Church condemned Pelagianism (Council of Carthage, 418), largely following Augustine.',
        ],
        evaluate: [
          'Strength: original sin explains the universal human tendency towards selfishness and wrongdoing, and the experience of the divided will.',
          'Weakness: holding everyone guilty for Adam’s sin seems unjust; and evolution makes a single historical first couple and Fall hard to maintain.',
          'Some modern theologians reinterpret original sin as the selfishness built into human nature and society, without biological inheritance.',
        ],
      },
      {
        heading: 'The two cities and grace',
        body: [
          'In The City of God (written after the sack of Rome in 410), Augustine contrasts two cities, defined by two loves. The earthly city is founded on self-love, even to the contempt of God; the heavenly city on love of God, even to the contempt of self. The two are mixed together in this world and will only be separated at the final judgement.',
          'Because of the Fall, no perfect society is possible on earth. Political authority is necessary to restrain sin and keep peace, but it can never bring salvation. Christians live in the earthly city as pilgrims, using its peace but belonging to the heavenly one.',
          'Since the will is too damaged to turn to God by itself, salvation depends entirely on grace, God’s free and undeserved gift. Grace restores the will’s freedom to love God. Augustine came to believe that God gives grace to some (the elect) and not others, a view later developed by Calvin.',
        ],
        quotes: [['Two cities have been formed by two loves: the earthly by the love of self, even to the contempt of God; the heavenly by the love of God, even to the contempt of self.', 'Augustine, City of God XIV.28']],
        evaluate: [
          'Strength: Augustine’s realism about human nature and politics is borne out by history.',
          'Weakness: his view seems pessimistic and may discourage efforts to improve society; humanists argue humans can be genuinely good through reason and education.',
        ],
      },
    ],
    terms: [
      ['Concupiscence', 'uncontrolled desire, especially sexual, no longer governed by the will'],
      ['Original sin', 'the sinful condition inherited by all humans from Adam'],
      ['The Fall', 'Adam and Eve’s disobedience (Genesis 3), which corrupted human nature'],
      ['Divided will', 'wanting good but being unable to do it'],
      ['Grace', 'God’s free and undeserved gift, needed for salvation'],
      ['Libido dominandi', 'the lust to dominate'],
      ['Pelagianism', 'the view that humans can choose good without special grace'],
      ['The two cities', 'earthly (self-love) and heavenly (love of God)'],
    ],
    evaluation: {
      forLabel: 'Augustine is convincing',
      againstLabel: 'Augustine is not convincing',
      for: [
        'Explains the universal experience of failing to do what we know is right.',
        'History shows the persistence of selfishness and the lust for power.',
        'Fits Paul’s teaching in Romans.',
      ],
      against: [
        'Inherited guilt seems unjust.',
        'Evolution conflicts with a historical Fall.',
        'Too pessimistic: people can be genuinely altruistic.',
        'Psychology offers other explanations of inner conflict.',
      ],
    },
    examTips: [
      'Specification debates: whether Augustine’s teaching on human nature is too pessimistic; whether the state is necessary to correct human nature; whether Augustine is right that humans cannot be morally good without God’s grace.',
      'Augustine does not say sex is evil: the problem is concupiscence.',
    ],
  },

  'death-afterlife': {
    overview:
      'Christian teaching on what happens after death includes heaven, hell and, in Catholic teaching, purgatory, along with judgement and the question of who is saved (election). The course asks you to compare views of each, including Calvin on predestination and the parable of the sheep and the goats.',
    sections: [
      {
        heading: 'Heaven',
        body: [
          'Heaven is eternal life in the presence of God. Some have understood it as a physical place; others as a spiritual state; many today see it as a transformed, renewed creation with bodily resurrection, as the creeds affirm (“the resurrection of the body”).',
          'Aquinas described the goal of human life as the beatific vision: seeing God face to face, which brings perfect happiness. Paul writes, “Now we see in a mirror, dimly, but then we will see face to face” (1 Corinthians 13:12).',
        ],
      },
      {
        heading: 'Hell',
        body: [
          'Hell has traditionally been understood as eternal punishment for those who reject God, often pictured as fire (Matthew 25:41). Many modern theologians understand it instead as eternal separation from God, chosen by those who refuse his love. C. S. Lewis wrote that the doors of hell are locked on the inside.',
          'Some reject eternal hell altogether, arguing that endless punishment for finite wrongs would be unjust, or that the wicked are simply destroyed (annihilationism).',
        ],
        evaluate: [
          'Hell as self-chosen separation protects God’s goodness and human freedom.',
          'But critics ask whether a loving God would allow anyone to suffer eternally.',
        ],
      },
      {
        heading: 'Purgatory',
        body: [
          'In Catholic teaching, purgatory is a state of purification after death for those who die in God’s grace but are not yet perfected. They are certain of heaven but must be cleansed first. The living can help them through prayer and the Mass.',
          'Support is drawn from 2 Maccabees 12, where Judas Maccabeus prays for the dead, and from 1 Corinthians 3:15 (“saved, but only as through fire”). The doctrine was defined at the Council of Florence (1439) and the Council of Trent (1545–63).',
          'Protestant reformers rejected purgatory as unscriptural (they did not accept 2 Maccabees as scripture) and as undermining justification by faith alone, especially given the medieval sale of indulgences.',
        ],
        evaluate: [
          'Theological strength: if heaven means seeing God face to face, purification of imperfect people seems necessary.',
          'Weakness: its scriptural basis is thin.',
        ],
      },
      {
        heading: 'Judgement',
        body: [
          'The particular judgement takes place immediately after an individual’s death. The general (or last) judgement will take place at the end of time, when Christ returns and all people are judged together.',
          'In the parable of the sheep and the goats (Matthew 25:31–46), the Son of Man separates people like a shepherd. Those who fed the hungry, welcomed the stranger, clothed the naked and visited the sick and imprisoned are welcomed into the kingdom: “whatever you did for one of the least of these… you did for me.” Those who did not are sent away.',
          'The parable can be read as teaching that salvation depends on how we treat others, or symbolically, as showing that true faith shows itself in love.',
        ],
      },
      {
        heading: 'Election: who is saved?',
        body: [
          'Limited election: John Calvin (1509–1564) taught double predestination. God has already chosen (elected) some for salvation and others for damnation, regardless of anything they do. Salvation is entirely God’s grace; no one deserves it. The elect show signs of their election in a godly life.',
          'Unlimited election: God calls everyone to salvation, but only those who freely respond with faith are saved.',
          'Universalism: all people will eventually be saved. Supporters cite 1 Timothy 2:4 (“God wants all people to be saved”) and argue a loving God would not abandon anyone forever.',
        ],
        evaluate: [
          'Calvin protects God’s sovereignty and grace, but seems to make God arbitrary and unjust.',
          'Unlimited election protects free will and fairness.',
          'Universalism stresses God’s love but seems to undermine judgement and the seriousness of choice.',
        ],
      },
    ],
    terms: [
      ['Beatific vision', 'seeing God face to face'],
      ['Purgatory', 'state of purification after death (Catholic)'],
      ['Particular / general judgement', 'at each death / at the end of time'],
      ['Election', 'God’s choosing of people for salvation'],
      ['Double predestination', 'Calvin: some chosen for salvation, others for damnation'],
      ['Universalism', 'all will be saved'],
      ['Annihilationism', 'the wicked cease to exist rather than suffer forever'],
    ],
    evaluation: {
      forLabel: 'Traditional teaching',
      againstLabel: 'Challenges',
      for: [
        'Judgement gives moral seriousness to life.',
        'Purgatory explains how imperfect people reach heaven.',
        'Grace protects God’s sovereignty.',
      ],
      against: [
        'Eternal hell seems incompatible with a loving God.',
        'Double predestination seems arbitrary.',
        'Purgatory lacks strong scriptural support.',
      ],
    },
    examTips: [
      'Specification debates: whether heaven and hell are physical places or spiritual states; whether purgatory is a valid idea; whether everyone is saved; whether the parable of the sheep and the goats is about this life or the next.',
      'Distinguish the particular and general judgement.',
    ],
  },

  'knowledge-of-god': {
    overview:
      'How can people know God? Christian thought distinguishes natural knowledge of God, available to everyone through reason, nature and an innate sense of the divine, from revealed knowledge, given through God’s self-revelation in scripture, in Jesus Christ and through faith. The course focuses especially on John Calvin.',
    sections: [
      {
        heading: 'Natural knowledge of God',
        body: [
          'Natural knowledge of God is knowledge available to all people, without special revelation. Calvin, in the Institutes of the Christian Religion (Book I), argued that every human has a sensus divinitatis, an innate sense of the divine. This is why religion is found in every culture.',
          'Natural knowledge also comes from the order and beauty of creation. Romans 1:20 says God’s eternal power and divine nature “have been clearly seen, being understood from what has been made, so that people are without excuse”. Calvin compared creation to a theatre of God’s glory.',
          'Natural theology, including the arguments for God’s existence, draws on reason in a similar way.',
        ],
        quotes: [['There is within the human mind, and indeed by natural instinct, an awareness of divinity.', 'Calvin, Institutes I.3.1']],
      },
      {
        heading: 'The limits of natural knowledge',
        body: [
          'Calvin held that the Fall damaged human reason. Sin distorts the sense of the divine, so people turn natural knowledge into idolatry or superstition. Natural knowledge is enough to leave people without excuse, but not enough to save them or to know God as redeemer.',
          'He compared scripture to spectacles: just as someone with weak eyes needs glasses to read clearly, so humans need scripture to see God clearly.',
        ],
      },
      {
        heading: 'Revealed knowledge of God',
        body: [
          'Revealed knowledge comes from God’s initiative. It includes scripture, the person and life of Jesus Christ (“Whoever has seen me has seen the Father”, John 14:9), and the inner witness of the Holy Spirit, which convinces believers that scripture is true.',
          'Faith, for Calvin, is “a firm and certain knowledge of God’s benevolence towards us”, revealed to our minds and sealed on our hearts by the Holy Spirit. Faith is therefore a kind of knowledge, not just belief.',
          'Revealed knowledge tells us what reason cannot reach: God as Trinity and as redeemer in Christ.',
        ],
      },
      {
        heading: 'Barth’s rejection of natural theology',
        body: [
          'Karl Barth (1886–1968) went further than Calvin. He argued that there is no point of contact between sinful humans and God: any knowledge of God built from human reason produces a god made in our own image. God can only be known through his own self-revelation in Jesus Christ.',
          'In 1934, Barth published a fierce reply to the theologian Emil Brunner, entitled simply “No!”, rejecting Brunner’s defence of natural theology. Barth had seen German Christians use “natural” ideas of nation and race to support Nazism.',
        ],
        evaluate: [
          'Strength: Barth protects God’s otherness and warns against making God fit our ideas.',
          'Weakness: Romans 1:20 seems to say creation does reveal something of God; Barth struggles to account for it.',
        ],
      },
    ],
    terms: [
      ['Natural knowledge of God', 'knowledge available to all through reason and nature'],
      ['Revealed knowledge of God', 'knowledge given through God’s self-revelation'],
      ['Sensus divinitatis', 'Calvin: an innate sense of the divine'],
      ['Natural theology', 'knowledge of God through reason and the natural world'],
      ['Faith', 'for Calvin, firm and certain knowledge of God’s benevolence, given by the Spirit'],
      ['Inner witness of the Spirit', 'the Holy Spirit convincing believers of scripture’s truth'],
    ],
    evaluation: {
      forLabel: 'Natural knowledge is real',
      againstLabel: 'Revelation is needed',
      for: [
        'Religion is found in every culture, suggesting an innate sense of God.',
        'Romans 1:20 affirms knowledge through creation.',
        'Reason is a gift from God.',
      ],
      against: [
        'Sin distorts reason (Calvin).',
        'Natural knowledge leads to many conflicting religions.',
        'Barth: only revelation in Christ shows who God is.',
      ],
    },
    examTips: [
      'Specification debates: whether natural knowledge of God is innate; whether faith is needed to know God; whether the fall has completely removed natural knowledge of God.',
      'Calvin does not reject natural knowledge: he limits it.',
    ],
  },
}
