import type { Upgrade } from './types'

export const SITUATION_ETHICS: Upgrade = {
  exam: [
    { p: 'Situation ethics is a Year 12 topic on Paper 2 (Religion and Ethics). Each essay is worth 40 marks: 16 for knowledge (AO1) and 24 for evaluation (AO2). It is also applied to euthanasia, and compared with natural law, so learn to set Fletcher against Aquinas.' },
    {
      table: {
        head: ['The question asks…', 'What it is really testing'],
        rows: [
          ['“Situation ethics is a helpful method of moral decision-making.” Discuss.', 'Whether “do the most loving thing” actually tells you what to do, compared with rules'],
          ['Evaluate the view that right and wrong depend on how far agape is served.', 'Whether one principle can carry all of morality, and whether it collapses into utilitarianism'],
          ['“Situation ethics is not really a religious theory.” Discuss.', 'Fletcher’s positivism (agape taken on faith) against his secular-friendly pragmatism and personalism'],
          ['To what extent does situation ethics make morality subjective?', 'Fletcher’s rejection of absolute rules, tested on bias, self-interest and moral disagreement'],
        ],
      },
    },
    { tip: 'Learn two or three of Fletcher’s propositions and principles well enough to use them, not all ten as a list. Show them working on a case.' },
  ],
  quotes: [
    ['Fletcher: one intrinsic good', '“Only one ‘thing’ is intrinsically good; namely, love: nothing else at all.”', 'Fletcher, Situation Ethics (1966), first proposition'],
    ['Fletcher: love and justice', '“Love and justice are the same, for justice is love distributed, nothing else.”', 'Fletcher, Situation Ethics, third proposition'],
    ['Fletcher: the end and the means', '“Only the end justifies the means; nothing else.”', 'Fletcher, Situation Ethics, fifth proposition'],
    ['Fletcher: rules are advisers', 'The situationist uses the moral maxims of his community but “is prepared in any situation to compromise them or set them aside… if love seems better served by doing so.”', 'Fletcher, Situation Ethics'],
    ['Fletcher: relativism', 'Situation ethics “relativises the absolute”; it does not “absolutise the relative”.', 'Fletcher, Situation Ethics'],
    ['Jesus against legalism', '“The sabbath was made for man, and not man for the sabbath.”', 'Mark 2:27'],
    ['The greatest commandment', 'Love God, and “love thy neighbour as thyself”: on these “hang all the law and the prophets”.', 'Matthew 22:37–40'],
    ['Love as the highest virtue', '“And now abideth faith, hope, charity, these three; but the greatest of these is charity.”', '1 Corinthians 13:13'],
    ['A defender', 'Bishop John Robinson welcomed the “new morality” of love over law.', 'Robinson, Honest to God (1963)'],
    ['A critic', 'William Barclay argued that rules are needed because people are not wise or loving enough to judge every case afresh.', 'Barclay, Ethics in a Permissive Society (1971)'],
    ['Fletcher’s best-known case', 'Mrs Bergmeier, held in a Soviet camp, became pregnant by a guard so she would be released to rejoin her family.', 'Fletcher, Situation Ethics (“sacrificial adultery”)'],
  ],
  deep: [
    {
      id: 'method',
      deck: 'a helpful method?',
      question: 'Is situation ethics a helpful method of moral decision-making?',
      asked: ['‘Situation ethics provides a helpful method of moral decision-making.’ Discuss.', 'Evaluate situation ethics as a guide to moral decisions.'],
      line: 'Situation ethics is helpful in the rare, hard cases where rules collide or give cruel results, which is exactly where legalism fails. It is unhelpful for everyday decisions, because “do the most loving thing” does not say what that is, and people predict consequences badly.',
      moves: [
        {
          point: 'It is flexible and humane. Rules made for typical cases can produce cruelty in untypical ones; Fletcher’s method lets love override a rule when obeying it would harm people, as Jesus healed on the Sabbath (“the sabbath was made for man”).',
          reply: 'Flexibility makes it hard to use. “The most loving thing” is not obvious: in Fletcher’s case of Mrs Bergmeier, is adultery the loving act, or does it harm her marriage and the child? The method gives no procedure for answering.',
          counter: 'Fletcher does give a procedure: his four working principles (pragmatism, relativism, positivism, personalism) and his “agapeic calculus”, seeking the greatest neighbour welfare for the largest number. The difficulty is not the absence of a method but the difficulty of predicting outcomes, which every consequence-based theory shares.',
        },
        {
          point: 'It is not anarchic: the situationist keeps his community’s rules as “illuminators”, setting them aside only when love clearly requires it. So in normal cases it behaves like rule-based ethics.',
          reply: 'Barclay: people are not wise or loving enough to know when to break the rules; they will find “love” a convenient excuse for what they already want. Rules protect us from our own bias.',
          counter: 'This is a serious practical objection, but it is about users, not the theory. It suggests situation ethics works best combined with strong default rules, which is close to what Fletcher himself proposed.',
        },
      ],
      judgement: 'Situation ethics is helpful as a corrective: it explains why rules must sometimes give way, and keeps morality focused on persons. It is less helpful as a complete method, because its single principle needs predictions and judgement that ordinary people, under pressure and self-interest, do badly. Used alongside rules, it is valuable; used instead of them, it invites self-deception.',
      traps: [
        'Calling it “do whatever you like”: Fletcher keeps rules as guides, and agape is demanding.',
        'Describing the four principles and six propositions without applying them to a single case.',
      ],
      hint: 'Show where it helps (rules colliding) and where it struggles (predicting the loving outcome), with one case.',
      model:
        'Situation ethics is most helpful exactly where rule-based ethics fails: in the rare cases where obeying a good rule produces a cruel result. Fletcher’s claim that only love is intrinsically good lets a person set a rule aside when following it would harm the very people it exists to protect, just as Jesus insisted that “the sabbath was made for man”. Yet as a method for making decisions it is weaker than it looks, because “do the most loving thing” does not by itself identify the loving thing. In Fletcher’s own case of Mrs Bergmeier, who became pregnant by a camp guard to be released to her family, it is unclear whether love is better served by the reunion or harmed by the adultery and its effect on her marriage and child. Fletcher does offer guidance, the working principles and an “agapeic calculus” seeking the greatest welfare for the most neighbours, but this demands accurate predictions of outcomes, which people make badly, especially when, as Barclay warned, “love” conveniently matches what they already want. Situation ethics is therefore a helpful corrective to legalism, explaining why rules must sometimes yield, but an unhelpful method on its own, because it gives the hardest part of moral decision-making back to the judgement it was meant to guide.',
      why: [
        'It credits the theory precisely (where rules collide) before criticising it.',
        'It uses Fletcher’s own case to show the difficulty, rather than an invented one.',
        'The judgement distinguishes a corrective from a complete method.',
      ],
      cards: [
        ['argument', 'Where situation ethics is most helpful', 'In hard cases where following a good rule would produce a cruel result.'],
        ['argument', 'The main practical weakness of “do the most loving thing”', 'It does not say what the loving thing is, and outcomes are hard to predict.'],
        ['term', 'Agapeic calculus', 'Fletcher: seek the greatest amount of neighbour welfare for the largest number of neighbours.'],
        ['argument', 'How the situationist treats rules', 'As “illuminators”: kept as guides, set aside only when love is better served.'],
        ['who', 'Who argued people are not wise enough to judge every case without rules?', 'William Barclay, Ethics in a Permissive Society (1971).'],
        ['argument', 'Mrs Bergmeier’s case', 'She became pregnant by a camp guard to be released and rejoin her family (“sacrificial adultery”).'],
        ['debate', 'The judgement: is situation ethics a helpful method?', 'Helpful as a corrective to legalism; unhelpful as a complete method.'],
      ],
    },
    {
      id: 'agape-test',
      deck: 'judged by agape?',
      question: 'Can right and wrong be judged by how far agape is served in each situation?',
      asked: ['Evaluate the view that right and wrong depend on how far agape is best served.', '‘Love is the only norm.’ Discuss.'],
      line: 'Agape is a better single standard than any rule, because it explains why rules matter. But one principle cannot carry all of morality: either “agape” gets content from rules and justice, or it collapses into utilitarianism with a Christian name.',
      moves: [
        {
          point: 'Fletcher: love is the only intrinsically good thing, and every other rule is valuable only insofar as it serves love. This fits Jesus’ summary of the law (Matthew 22) and Paul (“the greatest of these is charity”).',
          reply: 'If agape means seeking “the greatest neighbour welfare for the largest number”, it is utilitarianism, and inherits utilitarianism’s problem: it could justify sacrificing an innocent person if enough others benefit.',
          counter: 'Fletcher’s personalism puts people first, and his third proposition (“love and justice are the same”) builds justice into love. A love that sacrificed the innocent would not be love of that neighbour.',
        },
        {
          point: 'Agape is demanding and impartial: it “wills the neighbour’s good whether we like him or not”, so it is not mere sentiment.',
          reply: 'Some acts seem wrong whatever love intends: torturing a child for any outcome, or breaking a solemn promise. If agape could ever approve these, it is not the measure of right and wrong; if it never could, there are absolute rules after all.',
          counter: 'Fletcher might accept that some rules are so reliably loving that they never in practice give way, but this concedes that the moral work is done by those rules, not by situational calculation.',
        },
      ],
      judgement: 'Agape is a powerful test of the purpose of rules, and the right answer to legalism. But it cannot be the only measure of right and wrong without either importing justice and near-absolute rules (and so ceasing to be the only norm) or becoming utilitarianism. The strongest view is that agape is the reason we have moral rules, not a replacement for them.',
      traps: [
        'Treating agape as a feeling. Fletcher means a will to the neighbour’s good.',
        'Missing the comparison with utilitarianism, which is the sharpest objection.',
      ],
      hint: 'Test the claim that agape is the only norm against a case where love and justice seem to pull apart.',
      model:
        'Fletcher’s claim that love is “the only norm” has real force as an account of why rules matter. Jesus summarised the whole law as love of God and neighbour, and Fletcher draws the natural conclusion that a rule binds only insofar as it serves love; this explains why we break a rule against lying to protect someone from a murderer. The difficulty is giving agape enough content to settle cases without turning it into something else. Fletcher’s method of seeking the greatest neighbour welfare for the largest number is utilitarian in shape, and so seems open to the same objection: if killing one innocent person saved five, the calculation appears to approve it. Fletcher’s answer is that “love and justice are the same”, since justice is love distributed, and a love that sacrificed one neighbour for others would fail to love that neighbour. But this reply shows that agape is no longer working alone; justice, and with it something very like a rule against sacrificing the innocent, is doing the decisive work. Agape is therefore the best explanation of why we have moral rules, but it cannot be the only measure of right and wrong, because whenever it gives the right answer in hard cases, it does so by borrowing the very principles it claimed to replace.',
      why: [
        'It credits Fletcher with the scriptural basis of his view.',
        'It presses the sharpest objection (collapse into utilitarianism) and states Fletcher’s best reply.',
        'Its judgement shows the reply concedes the point, a precise evaluative move.',
      ],
      cards: [
        ['quote', 'Fletcher’s first proposition: “Only one ‘thing’ is intrinsically good; namely…', '…love: nothing else at all.”'],
        ['quote', 'Fletcher’s third proposition: “Love and justice are the same, for justice is…', '…love distributed, nothing else.”'],
        ['argument', 'Why agape can look like utilitarianism', 'Fletcher seeks the greatest neighbour welfare for the largest number.'],
        ['argument', 'The sacrifice objection to agape as the only norm', 'If it maximises welfare, it might approve sacrificing an innocent person.'],
        ['argument', 'Fletcher’s reply to the sacrifice objection', 'Love and justice are the same; sacrificing a neighbour fails to love that neighbour.'],
        ['argument', 'Why that reply weakens the claim that love is the only norm', 'Justice, acting like a rule, does the decisive work.'],
        ['debate', 'The judgement on agape as the measure of right and wrong', 'It explains why we have rules, but cannot replace them.'],
      ],
    },
    {
      id: 'religious',
      deck: 'is it religious?',
      question: 'Is Fletcher’s agape really religious, or just wanting the best for the person involved?',
      asked: ['‘Situation ethics is not really a religious theory.’ Discuss.', 'Evaluate whether Fletcher’s situation ethics is a Christian ethic.'],
      line: 'Situation ethics is religious in its source (agape is accepted by faith, from Christ) but secular in its working: once accepted, its method needs no God. That makes it accessible, but also explains why it can drift into humanism, as Fletcher himself did.',
      moves: [
        {
          point: 'Fletcher’s positivism: Christian ethics “posits” agape as its starting point by faith; it is not proved by reason. Agape is the love God shows in Christ, and the theory rests on Jesus’ teaching and Paul.',
          reply: 'In practice, its other principles (pragmatism, relativism, personalism) and the agapeic calculus could be used by any humanist who wants the best for people. Nothing in the method requires belief in God.',
          counter: 'The content of agape is distinctive: unconditional, self-giving, extending to enemies. Ordinary benevolence does not ask that much. Christian love sets a higher bar than “wanting the best”.',
        },
        {
          point: 'Critics from within Christianity: Pope Pius XII criticised “situation ethics” in 1952, and many Christians hold that Scripture gives absolute commands (on adultery, for example) which Fletcher’s method allows to be set aside.',
          reply: 'Fletcher can reply that Jesus himself set aside rules for love (the Sabbath, the woman taken in adultery), so his method is more faithful to Jesus than legalism is.',
          counter: 'Jesus set rules aside for love, but did not tell the woman to keep committing adultery (“go, and sin no more”, John 8:11). The New Testament keeps commands that Fletcher’s method would relativise.',
        },
      ],
      judgement: 'Situation ethics is religious in its foundation and in the demanding quality of its love, but its method is secular, which is both its appeal and its weakness. It is better described as a Christian-inspired ethic than a distinctively Christian one: it takes from Christianity the priority of love, but not the commands that, for most Christians, give that love its shape. Fletcher’s later move to humanism suggests the theory never needed God to work.',
      traps: [
        'Forgetting positivism: it is the principle that makes the theory explicitly religious.',
        'Assuming “Christian” must mean “rule-based”. Fletcher’s strongest point is Jesus’ own attitude to rules.',
      ],
      hint: 'Separate where agape comes from (faith) from how it works (a method anyone could use).',
      model:
        'Situation ethics is religious in its foundation but secular in its operation, and the gap between the two is the heart of this debate. Fletcher is explicit that agape is accepted by faith: his principle of positivism says Christian ethics posits love as its starting point rather than proving it, and he grounds that love in Christ and in Jesus’ summary of the law. Yet once agape is accepted, nothing in the method requires God. Pragmatism, relativism, personalism and the calculation of neighbour welfare are tools any humanist could use, which is why critics say the theory reduces to “wanting the best for the people involved”. The defender’s best reply is that agape is more demanding than ordinary benevolence, extending unconditionally to enemies, and that Jesus himself set rules aside for love, healing on the Sabbath. But the New Testament does not treat every rule this way: Jesus forgives the woman taken in adultery yet tells her to “sin no more”, keeping the command that Fletcher’s method would make negotiable. Situation ethics is therefore a Christian-inspired ethic rather than a distinctively Christian one: it draws its central value from Christianity, but its method, like Fletcher himself in later life, does not need God to work.',
      why: [
        'It separates the foundation from the method, which is the key distinction.',
        'It uses scripture on both sides, not just as decoration.',
        'Its judgement makes a precise distinction (inspired by, not distinctive of) rather than a yes or no.',
      ],
      cards: [
        ['term', 'Positivism (Fletcher)', 'Agape is accepted (“posited”) by faith as the starting point, not proved by reason.'],
        ['term', 'Pragmatism (Fletcher)', 'A proposed course of action must work in practice to achieve love’s aim.'],
        ['term', 'Relativism (Fletcher)', 'Every decision is relative to love; no rule is absolute.'],
        ['term', 'Personalism (Fletcher)', 'People come first, not rules or things.'],
        ['argument', 'The case that situation ethics is not really religious', 'Once agape is accepted, its method needs no God; a humanist could use it.'],
        ['argument', 'The case that it is religious', 'Agape is accepted by faith, grounded in Christ, and more demanding than ordinary benevolence.'],
        ['quote', 'Jesus to the woman taken in adultery: “Go, and…', '…sin no more.” (John 8:11)'],
        ['debate', 'The judgement: is situation ethics religious?', 'Christian-inspired in its source, secular in its method.'],
      ],
    },
    {
      id: 'subjective',
      deck: 'subjective?',
      question: 'Does rejecting absolute rules make moral decisions individualistic and subjective?',
      asked: ['To what extent does situation ethics make moral decisions subjective?', '‘Without absolute rules, ethics becomes a matter of personal opinion.’ Discuss.'],
      line: 'Rejecting absolute rules makes decisions individual, but not subjective: agape is an objective standard, and a person can be wrong about what love requires. The real danger is not subjectivism but self-deception.',
      moves: [
        {
          point: 'Fletcher relativises the absolute but does not “absolutise the relative”: love is the fixed standard, and only the application varies. Two people disagreeing about what love requires can both be wrong.',
          reply: 'In practice, each person decides what love requires, so there is no way to settle disagreement. A standard no one can apply consistently is subjective in effect, whatever it is in theory.',
          counter: 'The same is true of every theory’s hard cases: natural lawyers disagree about double effect, utilitarians about consequences. Disagreement in application does not make a standard subjective.',
        },
        {
          point: 'Individual judgement respects moral maturity: adults should take responsibility for decisions, not hide behind rules (Robinson, Honest to God).',
          reply: 'Humans are biased judges in their own case. Milgram showed how easily ordinary people do harm when given a justification; “it was the loving thing” is a ready justification for affairs, lies and worse.',
          counter: 'This shows the need for checks, such as community, advice and default rules, which Fletcher accepts as “illuminators”. It is an argument for humility in using situation ethics, not for absolutism.',
        },
      ],
      judgement: 'Situation ethics is individualistic but not subjective in principle, because agape is a real standard by which decisions can be judged right or wrong. In practice, however, it hands that standard to individuals who are often biased, so its risk is self-serving judgement. The theory is defensible only if it keeps rules as strong defaults and treats breaking them as a rare, justified exception.',
      traps: [
        'Confusing relativism (Fletcher’s working principle) with moral relativism (no right answers). Fletcher is not a moral relativist.',
        'Forgetting that every theory faces disagreement in hard cases.',
      ],
      hint: 'Distinguish “individual” from “subjective”, then test whether bias makes the difference irrelevant in practice.',
      model:
        'Rejecting absolute rules makes moral decisions individual, but it does not make them subjective, and the difference matters. Fletcher’s relativism means only that no rule is absolute; love itself is fixed, so that, in his words, situation ethics “relativises the absolute” without making the relative absolute. Two people who disagree about whether a lie is loving cannot both be right, because there is a fact about which act serves the neighbour’s good. The stronger objection is practical: if each person decides what love requires, the standard may be objective in theory but subjective in use. Milgram’s experiments show how readily ordinary people accept justifications for doing harm, and “love required it” is an all-purpose justification for an affair or a convenient lie. Yet every theory faces disagreement in its hard cases, as natural lawyers’ disputes over double effect show, so disagreement alone cannot prove subjectivism. What the bias objection does show is that situation ethics needs strong default rules and the advice of others, the “illuminators” Fletcher himself retains. So situation ethics is not subjective in principle, but it is dangerous in practice unless departures from rules are treated as rare exceptions that must be justified, not as the normal way of deciding.',
      why: [
        'It draws a precise conceptual distinction (individual versus subjective).',
        'It uses evidence (Milgram) for the practical objection.',
        'The judgement separates principle from practice and states a condition.',
      ],
      cards: [
        ['quote', 'Fletcher: situation ethics “relativises the absolute”; it does not…', '…“absolutise the relative”.'],
        ['argument', 'Why situation ethics is not subjective in principle', 'Love is a fixed standard; people can be wrong about what it requires.'],
        ['argument', 'Why it may be subjective in practice', 'Each person decides what love requires, and people are biased in their own favour.'],
        ['argument', 'Reply to “people disagree about what love requires”', 'Every theory has disagreement in hard cases; that does not make the standard subjective.'],
        ['who', 'Which bishop’s 1963 book welcomed the “new morality”?', 'John Robinson, Honest to God.'],
        ['debate', 'The judgement: is situation ethics subjective?', 'Individual but not subjective in principle; risky in practice without strong default rules.'],
      ],
    },
  ],
  essayPlan: {
    question: '‘Situation ethics provides a helpful method of moral decision-making.’ Discuss.',
    thesis: 'Situation ethics is helpful as a corrective to rigid rules, but unhelpful as a complete method, because “the most loving thing” needs judgement and predictions that people make badly.',
    paragraphs: [
      'Strength: it keeps morality focused on persons and frees us from cruel results of rigid rules (the Sabbath; lying to the murderer).',
      'Weakness: “the most loving thing” is unclear (Mrs Bergmeier), and the agapeic calculus requires impossible predictions.',
      'Agape as the only norm: it either borrows justice and near-absolute rules or collapses into utilitarianism.',
      'Subjectivity: individual but not subjective in principle; Barclay and Milgram show the danger of self-serving judgement.',
      'Its religious basis: Christian-inspired, but its method needs no God.',
    ],
    conclusion: 'Situation ethics rightly insists that rules serve people, but the most helpful method combines its insight with strong default rules: love explains the rules, and only rarely overrides them.',
  },
}
