import type { Notes } from '../types'

/** Full notes: Year 13 Religion and Ethics. */
export const ETHICS13: Record<string, Notes> = {
  'meta-ethics': {
    overview:
      'Meta-ethics asks not what is right but what moral words mean and whether moral statements can be true or false. The course compares naturalism, intuitionism and emotivism, and their implications for absolutism and relativism.',
    sections: [
      {
        heading: 'What meta-ethics asks',
        body: [
          'Normative ethics (natural law, Kant, utilitarianism) asks what we ought to do. Meta-ethics asks what “ought”, “good” and “right” mean, and whether moral statements describe facts.',
          'Cognitivist views hold that moral statements express beliefs that can be true or false. Non-cognitivist views hold that they express something else, such as feelings or commands.',
        ],
      },
      {
        heading: 'Naturalism',
        body: [
          'Ethical naturalism holds that moral terms can be defined in terms of natural properties that can be observed or studied, such as happiness, pleasure or flourishing. Utilitarianism defines good as what produces happiness; natural law defines it in terms of human nature and its purposes.',
          'If naturalism is right, moral statements are factual and can be verified by evidence, just like scientific statements. This supports moral absolutism or at least objectivism: some things are really right or wrong.',
          'Hume raised the is–ought problem: from purely factual statements about what is, you cannot logically derive what ought to be. Many naturalist arguments seem to make this jump.',
        ],
        evaluate: [
          'Strength: it makes ethics objective and connected to things people really care about.',
          'Weakness: the is–ought gap and Moore’s open question argument.',
        ],
      },
      {
        heading: 'Intuitionism: Moore, Prichard and Ross',
        body: [
          'G. E. Moore, in Principia Ethica (1903), argued that “good” is simple and indefinable, like the colour yellow: you can point to examples but cannot break it into parts. Any attempt to define good in natural terms commits the naturalistic fallacy.',
          'His open question argument: if good meant, say, “pleasure”, then asking “is pleasure good?” would be like asking “is pleasure pleasure?”, a closed, pointless question. But it is an open, sensible question. So good cannot mean pleasure, or any other natural property.',
          'Good is therefore a non-natural property, known not by the senses but by intuition: we simply recognise that certain things are good, as self-evident truths.',
          'H. A. Prichard applied intuition to obligation: we intuit directly what we ought to do in a situation, without needing reasons. W. D. Ross proposed prima facie duties known by intuition, such as fidelity, reparation, gratitude, justice, beneficence, self-improvement and non-maleficence. When duties conflict, we must use judgement to decide which is stronger.',
        ],
        evaluate: [
          'Strength: it matches the common experience of just knowing that some things are wrong, such as torturing for fun.',
          'Weakness: intuitions differ between people and cultures, and intuitionism has no way to settle disagreement.',
          'J. L. Mackie’s argument from queerness: objective, non-natural moral properties would be very strange entities, unlike anything else, known by a strange faculty.',
        ],
      },
      {
        heading: 'Emotivism: Ayer',
        body: [
          'In Language, Truth and Logic, chapter 6, A. J. Ayer applied the verification principle to ethics. Moral statements are neither analytic nor empirically verifiable, so they are not factual statements. They express the speaker’s feelings of approval or disapproval and aim to arouse similar feelings in others.',
          'Saying “stealing is wrong” is like saying “stealing!” in a tone of horror. It adds no factual content to the description of an act. This is often summarised (by others) as the “boo/hurrah” theory.',
          'Ayer argued that what look like moral disagreements are really disagreements about facts; once the facts are agreed, all that remains is a difference in attitude, which argument cannot settle. C. L. Stevenson developed emotivism further, stressing the persuasive power of moral language.',
          'Emotivism leads towards moral relativism: there are no objective moral truths, only attitudes.',
        ],
        evaluate: [
          'Strength: it explains why moral disputes are emotional and hard to resolve, and avoids mysterious moral properties.',
          'Weakness: it cannot explain moral reasoning, or why condemning genocide is better than approving of it.',
          'Two expressions of feeling cannot contradict each other, yet moral statements seem to contradict each other.',
          'It depends on the verification principle, which refutes itself.',
        ],
      },
    ],
    terms: [
      ['Meta-ethics', 'the study of the meaning of moral language'],
      ['Cognitivism / non-cognitivism', 'moral statements are / are not true or false'],
      ['Naturalism', 'moral terms defined by natural properties'],
      ['Naturalistic fallacy', 'Moore: defining good in natural terms'],
      ['Open question argument', 'any definition of good leaves an open question'],
      ['Intuitionism', 'moral truths known by intuition'],
      ['Prima facie duty', 'Ross: a duty that holds unless outweighed'],
      ['Emotivism', 'moral statements express feelings'],
      ['Is–ought gap', 'Hume: you cannot derive ought from is'],
    ],
    evaluation: {
      forLabel: 'Moral statements are factual',
      againstLabel: 'Moral statements are not factual',
      for: [
        'We argue about morality as if it had answers.',
        'Some intuitions (against cruelty) are near-universal.',
        'Naturalism connects ethics to wellbeing.',
      ],
      against: [
        'Moral disagreement is deep and persistent.',
        'Moral properties would be “queer” (Mackie).',
        'Ayer: they cannot be verified.',
      ],
    },
    examTips: [
      'Specification debates: whether the term “good” is meaningful; whether ethical terms are just expressions of personal approval; whether people know what is right by intuition.',
      'Link naturalism to absolutism and emotivism to relativism, as the specification does.',
    ],
  },

  conscience: {
    overview:
      'What is conscience, and where does it come from? The course compares Aquinas’ theological account, in which conscience is reason applied to moral decisions, with Freud’s psychological account, in which conscience is the super-ego formed in childhood.',
    sections: [
      {
        heading: 'Aquinas: conscience as reason',
        body: [
          'For Aquinas, humans are created in the image of God with ratio, reason. Reason allows us to understand natural law and so to know right from wrong. Conscience is not a voice from God but reason making moral judgements.',
          'Synderesis is the innate, habitual knowledge of the first principle of morality: do good and avoid evil. Everyone has it, and it cannot err.',
          'Conscientia is the act of applying these principles to particular situations: judging that this action is right or wrong. Conscientia can make mistakes, through faulty reasoning or lack of knowledge.',
          'Vincible ignorance is ignorance we could and should have overcome; we are responsible for acting on it. Invincible ignorance is ignorance we could not have overcome; acting on it is not blameworthy. A person must always follow their conscience, even if it is mistaken, but they have a duty to inform it.',
        ],
        evaluate: [
          'Strength: it explains why conscience can be educated and why people can be mistaken without being wicked.',
          'Weakness: if everyone has synderesis, why do consciences differ so widely between cultures?',
        ],
      },
      {
        heading: 'Freud: conscience as the super-ego',
        body: [
          'Sigmund Freud (1856–1939) proposed that the mind has three parts. The id is the unconscious, instinctive part, driven by the libido and seeking pleasure. The ego is the conscious self, which mediates between the id and the demands of reality. The super-ego is formed by internalising the rules and ideals of parents and society.',
          'Through psychosexual development in early childhood, especially the Oedipus complex, the child internalises parental authority. The super-ego then judges the ego, and punishes it with guilt when it breaks those internalised rules.',
          'So, for Freud, conscience is the super-ego: it has nothing to do with God or reason, but is the product of upbringing and the unconscious. Guilt can be irrational and harmful, persisting for things that are not really wrong.',
        ],
        evaluate: [
          'Strength: it explains irrational guilt, and how upbringing shapes moral feelings.',
          'Weakness: Freud’s theories are hard to test scientifically, and rest on limited case studies.',
          'It struggles to explain people whose conscience leads them to oppose their upbringing and society.',
        ],
      },
      {
        heading: 'Comparing Aquinas and Freud',
        body: [
          'On origin: Aquinas sees conscience as part of our God-given rational nature; Freud sees it as formed in childhood by parental and social influence.',
          'On guilt: for Aquinas, guilt is a sign that reason has recognised wrongdoing; for Freud, it is the super-ego punishing the ego, often irrationally.',
          'On authority: for Aquinas, an informed conscience has real moral authority; for Freud, conscience has no authority beyond the society that formed it.',
          'On decision-making: Aquinas sees conscience as active reasoning about what to do; Freud sees much moral feeling as unconscious and only rationalised later.',
        ],
        evaluate: [
          'A balanced judgement might be that Freud explains the feeling of conscience well, while Aquinas explains its authority and our ability to improve it.',
          'Some argue conscience is simply an umbrella term for upbringing, culture, genes and reason, not a single faculty.',
        ],
      },
    ],
    terms: [
      ['Ratio', 'reason, in the image of God'],
      ['Synderesis', 'innate knowledge: do good and avoid evil'],
      ['Conscientia', 'applying moral principles to particular cases'],
      ['Vincible / invincible ignorance', 'ignorance we could / could not overcome'],
      ['Id', 'the instinctive, pleasure-seeking part of the mind'],
      ['Ego', 'the conscious, mediating self'],
      ['Super-ego', 'internalised parental and social ideals'],
      ['Libido', 'the instinctual life energy, sexual in origin'],
    ],
    evaluation: {
      forLabel: 'Aquinas is more convincing',
      againstLabel: 'Freud is more convincing',
      for: [
        'Explains how conscience can be educated and corrected.',
        'Explains principled dissent against society.',
        'Gives conscience real moral authority.',
      ],
      against: [
        'Explains irrational guilt.',
        'Fits evidence about the influence of upbringing.',
        'Avoids assuming God or innate moral knowledge.',
      ],
    },
    examTips: [
      'Specification debates: whether conscience is linked to reason or the unconscious; whether Aquinas or Freud gives a better account of conscience; whether conscience exists at all.',
      'Compare point by point on a criterion, such as guilt.',
    ],
  },

  'sexual-ethics': {
    overview:
      'The course considers premarital and extramarital sex and homosexuality: how Christian teaching on them has developed, the influence of secularism and changing law, and how natural law, situation ethics, Kantian ethics and utilitarianism apply.',
    sections: [
      {
        heading: 'Traditional Christian teaching',
        body: [
          'Traditional Christian teaching holds that sex belongs within marriage between a man and a woman, which is a lifelong covenant. Jesus taught that “the two will become one flesh” (Mark 10:8, quoting Genesis 2:24). Sex has a unitive purpose (uniting the couple) and a procreative purpose (being open to children).',
          'Adultery is forbidden in the Ten Commandments (Exodus 20:14). Jesus intensified this: “anyone who looks at a woman lustfully has already committed adultery with her in his heart” (Matthew 5:28). Paul taught that the body is a temple of the Holy Spirit (1 Corinthians 6:19).',
          'The Catholic Church teaches, in Humanae Vitae (1968), that the unitive and procreative meanings of sex cannot be separated, so artificial contraception is wrong. The Catechism describes homosexual acts as “intrinsically disordered”, while insisting that gay people be treated with respect, compassion and sensitivity.',
        ],
      },
      {
        heading: 'Changing attitudes and the influence of secularism',
        body: [
          'In Britain, attitudes have changed considerably. Sex between men was partly decriminalised in England and Wales in 1967 (Sexual Offences Act), following the Wolfenden Report (1957). Civil partnerships were introduced in 2005, and same-sex marriage became legal in England and Wales in 2014.',
          'Secular views emphasise consent, equality and privacy. Many see sexual choices between consenting adults as a private matter, in line with Mill’s harm principle.',
          'Churches have responded differently. Some Protestant denominations, such as the Scottish Episcopal Church and the Methodist Church in Britain, allow same-sex marriages. The Church of England does not conduct same-sex marriages, but in 2023 its General Synod approved prayers of blessing (Prayers of Love and Faith) for same-sex couples. The Catholic Church in 2023 (Fiducia Supplicans) allowed informal, non-liturgical blessings of individuals in same-sex relationships, without changing its teaching on marriage.',
        ],
      },
      {
        heading: 'Applying natural law',
        body: [
          'Natural law sees reproduction as a primary precept. Sex should be open to reproduction within marriage, which provides the stable setting for raising children (ordered society, education). Premarital and extramarital sex, and same-sex sexual acts, are therefore wrong.',
          'Critics argue the move from “sex has a reproductive purpose” to “every sexual act must be open to reproduction” does not follow, especially if sex also has a unitive purpose that a faithful same-sex or infertile couple can fulfil.',
        ],
      },
      {
        heading: 'Applying situation ethics',
        body: [
          'Situation ethics asks whether an act is the most loving thing in the situation. A loving, committed relationship, whatever its form, may be right; premarital sex may be loving in a committed relationship. Adultery usually involves deception and harm, so is usually wrong, though Fletcher allowed for exceptional cases (Mrs Bergmeier).',
        ],
      },
      {
        heading: 'Applying Kantian ethics',
        body: [
          'Kant held that sex outside marriage treats the other person as an object of appetite, merely as a means. Only in marriage, with mutual lifelong commitment, can sex respect each person as an end. Adultery involves breaking a promise and deception, which fail universalisability.',
          'Modern Kantians often argue instead that what matters is mutual consent and respect, which could be present in a range of relationships.',
        ],
      },
      {
        heading: 'Applying utilitarianism',
        body: [
          'Utilitarianism judges sexual behaviour by its consequences for happiness. Consensual relationships that harm no one are acceptable. Adultery may cause great unhappiness through betrayal and family breakdown. Mill’s harm principle suggests the state should not interfere in private consensual behaviour.',
        ],
      },
    ],
    terms: [
      ['Unitive and procreative', 'uniting the couple / open to children'],
      ['Humanae Vitae', '1968 encyclical on marriage and contraception'],
      ['Secularism', 'separation of religion from public life'],
      ['Harm principle', 'Mill: liberty limited only to prevent harm to others'],
      ['Premarital / extramarital sex', 'before marriage / outside one’s marriage'],
    ],
    evaluation: {
      forLabel: 'Religious teaching still has a role',
      againstLabel: 'Sexual ethics is a private matter',
      for: [
        'Commitment and faithfulness protect people, especially children.',
        'Natural law and Kant give principled reasons.',
        'Many still look to faith for guidance.',
      ],
      against: [
        'Consenting adults’ choices harm no one else.',
        'Traditional teaching has harmed gay people.',
        'Love and commitment matter more than the form of a relationship.',
      ],
    },
    examTips: [
      'Specification debates: whether religious beliefs should continue to influence sexual ethics; whether sexual ethics should be private or subject to social norms; whether normative theories are useful in sexual ethics.',
      'Apply all four theories accurately to specific issues.',
      'Check dates and church positions; they are changing.',
    ],
  },
}
