import type { Upgrade } from './types'

export const META_ETHICS: Upgrade = {
  exam: [
    { p: 'Meta-ethical theories is a Year 13 topic on Paper 2 (Religion and Ethics). Each essay is worth 40 marks: 16 for knowledge (AO1) and 24 for evaluation (AO2). It asks what moral language means, not what is right: the named theories are naturalism, intuitionism and emotivism.' },
    {
      table: {
        head: ['The question asks…', 'What it is really testing'],
        rows: [
          ['‘The word “good” is the most important ethical question.’ Discuss.', 'Whether defining “good” matters, or whether ethics can proceed without a definition'],
          ['‘Ethical terms are objective facts.’ Discuss.', 'Naturalism against emotivism, with intuitionism between them'],
          ['Evaluate whether ethical statements are meaningless.', 'Ayer’s verification principle, and whether it defeats itself'],
          ['‘People know what is right and wrong by intuition.’ Discuss.', 'Moore and Prichard against the problem of disagreement'],
        ],
      },
    },
    { tip: 'Meta-ethics rewards precision. Know exactly what the naturalistic fallacy, the open question argument and the verification principle say, and say it in one sentence.' },
  ],
  quotes: [
    ['Moore: good is indefinable', '“If I am asked ‘What is good?’ my answer is that good is good, and that is the end of the matter.”', 'G.E. Moore, Principia Ethica (1903)'],
    ['Moore: the naturalistic fallacy', 'Defining “good” as any natural property (such as pleasure) is a fallacy.', 'Moore, Principia Ethica (1903)'],
    ['The open question argument', 'For any natural property X, “Is X good?” remains an open question, so “good” cannot mean X.', 'Moore, Principia Ethica (1903)'],
    ['Hume: is and ought', 'Writers move from “is” to “ought” without explaining how one follows from the other.', 'David Hume, A Treatise of Human Nature (1739–40)'],
    ['Bradley: naturalism in society', 'Morality is found in “my station and its duties”: the role a person has in their society.', 'F.H. Bradley, Ethical Studies (1876)'],
    ['Prichard: obligation is immediate', 'The sense of obligation is “absolutely underivative or immediate”; we see what we ought to do directly.', 'H.A. Prichard, “Does Moral Philosophy Rest on a Mistake?” (1912)'],
    ['Ayer: ethical statements are not factual', 'Moral judgements express feeling and have no factual meaning; they are neither true nor false.', 'A.J. Ayer, Language, Truth and Logic (1936)'],
    ['The verification principle', 'A statement is meaningful only if it is true by definition or can be checked by experience.', 'Ayer, Language, Truth and Logic (1936)'],
    ['Stevenson: persuasion', 'Moral statements express attitudes and aim to influence the attitudes of others.', 'C.L. Stevenson, Ethics and Language (1944)'],
    ['Mackie: queerness', 'Objective moral values would be “entities or qualities or relations of a very strange sort”, unlike anything else in the universe.', 'J.L. Mackie, Ethics: Inventing Right and Wrong (1977)'],
    ['Ross: prima facie duties', 'We know basic duties (fidelity, non-maleficence, justice…) by intuition, and weigh them when they conflict.', 'W.D. Ross, The Right and the Good (1930)'],
  ],
  deep: [
    {
      id: 'defining',
      deck: 'defining “good”',
      question: 'Is the meaning of the word “good” the most important ethical question?',
      asked: ['‘The meaning of the word “good” is the defining question in ethics.’ Discuss.', 'Evaluate whether ethics depends on defining “good”.'],
      line: 'The meaning of “good” is foundational, since every normative theory assumes an answer to it. But it is not the most important question in practice: people can agree that cruelty is wrong without agreeing what “wrong” means, and ethics makes progress on cases without settling definitions.',
      moves: [
        {
          point: 'Every normative theory rests on a meta-ethical assumption. Utilitarianism assumes good means (or is) happiness; natural law assumes good is fulfilling our God-given nature. If “good” means nothing, as Ayer claims, every theory collapses.',
          reply: 'Moore himself said good is indefinable, yet he still wrote about what things are good. The definition may be impossible without ethics being impossible.',
          counter: 'Moore did answer the question: “good” is a simple, non-natural property known by intuition. Even saying it is indefinable is a meta-ethical answer, so the question cannot be avoided.',
        },
        {
          point: 'In practice, moral agreement and disagreement happen at the level of cases. A naturalist, intuitionist and emotivist can all condemn torturing children for fun; definitions rarely decide real moral questions.',
          reply: 'Meta-ethics decides whether moral disagreement can be resolved. If emotivism is true, arguments about abortion are clashes of feeling, and no one is mistaken.',
          counter: 'Even Ayer allowed that moral disputes often turn on facts, which can be argued about. So practical ethics survives whichever meta-ethical theory wins.',
        },
      ],
      judgement: 'The meaning of “good” is the most fundamental ethical question, because every theory assumes an answer to it and some answers (Ayer’s) would undermine ethics entirely. But it is not the most important in practice, since moral progress happens through cases and facts, and survives all three meta-ethical theories.',
      traps: [
        'Writing about normative theories at length. Use them only to show they assume a meta-ethical answer.',
        'Missing the difference between “fundamental” and “important”, which is the best route to a nuanced judgement.',
      ],
      hint: 'Separate “fundamental” (every theory depends on it) from “important” (it decides real moral questions).',
      model:
        'Whether the meaning of “good” is the most important ethical question depends on whether “important” means fundamental or decisive. It is certainly fundamental. Every normative theory assumes an answer: utilitarianism treats good as happiness, natural law as fulfilling our God-given nature, and if Ayer is right that moral statements merely express feeling, every such theory loses its claim to truth. Even Moore, who argued that “good is good, and that is the end of the matter”, was giving a meta-ethical answer: that good is a simple, non-natural property known by intuition. So the question cannot be avoided. But it is far less decisive in practice. A naturalist, an intuitionist and an emotivist will all condemn torturing children for fun, and real moral disagreements, about euthanasia or business practice, usually turn on facts and on how principles apply rather than on what “good” means. The defender of meta-ethics can reply that the definition decides whether disagreement is resolvable at all, since for an emotivist no one in a moral dispute is mistaken. Yet Ayer himself held that most moral arguments are about facts, which can be settled. The meaning of “good” is therefore the most fundamental ethical question, but not the most important one, because practical moral reasoning survives whichever answer turns out to be true.',
      why: [
        'It finds the ambiguity in “important” and uses it to structure the answer.',
        'Each meta-ethical theory is used as evidence, not just described.',
        'It uses Ayer’s own view about facts to answer the strongest objection.',
      ],
      cards: [
        ['term', 'Meta-ethics', 'The study of the meaning and status of moral language: what “good” means and whether moral claims can be true.'],
        ['quote', 'Moore: “If I am asked ‘What is good?’ my answer is that good is good…', '…and that is the end of the matter.” (Principia Ethica, 1903)'],
        ['argument', 'Why every normative theory depends on meta-ethics', 'Each assumes what “good” means or is (happiness, fulfilling our nature…).'],
        ['argument', 'Why practical ethics survives meta-ethics', 'Theories agree on clear cases, and most disputes turn on facts.'],
        ['argument', 'What emotivism implies about moral disagreement', 'It is a clash of attitudes; no one is factually mistaken.'],
        ['debate', 'The judgement: is “good” the most important question?', 'The most fundamental, but not the most important in practice.'],
      ],
    },
    {
      id: 'status',
      deck: 'facts, feelings or nothing?',
      question: 'Are ethical terms objective facts, expressions of the speaker’s mind, or meaningless?',
      asked: ['‘Ethical statements are objective facts.’ Discuss.', 'Evaluate the claim that ethical statements are meaningless.'],
      line: 'Ethical statements are not simply natural facts (Moore’s open question argument defeats that), and Ayer’s claim that they are meaningless rests on a principle that fails its own test. Emotivism’s insight, that moral language expresses attitudes, is real, but it cannot explain moral reasoning, so the case for some form of objectivity remains open.',
      moves: [
        {
          point: 'Naturalism: moral terms refer to natural facts that can be discovered, such as what promotes well-being, or (Bradley) the duties of a person’s station in society. This makes ethics as objective as science.',
          reply: 'Moore’s open question argument: for any natural property, “Is it good?” is still an open question, so “good” cannot mean that property. Hume also warned against moving from “is” to “ought”.',
          counter: 'The open question argument may prove too much: “Is water H2O?” was once an open question, but water still is H2O. Two terms can refer to the same thing without meaning the same.',
        },
        {
          point: 'Emotivism (Ayer): ethical statements fail the verification principle; they are neither true by definition nor checkable by experience, so they are not factual. “Stealing is wrong” expresses disapproval, like saying “Stealing!” in a horrified tone.',
          reply: 'The verification principle is itself neither true by definition nor checkable by experience, so by its own standard it is meaningless.',
          counter: 'Ayer later treated the principle as a recommendation for how to use “meaningful”, not as a factual claim. But then emotivism rests on a stipulation that its opponents need not accept.',
        },
        {
          point: 'Intuitionism (Moore, Prichard, Ross): good is a real, objective property, but a non-natural one known by intuition.',
          reply: 'Mackie’s argument from queerness: such properties would be strange entities, unlike anything else, known by a strange faculty.',
          counter: 'Mathematical and logical truths are also objective and not known by the senses, so non-natural knowledge is not as strange as Mackie suggests.',
        },
      ],
      judgement: 'Naturalism is weakened by Moore and Hume, and Ayer’s claim that ethical statements are meaningless is self-defeating. Emotivism is right that moral language expresses attitudes, but it cannot explain why we reason, argue and change our minds about morality. Ethical statements are best seen as more than feelings: the strongest view is that some form of objectivity is defensible, though it has not been proved.',
      traps: [
        'Calling emotivism “subjectivism”. Ayer says moral statements express feelings, not that they report them.',
        'Stating the verification principle loosely. Learn the two ways a statement can be meaningful.',
      ],
      hint: 'Test each theory against one strong objection: open question (naturalism), self-defeat (emotivism), queerness (intuitionism).',
      model:
        'The claim that ethical statements are meaningless comes from Ayer’s verification principle, which holds that a statement is meaningful only if it is true by definition or can be checked by experience. “Stealing is wrong” is neither, so Ayer concluded that it states no fact but expresses disapproval, as if one said “Stealing!” in a horrified tone. The difficulty is that the verification principle fails its own test: it is neither true by definition nor checkable by experience, so by its own standard it is meaningless. Ayer later treated it as a recommendation about how to use the word “meaningful”, but a recommendation gives opponents no reason to accept it. Emotivism’s positive insight, that moral language expresses and influences attitudes, as Stevenson stressed, is genuine, but it cannot explain moral reasoning: we argue about ethics, find arguments persuasive and change our minds, which would be strange if we were only expressing feelings. Naturalism offers objectivity, but Moore’s open question argument shows that “Is pleasure good?” is never answered by definition. Ethical statements are therefore not meaningless, since the argument for that conclusion defeats itself, and while it remains unproved that they state objective facts, the way we reason about morality is better explained if they do.',
      why: [
        'It states the verification principle precisely before attacking it.',
        'It anticipates Ayer’s later defence and shows why it does not help.',
        'The judgement is careful: it rejects “meaningless” without overclaiming objectivity.',
      ],
      cards: [
        ['term', 'Cognitivism', 'The view that moral statements express beliefs that can be true or false.'],
        ['term', 'Non-cognitivism', 'The view that moral statements do not express truth-apt beliefs (e.g. they express feelings).'],
        ['term', 'Naturalistic fallacy', 'Moore: defining “good” as a natural property such as pleasure.'],
        ['argument', 'The open question argument', 'For any natural property X, “Is X good?” is still open, so “good” does not mean X.'],
        ['argument', 'The reply to the open question argument', '“Is water H2O?” was open once, yet water is H2O: terms can refer to the same thing without meaning the same.'],
        ['term', 'Verification principle', 'Meaningful statements are true by definition or checkable by experience.'],
        ['argument', 'Why the verification principle defeats itself', 'It is neither true by definition nor checkable by experience.'],
        ['who', 'Who gave the argument from queerness (1977)?', 'J.L. Mackie.'],
        ['debate', 'The judgement on the status of ethical statements', 'Not meaningless (Ayer’s argument fails); objectivity defensible but unproved.'],
      ],
    },
    {
      id: 'intuition',
      deck: 'knowing by intuition',
      question: 'Do people just know what is right and wrong, by intuition?',
      asked: ['‘People know what is right and wrong by intuition.’ Discuss.', 'Evaluate intuitionism as an account of moral knowledge.'],
      line: 'Intuitionism explains something real: some moral truths (gratuitous cruelty is wrong) seem known directly, not by argument. But widespread moral disagreement shows that intuition alone cannot settle hard cases, so intuition is a starting point for moral knowledge, not the whole of it.',
      moves: [
        {
          point: 'Moore: good is a simple, non-natural property, recognised directly as we recognise yellow. Prichard: the sense of obligation is “absolutely underivative or immediate”. We do not argue our way to knowing torture for fun is wrong.',
          reply: 'Intuitions differ between people and cultures: past societies “intuited” that slavery was acceptable. If intuition were reliable, there would be no such disagreement.',
          counter: 'Ross: we may know our basic prima facie duties by intuition, while disagreeing about how to weigh them in particular cases. Disagreement about applications does not show disagreement about basic duties.',
        },
        {
          point: 'Intuitionism avoids the naturalistic fallacy while keeping moral objectivity: moral truths are real but known in their own way, as mathematical truths are.',
          reply: 'Mackie: such intuition is a mysterious faculty, and intuitionists cannot say how it works or how to settle disputes between people whose intuitions conflict.',
          counter: 'All reasoning starts from something that seems true without proof, including logic and mathematics. Intuitionism just admits this about ethics; the alternative is moral scepticism.',
        },
      ],
      judgement: 'People know some things about right and wrong directly: that gratuitous cruelty is wrong is better known than any theory that might explain it. But intuition cannot settle hard cases, and history shows intuitions can be shaped by culture and self-interest. Intuition provides moral knowledge’s foundations, which reason must then test and extend.',
      traps: [
        'Calling intuition a “gut feeling”. For Moore and Prichard it is rational recognition, not emotion.',
        'Ignoring Ross, who answers the disagreement objection best.',
      ],
      hint: 'Use Ross to separate basic duties (perhaps intuited) from hard cases (where intuitions clash).',
      model:
        'Intuitionism holds that moral truths are known directly, not derived from anything else. For Moore, good is a simple, non-natural property recognised as we recognise yellow; for Prichard, the sense of obligation is “absolutely underivative or immediate”. This captures something real: we are more certain that torturing a child for fun is wrong than we are of any theory that might explain why. The strongest objection is disagreement. If intuition reveals moral truth, why have whole societies “intuited” that slavery was acceptable? Ross offers the best reply: we know basic prima facie duties, such as fidelity, non-maleficence and justice, by intuition, but must use judgement when they conflict, so disagreement about hard cases does not show that intuition fails at the level of basic duties. The slavery example is harder to answer, since it suggests that intuitions are shaped by culture and self-interest. Mackie adds that intuition is a mysterious faculty, though here the intuitionist can reply that logic and mathematics also rest on truths that seem certain without proof. People therefore do know some things about right and wrong by intuition, but intuition is a foundation rather than a complete account of moral knowledge: it must be tested by reason, especially where history shows it can be corrupted.',
      why: [
        'Intuition is presented accurately, as rational recognition, not feeling.',
        'It uses Ross to answer the disagreement objection, then admits where the reply runs out.',
        'The judgement gives intuition a definite role rather than simply accepting or rejecting it.',
      ],
      cards: [
        ['term', 'Intuitionism', 'Moral truths are objective, non-natural and known directly by intuition.'],
        ['quote', 'Prichard (1912): the sense of obligation is…', '…“absolutely underivative or immediate”.'],
        ['argument', 'Moore’s analogy for good', 'Like yellow: a simple property recognised, not defined.'],
        ['who', 'Who set out prima facie duties in The Right and the Good (1930)?', 'W.D. Ross.'],
        ['term', 'Prima facie duty', 'A duty that holds unless outweighed by a stronger duty in the situation.'],
        ['argument', 'The disagreement objection to intuitionism', 'People and cultures intuit different things (e.g. past acceptance of slavery).'],
        ['argument', 'The reply that all reasoning starts from intuition', 'Logic and mathematics also rest on truths seen without proof.'],
        ['debate', 'The judgement on intuition', 'It gives moral knowledge its foundation, but reason must test and extend it.'],
      ],
    },
  ],
  essayPlan: {
    question: '‘Ethical statements are meaningless.’ Discuss.',
    thesis: 'Ethical statements are not meaningless, because the argument for that conclusion defeats itself; whether they state objective facts is unproved but defensible.',
    paragraphs: [
      'Ayer’s verification principle and emotivism: moral statements express feeling, neither true nor false.',
      'The principle fails its own test; treating it as a recommendation gives opponents no reason to accept it.',
      'Emotivism cannot explain moral reasoning and changes of mind; Stevenson’s persuasion is a partial answer.',
      'Naturalism (Bradley) and Moore’s open question argument; the water/H2O reply.',
      'Intuitionism: objective but non-natural; Mackie’s queerness and the reply from mathematics.',
    ],
    conclusion: 'Moral language is meaningful; the best account of how we reason about ethics treats moral statements as attempting to state truths.',
  },
}
