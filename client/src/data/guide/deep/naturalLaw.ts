import type { Upgrade } from './types'

export const NATURAL_LAW: Upgrade = {
  exam: [
    { p: 'Natural law is a Year 12 topic on Paper 2 (Religion and Ethics). Each essay is worth 40 marks: 16 for knowledge and understanding (AO1) and 24 for analysis and evaluation (AO2). Natural law also comes back in the applied topics (euthanasia, sexual ethics), so arguments you build here are reused.' },
    {
      table: {
        head: ['The question asks…', 'What it is really testing'],
        rows: [
          ['“Natural law provides a helpful method of moral decision-making.” Discuss.', 'Whether the precepts and double effect actually tell you what to do in hard cases, and whether the answers are acceptable'],
          ['“Something is good if it fulfils its purpose.” Discuss.', 'Whether “good” can be read off telos at all: Aristotle and Aquinas against Hume, Moore and Sartre'],
          ['To what extent is human nature orientated towards the good?', 'Aquinas’ optimism about reason and synderesis against Augustine, Darwin and existentialism'],
          ['Assess whether the doctrine of double effect can justify killing.', 'The four conditions, tested on self-defence, ectopic pregnancy and the trolley problem'],
        ],
      },
    },
    { tip: 'Don’t spend a third of the essay listing the primary precepts. Name the ones the question needs, then argue. Marks are in testing the theory on a case.' },
  ],
  quotes: [
    ['Aristotle: everything aims at a good', '“Every art and every inquiry, and similarly every action and pursuit, is thought to aim at some good.”', 'Aristotle, Nicomachean Ethics I.1'],
    ['Aquinas: what natural law is', 'Natural law is “the rational creature’s participation of the eternal law”.', 'Aquinas, Summa Theologica I-II q.91 a.2'],
    ['Aquinas: what law is', 'Law is “an ordinance of reason for the common good, made by him who has care of the community, and promulgated”.', 'Aquinas, Summa Theologica I-II q.90 a.4'],
    ['Aquinas: the first precept', '“Good is to be done and pursued, and evil is to be avoided.”', 'Aquinas, Summa Theologica I-II q.94 a.2'],
    ['Aquinas: double effect', '“Nothing hinders one act from having two effects, only one of which is intended, while the other is beside the intention.”', 'Aquinas, Summa Theologica II-II q.64 a.7'],
    ['Against telos', '“Existence precedes essence”: humans have no given nature or purpose; we make ourselves.', 'Sartre, Existentialism is a Humanism (1946)'],
    ['Against design', 'The universe has “no design, no purpose, no evil and no good, nothing but blind, pitiless indifference.”', 'Dawkins, River Out of Eden (1995)'],
    ['Against reading values from nature', 'You cannot move from how things are to how they ought to be (the is-ought gap).', 'Hume, A Treatise of Human Nature III.i.1 (1739)'],
    ['Nature read badly', 'Aquinas called woman “defective and misbegotten” as regards individual nature: an example of reading prejudice into “nature”.', 'Aquinas, Summa Theologica I q.92 a.1'],
    ['A modern revision', 'Seven basic goods (life, knowledge, play, aesthetic experience, friendship, practical reasonableness, religion), none to be directly attacked.', 'Finnis, Natural Law and Natural Rights (1980)'],
    ['A famous test case', 'The trolley problem was first set out to test the doctrine of double effect.', 'Philippa Foot, “The Problem of Abortion and the Doctrine of the Double Effect” (1967)'],
  ],
  deep: [
    {
      id: 'method',
      deck: 'a helpful method?',
      question: 'Is natural law a helpful method of moral decision-making?',
      asked: ['‘Natural law provides a helpful method of moral decision-making.’ Discuss.', 'Evaluate natural law as a guide to moral decisions.'],
      line: 'Natural law is helpful exactly where most theories are weakest: it gives clear, shared, reasoned rules that protect basic goods. It is unhelpful where its rules collide or where its reading of “nature” is disputed. Its secondary precepts, not its primary ones, are the problem.',
      moves: [
        {
          point: 'It gives clear, stable guidance. Primary precepts (preserve life, reproduce, educate, live in society, worship God) apply to everyone, and the secondary precepts derived from them give firm rules such as “do not kill the innocent”, which protect the vulnerable from being sacrificed for others’ benefit.',
          reply: 'Clear rules become rigid. Aquinas holds that lying is always wrong, so natural law cannot permit lying to a murderer asking where your friend is hiding. A method that gives the wrong answer clearly is not helpful.',
          counter: 'Aquinas himself says secondary precepts can fail “in a few cases” because circumstances vary (I-II q.94 a.4), and double effect handles many conflicts. Natural law is less rigid than its critics claim, though the more flexibility it admits, the less clear it becomes.',
        },
        {
          point: 'It is based on reason, not on revelation, so it is accessible to everyone. A non-believer can see that life and knowledge are goods, which is why natural law underlies ideas of universal human rights.',
          reply: 'Reasonable people disagree about what nature requires: the Catholic Church reads the precept of reproduction to forbid contraception (Humanae Vitae, 1968), but most people, including many Catholics, do not see why every sexual act must be open to new life.',
          counter: 'This shows the primary precepts are widely shared but their application is contested. Finnis’ new natural law keeps the basic goods while dropping the claim that the biology of each act settles its morality, which keeps the method helpful without the disputed conclusions.',
        },
      ],
      judgement: 'Natural law is a helpful method at the level of primary precepts and basic goods: few theories protect the innocent so reliably. It is less helpful when secondary precepts are treated as exceptionless and derived from biology. The most defensible version is a flexible one (Aquinas’ “in a few cases”, or Finnis), but the more flexible it becomes, the more it needs the judgement it promised to replace.',
      traps: [
        'Listing all five primary precepts as the essay’s first paragraph without using them.',
        'Assuming natural law is a religious theory only: Aquinas grounds it in reason, which is its strength.',
        'Forgetting a concrete case. One worked example (contraception, lying, self-defence) earns more than general claims.',
      ],
      hint: 'Separate the primary precepts (widely shared) from the secondary precepts (contested), and test both on one case.',
      model:
        'Natural law is most helpful exactly where many theories fail: it gives every person, believer or not, reasoned rules that protect basic goods. Because the primary precepts, such as preserving life and living in an ordered society, are grasped by reason, they offer shared ground for moral decisions and stop the vulnerable being sacrificed for others’ gain, as a utilitarian calculation might allow. Yet the method becomes unhelpful when secondary precepts are treated as exceptionless. Aquinas holds that lying is always wrong, so a person hiding a friend from a murderer has no permitted way to save them; and the Church’s reading of the precept of reproduction, which forbids contraception in Humanae Vitae, persuades few even among Catholics. These cases show that the problem lies not in the primary goods but in deriving rigid rules from biology. Aquinas himself conceded that secondary precepts fail “in a few cases”, and Finnis keeps the basic goods while abandoning the biological reading of each act. Natural law is therefore a helpful method at its foundation, but only if it accepts the flexibility that its critics demand, which means it cannot offer the certainty that was its main attraction.',
      why: [
        'It separates the primary from the secondary precepts instead of judging “natural law” as one block.',
        'Two precise cases (lying, contraception) do the evaluating.',
        'Its judgement admits a real cost: flexibility weakens the certainty that made the theory attractive.',
      ],
      cards: [
        ['argument', 'Where natural law is most helpful as a method', 'Clear, reasoned rules (primary precepts) that protect basic goods and the innocent.'],
        ['argument', 'Why natural law is open to non-believers', 'Its precepts are known by reason, not only by revelation.'],
        ['argument', 'A case where natural law’s rule seems to give the wrong answer', 'Lying to a murderer to protect a friend: Aquinas says lying is always wrong.'],
        ['argument', 'Aquinas’ own admission about secondary precepts (I-II q.94 a.4)', 'They can fail “in a few cases” because circumstances vary.'],
        ['text', 'The 1968 papal encyclical applying natural law to contraception', 'Humanae Vitae (Paul VI).'],
        ['who', 'Who revised natural law around seven basic goods?', 'John Finnis, Natural Law and Natural Rights (1980).'],
        ['argument', 'Finnis’ seven basic goods', 'Life, knowledge, play, aesthetic experience, friendship, practical reasonableness, religion.'],
        ['argument', 'The cost of making natural law more flexible', 'It loses the certainty that was its main attraction.'],
        ['debate', 'The judgement: is natural law a helpful method?', 'Yes at the level of primary precepts; less so when secondary precepts are treated as exceptionless.'],
      ],
    },
    {
      id: 'telos',
      deck: 'good = fulfilling telos?',
      question: 'Can something be judged good or bad by whether it achieves its telos?',
      asked: ['‘Something is good if it fulfils its purpose.’ Discuss.', 'Evaluate the view that goodness can be judged by telos.'],
      line: 'Telos works well for tools and organs, and for the basic goods of human life, but it cannot settle moral questions on its own, because human purposes are many and contested, and because moving from “what X is for” to “what we ought to do” needs a further argument.',
      moves: [
        {
          point: 'Aristotle’s insight: a good knife is one that cuts well; a good eye sees well. If humans have a characteristic function, rational activity, then a good human life is one that fulfils it (eudaimonia). This gives ethics an objective basis.',
          reply: 'Hume’s is-ought gap: from facts about what something does, no conclusion follows about what ought to be done. Moore adds that defining “good” as any natural property commits the naturalistic fallacy.',
          counter: 'Natural lawyers reply that “good” for living things just is flourishing according to their kind, so for organisms the gap closes. That works for “a good eye”, but moral goodness needs to say why we ought to pursue flourishing at all.',
        },
        {
          point: 'Telos gives clear verdicts: acts that frustrate a natural purpose, such as lying (against the purpose of speech) or contraception (against the purpose of sex), are wrong.',
          reply: 'Organs and acts have many purposes. Sex also expresses love and bonds a couple; speech also protects. Picking one purpose as “the” purpose is a choice, often a culturally loaded one, as Aquinas’ claim that woman is “misbegotten” shows.',
          counter: 'This shows that judging acts by a single biological purpose is unreliable, but not that purpose is irrelevant. A richer account of human purposes (Finnis’ basic goods) can still judge actions by whether they attack something genuinely good.',
        },
      ],
      judgement: 'Telos is a good test of whether something is a good thing of its kind, but not a sufficient test of whether an action is morally right. It needs a full, contested account of human purposes, and an argument across the is-ought gap. Used as one factor, it is illuminating; used as the whole of ethics, it reads arbitrary choices into nature.',
      traps: [
        'Using Hume and Moore as if they were the same objection: Hume is about inferring ought from is; Moore is about defining “good”.',
        'Ignoring the knife-and-eye examples, which are natural law’s strongest ground.',
      ],
      hint: 'Show where telos clearly works (organs, tools), then test it on a human action with several purposes.',
      model:
        'Telos clearly works as a test of goodness for things with a single function: a good knife cuts well and a good eye sees well, and Aristotle’s claim that humans too have a characteristic activity gives ethics an objective basis rather than leaving it to taste. The difficulty arises when this is applied to human actions, which rarely have one purpose. Natural law judges contraception wrong because it frustrates the reproductive purpose of sex, but sex also bonds a couple and expresses love, so selecting reproduction as its purpose is a choice that nature itself does not make; Aquinas’ verdict that woman is “misbegotten” shows how easily such choices import prejudice. Even if a single purpose could be identified, Hume’s is-ought gap remains: that sex can lead to conception does not by itself show that we ought never to prevent it. The defender can reply that for living things “good” simply means flourishing, which narrows the gap, and Finnis’ basic goods offer a richer account of human purposes than biology alone. But this concedes the point: telos can tell us what a good thing of its kind is, but whether an action is right depends on a further judgement about which purposes matter most, so telos is a necessary part of moral reasoning but not a sufficient one.',
      why: [
        'It concedes where telos works before showing where it fails.',
        'It uses Hume precisely, as an objection to inferring ought from is.',
        'The judgement is a precise “necessary but not sufficient”, not a vague “partly”.',
      ],
      cards: [
        ['term', 'Telos', 'Greek for end or purpose: what a thing is for.'],
        ['argument', 'Aristotle’s function argument in one line', 'A good X performs its function well; the human function is rational activity, so a good life is reasoning well.'],
        ['term', 'Eudaimonia', 'Flourishing or living well: Aristotle’s goal of human life.'],
        ['argument', 'Hume’s objection to judging good by telos', 'The is-ought gap: facts about what something does do not tell us what we ought to do.'],
        ['argument', 'Moore’s objection', 'Defining “good” as a natural property (such as fulfilling a function) commits the naturalistic fallacy.'],
        ['argument', 'Why one-purpose reasoning fails for sex or speech', 'They have several purposes (love and bonding; protecting others), and choosing one is not given by nature.'],
        ['argument', 'The strongest defence of telos', 'For living things, “good” means flourishing according to their kind, so the is-ought gap narrows.'],
        ['debate', 'The judgement: is good what fulfils its telos?', 'Necessary but not sufficient: telos shows a good thing of its kind, not which action is right.'],
      ],
    },
    {
      id: 'design',
      deck: 'designed for the good?',
      question: 'Is the universe designed with a telos, and is human nature orientated towards the good?',
      asked: ['To what extent is human nature orientated towards the good?', '‘Natural law depends on a belief in design.’ Discuss.'],
      line: 'Natural law needs two optimistic claims: that nature has purposes and that humans naturally seek the good. The first is weakened by evolution; the second survives in a modest form, because people do seek apparent goods, even if not always real ones.',
      moves: [
        {
          point: 'Aquinas: God designed the universe with purposes, and gave humans reason and synderesis, so we naturally incline to the good. Even wrongdoers seek what seems good to them (apparent goods): no one does evil for its own sake.',
          reply: 'Darwin removes the need for design: organs that seem made for a purpose are the result of natural selection. Dawkins: the universe shows “no design, no purpose… nothing but blind, pitiless indifference.”',
          counter: 'Natural lawyers can say evolution itself produces beings with real natural tendencies (to live, to know, to cooperate), so human goods exist whether or not anyone designed them. Finnis argues that basic goods are self-evident without appeal to God.',
        },
        {
          point: 'Augustine and the Reformers: after the Fall, human nature is corrupted. Without grace we cannot reliably will the good, so Aquinas is too optimistic about reason.',
          reply: 'Aquinas accepts the Fall but holds that it wounded rather than destroyed nature: reason still grasps the first principles. Universal moral basics across cultures (care of children, prohibitions on murder) support him.',
          counter: 'Atrocities committed by ordinary people (Milgram, the Holocaust) suggest that the orientation to good is real but weak, easily overcome by authority and fear.',
        },
        {
          point: 'Sartre: “existence precedes essence”. There is no given human nature to be orientated anywhere; we create our purposes by our choices.',
          reply: 'Universal needs (food, friendship, knowledge) and the near-universal condemnation of cruelty suggest humans do share a nature, whatever existentialists claim.',
          counter: 'Even granting a shared nature, it includes aggression and selfishness as well as cooperation, so “orientated towards the good” is only half the picture.',
        },
      ],
      judgement: 'The claim that the universe is designed with a telos is the weakest part of natural law after Darwin, and natural law is stronger when it does not rest on it. The claim that human nature is orientated towards the good survives in a modest form: people seek things that seem good, and share basic goods, but the orientation is weak and easily distorted. Natural law can survive both points, but only as a theory about human goods, not about cosmic design.',
      traps: [
        'Treating “designed with a telos” and “human nature orientated towards the good” as one question. They come apart.',
        'Forgetting apparent goods: it is Aquinas’ answer to the obvious objection that people do evil.',
      ],
      hint: 'Separate the two claims (cosmic design; human orientation to good) and judge each.',
      model:
        'Natural law rests on two claims that need to be judged separately: that the universe is designed with purposes, and that human nature is orientated towards the good. The first is badly damaged by evolution. What Aquinas read as God-given purpose, Darwin explains as the result of natural selection, so a natural law that depends on design inherits all the weaknesses of the design argument. But the second claim is more resilient. Aquinas does not say people always do good, only that even wrongdoers pursue what seems good to them, an apparent good; the thief wants wealth, not evil for its own sake. Cross-cultural agreement on basics, such as protecting children and forbidding murder, suggests a shared orientation that survives without design, which is why Finnis can defend basic goods as self-evident. The orientation is weak, however: Milgram’s ordinary subjects inflicting what they believed were dangerous shocks show how easily it gives way to authority, which supports Augustine’s pessimism over Aquinas’ optimism. The best conclusion is that human nature is orientated towards the good, but only faintly and fallibly, and that natural law is strongest when it rests on that modest claim rather than on cosmic design.',
      why: [
        'It splits the question into two claims and reaches a different verdict on each.',
        'It explains apparent goods precisely, answering the obvious objection.',
        'Evidence (cross-cultural basics, Milgram) is used on both sides.',
      ],
      cards: [
        ['term', 'Apparent good', 'Something that seems good but is not truly good, such as wealth gained by theft.'],
        ['argument', 'Aquinas’ answer to “people often do evil”', 'They pursue apparent goods: no one does evil for its own sake.'],
        ['argument', 'How evolution challenges natural law', 'Apparent purposes in nature are explained by natural selection, not design.'],
        ['quote', 'Dawkins: the universe has “no design, no purpose…', '…no evil and no good, nothing but blind, pitiless indifference.” (River Out of Eden, 1995)'],
        ['argument', 'Augustine’s challenge to Aquinas on human nature', 'After the Fall, nature is corrupted; without grace we cannot reliably will the good.'],
        ['argument', 'Aquinas’ view of the Fall’s effect on reason', 'It wounded nature but did not destroy it: reason still grasps first principles.'],
        ['quote', 'Sartre: “Existence precedes…”', '“…essence.” There is no given human nature (Existentialism is a Humanism, 1946).'],
        ['debate', 'The judgement on design and human nature', 'Cosmic design is weak after Darwin; a modest orientation to the good survives.'],
      ],
    },
    {
      id: 'double-effect',
      deck: 'double effect',
      question: 'Can the doctrine of double effect justify an action, such as killing in self-defence?',
      asked: ['Assess whether the doctrine of double effect can justify killing.', '‘The doctrine of double effect is a convincing solution to moral dilemmas.’ Discuss.'],
      line: 'Double effect captures a real moral difference between what we aim at and what we foresee, and justifies self-defence well. But the line between intending and foreseeing is easy to redraw, which lets it be used to excuse almost anything.',
      moves: [
        {
          point: 'Aquinas: in self-defence, “nothing hinders one act from having two effects, only one of which is intended”. If I use proportionate force to save my life and the attacker dies, I intended to save myself, not to kill. The four conditions: the act is good or neutral; the bad effect is not intended; the bad effect is not the means to the good; there is a proportionate reason.',
          reply: 'The intend/foresee distinction is psychological, not moral. If I know my action will kill someone, saying I merely “foresaw” it is a convenient redescription. Consequentialists say only outcomes matter.',
          counter: 'Intuitions suggest otherwise: a bomber who targets a factory knowing civilians nearby will die seems less guilty than one who targets civilians to spread terror, though deaths are equal. The distinction tracks something real about the agent’s will.',
        },
        {
          point: 'It solves hard medical cases: removing a cancerous womb from a pregnant woman is permitted (the death of the foetus is foreseen, not intended), and so is giving pain relief that may shorten life.',
          reply: 'In a craniotomy, where the only way to save the mother is to kill the foetus directly, double effect forbids it and both may die. A doctrine that lets two people die rather than save one seems perverse.',
          counter: 'Supporters respond that the rule against directly killing the innocent is what protects all of us; critics such as the proportionalists (Hoose) accept exceptions when there is a proportionate reason, which keeps the principle but weakens its absolute force.',
        },
        {
          point: 'The trolley problem (Foot, 1967) was created to test double effect: diverting a trolley so that it kills one instead of five seems permitted (the death is foreseen), while pushing a man onto the track to stop it seems wrong (his death is the means).',
          reply: 'Thomson’s “loop” variation, where the diverted trolley is stopped only by the one person’s body, makes his death a means, yet many still think diverting is permitted. The doctrine does not fit all our intuitions.',
          counter: 'No principle fits every intuition. Double effect explains most of them better than any rival, which is good evidence it is tracking a real distinction.',
        },
      ],
      judgement: 'Double effect justifies killing in self-defence convincingly, because there the good intention, the proportionality and the absence of an alternative are clear. It is less convincing in cases like craniotomy, where it forbids saving one life rather than none, and its intend/foresee line can be redrawn to suit. So it is a sound principle within a tightly limited range of cases, not a general solution to moral dilemmas.',
      traps: [
        'Getting the conditions wrong: the bad effect must not be the means to the good effect.',
        'Using only self-defence. The craniotomy or the trolley cases test the doctrine properly.',
      ],
      hint: 'State the four conditions precisely, then test them on a case where the doctrine gives a hard answer.',
      model:
        'Double effect justifies killing in self-defence because the case meets every condition clearly. The act of defending oneself is good; the attacker’s death is not what is aimed at but, as Aquinas says, “beside the intention”; the death is not the means by which I am saved, since I am saved by stopping the attack; and my life is a proportionate reason. The deeper question is whether the intend/foresee distinction marks a real moral difference or is a convenient redescription. The contrast between a bomber who targets a factory, foreseeing civilian deaths, and one who targets civilians to terrorise, suggests it is real: with equal deaths, the second is clearly worse, because of what he wills. Yet the doctrine falters where its conditions are hardest to apply. In a craniotomy, killing the foetus is the means of saving the mother, so double effect forbids it even if both will otherwise die, which looks like rule-following at the cost of a life. The proportionalists accept such exceptions, but at the price of the absolute rule against killing the innocent. Double effect is therefore convincing in cases like self-defence, where intention and proportion are clear, but it cannot settle the hardest dilemmas without either giving perverse answers or abandoning its own absolutism.',
      why: [
        'It applies all four conditions to the case, precisely and in order.',
        'It tests the core distinction with a contrast case (the two bombers).',
        'It identifies a case where the doctrine gives a hard answer, and weighs the response to it.',
      ],
      cards: [
        ['argument', 'The four conditions of double effect', 'The act is good or neutral; the bad effect is not intended; the bad effect is not the means; there is a proportionate reason.'],
        ['quote', 'Aquinas on self-defence: “Nothing hinders one act from having two effects…', '…only one of which is intended, while the other is beside the intention.” (II-II q.64 a.7)'],
        ['argument', 'Why removing a cancerous womb in pregnancy is permitted', 'The foetus’s death is foreseen, not intended, and not the means of curing the cancer.'],
        ['argument', 'Why double effect forbids craniotomy', 'Killing the foetus is the means of saving the mother.'],
        ['argument', 'The two bombers case shows…', 'Intention matters: with equal deaths, targeting civilians to terrorise is worse than foreseeing their deaths.'],
        ['who', 'Who first set out the trolley problem, and why?', 'Philippa Foot (1967), to test the doctrine of double effect.'],
        ['argument', 'Thomson’s loop variation', 'The diverted trolley is stopped by the one person’s body, so his death is a means, yet diverting still seems permitted.'],
        ['term', 'Proportionalism', 'A revision of natural law: a rule may be broken if there is a proportionate reason (Hoose).'],
        ['debate', 'The judgement on double effect', 'Convincing for self-defence; unconvincing where it forbids saving one rather than none.'],
      ],
    },
  ],
  essayPlan: {
    question: '‘Natural law provides a helpful method of moral decision-making.’ Discuss.',
    thesis: 'Natural law is helpful at the level of its primary precepts and the goods they protect, but becomes unhelpful when its secondary precepts are treated as exceptionless rules derived from biology.',
    paragraphs: [
      'Strength: reasoned, shared primary precepts protect the innocent and ground human rights; accessible without revelation.',
      'Weakness: rigid secondary precepts (lying to the murderer; contraception in Humanae Vitae) give answers few accept.',
      'Double effect as natural law’s answer to conflicts: convincing in self-defence, troubling in craniotomy.',
      'Foundations: design weakened by Darwin; human orientation to the good survives in a modest form (apparent goods).',
      'Revision: Finnis and proportionalism keep the goods while loosening the rules, at the cost of certainty.',
    ],
    conclusion: 'Natural law is a helpful method insofar as it identifies the goods any decision must respect; it is unhelpful insofar as it claims to settle hard cases by biology alone.',
  },
}
