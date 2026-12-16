import type { Upgrade } from './types'

export const SEXUAL_ETHICS: Upgrade = {
  exam: [
    { p: 'Sexual ethics is a Year 13 applied topic on Paper 2 (Religion and Ethics). Each essay is worth 40 marks: 16 for knowledge (AO1) and 24 for evaluation (AO2). It covers premarital and extramarital sex and homosexuality, Christian teaching, changing attitudes and laws, and how the four normative theories apply.' },
    {
      table: {
        head: ['The question asks…', 'What it is really testing'],
        rows: [
          ['‘Religious beliefs should play no part in sexual ethics today.’ Discuss.', 'Whether religious teaching still has a role in a secular, plural society'],
          ['‘Sexual behaviour is a private matter.’ Discuss.', 'Mill and Wolfenden against Devlin and the case for social norms'],
          ['Evaluate the usefulness of normative theories for sexual ethics.', 'Applying natural law, situation ethics, Kant and utilitarianism to specific issues'],
          ['To what extent have changing attitudes to homosexuality been ethically justified?', 'Changes in law and church teaching, judged by the theories'],
        ],
      },
    },
    { tip: 'Apply theories to specific issues (adultery, same-sex relationships, premarital sex), not to “sexual ethics” in general. Each theory reaches different verdicts on different issues.' },
  ],
  quotes: [
    ['Marriage in Genesis', '“A man leaves his father and mother and is united to his wife, and they become one flesh.”', 'Genesis 2:24'],
    ['The body as a temple', '“Do you not know that your bodies are temples of the Holy Spirit?”', '1 Corinthians 6:19'],
    ['Catholic teaching on contraception', 'Each marital act must remain open to the transmission of life: the unitive and procreative meanings cannot be separated.', 'Paul VI, Humanae Vitae (1968)'],
    ['Catholic teaching on homosexuality', 'Homosexual acts are “intrinsically disordered”, while gay people must be treated with “respect, compassion, and sensitivity”.', 'Catechism of the Catholic Church, 2357–2358'],
    ['Pope Francis', '“If someone is gay and he searches for the Lord and has good will, who am I to judge?”', 'Pope Francis (2013)'],
    ['Mill: the harm principle', '“The only purpose for which power can be rightfully exercised over any member of a civilised community, against his will, is to prevent harm to others.”', 'J.S. Mill, On Liberty (1859)'],
    ['Wolfenden: private morality', 'There must remain a realm of private morality and immorality which is “not the law’s business”.', 'Wolfenden Report (1957)'],
    ['Devlin: law and shared morality', 'Society may use the law to protect the shared morality that holds it together.', 'Patrick Devlin, The Enforcement of Morals (1965)'],
    ['Change in UK law', 'Sex between men in private was partly decriminalised in England and Wales (1967); same-sex marriage became legal in 2013.', 'Sexual Offences Act 1967; Marriage (Same Sex Couples) Act 2013'],
    ['Church of England', 'After the Living in Love and Faith process, the Church of England approved prayers of blessing for same-sex couples (2023), while not changing its teaching on marriage.', 'Prayers of Love and Faith (2023)'],
    ['Kant on sex', 'Sexual desire makes another person an object of appetite; only in marriage, with mutual rights, is this made consistent with dignity.', 'Kant, Lectures on Ethics'],
  ],
  deep: [
    {
      id: 'religion',
      deck: 'religion’s role',
      question: 'Should religious beliefs play any part in sexual ethics today?',
      asked: ['‘Religious beliefs should play no part in sexual ethics today.’ Discuss.', 'Evaluate the influence of Christian teaching on sexual ethics in a secular society.'],
      line: 'Religious beliefs should not determine the law on sexual ethics in a plural society, because their premises are not shared. But they still have a legitimate part, for believers and as a voice in public debate, especially where they defend commitment and the dignity of persons.',
      moves: [
        {
          point: 'Religious sexual ethics rests on premises (God’s purposes for sex, the authority of scripture or the Church) that many people do not accept. In a plural society, laws based on them impose one group’s faith on others.',
          reply: 'Some religious teaching rests on reasons anyone can assess: natural law claims to be knowable by reason, and concerns about commitment, exploitation and the welfare of children are shared by secular thinkers.',
          counter: 'Where religious views give public reasons, they can contribute to public debate. Where they rest only on revelation (e.g. Catechism 2357 on homosexuality), they bind believers, not the law.',
        },
        {
          point: 'Christian teaching itself is changing. The Church of England approved prayers of blessing for same-sex couples in 2023; Pope Francis asked “who am I to judge?”. If churches cannot agree, why should society follow them?',
          reply: 'Change can be a strength: traditions reinterpret scripture in light of agape and new understanding, as Christians did over slavery. Disagreement is a sign of serious moral thinking, not irrelevance.',
          counter: 'Then religion’s role is not fixed rules but moral reflection that others can learn from, which is a real part, though not a controlling one.',
        },
      ],
      judgement: 'Religious beliefs should play no controlling part in law, since a plural society cannot base sexual ethics on premises many reject. But “no part” goes too far: religious traditions guide believers’ lives, contribute public reasons about commitment and dignity, and show, through their own changes, serious moral reflection.',
      traps: [
        'Treating “Christian teaching” as one view. Catholic, Anglican and other teachings differ and are changing.',
        'Confusing the role of religion in personal life with its role in law.',
      ],
      hint: 'Separate three roles: in believers’ lives, in public debate, and in law. Judge each.',
      model:
        'The claim that religious beliefs should play no part in sexual ethics runs together three different roles: guiding believers, contributing to public debate, and shaping the law. Its strongest form concerns law. Religious teaching on sex often rests on premises many people reject, such as the Catechism’s judgement that homosexual acts are “intrinsically disordered”, which depends on a particular account of God’s purposes for sex. In a plural society, making such teaching law would impose one faith on others, which is why the Wolfenden Report argued that private morality is “not the law’s business”. But religion is not limited to revelation. Natural law claims to rest on reason, and concerns about commitment, exploitation and children’s welfare are shared by secular ethicists, so religious voices can offer public reasons that anyone can weigh. Christian teaching is also changing: the Church of England approved blessings for same-sex couples in 2023, and Pope Francis asked “who am I to judge?”. This might suggest religious ethics is unreliable, but it equally shows traditions reinterpreting scripture in light of agape, as they did over slavery. Religious beliefs should therefore play no controlling part in the law on sexual ethics, but they still have a legitimate part, both for believers and as one serious voice in public moral debate.',
      why: [
        'It finds three roles in the question and judges each separately.',
        'It uses precise church teaching and a real legal principle (Wolfenden).',
        'It turns a weakness (changing teaching) into a two-sided point.',
      ],
      cards: [
        ['quote', 'Genesis 2:24: “A man leaves his father and mother and is united to his wife…', '…and they become one flesh.”'],
        ['argument', 'Humanae Vitae (1968) on the marital act', 'It must remain open to life: unitive and procreative meanings cannot be separated.'],
        ['quote', 'Catechism 2357–2358 on homosexuality', 'Acts are “intrinsically disordered”; people must be treated with “respect, compassion, and sensitivity”.'],
        ['quote', 'Pope Francis (2013): “If someone is gay and he searches for the Lord and has good will…', '…who am I to judge?”'],
        ['argument', 'The Church of England in 2023', 'Approved prayers of blessing for same-sex couples, without changing its teaching on marriage.'],
        ['argument', 'Why religious premises should not determine law', 'In a plural society, many people do not share them.'],
        ['debate', 'The judgement on religion’s role', 'No controlling part in law, but a legitimate voice for believers and in public debate.'],
      ],
    },
    {
      id: 'private',
      deck: 'private or public?',
      question: 'Is sexual behaviour a private matter, or should it be governed by social norms and law?',
      asked: ['‘Sexual behaviour is a private matter and not the concern of society.’ Discuss.', 'Evaluate whether sexual ethics should be governed by law.'],
      line: 'Consensual adult sexual behaviour should be private as far as law is concerned (Mill’s harm principle), but sexual ethics is not wholly private, because sex affects others: partners who are deceived, children who are born, and the wider culture of consent.',
      moves: [
        {
          point: 'Mill’s harm principle: power may be used over someone against their will only to prevent harm to others. Consensual sex between adults harms no one else, so it is not the law’s business, as the Wolfenden Report (1957) concluded.',
          reply: 'Devlin: society is held together by shared morality, and may use the law to protect it, just as it protects itself against treason.',
          counter: 'Hart’s reply to Devlin: there is no evidence that tolerating private sexual behaviour dissolves society. Same-sex marriage in 2013 has not caused social collapse.',
        },
        {
          point: 'But sexual behaviour often affects others. Adultery breaks promises and harms partners and children; sex can produce children whose welfare society must protect; consent itself needs legal definition.',
          reply: 'These are reasons to regulate harm, deception and consent, not sexual behaviour as such. Mill would agree with all of them.',
          counter: 'Then the line is not between private and public behaviour, but between harmless and harmful behaviour. Social norms (not law) may still properly shape behaviour that harms only indirectly, such as unfaithfulness.',
        },
      ],
      judgement: 'Sexual behaviour between consenting adults should be private as far as the law is concerned, because the harm principle protects freedom and Devlin’s fears have not been borne out. But sexual ethics is not a purely private matter: where sex involves deception, broken promises or children, others are affected, and social norms properly take an interest.',
      traps: [
        'Treating “private” as meaning “not a moral issue”. Something can be morally wrong yet not the law’s business.',
        'Forgetting the counter-view. Devlin is the essential opponent.',
      ],
      hint: 'Use Mill and Devlin, then show where sexual behaviour does affect others.',
      model:
        'The case for sexual behaviour being a private matter rests on Mill’s harm principle: “the only purpose for which power can be rightfully exercised over any member of a civilised community, against his will, is to prevent harm to others”. Consensual sex between adults harms no one else, which is why the Wolfenden Report concluded that private morality is “not the law’s business”, leading to the partial decriminalisation of sex between men in 1967. Devlin replied that society is held together by shared morality and may use law to protect it, but Hart pointed out that there is no evidence tolerance dissolves society, and the legalisation of same-sex marriage in 2013 has borne Hart out. Yet calling sexual behaviour wholly private goes too far. Adultery breaks promises and can devastate partners and children; sex can create children whose welfare society must protect; and consent requires a public, legal definition. A defender of privacy will reply that these are cases of harm, which Mill himself would regulate. That is correct, but it shows that the real line is not between private and public behaviour, but between harmless and harmful behaviour. Sexual behaviour is therefore private as far as the law is concerned when it is consensual and harms no one, but sexual ethics as a whole is a proper concern of society wherever others are affected.',
      why: [
        'It quotes Mill exactly and connects him to real legal change.',
        'It gives Devlin a fair hearing and answers him with Hart and evidence.',
        'The judgement redraws the line the question assumes, which is the top-band move.',
      ],
      cards: [
        ['quote', 'Mill: “The only purpose for which power can be rightfully exercised over any member of a civilised community, against his will…', '…is to prevent harm to others.” (On Liberty, 1859)'],
        ['quote', 'The Wolfenden Report (1957) on private morality', 'It is “not the law’s business”.'],
        ['who', 'Who argued that society may use law to protect its shared morality?', 'Patrick Devlin, The Enforcement of Morals (1965).'],
        ['argument', 'Hart’s reply to Devlin', 'There is no evidence that tolerating private sexual behaviour dissolves society.'],
        ['argument', 'Two key UK law changes', 'Sexual Offences Act 1967 (partial decriminalisation); Marriage (Same Sex Couples) Act 2013.'],
        ['argument', 'Ways sexual behaviour affects others', 'Deception and broken promises, children, and the definition of consent.'],
        ['debate', 'The judgement: is sexual behaviour private?', 'Private in law when consensual and harmless; not wholly private as ethics.'],
      ],
    },
    {
      id: 'useful',
      deck: 'are the theories useful?',
      question: 'How useful are normative ethical theories in making decisions about sexual ethics?',
      asked: ['Evaluate the usefulness of normative ethical theories for sexual ethics.', '‘Situation ethics is the most useful approach to sexual ethics.’ Discuss.'],
      line: 'The theories are useful, but unevenly. Natural law gives clear answers that many now reject; situation ethics and utilitarianism adapt to real relationships but give little firm guidance; Kant is most useful because his principle of never using another merely as a means captures what is wrong in exploitation, deception and adultery.',
      moves: [
        {
          point: 'Natural law: the primary precept of reproduction makes sex’s natural purpose procreation within marriage, so contraception, premarital sex and homosexual acts are wrong. It is clear and consistent.',
          reply: 'Its premise is doubtful: sex has a unitive purpose too, and Bernard Hoose’s proportionalism or modern natural lawyers question whether every act must be open to life. Many find its conclusions about homosexuality unjust.',
          counter: 'Natural law’s supporters reply that the theory is not based on popularity. But its usefulness depends on its account of human nature being right, which is exactly what is disputed.',
        },
        {
          point: 'Situation ethics and utilitarianism judge sex by love or happiness, so committed same-sex relationships and some premarital relationships can be right. They respond to real relationships.',
          reply: 'They give little firm guidance: anyone in an affair can believe it is loving or makes people happy. Fletcher’s agape is easily confused with romantic love.',
          counter: 'Kant gives firmer guidance without natural law’s doubtful premise: never treat another merely as a means. This condemns deception, exploitation and adultery (breaking a promise), while allowing committed relationships of mutual respect.',
        },
      ],
      judgement: 'Normative theories are useful for sexual ethics, but no single one is enough. Natural law is clear but rests on a disputed view of sex’s purpose; situation ethics and utilitarianism are humane but easily rationalised. Kant’s formula of humanity is the most useful single principle, because it identifies what is wrong in the cases where sex genuinely harms.',
      traps: [
        'Applying the theories to “sex” in general. Apply each to a specific issue.',
        'Assuming Kant agrees with natural law. Kant himself was conservative, but his principle can support modern conclusions.',
      ],
      hint: 'Apply each theory to one specific issue, then judge which gives the most reliable guidance.',
      model:
        'The usefulness of normative theories for sexual ethics varies according to how clear and how plausible their guidance is. Natural law is the clearest: since the primary precept of reproduction gives sex the natural purpose of procreation, Humanae Vitae concludes that every marital act must remain open to life, ruling out contraception, premarital sex and homosexual acts. But its usefulness depends on its premise that procreation is sex’s defining purpose, which is exactly what is disputed, since sex also unites partners in love. Situation ethics and utilitarianism are more responsive to real relationships, so a committed same-sex relationship can be judged loving and productive of happiness. Their weakness is the reverse of natural law’s: they give little firm guidance, since anyone in an affair can persuade themselves that it is loving. Kant offers the most useful single principle. The formula of humanity, never treat another merely as a means, identifies precisely what is wrong in exploitation, deception and adultery, which breaks a promise freely made, while allowing any relationship of mutual respect and honest commitment. Kant himself drew conservative conclusions, but his principle does not require them. Normative theories are therefore useful, though unevenly, and Kant’s ethics is most useful because it explains the wrongs in sexual ethics without relying on a disputed account of what sex is for.',
      why: [
        'Each theory is applied to specific issues, not to sex in general.',
        'It sets up a clear criterion (clarity and plausibility) and judges by it.',
        'It anticipates the “Kant was conservative” objection.',
      ],
      cards: [
        ['argument', 'Natural law on sex', 'The primary precept of reproduction makes procreation within marriage sex’s natural purpose.'],
        ['argument', 'The main weakness of natural law here', 'It assumes procreation is sex’s defining purpose, ignoring the unitive purpose.'],
        ['argument', 'Situation ethics on same-sex relationships', 'Judged by agape: a committed, loving relationship can be right.'],
        ['argument', 'The weakness of situation ethics and utilitarianism here', 'Little firm guidance: an affair can be rationalised as loving or happy.'],
        ['argument', 'How the formula of humanity applies to sexual ethics', 'It condemns deception, exploitation and adultery while allowing relationships of mutual respect.'],
        ['argument', 'Kant’s own view of sex', 'Desire objectifies; only marriage, with mutual rights, makes sex consistent with dignity.'],
        ['debate', 'The judgement on the theories’ usefulness', 'Useful but uneven; Kant’s formula of humanity is the most useful single principle.'],
      ],
    },
  ],
  essayPlan: {
    question: '‘Sexual behaviour is a private matter and not the concern of society.’ Discuss.',
    thesis: 'Consensual adult sexual behaviour is private as far as law is concerned, but sexual ethics is not wholly private, because sex often affects others.',
    paragraphs: [
      'Mill’s harm principle and the Wolfenden Report; the 1967 and 2013 law changes.',
      'Devlin’s case for enforcing shared morality; Hart’s reply and the evidence.',
      'Where sex affects others: adultery, children, consent.',
      'Religious teaching: a voice for social norms, not a basis for law in a plural society.',
      'The theories: Kant’s formula of humanity explains where sexual behaviour wrongs others.',
    ],
    conclusion: 'The line is not between private and public behaviour but between harmless and harmful: the law should follow harm, while ethics concerns every way sex affects others.',
  },
}
