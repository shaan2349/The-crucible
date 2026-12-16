import type { Upgrade } from './types'

export const KANTIAN_ETHICS: Upgrade = {
  exam: [
    { p: 'Kantian ethics is a Year 12 topic on Paper 2 (Religion and Ethics). Each essay is worth 40 marks: 16 for knowledge (AO1) and 24 for evaluation (AO2). Kant is also applied to business ethics and sexual ethics, so the arguments you build here are reused.' },
    {
      table: {
        head: ['The question asks…', 'What it is really testing'],
        rows: [
          ['“Kantian ethics is a helpful method of moral decision-making.” Discuss.', 'Whether the categorical imperative actually decides cases, and whether its answers are acceptable'],
          ['Evaluate the view that right and wrong are judged by duty.', 'Whether acting from duty is what makes an act good, against consequences and character'],
          ['“Kantian ethics is too abstract to be useful.” Discuss.', 'Whether formal tests can guide real decisions, especially when duties conflict'],
          ['To what extent does Kant wrongly reject emotion in ethics?', 'The good will and moral worth, against care ethics, Williams and Schiller'],
        ],
      },
    },
    { tip: 'The murderer at the door is the case every examiner expects. Go beyond it: say what Kant actually said, then give the best Kantian reply (Korsgaard or the formula of humanity).' },
  ],
  quotes: [
    ['The good will', '“It is impossible to conceive anything at all in the world… which can be taken as good without qualification, except a good will.”', 'Kant, Groundwork of the Metaphysics of Morals (1785)'],
    ['Universal law', '“Act only on that maxim through which you can at the same time will that it should become a universal law.”', 'Kant, Groundwork'],
    ['Humanity as an end', '“Act in such a way that you always treat humanity, whether in your own person or in the person of any other, never simply as a means, but always at the same time as an end.”', 'Kant, Groundwork'],
    ['Reason and the moral law', '“Two things fill the mind with ever new and increasing admiration and awe…: the starry heavens above me and the moral law within me.”', 'Kant, Critique of Practical Reason (1788)'],
    ['The murderer at the door', 'Kant held it would be wrong to lie even to a murderer asking where your friend is hiding.', 'Kant, “On a Supposed Right to Lie from Philanthropy” (1797)'],
    ['One thought too many', 'A man who saves his drowning wife rather than a stranger, while thinking that “in situations of this kind it is permissible to save one’s wife”, has had “one thought too many”.', 'Bernard Williams, “Persons, Character and Morality”, in Moral Luck (1981)'],
    ['Conflicting duties', 'Duties are prima facie (binding unless outweighed): fidelity, reparation, gratitude, justice, beneficence, self-improvement, non-maleficence.', 'W. D. Ross, The Right and the Good (1930)'],
    ['A Kantian defence of lying to the murderer', 'Under the formula of humanity, deceiving someone who is himself using deceit for evil may be permitted.', 'Christine Korsgaard, “The Right to Lie” (1986)'],
    ['Duty misused', 'At his trial, Adolf Eichmann claimed he had lived by Kant’s moral precepts and his definition of duty.', 'Arendt, Eichmann in Jerusalem (1963)'],
    ['An ethic of care', 'Morality begins in relationships of care, not in impartial rules.', 'Nel Noddings, Caring (1984); Carol Gilligan, In a Different Voice (1982)'],
  ],
  deep: [
    {
      id: 'method',
      deck: 'a helpful method?',
      question: 'Is Kantian ethics a helpful method of moral decision-making?',
      asked: ['‘Kantian ethics provides a helpful method of moral decision-making.’ Discuss.', 'Evaluate Kant’s categorical imperative as a guide to action.'],
      line: 'The categorical imperative gives clear, impartial tests that rule out the worst wrongs (using people, making exceptions for yourself). It struggles when duties conflict and when the test depends on how the maxim is described, which is where most hard decisions lie.',
      moves: [
        {
          point: 'It gives a clear test any rational person can apply: can I will my maxim as a universal law? Lying promises fail, because if everyone made them, promising would collapse. And it treats everyone equally: no exceptions for myself.',
          reply: 'Maxims can be described so narrowly that almost anything passes: “I will lie when I am a red-haired student hiding a friend on a Tuesday” can be universalised without contradiction. The test depends on how you describe the act.',
          counter: 'Kant’s second formulation fixes this: whatever the description, I must not treat people merely as means. The formula of humanity is harder to manipulate, and many Kantians treat it as the real heart of the theory.',
        },
        {
          point: 'It protects human dignity absolutely: people may never be used merely as means, so it forbids sacrificing the innocent for the greater good, which utilitarianism may allow.',
          reply: 'It cannot handle conflicting duties: if I have promised to meet a friend but find a stranger in danger, the categorical imperative tells me both duties are binding without saying which wins.',
          counter: 'Ross’s prima facie duties are the best Kantian-style repair: duties bind unless outweighed by a stronger duty in the situation. This keeps duty central but admits judgement, so the method helps, but cannot replace practical wisdom.',
        },
      ],
      judgement: 'Kantian ethics is a helpful method for ruling things out: it reliably condemns deception, exploitation and special pleading, and protects dignity better than any rival. It is less helpful for choosing between duties, where it needs supplementing with judgement (Ross). It is the best available test of what we must never do, but not a complete procedure for what we should do.',
      traps: [
        'Explaining the formulations without testing them on a case.',
        'Using only universalisability. The formula of humanity is Kant’s strongest answer to most objections.',
      ],
      hint: 'Test the universal law formula on a case, then show what the formula of humanity adds.',
      model:
        'Kantian ethics is most helpful as a test of what we must never do. Its first formulation exposes self-serving exceptions: a lying promise cannot be willed as a universal law, because if everyone made such promises, no one would believe a promise and the maxim would defeat itself. The formula of humanity adds a protection no consequentialist theory can guarantee, since it forbids using any person merely as a means, however much good might follow. Yet as a method for deciding what to do, it has two serious weaknesses. The universal law test depends on how the maxim is described: “lie to save a friend from a murderer when you are the only one who knows where he is” can be universalised without contradiction, so the test seems to permit whatever is described narrowly enough. And when duties conflict, such as keeping a promise against helping a stranger in danger, the categorical imperative declares both binding but does not rank them. Ross’s prima facie duties repair this by letting one duty outweigh another in the situation, but at the cost of reintroducing the judgement Kant hoped reason alone would supply. Kantian ethics is therefore an indispensable test of what is forbidden, but not a complete method for choosing what to do, which still needs practical wisdom.',
      why: [
        'It shows the test working on a case before criticising it.',
        'It uses both formulations, and explains why the second matters.',
        'It reaches a precise judgement (a test of the forbidden, not a complete method).',
      ],
      cards: [
        ['argument', 'Why a lying promise fails the universal law test', 'If everyone made lying promises, no one would trust promises, so the maxim defeats itself.'],
        ['argument', 'The “narrow maxim” objection', 'Describing a maxim very specifically lets almost anything pass the universal law test.'],
        ['argument', 'Why the formula of humanity answers the narrow maxim objection', 'However the act is described, it must not use a person merely as a means.'],
        ['argument', 'The conflicting duties objection', 'Kant declares both duties binding but does not say which wins.'],
        ['who', 'Who proposed prima facie duties to resolve conflicts?', 'W. D. Ross, The Right and the Good (1930).'],
        ['term', 'Prima facie duty', 'A duty that binds unless outweighed by a stronger duty in the situation.'],
        ['debate', 'The judgement: is Kantian ethics a helpful method?', 'A reliable test of what is forbidden, not a complete method for choosing.'],
      ],
    },
    {
      id: 'duty-test',
      deck: 'judged by duty?',
      question: 'Can right and wrong be judged by how far duty is served?',
      asked: ['Evaluate the view that right and wrong are determined by duty.', '‘Acting from duty is what makes an action morally good.’ Discuss.'],
      line: 'Kant is right that moral worth depends on why we act, not just on what happens. But duty alone is too thin a measure: duty can be misused (Eichmann), and acting from duty without love seems less good, not more.',
      moves: [
        {
          point: 'The shopkeeper who gives correct change only because honesty is good for business does the right thing, but not from duty, so his act has no moral worth. Moral worth depends on the will, which is the only thing good without qualification.',
          reply: 'Duty can be filled with anything. Eichmann claimed at his trial to have lived by Kant’s concept of duty. If “duty” can justify obeying orders to organise genocide, it cannot be the measure of right and wrong.',
          counter: 'Eichmann misunderstood Kant: for Kant, duty is set by one’s own reason through the categorical imperative, not by a leader’s commands, and using Jews merely as means fails the formula of humanity at once. The case shows the danger of “duty” cut off from the categorical imperative, not a flaw in Kant.',
        },
        {
          point: 'Judging by duty makes morality independent of luck: if I act from duty and the outcome is bad through no fault of mine, I am not to blame. This is fairer than judging by consequences.',
          reply: 'Outcomes do matter morally. A Kantian who refuses to lie and so leads a murderer to his victim has done something terrible, however pure the will.',
          counter: 'Kant would say the murderer, not the truth-teller, is responsible for the murder. But most people find this unconvincing: we are responsible for foreseeable results of our choices.',
        },
      ],
      judgement: 'Duty is the right measure of moral worth (whether a person is good in acting), and Kant is right that good outcomes from bad motives are not praiseworthy. But duty is not a sufficient measure of whether an act is right, because it needs the categorical imperative to give it content and because outcomes still matter. Right and wrong are best judged by duty and consequences together.',
      traps: [
        'Confusing acting in accordance with duty with acting from duty: the shopkeeper does the first.',
        'Using Eichmann as if he refuted Kant, without the obvious Kantian reply.',
      ],
      hint: 'Separate “what makes a person good in acting” from “what makes an act right”.',
      model:
        'Kant is right that moral worth depends on the will rather than on outcomes. The shopkeeper who gives correct change only because honesty keeps customers acts in accordance with duty but not from it, and we rightly do not praise him; his will, not the result, is what lacks goodness. This makes moral praise fair, since it no longer depends on luck. But duty is a weaker measure of whether an action is right. Adolf Eichmann claimed at his trial that he had lived by Kant’s concept of duty, which shows how easily “duty” can be filled with any content. The Kantian reply is strong: for Kant, duty is given by one’s own reason through the categorical imperative, not by a superior’s orders, and treating people merely as means to the state’s goals fails the formula of humanity immediately. Yet even correctly understood, duty seems to ignore outcomes that matter. A Kantian who refuses to lie to a murderer, and so leads him to his victim, has a pure will but has made a terrible choice, and Kant’s claim that the murderer alone bears responsibility is hard to accept. Duty is therefore the right measure of moral worth but not of right action: an act can be done from duty and still be wrong.',
      why: [
        'It draws Kant’s own distinction (in accordance with duty versus from duty) and uses it.',
        'It gives the Eichmann objection and the Kantian reply, then a further objection.',
        'The judgement separates moral worth from rightness, a precise move.',
      ],
      cards: [
        ['argument', 'The shopkeeper example shows…', 'Acting in accordance with duty (for profit) lacks moral worth; only acting from duty has it.'],
        ['quote', 'Kant: nothing can be taken as good without qualification “except…', '…a good will.” (Groundwork, 1785)'],
        ['argument', 'Why judging by duty makes morality independent of luck', 'Moral worth depends on the will, not on outcomes the agent cannot control.'],
        ['argument', 'How Eichmann is used against Kant', 'He claimed to have lived by Kant’s concept of duty.'],
        ['argument', 'The Kantian reply to the Eichmann objection', 'Duty comes from one’s own reason, not orders; using people merely as means fails the categorical imperative.'],
        ['argument', 'Kant’s view of who is responsible if telling the truth leads a murderer to his victim', 'The murderer, not the truth-teller.'],
        ['debate', 'The judgement: is right and wrong judged by duty?', 'Duty measures moral worth, but not on its own whether an act is right.'],
      ],
    },
    {
      id: 'abstract',
      deck: 'too abstract?',
      question: 'Is Kantian ethics too abstract to apply to practical moral decisions?',
      asked: ['‘Kantian ethics is too abstract to be of use in practical moral decisions.’ Discuss.', 'To what extent can Kantian ethics be applied to real moral dilemmas?'],
      line: 'Kant’s formulations are abstract, but the formula of humanity applies directly to many real questions (consent in medicine, exploitation in business). The theory is abstract mainly where it is rigid: lying to the murderer and conflicts of duty.',
      moves: [
        {
          point: 'The formula of humanity has concrete uses: it underlies informed consent in medicine, bans on exploiting workers, and the idea of human rights. Few theories have shaped practice so much.',
          reply: 'Its verdicts in real cases can be absurd: Kant insisted it is wrong to lie even to a murderer at the door. A theory that cannot permit a lie to save a life is detached from real moral life.',
          counter: 'Korsgaard argues the formula of humanity permits deceiving someone who is himself using deceit for an evil purpose. The rigid verdict comes from Kant’s own application, not necessarily from his theory.',
        },
        {
          point: 'Universalisability is a practical question we already use: “what if everyone did that?” is how people reason about littering, queue-jumping and tax avoidance.',
          reply: 'Real decisions involve particular relationships and circumstances that the test strips away: a mother deciding between her child’s needs and a promise to a colleague gets no guidance from a test of universal law.',
          counter: 'This is the conflicting-duties problem again. Ross’s prima facie duties, or practical judgement, must fill the gap; Kant gives the framework but not the final decision.',
        },
      ],
      judgement: 'Kantian ethics is not too abstract to apply: the formula of humanity and the universalisability test are used every day, in medicine, law and ordinary reasoning. It is too abstract to decide between competing duties, and too rigid in Kant’s own verdicts on lying. Its practical value is as a set of firm limits, with judgement needed inside them.',
      traps: [
        'Assuming “abstract” means “useless”. Show real applications first.',
        'Stopping at the murderer at the door without a Kantian reply.',
      ],
      hint: 'Give one real area where Kant applies well, then one where he does not, and explain the difference.',
      model:
        'Kantian ethics is abstract in form, but far from useless in practice. The formula of humanity, never treating a person merely as a means, lies behind the medical requirement of informed consent and the rejection of exploitative labour, and the question “what if everyone did that?” is how ordinary people reason about queue-jumping or tax avoidance. Where the theory does seem detached from real life is in Kant’s own verdict that it is wrong to lie even to a murderer asking where your friend is hiding. But this rigidity may belong to Kant’s application rather than to his theory: Korsgaard argues that the formula of humanity permits deceiving someone who is himself using deceit to do evil, since such a person has forfeited the claim to be treated as a partner in honest dealing. The more serious practical difficulty is conflict between duties. A nurse who has promised confidentiality but learns that a patient intends to harm someone faces two Kantian duties and no rule for ranking them, so the decision rests on judgement, as Ross admits. Kantian ethics is therefore practical as a source of firm limits, but abstract exactly where real dilemmas are hardest: inside those limits, it needs a judgement it cannot itself supply.',
      why: [
        'It gives concrete applications before criticising.',
        'It offers the best Kantian reply to the obvious case (Korsgaard).',
        'It pinpoints where the abstraction actually bites (conflicting duties) with a new example.',
      ],
      cards: [
        ['argument', 'Two real applications of the formula of humanity', 'Informed consent in medicine; bans on exploiting workers.'],
        ['argument', 'The everyday form of the universalisability test', '“What if everyone did that?”'],
        ['text', 'Kant’s essay defending truth-telling to a murderer (and year)', '“On a Supposed Right to Lie from Philanthropy” (1797).'],
        ['who', 'Who argued Kant’s formula of humanity may permit lying to the murderer?', 'Christine Korsgaard, “The Right to Lie” (1986).'],
        ['argument', 'Korsgaard’s reasoning', 'Someone using deceit for evil has forfeited the right to be dealt with honestly.'],
        ['debate', 'The judgement: is Kantian ethics too abstract?', 'Practical as a set of firm limits; abstract when duties conflict.'],
      ],
    },
    {
      id: 'emotion',
      deck: 'reason over love?',
      question: 'Does Kant rely so much on reason that he wrongly rejects sympathy, empathy and love?',
      asked: ['To what extent does Kant wrongly ignore emotion in ethics?', '‘Kant relies too heavily on reason.’ Discuss.'],
      line: 'Kant does not reject emotion; he denies it can be the source of moral worth, because feelings are unreliable and partial. That is right as a safeguard, but wrong as a picture of the best moral life, in which duty and love work together.',
      moves: [
        {
          point: 'Kant’s reason: feelings are unreliable and partial. Sympathy fades, varies by temperament and favours people we like. Only a will acting from duty treats everyone fairly and does right even when it feels nothing.',
          reply: 'Kant says the person who helps from sympathy has no “true moral worth”, while the cold person who helps from duty does. Most people think the warm helper is better, not worse.',
          counter: 'Kant’s point is narrower than it sounds: he praises the cold helper only to isolate what is distinctively moral. Sympathy is good; it just is not what makes an act moral. In his later work he encourages cultivating sympathetic feelings as aids to duty.',
        },
        {
          point: 'Williams: a man who saves his drowning wife rather than a stranger, while thinking “it is permissible for me to save her”, has had “one thought too many”. Love should be reason enough.',
          reply: 'Care ethicists (Gilligan, Noddings) go further: morality begins in relationships, and Kant’s impartial rules misdescribe moral life, especially as experienced by women and carers.',
          counter: 'But partial love without impartial limits has its own dangers: nepotism, tribalism and cruelty to outsiders. Kant’s insistence on impartial duty is the check that love needs.',
        },
      ],
      judgement: 'Kant is right that emotion cannot be the foundation of morality, since it is partial and unreliable. He is wrong if he implies that acting from love has less moral value than acting from duty. The best view is that duty sets the limits within which love should act, which takes Kant’s insight further than he did, but keeps it.',
      traps: [
        'Saying Kant ignored emotion entirely. He discussed it, and argued about its moral role.',
        'Missing the strongest point for Kant: emotion is partial, and partiality can be unjust.',
      ],
      hint: 'Explain why Kant distrusted feelings, then test it with Williams’ drowning wife case.',
      model:
        'Kant does not reject emotion so much as deny it can be the source of moral worth, and his reason is a good one: feelings are partial and unreliable. Sympathy fades when we are tired, varies with temperament and favours those we like, so a morality built on it would leave the unlovable unhelped. Only a will acting from duty, which Kant calls the one thing good without qualification, treats everyone fairly. Yet Kant pushes this too far when he says a person who helps from sympathy lacks “true moral worth”. Williams’ case of the man who saves his drowning wife rather than a stranger, while reasoning that it is permissible to do so, shows the problem: he has had “one thought too many”, because love for his wife should be reason enough. Care ethicists such as Noddings go further, arguing that morality begins in relationships of care. But partial love without impartial limits produces nepotism and cruelty to outsiders, which is exactly what Kant’s duty prevents. The best view is that Kant is right to make duty the limit on what love may do, and wrong to make it the only source of moral value; the best moral life is one where duty sets the boundaries and love does most of the work within them.',
      why: [
        'It explains Kant’s reasons before criticising, rather than caricaturing him.',
        'Williams’ case is used precisely, with the exact phrase.',
        'The judgement keeps what is right in Kant while correcting what is wrong.',
      ],
      cards: [
        ['argument', 'Why Kant distrusted feelings as the basis of morality', 'They are partial, unreliable and depend on temperament.'],
        ['argument', 'Kant’s claim about the sympathetic helper', 'Helping from inclination alone has no “true moral worth”.'],
        ['quote', 'Williams: thinking “it is permissible to save my wife” is…', '…“one thought too many”. (Moral Luck, 1981)'],
        ['who', 'Two care ethicists who criticise impartial rule-based ethics', 'Carol Gilligan (In a Different Voice, 1982) and Nel Noddings (Caring, 1984).'],
        ['argument', 'The danger of love without impartial limits', 'Nepotism, tribalism and cruelty to outsiders.'],
        ['debate', 'The judgement on Kant and emotion', 'Duty sets the limits; love should do most of the work within them.'],
      ],
    },
  ],
  essayPlan: {
    question: '‘Kantian ethics provides a helpful method of moral decision-making.’ Discuss.',
    thesis: 'Kantian ethics is a reliable test of what we must never do, but not a complete method for deciding what to do, because it cannot rank conflicting duties and undervalues outcomes and love.',
    paragraphs: [
      'Strength: universalisability exposes self-serving exceptions; the formula of humanity protects dignity absolutely.',
      'Weakness: the narrow-maxim problem, answered by the formula of humanity.',
      'Weakness: conflicting duties and the murderer at the door; Korsgaard and Ross as repairs.',
      'Duty as the measure: right for moral worth, not sufficient for right action (Eichmann and the Kantian reply).',
      'Emotion: Kant right that feelings are partial, wrong to deny moral value to love (Williams).',
    ],
    conclusion: 'Kant gives morality its firmest limits; within them, practical judgement and love must do the work his method leaves undone.',
  },
}
