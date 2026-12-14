import type { Notes } from '../types'

/** Full notes: Year 13 Developments in Christian Thought. */
export const CHRISTIANITY13: Record<string, Notes> = {
  'pluralism-theology': {
    overview:
      'How should Christians understand other religions, and can their followers be saved? The course compares three positions: exclusivism, inclusivism (Karl Rahner) and pluralism (John Hick).',
    sections: [
      {
        heading: 'Exclusivism',
        body: [
          'Exclusivism holds that only Christianity fully offers the means of salvation. Salvation comes through explicit faith in Jesus Christ. Key texts: “I am the way and the truth and the life. No one comes to the Father except through me” (John 14:6); “there is no other name under heaven given to mankind by which we must be saved” (Acts 4:12).',
          'Restrictive exclusivists hold that those who never hear the gospel cannot be saved. Some Catholic tradition expressed this as extra ecclesiam nulla salus, “outside the Church there is no salvation”. Karl Barth argued that all religions, including Christianity as a human religion, are unbelief; only God’s revelation in Christ saves.',
        ],
        evaluate: [
          'Strength: faithful to key biblical texts and the uniqueness of Christ; gives urgency to mission.',
          'Weakness: it seems unjust that people should be lost because of where they were born; the problem of those who never hear.',
        ],
      },
      {
        heading: 'Inclusivism: Rahner',
        body: [
          'Inclusivism holds that Christianity is the normative and fullest means of salvation, but people of other faiths may be saved through Christ without knowing it.',
          'Karl Rahner (1904–1984) argued that God wills all people to be saved (1 Timothy 2:4) and that his grace is at work everywhere, including in other religions. A person who sincerely seeks the good and responds to God’s grace as it reaches them may be an “anonymous Christian”: saved by Christ, though they do not explicitly know him.',
          'The Second Vatican Council taught similarly that those who, through no fault of their own, do not know the gospel but seek God sincerely may achieve salvation (Lumen Gentium 16).',
        ],
        evaluate: [
          'Strength: keeps both Christ’s uniqueness and God’s universal love.',
          'Weakness: calling people “anonymous Christians” can seem patronising; the Japanese philosopher Keiji Nishitani is said to have replied that he would regard Rahner as an “anonymous Zen Buddhist”. It may also reduce the motive for mission.',
        ],
      },
      {
        heading: 'Pluralism: Hick',
        body: [
          'Pluralism holds that there are many valid paths to salvation, of which Christianity is one.',
          'John Hick, in God and the Universe of Faiths (1973), called for a “Copernican revolution” in theology: just as Copernicus put the sun, not the earth, at the centre of the universe, theology should put God, not Christianity, at the centre of the universe of faiths.',
          'Hick later used Kant’s distinction between the world as it is in itself and as it appears to us. The Real an sich (in itself) is beyond human concepts; the great religions are different culturally shaped responses to it, all capable of transforming people from self-centredness to Reality-centredness.',
          'Hick also argued that the incarnation should be understood as a myth or metaphor, expressing the significance of Jesus, rather than a literal claim that he was God.',
        ],
        evaluate: [
          'Strength: explains goodness and holiness in many religions, and fits a loving God.',
          'Weakness: it changes central Christian beliefs (incarnation, atonement), and no religion describes itself as Hick does; it may be a new religion in itself.',
          'Gavin D’Costa argues pluralism is really a disguised exclusivism, since it excludes religions that make exclusive claims.',
        ],
      },
    ],
    terms: [
      ['Exclusivism', 'salvation only through explicit faith in Christ'],
      ['Inclusivism', 'Christianity is normative, but others may be saved through Christ'],
      ['Pluralism', 'many valid paths to salvation'],
      ['Anonymous Christian', 'Rahner: saved by Christ without explicit faith'],
      ['Copernican revolution', 'Hick: God, not Christianity, at the centre'],
      ['The Real', 'Hick: the ultimate reality behind all religions'],
    ],
    evaluation: {
      forLabel: 'Openness to other faiths',
      againstLabel: 'The uniqueness of Christ',
      for: ['A loving God would not condemn people for where they were born.', 'Goodness is found in many faiths.', 'Encourages peace between religions.'],
      against: ['John 14:6 and Acts 4:12.', '“Anonymous Christian” is patronising.', 'Pluralism undermines the incarnation.'],
    },
    examTips: [
      'Specification debates: whether a loving God would condemn people to hell because they are not Christians; whether all religions lead to the same goal; whether pluralism undermines Christian belief.',
      'Use specific texts and evaluate how each position reads them.',
    ],
  },

  'pluralism-society': {
    overview:
      'How have Christian communities responded to living in multi-faith societies? The course looks at the growth of religious diversity, Catholic and Church of England documents on mission and dialogue, and the scriptural reasoning movement.',
    sections: [
      {
        heading: 'A multi-faith society',
        body: [
          'Britain has become religiously diverse through migration, especially since the 1950s, along with globalisation and travel. Christians now live, work and study alongside Muslims, Hindus, Sikhs, Jews, Buddhists and people of no religion.',
          'This raises questions for Christians: should they try to convert others, cooperate with them, or both?',
        ],
      },
      {
        heading: 'The Catholic Church',
        body: [
          'Nostra Aetate (1965), from the Second Vatican Council, said the Church “rejects nothing that is true and holy” in other religions, and spoke with respect of Hinduism, Buddhism, Islam and Judaism, rejecting antisemitism.',
          'Redemptoris Missio (1990), by Pope John Paul II, affirmed that inter-religious dialogue is part of the Church’s mission, but insisted that mission, proclaiming Christ, remains urgent and essential. Dialogue does not replace evangelisation.',
        ],
      },
      {
        heading: 'The Church of England',
        body: [
          'Sharing the Gospel of Salvation (2010), a report to the General Synod, encouraged Christians to share their faith with people of other faiths, sensitively and respectfully, and recognised that this is part of Christian witness, alongside friendship and cooperation.',
          'The Church of England has also supported inter-faith cooperation, for example through the Presence and Engagement programme in multi-faith parishes.',
        ],
      },
      {
        heading: 'Scriptural reasoning',
        body: [
          'Scriptural reasoning began in the 1990s among Jewish, Christian and Muslim scholars (associated with Peter Ochs and David Ford). Participants read passages from their scriptures together and discuss them.',
          'The aim is not agreement or conversion but understanding: learning about others’ traditions and one’s own, building friendship, and learning to disagree well. Each participant remains committed to their own faith.',
        ],
        evaluate: [
          'Strength: builds understanding without demanding that anyone give up their beliefs.',
          'Weakness: critics fear it may lead to relativism, or that it reaches only educated elites.',
        ],
      },
    ],
    terms: [
      ['Inter-faith dialogue', 'conversation between faiths for understanding'],
      ['Mission', 'sharing the Christian faith'],
      ['Scriptural reasoning', 'shared study of different scriptures'],
      ['Nostra Aetate', 'Vatican II declaration on other religions (1965)'],
      ['Redemptoris Missio', 'John Paul II’s encyclical on mission (1990)'],
      ['Great Commission', 'Matthew 28:19: make disciples of all nations'],
    ],
    evaluation: {
      forLabel: 'For dialogue',
      againstLabel: 'For mission',
      for: ['Builds social cohesion.', 'Reflects love of neighbour.', 'Lets people keep their beliefs.'],
      against: ['The Great Commission.', 'Dialogue alone may relativise truth.', 'Truth should be shared.'],
    },
    examTips: [
      'Specification debates: whether inter-faith dialogue has contributed to social cohesion; whether Christians should seek to convert people of other faiths; whether scriptural reasoning leads to relativism; whether there should be a Christian mission to people of no faith.',
      'Name the documents precisely and say what each teaches.',
    ],
  },

  'gender-society': {
    overview:
      'How have Christians responded to changing views of gender and gender roles in the family and society? The course looks at key biblical and Catholic teaching, and at Christian responses to changing roles, motherhood and different kinds of family.',
    sections: [
      {
        heading: 'Key teachings',
        body: [
          'Ephesians 5:22–33 tells wives to submit to their husbands “as to the Lord”, and husbands to love their wives “as Christ loved the church and gave himself up for her”. The passage is preceded by “Submit to one another out of reverence for Christ” (5:21). Some read it as establishing male headship; others as radical mutual self-giving in its first-century context.',
          'Genesis 1:27 says male and female are both created in the image of God. Galatians 3:28 says “there is neither… male nor female, for you are all one in Christ Jesus”.',
          'Mulieris Dignitatem (1988), by Pope John Paul II, affirms the equal dignity of men and women, but holds that they are complementary. Sections 18–19 present motherhood (physical and spiritual) and virginity as two dimensions of women’s vocation, reflecting Mary.',
        ],
      },
      {
        heading: 'Changing roles and Christian responses',
        body: [
          'In the twentieth century, women gained the vote, entered most professions and increasingly worked outside the home. Laws such as the Equal Pay Act 1970 and Sex Discrimination Act 1975 promoted equality.',
          'Churches responded differently. The Church of England ordained women as priests from 1994 and as bishops from 2014. The Catholic Church does not ordain women, teaching that it has no authority to do so (Ordinatio Sacerdotalis, 1994).',
          'Complementarians hold that men and women are equal but have different, God-given roles, including male leadership in church and family. Egalitarians hold that roles should not be decided by gender.',
        ],
      },
      {
        heading: 'Motherhood, parenthood and the family',
        body: [
          'Traditional teaching valued motherhood as women’s primary vocation. Many Christians today stress shared parenthood, with fathers equally responsible for raising children.',
          'Families take many forms: married parents, cohabiting couples, single parents, blended and same-sex families. Some churches welcome this diversity; others hold to the married family of a man and woman as God’s design (Genesis 2:24), while supporting all families pastorally.',
        ],
      },
    ],
    terms: [
      ['Complementarity', 'equal but different roles'],
      ['Egalitarianism', 'roles not decided by gender'],
      ['Headship', 'male leadership in family or church'],
      ['Mulieris Dignitatem', 'John Paul II on the dignity of women (1988)'],
      ['Household codes', 'New Testament teaching on family roles'],
    ],
    evaluation: {
      forLabel: 'Traditional teaching',
      againstLabel: 'Adapting to change',
      for: ['Honours motherhood and family.', 'The Church should not follow fashion.', 'Ephesians asks for self-giving love.'],
      against: ['Galatians 3:28 and Genesis 1:27 support equality.', 'Traditional roles have restricted women.', 'Family forms are culturally shaped.'],
    },
    examTips: [
      'Specification debates: whether Christian teaching should resist secular views of gender; whether secular equality has undermined Christian views of gender roles; whether motherhood is liberating or restricting; whether the idea of family is culturally determined.',
      'Quote Ephesians 5 with verse 21.',
    ],
  },

  'gender-theology': {
    overview:
      'Feminist theology challenges the male bias of Christian thought. Rosemary Radford Ruether argues Christianity can be reformed; Mary Daly argues it must be abandoned. The course compares them on patriarchy, the maleness of Christ, and language about God.',
    sections: [
      {
        heading: 'Rosemary Radford Ruether',
        body: [
          'In Sexism and God-Talk (1983), Ruether sets out a principle: whatever denies, diminishes or distorts the full humanity of women cannot be a true reflection of the divine or of redemption.',
          'In chapter 9, on Christology, she argues that the maleness of Christ has no ultimate significance. What matters is his humanity and his message. Jesus rejected the role of a male warrior-messiah who would overthrow Rome by force; instead he sided with the poor, women and outcasts. This is the “kenosis of patriarchy”: in Jesus, male power empties itself out.',
          'Ruether also draws on the biblical figure of Wisdom (Sophia), pictured as female in Proverbs and the Wisdom of Solomon. Jesus can be seen as the incarnation of Wisdom, which shows God need not be imagined as male.',
          'She believes Christianity contains a prophetic, liberating tradition that can be recovered.',
        ],
      },
      {
        heading: 'Mary Daly',
        body: [
          'In Beyond God the Father (1973), Mary Daly argues that Christianity is irredeemably patriarchal. Its central symbols, God the Father and a male saviour, legitimate male domination: “If God is male, then the male is God.”',
          'In chapter 4, she criticises the idea of a male saviour, and describes the “unholy trinity” of rape, genocide and war produced by patriarchy.',
          'Daly concluded that women should leave the Church and seek spirituality in their own experience and in nature. She became a post-Christian radical feminist.',
        ],
        quotes: [['If God is male, then the male is God.', 'Mary Daly, Beyond God the Father (1973)']],
      },
      {
        heading: 'Comparing Ruether and Daly',
        body: [
          'Both agree that Christianity has been deeply patriarchal and that male language about God has justified male power over women.',
          'They disagree on the remedy. Ruether believes the resources for reform are within Christianity, especially in Jesus himself. Daly believes the core symbols are so male that reform is impossible.',
          'Traditionalists respond that God is beyond gender, and that calling God “Father” is how God has been revealed, not a claim that God is male.',
        ],
        evaluate: [
          'Ruether’s case is strong because it uses the Gospels themselves.',
          'Daly’s case highlights how deeply language shapes belief, and challenges reformers to show reform is more than cosmetic.',
        ],
      },
    ],
    terms: [
      ['Patriarchy', 'a society or institution dominated by men'],
      ['Feminist theology', 'theology centring women’s experience and challenging male bias'],
      ['Sophia', 'Wisdom, pictured as female in scripture'],
      ['Kenosis of patriarchy', 'Ruether: in Christ, male power empties itself'],
      ['Post-Christian', 'having left Christianity behind'],
      ['Unholy trinity', 'Daly: rape, genocide and war'],
    ],
    evaluation: {
      forLabel: 'Reform is possible (Ruether)',
      againstLabel: 'Abandon or keep tradition',
      for: ['Jesus challenged patriarchy.', 'Female images of God exist in scripture.', 'Women were first witnesses of the resurrection.'],
      against: ['Daly: core symbols are male.', 'Traditionalists: God revealed as Father.', 'Reform may be cosmetic.'],
    },
    examTips: [
      'Specification debates: whether Christianity is essentially sexist; whether a male saviour can save women; whether God can be presented in female terms; whether only women can develop a genuine spirituality.',
      'Make the comparison the structure of your essay.',
    ],
  },

  secularism: {
    overview:
      'Secularism challenges Christianity in two ways: critics argue that God is an illusion and religion harmful (Freud and Dawkins), and secular humanists argue that Christianity should play no part in public life, such as schools and government.',
    sections: [
      {
        heading: 'Secularism and secularisation',
        body: [
          'Secularism is the view that religion should be separate from public life and the state. Secularisation is the process by which religious belief, practice and institutions lose social significance. In Britain, church attendance and religious identification have fallen substantially since the mid-twentieth century.',
        ],
      },
      {
        heading: 'Freud: religion as illusion',
        body: [
          'In The Future of an Illusion (1927), Freud argued that religion is an illusion born of wish fulfilment. Faced with the terrifying power of nature and death, humans long for a protective father, as they did in childhood, and project this onto God.',
          'An illusion, for Freud, is a belief driven by a wish; it is not necessarily false. But he hoped humanity would outgrow religion and rely on science and reason.',
        ],
        evaluate: [
          'A reply: the origin of a belief does not decide its truth (the genetic fallacy).',
          'Atheism could equally be wish fulfilment: the wish to be free from judgement.',
        ],
      },
      {
        heading: 'Dawkins: The God Delusion',
        body: [
          'Richard Dawkins, in The God Delusion (2006), argues that belief in God is a delusion: a persistent false belief held despite strong evidence against it.',
          'In chapter 9, he argues that religion can harm children. Children should not be labelled with their parents’ religion (“Christian children”, “Muslim children”) since they are too young to choose. Teaching children about hell can be a form of mental abuse.',
        ],
      },
      {
        heading: 'Christianity in public life',
        body: [
          'Secular humanists (such as Humanists UK) argue that Christianity should play no privileged part in public life. In education, they oppose state-funded faith schools and compulsory collective worship. In government, they oppose the established Church of England and the 26 bishops who sit in the House of Lords.',
          'Christians reply that Christianity has shaped British law, culture and values, and contributes greatly through schools, hospitals, charities and community work. Many argue a secular state should be neutral, not hostile, and allow religious voices in public debate.',
          'Some Christians see secularism as an opportunity: Bonhoeffer’s “religionless Christianity” imagined a faith that no longer relies on social privilege.',
        ],
      },
    ],
    terms: [
      ['Secularism', 'separating religion from public life'],
      ['Secularisation', 'the decline of religion’s social significance'],
      ['Wish fulfilment', 'believing what we want to be true'],
      ['Illusion (Freud)', 'a belief driven by a wish'],
      ['Delusion (Dawkins)', 'a false belief held despite evidence'],
      ['Secular humanism', 'a non-religious ethical outlook'],
    ],
    evaluation: {
      forLabel: 'The secular case',
      againstLabel: 'Christianity’s role',
      for: ['State neutrality in a diverse society.', 'Religion can cause harm.', 'Values can be human, not religious.'],
      against: ['Christianity shaped culture and law.', 'Huge contribution to welfare and education.', 'The genetic fallacy undermines Freud.'],
    },
    examTips: [
      'Specification debates: whether God is an illusion; whether Christianity has a role in public life; whether secularism is an opportunity for Christianity; whether spiritual values are just human values.',
      'Freud says illusion, Dawkins says delusion.',
    ],
  },

  'liberation-theology': {
    overview:
      'Liberation theology emerged in Latin America in the 1960s and 70s. Using Marx’s analysis of society, it understands poverty as the product of unjust structures (social sin), and holds that the Gospel requires a preferential option for the poor and action before theory.',
    sections: [
      {
        heading: 'Marx',
        body: [
          'Karl Marx (1818–1883) analysed capitalism as a system in which owners of capital (the bourgeoisie) exploit workers (the proletariat).',
          'Alienation: under capitalism, workers are separated from what they produce, from the process of work, from their own human nature and from each other. They are dehumanised and cannot live fulfilling lives.',
          'Exploitation: workers are paid less than the value they create; the surplus becomes the owner’s profit. People are used as means to an end.',
          'Marx saw religion as “the opium of the people”: it eases the pain of oppression but keeps people passive. He believed history moves through class struggle towards a classless society.',
        ],
        quotes: [['Religion is the sigh of the oppressed creature, the heart of a heartless world… It is the opium of the people.', 'Marx, Contribution to the Critique of Hegel’s Philosophy of Right (1844)']],
      },
      {
        heading: 'Liberation theology',
        body: [
          'Gustavo Gutiérrez, a Peruvian priest, wrote A Theology of Liberation (1971). He argued that salvation includes liberation from economic, social and political oppression, not only from personal sin.',
          'Liberation theologians used Marxist analysis as a tool to uncover the structural causes of poverty: social or structural sin built into economic systems and institutions, such as unjust land ownership and international debt.',
          'At the Medellín conference (1968), the Latin American bishops committed the Church to the poor. The preferential option for the poor means that the Church must side with the poor, as God does throughout scripture (the Exodus; Luke 4:18; Matthew 25).',
          'Orthopraxis comes before orthodoxy: right action precedes right belief. Theology is “critical reflection on praxis”, beginning from the experience of the poor. Base ecclesial communities read the Bible in light of their lives, using the method see, judge, act (set out by Leonardo and Clodovis Boff in Introducing Liberation Theology, 1987).',
          'Archbishop Óscar Romero of San Salvador spoke out against government violence and was murdered while celebrating Mass in 1980. He was canonised in 2018.',
        ],
      },
      {
        heading: 'The Vatican’s criticism',
        body: [
          'In 1984, the Congregation for the Doctrine of the Faith, led by Cardinal Joseph Ratzinger (later Pope Benedict XVI), issued an Instruction on Certain Aspects of the “Theology of Liberation”. It affirmed concern for the poor but warned that uncritical use of Marxism reduces salvation to politics, promotes class struggle and can justify violence. A second Instruction (1986) was more positive about Christian liberation.',
        ],
        evaluate: [
          'Supporters say liberation theologians used Marx’s analysis while rejecting his atheism.',
          'Critics say the analysis cannot be separated from Marx’s materialist worldview.',
          'Pope Francis, from Latin America, has expressed strong concern for the poor and met Gutiérrez.',
        ],
      },
    ],
    terms: [
      ['Alienation', 'workers cut off from a fulfilling human life'],
      ['Exploitation', 'using people as means to profit'],
      ['Structural sin', 'injustice built into social structures'],
      ['Preferential option for the poor', 'giving priority to the poor'],
      ['Orthopraxis', 'right action'],
      ['Base communities', 'small groups of the poor reading scripture together'],
    ],
    evaluation: {
      forLabel: 'For liberation theology',
      againstLabel: 'Against',
      for: ['Jesus stood with the poor (Luke 4:18).', 'Faith becomes action against injustice.', 'Explains why poverty persists.'],
      against: ['Marxism is atheist and materialist.', 'Risk of violence and class hatred.', 'Reduces salvation to politics.'],
    },
    examTips: [
      'Specification debates: whether Christianity should engage with atheist ideologies; whether liberation theology has engaged with Marxism fully or effectively; whether it is right to prioritise one group over another.',
      'Be clear what liberation theology takes from Marx (analysis) and what it rejects (atheism).',
    ],
  },
}
