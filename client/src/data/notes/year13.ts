import type { Notes } from './types'

/** Revision notes: the Year 13 topics of all three papers. */
export const YEAR13_NOTES: Record<string, Notes> = {
  /* ------------------------------ Philosophy of religion ------------------------------ */
  'nature-of-god': {
    overview:
      'What does it mean to call God omnipotent, omniscient, benevolent and eternal, and can these attributes fit together with each other and with human free will? The course compares Boethius, Anselm and Swinburne.',
    sections: [
      {
        heading: 'The attributes',
        points: [
          'Omnipotence: Aquinas held that God can do anything logically possible, but not the logically impossible (a square circle). Some suggest God freely limits his own power, as in the incarnation.',
          'Omniscience: God knows everything. The problem: if God knows today what I will do tomorrow, how can I be free to do otherwise?',
          'Benevolence: God is perfectly good, and judges justly. But is it fair to reward or punish choices God already knew we would make?',
          'Eternity: God is either eternal (outside time altogether) or everlasting (inside time, without beginning or end).',
        ],
      },
      {
        heading: 'Boethius (The Consolation of Philosophy, Book V)',
        points: [
          'God is eternal: “the complete possession all at once of illimitable life.” God sees all of time at once, in an eternal present.',
          'So God does not foresee our choices; he sees them, as we see someone walking without making them walk. His knowledge does not cause them.',
          'He distinguishes simple necessity (things that must be, like the sun rising) from conditional necessity (if I see you walking, you must be walking, but you walk freely).',
        ],
      },
      {
        heading: 'Anselm (De Concordia)',
        points: [
          'Builds on Boethius with a “four-dimensionalist” approach: all times, past, present and future, are equally real, and God is present to all of them at once.',
          'God knows our free choices as they really are: free. His knowledge does not make them necessary.',
        ],
      },
      {
        heading: 'Swinburne',
        points: [
          'God is everlasting, not timeless: a timeless God could not act in history, respond to prayer or love people in time.',
          'Omniscience means knowing everything it is logically possible to know. Future free choices are not yet there to be known, so not knowing them is no limit on God.',
          'God may limit his own knowledge to give humans genuine freedom.',
        ],
      },
    ],
    terms: [
      ['Omnipotence', 'unlimited power (perhaps within what is logically possible)'],
      ['Omniscience', 'knowing everything'],
      ['Eternal', 'outside time altogether'],
      ['Everlasting', 'inside time, without beginning or end'],
      ['Simple / conditional necessity', 'what must be in itself / what must be, given something else is so'],
      ['Divine self-limitation', 'God freely restricting his own power or knowledge'],
    ],
    evaluation: {
      forLabel: 'Strengths of each view',
      againstLabel: 'Problems',
      for: [
        'Boethius keeps God’s perfect knowledge and human freedom together, and his eternal God is unchanging and perfect.',
        'Anselm explains how God can know our choices without causing them.',
        'Swinburne’s everlasting God fits the Bible’s picture of a God who acts, answers prayer and has a relationship with people.',
      ],
      against: [
        'A timeless God seems unable to act in time, answer prayer or respond to us.',
        'If God sees my future choices, they are already fixed in some sense, which still seems to threaten freedom.',
        'Swinburne’s God does not know the future, which many think makes him less than perfect.',
      ],
    },
    examTips: [
      'Spec debates: can the conflicts between the attributes be resolved? which of Boethius, Anselm or Swinburne is most useful on God and time? are the attributes limited by logic or by self-limitation?',
      'Always connect God’s knowledge to justice: can God fairly judge choices he knew we would make?',
    ],
  },

  'religious-language-1': {
    overview:
      'If God is beyond human understanding, how can ordinary words describe him? The course looks at three answers: say only what God is not (the via negativa), speak by analogy (Aquinas), or speak in symbols (Tillich).',
    sections: [
      {
        heading: 'The apophatic way (via negativa)',
        points: [
          'God is beyond all human concepts, so we can only say what God is not: not finite, not changing, not limited.',
          'Associated with Pseudo-Dionysius and Maimonides. It avoids making God too human, and fits mystical experience.',
          'Criticism: saying only what something is not may tell us almost nothing; Brian Davies notes that describing something only by negatives could fit anything at all.',
        ],
      },
      {
        heading: 'The cataphatic way: Aquinas’ analogy',
        points: [
          'Words used of God are neither univocal (exactly the same meaning) nor equivocal (completely different meaning), but analogical.',
          'Analogy of attribution: we call God “good” because he is the cause of goodness in creatures. (Aquinas: urine is called “healthy” because it shows health in the animal.)',
          'Analogy of proportion (proportionality): God is good in the way proper to God, as a person is good in the way proper to a person, in proportion to their nature.',
        ],
      },
      {
        heading: 'Symbolic language: Tillich',
        points: [
          'Signs point to something beyond themselves (a road sign); symbols also participate in what they point to (a national flag).',
          'Religious symbols open up levels of reality and of the soul that cannot be reached otherwise.',
          'God is not a being among beings but the “ground of being”, our ultimate concern. Symbols can grow and die as cultures change.',
        ],
      },
    ],
    terms: [
      ['Apophatic / via negativa', 'speaking of God only by negation'],
      ['Cataphatic / via positiva', 'speaking of God positively'],
      ['Univocal / equivocal', 'same meaning / entirely different meaning'],
      ['Analogy of attribution', 'a word applies to God as the cause of that quality'],
      ['Analogy of proportion', 'a quality belongs to God in proportion to his nature'],
      ['Symbol', 'something that points to, and participates in, what it represents (Tillich)'],
    ],
    evaluation: {
      forLabel: 'Strengths',
      againstLabel: 'Criticisms',
      for: [
        'The via negativa protects God’s transcendence and avoids making him in our image.',
        'Analogy lets us say something meaningful and positive about God without claiming full understanding.',
        'Symbols capture the depth and emotional power of religious language, which literal statements miss.',
      ],
      against: [
        'The via negativa may say nothing useful, and most believers want to say God is loving, not just “not unloving”.',
        'Analogy assumes a likeness between God and creation that only works if you already believe in God.',
        'Symbols are vague and subjective: what does it mean to say a symbol “participates” in reality, and how could we tell?',
      ],
    },
    examTips: [
      'Spec debates: which approach is most useful? does the via negativa enable understanding? does analogy support meaningful talk about God? is religious discourse comprehensible if symbolic?',
      'Compare the approaches directly, for example on how much each lets a believer say.',
    ],
  },

  'religious-language-2': {
    overview:
      'In the 20th century, philosophers asked whether religious statements are meaningful at all. Logical positivists said no; the falsification debate tested whether religious claims assert anything; Wittgenstein argued meaning comes from how words are used.',
    sections: [
      {
        heading: 'Logical positivism: Ayer',
        points: [
          'The verification principle: a statement is meaningful only if it is analytic (true by definition) or can be verified by experience.',
          '“God exists” is neither, so Ayer called it literally meaningless, not false.',
          'Ayer later allowed a weak form: a statement is meaningful if some experience could make it probable.',
          'Reply: Hick’s eschatological verification. Religious claims could be verified after death, like travellers discovering whether a road leads to a Celestial City.',
        ],
      },
      {
        heading: 'The falsification symposium (1950)',
        points: [
          'Flew: the invisible gardener. A claim that the believer will not let anything count against dies “the death of a thousand qualifications”.',
          'Hare: bliks. Like the student convinced the dons want to murder him, everyone has unfalsifiable frameworks for seeing the world; they still matter, and some are sane, some insane.',
          'Mitchell: the partisan and the Stranger. Believers do let evidence count against their faith, but trust can reasonably survive it.',
        ],
      },
      {
        heading: 'Wittgenstein: language games',
        points: [
          'The meaning of a word is its use within a “form of life”.',
          'Religious language is a language game with its own rules; it makes sense to those who take part in it.',
          'It is non-cognitive in the sense that it does not need to be tested like a scientific claim to be meaningful.',
        ],
      },
    ],
    terms: [
      ['Verification principle', 'meaningful statements are analytic or empirically verifiable'],
      ['Falsification', 'a meaningful claim must say what would count against it'],
      ['Blik', 'Hare’s word for an unfalsifiable way of seeing the world'],
      ['Language game', 'a use of language governed by the rules of a way of life'],
      ['Cognitive / non-cognitive', 'stating facts that can be true or false / expressing attitudes or ways of life'],
      ['Eschatological verification', 'Hick: claims verifiable after death'],
    ],
    evaluation: {
      forLabel: 'For the challenges',
      againstLabel: 'Against the challenges',
      for: [
        'Testability is how we judge most claims, so asking religious claims to meet it seems fair.',
        'Flew shows how believers can protect claims from every possible objection.',
        'Ayer forces believers to be clear about what they mean.',
      ],
      against: [
        'The verification principle cannot itself be verified, so by its own standard it is meaningless.',
        'Many meaningful statements, about history or the distant universe, cannot be verified either.',
        'Mitchell: believers do let evidence count; Wittgenstein: religious language has meaning through its use, not through testing.',
      ],
    },
    examTips: [
      'Spec debates: does any version of verification make religious language meaningless? is any participant in the falsification symposium convincing? is Aquinas’ cognitive approach or Wittgenstein’s non-cognitive one better?',
      'Know each parable well enough to retell it in two lines, then spend your time evaluating it.',
    ],
  },

  /* --------------------------------- Religion and ethics --------------------------------- */
  'meta-ethics': {
    overview:
      'Meta-ethics asks what moral words like “good” and “wrong” mean, and whether moral statements can be true or false. The course compares naturalism, intuitionism and emotivism.',
    sections: [
      {
        heading: 'Naturalism',
        points: [
          'Values can be defined in terms of natural properties in the world. For example, “good” might mean what produces happiness (utilitarianism), or what fulfils our nature (natural law).',
          'So moral statements can be true or false, like scientific ones; naturalism tends to support moral absolutism.',
        ],
      },
      {
        heading: 'Intuitionism',
        points: [
          'Moore: “good” is simple and indefinable, like yellow. Defining it in natural terms commits the naturalistic fallacy.',
          'The open question argument: whatever natural property you identify with good (say pleasure), it still makes sense to ask “but is pleasure good?”',
          'We know basic moral truths by intuition: they are self-evident. Prichard held that we intuit our obligations directly; Ross listed prima facie duties.',
        ],
      },
      {
        heading: 'Emotivism',
        points: [
          'Ayer: moral statements cannot be verified, so they state no facts. They express approval or disapproval (often summed up as “boo” and “hurrah”).',
          '“Stealing is wrong” means roughly “Stealing: boo!” Moral disagreement is really disagreement in attitude.',
          'This leads towards moral relativism.',
        ],
      },
    ],
    terms: [
      ['Meta-ethics', 'the study of the meaning of moral terms'],
      ['Naturalism', 'moral terms can be defined by natural properties'],
      ['Naturalistic fallacy', 'Moore: wrongly defining good in natural terms'],
      ['Intuitionism', 'basic moral truths are indefinable but self-evident'],
      ['Emotivism', 'moral statements express attitudes, not facts'],
      ['Open question argument', 'Moore’s test showing good cannot be defined'],
    ],
    evaluation: {
      forLabel: 'Strengths',
      againstLabel: 'Criticisms',
      for: [
        'Naturalism makes ethics objective and connected to facts about wellbeing.',
        'Intuitionism matches the common-sense feeling that we just know some things are wrong.',
        'Emotivism explains why moral arguments are so emotional and hard to settle.',
      ],
      against: [
        'Naturalism: Hume’s is–ought gap and Moore’s open question.',
        'Intuitionism: intuitions differ between people and cultures, and there is no way to settle conflicts.',
        'Emotivism: it makes moral argument pointless and cannot say why condemning genocide is better than approving of it.',
      ],
    },
    examTips: [
      'Spec debates: is the meaning of “good” the key question? do ethical terms describe facts, reflect the speaker’s mind, or are they meaningless? do people just know what is right?',
      'Link each theory to the normative theories you know: naturalism to natural law and utilitarianism, emotivism to relativism.',
    ],
  },

  conscience: {
    overview:
      'What is conscience, and where does it come from? The course compares Aquinas’ theological account, rooted in reason, with Freud’s psychological account, rooted in childhood and the unconscious.',
    sections: [
      {
        heading: 'Aquinas',
        points: [
          'Ratio: reason, placed in every person because they are created in the image of God.',
          'Synderesis: the inner principle that directs us towards good and away from evil.',
          'Conscientia: reason applied to particular moral judgements. Conscience is reason making moral decisions, and it can make mistakes.',
          'Vincible ignorance is a lack of knowledge we are responsible for and should have fixed; invincible ignorance is one we are not responsible for, and does not make us blameworthy.',
        ],
      },
      {
        heading: 'Freud',
        points: [
          'Psychosexual development: conscience forms in early childhood, connected with the libido.',
          'The id seeks instinctive pleasure; the ego mediates between the id and the demands of reality and society.',
          'The super-ego is formed from ideals internalised from parents and society. It opposes the id and makes the ego behave morally, punishing us with guilt.',
          'So conscience is the voice of our upbringing, not of God or of reason.',
        ],
      },
    ],
    terms: [
      ['Synderesis', 'the innate principle to do good and avoid evil'],
      ['Conscientia', 'reason making particular moral judgements'],
      ['Vincible / invincible ignorance', 'ignorance we are / are not responsible for'],
      ['Id / ego / super-ego', 'instinct / the mediating self / internalised moral ideals'],
      ['Guilt', 'the feeling of having done wrong'],
    ],
    evaluation: {
      forLabel: 'Aquinas’ strengths',
      againstLabel: 'Freud’s challenge',
      for: [
        'Aquinas explains why conscience can be educated, and why mistakes are sometimes forgivable (invincible ignorance).',
        'It makes conscience rational and universal, so people can discuss moral questions together.',
        'It accounts for people who follow conscience against their society, which Freud struggles to explain.',
      ],
      against: [
        'Freud explains unreasonable guilt, such as guilt over harmless acts, which Aquinas’ rational conscience does not.',
        'Psychology shows that upbringing strongly shapes moral feelings.',
        'Freud’s theory is hard to test, and some say conscience is only an umbrella term for culture, environment, genes and education.',
      ],
    },
    examTips: [
      'Spec debates: compare Aquinas and Freud on guilt, on God and the super-ego, and on decision-making; is conscience linked to reason or the unconscious? does it exist at all?',
      'Compare point by point, not one thinker then the other.',
    ],
  },

  'sexual-ethics': {
    overview:
      'The course looks at premarital and extramarital sex and homosexuality: how religious teaching has shaped and been shaped by changing attitudes, the impact of secularism, and how the four normative theories apply.',
    sections: [
      {
        heading: 'Religious teaching and change',
        points: [
          'Traditional Christian teaching holds that sex belongs within marriage between a man and a woman, and is both unitive and open to new life (Humanae Vitae, 1968).',
          'Catholic teaching calls homosexual acts disordered while insisting gay people be treated with respect; many Protestant churches have moved further.',
          'The Church of England has debated these questions for decades; in 2023 it approved prayers of blessing for same-sex couples, while not allowing same-sex marriage in church.',
          'Adultery is condemned throughout scripture (Exodus 20:14), and Jesus set a high standard (Matthew 5:27–28).',
        ],
      },
      {
        heading: 'Secularism and the law',
        points: [
          'In England and Wales, sex between men was partly decriminalised in 1967; same-sex marriage became legal in 2014 (Marriage (Same Sex Couples) Act 2013).',
          'Secular views stress consent, equality and privacy, and many see sexual choices as a private matter.',
        ],
      },
      {
        heading: 'Applying the theories',
        points: [
          'Natural law: sex should fulfil the precept of reproduction within marriage, so premarital, extramarital and same-sex sexual acts are wrong.',
          'Situation ethics: what matters is agape; a loving, committed relationship may be right whatever its form, while adultery usually harms people.',
          'Kantian ethics: people must never be used merely as objects; Kant himself thought only marriage made sex respectful. Lying in adultery fails universalisability.',
          'Utilitarianism: judge by consequences for happiness; Mill’s harm principle suggests consenting adults’ private choices are their own business.',
        ],
      },
    ],
    terms: [
      ['Unitive and procreative', 'sex as uniting a couple and open to children'],
      ['Premarital / extramarital sex', 'before marriage / outside one’s marriage'],
      ['Secularism', 'the separation of religion from public life and law'],
      ['Harm principle', 'Mill: liberty may be limited only to prevent harm to others'],
    ],
    evaluation: {
      forLabel: 'For religious teaching’s continuing role',
      againstLabel: 'For private choice',
      for: [
        'Religious teaching values commitment and faithfulness, which protect people, especially children.',
        'Natural law and Kant give principled reasons, not just personal preference.',
        'Many people still look to faith for guidance on relationships.',
      ],
      against: [
        'Sexual choices between consenting adults harm no one else (Mill).',
        'Traditional teaching has caused real harm to gay people.',
        'Situation ethics suggests love and commitment matter more than the form of a relationship.',
      ],
    },
    examTips: [
      'Spec debates: do religious beliefs still have a role? should sexual choices be private or subject to social norms and law? are normative theories useful here?',
      'Apply all four theories accurately, and weigh which gives the most helpful guidance.',
    ],
  },

  /* ----------------------------- Developments in Christian thought ----------------------------- */
  'pluralism-theology': {
    overview:
      'How should Christians think about other religions? The course compares exclusivism, inclusivism and pluralism, in the light of the question of salvation.',
    sections: [
      {
        heading: 'Three positions',
        points: [
          'Exclusivism: only Christianity fully offers the means of salvation. “I am the way, the truth and the life. No one comes to the Father except through me” (John 14:6).',
          'Inclusivism: Christianity is the normative means of salvation, but others may be saved through Christ without knowing it. Karl Rahner called them “anonymous Christians”.',
          'Pluralism: there are many ways to salvation, of which Christianity is one path. John Hick argued that all the great faiths are responses to the one ultimate Real.',
        ],
      },
      {
        heading: 'Arguments',
        points: [
          'Exclusivists stress the uniqueness of Christ and the urgency of mission.',
          'Rahner argued that God wills all to be saved (1 Timothy 2:4) and that grace is at work in all people and religions.',
          'Hick asked how a loving God could condemn most of humanity for being born in the wrong place, and described a “Copernican revolution”: putting God, not Christianity, at the centre.',
        ],
      },
    ],
    terms: [
      ['Exclusivism', 'only Christianity fully offers salvation'],
      ['Inclusivism', 'salvation through Christ may reach those of other faiths'],
      ['Pluralism', 'many paths to salvation, Christianity one of them'],
      ['Anonymous Christian', 'Rahner: someone saved by Christ without explicit faith in him'],
      ['The Real', 'Hick’s term for the ultimate reality behind all religions'],
    ],
    evaluation: {
      forLabel: 'For openness to other faiths',
      againstLabel: 'For the uniqueness of Christ',
      for: [
        'A loving God would not deny salvation to people simply because of where they were born.',
        'Good people of many faiths seem to show God’s grace in their lives.',
        'Pluralism encourages respect and peace between religions.',
      ],
      against: [
        'If Christ is the truth (John 14:6), other paths cannot save in the same way.',
        'Calling people “anonymous Christians” can seem patronising to people of other faiths.',
        'Hick’s pluralism changes central Christian beliefs about the incarnation and atonement.',
      ],
    },
    examTips: [
      'Spec debates: if Christ is the truth, can there be other means of salvation? would a loving God deny anyone salvation? will all good people be saved? does pluralism undermine central Christian beliefs?',
      'Use John 14:6 and 1 Timothy 2:4 as evidence on each side.',
    ],
  },

  'pluralism-society': {
    overview:
      'How have Christian communities responded to living in multi-faith societies? The course looks at the reasons for the growth of religious diversity, two church documents on mission and dialogue, and the scriptural reasoning movement.',
    sections: [
      {
        heading: 'A multi-faith society',
        points: [
          'Migration, globalisation and travel have made Britain religiously diverse, bringing Christians into daily contact with people of other faiths.',
          'The Catholic Church’s Nostra Aetate (1965) said the Church rejects nothing that is true and holy in other religions.',
        ],
      },
      {
        heading: 'Two church responses',
        points: [
          'Catholic: Redemptoris Missio (1990, John Paul II) holds that dialogue is part of the Church’s mission, but mission, proclaiming Christ, remains urgent and essential.',
          'Church of England: Sharing the Gospel of Salvation (2010) encourages Christians to share their faith with people of other faiths, sensitively and respectfully.',
        ],
      },
      {
        heading: 'Scriptural reasoning',
        points: [
          'Jews, Christians and Muslims (and now others) read and discuss their scriptures together.',
          'The aim is understanding and friendship, not agreement or conversion: people learn to disagree well.',
        ],
      },
    ],
    terms: [
      ['Inter-faith dialogue', 'conversation between people of different faiths'],
      ['Mission', 'sharing the Christian faith with others'],
      ['Scriptural reasoning', 'shared study of different faiths’ scriptures'],
      ['Nostra Aetate', 'Catholic declaration (1965) on other religions'],
    ],
    evaluation: {
      forLabel: 'For dialogue',
      againstLabel: 'For mission and conversion',
      for: [
        'Dialogue builds social cohesion and understanding in diverse communities.',
        'Scriptural reasoning lets people keep their own beliefs while understanding others.',
        'Respecting other faiths reflects Christian love of neighbour.',
      ],
      against: [
        'If Christianity is true, Christians have a duty to share it (the Great Commission, Matthew 28:19).',
        'Dialogue without mission may relativise Christian beliefs.',
        'Christians may also have a mission to those of no faith, not only to other believers.',
      ],
    },
    examTips: [
      'Spec debates: has dialogue helped social cohesion? should Christians seek to convert people of other faiths? does scriptural reasoning relativise beliefs? should there be a mission to those of no faith?',
      'Name the documents precisely and say what each actually teaches.',
    ],
  },

  'gender-society': {
    overview:
      'How have Christians responded to changing views of gender and gender roles in the family and society? The course looks at key teachings and how Christian communities have adapted.',
    sections: [
      {
        heading: 'Key teachings',
        points: [
          'Ephesians 5:22–33: wives should submit to their husbands; husbands should love their wives as Christ loved the Church. Some read this as hierarchy, others as mutual submission (5:21).',
          'Mulieris Dignitatem (1988, John Paul II): men and women are equal in dignity but complementary; motherhood and virginity are presented as vocations for women.',
        ],
      },
      {
        heading: 'Changing roles and Christian responses',
        points: [
          'Women’s roles in work and society have changed greatly; the Church of England ordained women priests from 1994 and bishops from 2014, while the Catholic Church does not ordain women.',
          'Views of motherhood and parenthood have changed, with more shared parenting and working mothers.',
          'Families take many forms: single-parent, blended, cohabiting and same-sex families. Some churches welcome this diversity; others hold to the traditional married family.',
        ],
      },
    ],
    terms: [
      ['Complementarity', 'men and women are equal but have different roles'],
      ['Egalitarianism', 'men and women have equal roles'],
      ['Mulieris Dignitatem', 'John Paul II’s 1988 letter on the dignity of women'],
      ['Household codes', 'New Testament teaching on family roles, such as Ephesians 5'],
    ],
    evaluation: {
      forLabel: 'For traditional teaching',
      againstLabel: 'For adapting to change',
      for: [
        'Complementarity values motherhood and the family, which society can undervalue.',
        'The Church should not simply follow secular fashions.',
        'Ephesians asks husbands for self-giving love, not domination.',
      ],
      against: [
        'Secular views of equality reflect the equal dignity of all made in God’s image (Galatians 3:28).',
        'Traditional roles have been used to restrict women.',
        'The idea of family may be largely culturally shaped, so Christian teaching can rightly change.',
      ],
    },
    examTips: [
      'Spec debates: should Christian teaching resist secular views of gender? has equality undermined Christian roles? is motherhood liberating or restricting? is family entirely culturally determined?',
      'Quote the key texts accurately, then show how they are interpreted differently.',
    ],
  },

  'gender-theology': {
    overview:
      'Feminist theology asks whether Christianity is essentially patriarchal. Rosemary Radford Ruether believes it can be reformed from within; Mary Daly believed it must be abandoned.',
    sections: [
      {
        heading: 'Rosemary Radford Ruether (Sexism and God-Talk, 1983)',
        points: [
          'Her test: whatever denies the full humanity of women cannot be true revelation.',
          'The maleness of Christ is not essential to salvation: what matters is his humanity and his message.',
          'Jesus challenged the expectation of a male warrior-messiah, siding with the poor and outcast; she calls this the “kenosis of patriarchy”.',
          'Jesus can be seen as the incarnation of Wisdom (Sophia), the female wisdom principle in scripture, so God need not be pictured as male.',
        ],
      },
      {
        heading: 'Mary Daly (Beyond God the Father, 1973)',
        points: [
          '“If God is male, then the male is God”: male images of God justify male power over women.',
          'Christianity is irredeemably patriarchal, and has produced an “unholy trinity” of rape, genocide and war.',
          'Women should leave the Church; spirituality can be found through nature and women’s own experience. She became a post-Christian feminist.',
        ],
      },
    ],
    terms: [
      ['Patriarchy', 'a society or institution dominated by men'],
      ['Feminist theology', 'theology that challenges male bias and centres women’s experience'],
      ['Sophia', 'Wisdom, pictured as female in scripture'],
      ['Kenosis', 'self-emptying'],
      ['Post-Christian', 'having left Christianity behind'],
    ],
    evaluation: {
      forLabel: 'For reforming Christianity (Ruether)',
      againstLabel: 'For abandoning it (Daly), and traditional replies',
      for: [
        'Jesus’ treatment of women, and women as the first witnesses of the resurrection (Luke 24), show Christianity need not be sexist.',
        'Female images of God exist in scripture, such as Wisdom and God as a mother.',
        'Reform keeps what is good in Christianity while removing patriarchy.',
      ],
      against: [
        'Daly: male language about God is so deep that reform is impossible.',
        'Traditionalists argue God was revealed as Father and Son, and that this language cannot be changed.',
        'Some argue that only women can develop a genuine spirituality free of patriarchy.',
      ],
    },
    examTips: [
      'Spec debates: compare Ruether and Daly; is Christianity essentially sexist? can a male saviour save women? can only women develop genuine spirituality? can God be presented in female terms?',
      'Make the comparison the backbone: where they agree (patriarchy is real) and where they part (reform or abandon).',
    ],
  },

  secularism: {
    overview:
      'Secularism challenges Christianity in two ways: critics such as Freud and Dawkins argue God is an illusion and religion harmful, and secular humanists argue Christianity should play no part in public life.',
    sections: [
      {
        heading: 'God as illusion and harm',
        points: [
          'Freud (The Future of an Illusion, 1927): religion is an illusion born of wish fulfilment, the childish longing for a protective father in a frightening world.',
          'Dawkins (The God Delusion, 2006): belief in God is a delusion without evidence; religion can harm, for example by labelling children with their parents’ religion.',
          'Both see religion as something humanity should grow out of.',
        ],
      },
      {
        heading: 'Christianity in public life',
        points: [
          'Secular humanists argue that Christianity should play no part in public life, including education and schools (faith schools, collective worship) and government and the state (bishops in the House of Lords, an established church).',
          'Secularisation, the decline of religious belief and practice, is clear in Britain, though religion remains strong worldwide.',
        ],
      },
      {
        heading: 'Christian responses',
        points: [
          'Christianity contributes values, care and community to society, such as hospitals, schools and charities.',
          'Secularism may be an opportunity for Christianity to rethink itself, as in Bonhoeffer’s “religionless Christianity”.',
        ],
      },
    ],
    terms: [
      ['Secularism', 'the view that religion should be separate from public life'],
      ['Secularisation', 'the decline of religious belief and practice in society'],
      ['Wish fulfilment', 'believing something because we want it to be true (Freud)'],
      ['Secular humanism', 'a non-religious view of ethics and life'],
    ],
    evaluation: {
      forLabel: 'For the secular challenge',
      againstLabel: 'For Christianity’s role',
      for: [
        'In a diverse society, the state should be neutral between religions.',
        'There are real cases of religion causing harm.',
        'Spiritual values may just be human values, which need no religion.',
      ],
      against: [
        'Freud’s argument cuts both ways: atheism could be wish fulfilment too.',
        'Christianity has been a major source of welfare, education and moral reform.',
        'Christian values have shaped much of Western culture, and remain a significant contributor to it.',
      ],
    },
    examTips: [
      'Spec debates: are spiritual values just human values? is Christianity a major cause of problems? is secularism an opportunity? should Christianity contribute to culture and values?',
      'Distinguish secularism (an argument) from secularisation (a trend).',
    ],
  },

  'liberation-theology': {
    overview:
      'Liberation theology grew in Latin America in the 1960s and 70s. It uses Marx’s analysis of society to understand poverty as social sin, and insists that the Gospel demands action for the poor.',
    sections: [
      {
        heading: 'Marx',
        points: [
          'Alienation: under capitalism, workers are dehumanised and cannot live fulfilling lives, cut off from what they make and from each other.',
          'Exploitation: workers are treated as a means to an end, producing profit for owners.',
          'Marx saw religion as “the opium of the people”, dulling the pain of oppression instead of ending it.',
        ],
      },
      {
        heading: 'Liberation theology',
        points: [
          'Gustavo Gutiérrez (A Theology of Liberation, 1971) and the Boff brothers use Marxist analysis to uncover social sin: structures, such as capitalism and institutions, that keep people poor.',
          'The preferential option for the poor: the Gospel demands that Christians give priority to the poor (endorsed by the Latin American bishops at Medellín in 1968).',
          'Orthopraxis (right action) comes before orthodoxy (right belief): theology starts from the lives of the poor, through base communities that “see, judge, act”.',
          'Archbishop Óscar Romero, murdered in 1980 for defending the poor, became its best-known martyr; he was made a saint in 2018.',
        ],
      },
      {
        heading: 'Criticism',
        points: [
          'In 1984, the Congregation for the Doctrine of the Faith (led by Cardinal Ratzinger) warned against uncritical use of Marxism, especially class struggle and the risk of violence.',
        ],
      },
    ],
    terms: [
      ['Alienation', 'being cut off from a fulfilling human life'],
      ['Exploitation', 'using people as means to an end'],
      ['Social or structural sin', 'injustice built into society’s structures'],
      ['Preferential option for the poor', 'giving priority to the poor'],
      ['Orthopraxis', 'right action, as opposed to orthodoxy, right belief'],
    ],
    evaluation: {
      forLabel: 'For liberation theology',
      againstLabel: 'Against',
      for: [
        'Jesus himself stood with the poor (Luke 4:18), and the Exodus is a story of liberation.',
        'It turns faith into practical action against real injustice.',
        'Using Marx’s analysis helps explain why poverty persists.',
      ],
      against: [
        'Marxism is atheist and materialist, and class struggle can lead to violence (the 1984 Vatican criticism).',
        'It may reduce salvation to politics, neglecting sin and grace.',
        'Prioritising one group over another may seem to contradict universal love.',
      ],
    },
    examTips: [
      'Spec debates: should theology engage with atheist ideologies? does Christianity tackle social issues better than Marxism? has liberation theology engaged with Marxism fully enough? is it right to prioritise one group?',
      'Be precise about what liberation theology takes from Marx (analysis) and what it rejects (atheism).',
    ],
  },
}
