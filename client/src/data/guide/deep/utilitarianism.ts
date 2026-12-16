import type { Upgrade } from './types'

export const UTILITARIANISM: Upgrade = {
  exam: [
    { p: 'Utilitarianism is a Year 12 topic on Paper 2 (Religion and Ethics). Each essay is worth 40 marks: 16 for knowledge (AO1) and 24 for evaluation (AO2). It is applied to business ethics and sexual ethics, so the arguments here are reused.' },
    {
      table: {
        head: ['The question asks…', 'What it is really testing'],
        rows: [
          ['“Utilitarianism is a helpful method of moral decision-making.” Discuss.', 'Whether calculating consequences actually guides action, and whether act or rule versions do better'],
          ['Evaluate the view that right and wrong are judged by utility.', 'Whether consequences are all that matter, against justice, rights and integrity'],
          ['To what extent can pleasure or good be measured?', 'The hedonic calculus, Mill’s higher pleasures and Singer’s preferences, against the problem of comparing different goods and people'],
        ],
      },
    },
    { tip: 'Distinguish the versions (Bentham’s act, Mill’s higher pleasures and rules, Singer’s preferences). Many objections hit one version and not another, and saying so is high-level evaluation.' },
  ],
  quotes: [
    ['Bentham: pleasure and pain', '“Nature has placed mankind under the governance of two sovereign masters, pain and pleasure.”', 'Bentham, An Introduction to the Principles of Morals and Legislation (1789)'],
    ['Bentham: the measure of right', '“It is the greatest happiness of the greatest number that is the measure of right and wrong.”', 'Bentham, A Fragment on Government (1776)'],
    ['Bentham: all pleasures equal', '“Prejudice apart, the game of push-pin is of equal value with the arts and sciences of music and poetry.”', 'Bentham, The Rationale of Reward (1825)'],
    ['Mill: the principle of utility', 'Actions are right “in proportion as they tend to promote happiness, wrong as they tend to produce the reverse of happiness.”', 'Mill, Utilitarianism (1863)'],
    ['Mill: higher pleasures', '“It is better to be a human being dissatisfied than a pig satisfied; better to be Socrates dissatisfied than a fool satisfied.”', 'Mill, Utilitarianism (1863)'],
    ['Singer: equal consideration', 'Equal interests must be given equal weight, whoever has them.', 'Singer, Practical Ethics (1979)'],
    ['Singer: the drowning child', 'If you would ruin your clothes to save a drowning child, you ought to give to save distant children dying of poverty.', 'Singer, “Famine, Affluence, and Morality” (1972)'],
    ['Against hedonism', 'Most people would not plug into a machine giving them any experiences they wanted: we value reality, not just pleasure.', 'Nozick, Anarchy, State, and Utopia (1974)'],
    ['Against act utilitarianism', 'Jim is told that if he shoots one captive, nineteen others will be freed: utilitarianism makes the answer obvious, but ignores his integrity.', 'Bernard Williams, Utilitarianism: For and Against (1973)'],
    ['Against rule utilitarianism', 'Keeping a rule when breaking it would produce more happiness is “rule worship”.', 'J. J. C. Smart, Utilitarianism: For and Against (1973)'],
    ['Measuring good in practice', 'The NHS (through NICE) compares treatments by cost per quality-adjusted life year (QALY).', 'NICE methods guidance'],
  ],
  deep: [
    {
      id: 'method',
      deck: 'a helpful method?',
      question: 'Is utilitarianism a helpful method of moral decision-making?',
      asked: ['‘Utilitarianism provides a helpful method of moral decision-making.’ Discuss.', 'Evaluate act and rule utilitarianism as methods of moral decision-making.'],
      line: 'Utilitarianism is the most practical theory for public decisions, where outcomes for many people must be weighed. For individual decisions it is unhelpful in its act form (too slow, too uncertain, too permissive) and unstable in its rule form, which either collapses into act utilitarianism or becomes “rule worship”.',
      moves: [
        {
          point: 'It gives a single, clear question: which option produces the most happiness (or satisfies the most preferences)? It is impartial, counts everyone equally, and is used in real policy: NICE compares treatments by cost per QALY.',
          reply: 'Consequences are hard to predict, and the calculation takes time we often do not have. Bentham’s seven-part hedonic calculus is impossible to complete for a real decision.',
          counter: 'Rule utilitarians answer this: follow the rules that generally maximise happiness (do not lie, keep promises) and calculate only in unusual cases. Mill said we already have the accumulated experience of humanity about which actions tend to cause happiness.',
        },
        {
          point: 'Act utilitarianism is flexible: it can permit lying to the murderer, breaking a promise to save a life, or any act whose outcome is best.',
          reply: 'It is too flexible. It can permit punishing an innocent person to calm a riot, or a surgeon killing one patient to save five with his organs, if the numbers work.',
          counter: 'Rule utilitarianism forbids these by asking which rules maximise happiness if generally followed. But then, as Smart objected, refusing to break a rule when breaking it would be better is “rule worship”, and if rules are broken whenever it is better, rule utilitarianism collapses back into act utilitarianism.',
        },
      ],
      judgement: 'Utilitarianism is a helpful method for decisions about policy, where predictable, measurable outcomes for large numbers matter most. As a method for individuals it fails in both forms: the act version is impractical and permits injustice; the rule version is unstable. Its best use is as one factor among others: outcomes always matter, but they are not all that matters.',
      traps: [
        'Treating utilitarianism as one theory. Name which version an objection hits.',
        'Listing all seven parts of the hedonic calculus without evaluating whether it works.',
      ],
      hint: 'Contrast a public decision (where it works) with an individual one (where it struggles), and test the rule version too.',
      model:
        'Utilitarianism is at its most helpful in public decision-making, where its single question, which option produces the most well-being, gives a clear and impartial procedure. NICE’s use of cost per quality-adjusted life year to decide which treatments the NHS funds shows the method working in practice: when resources are limited and many people are affected, weighing outcomes is unavoidable. As a guide for individuals, however, the act version faces two problems. Bentham’s hedonic calculus cannot realistically be completed for a real decision, and worse, the method permits injustice whenever the numbers favour it, as in the surgeon who kills one patient to save five. Rule utilitarianism seems to solve both: follow the rules that generally maximise happiness, such as never killing patients for their organs. But this version is unstable. If the rule is kept even when breaking it would produce more happiness, the theory is no longer utilitarian, which is Smart’s charge of “rule worship”; if it is broken whenever that is better, it collapses back into act utilitarianism. Utilitarianism is therefore a helpful method for weighing outcomes in public policy, but in individual moral decisions it either permits injustice or ceases to be distinctively utilitarian.',
      why: [
        'It identifies the area where the theory works (policy) with a real example.',
        'It tests both versions, using a precise objection to each.',
        'The judgement states where the method helps and where it fails, not a general verdict.',
      ],
      cards: [
        ['argument', 'Where utilitarianism is most helpful as a method', 'Public policy: weighing measurable outcomes for many people.'],
        ['argument', 'A real use of utilitarian measurement in the UK', 'NICE compares NHS treatments by cost per quality-adjusted life year (QALY).'],
        ['argument', 'The practical objection to the hedonic calculus', 'Consequences are hard to predict and the calculation takes too long.'],
        ['argument', 'The surgeon case shows…', 'Act utilitarianism could permit killing one patient to save five with his organs.'],
        ['who', 'Who called rule utilitarianism “rule worship”?', 'J. J. C. Smart (1973).'],
        ['argument', 'The collapse objection to rule utilitarianism', 'If rules are broken whenever that is better, it becomes act utilitarianism.'],
        ['debate', 'The judgement: is utilitarianism a helpful method?', 'Helpful for policy; for individuals the act form permits injustice and the rule form is unstable.'],
      ],
    },
    {
      id: 'utility-test',
      deck: 'judged by utility?',
      question: 'Can right and wrong be judged by how far utility is served?',
      asked: ['Evaluate the view that right and wrong are determined by utility.', '‘Only consequences matter in ethics.’ Discuss.'],
      line: 'Utility explains a great deal of morality, including why lying and cruelty are usually wrong. But it cannot be the whole measure, because it ignores the separateness of persons: justice, rights and integrity matter even when they do not maximise utility.',
      moves: [
        {
          point: 'Utility explains common moral rules: lying, theft and cruelty are wrong because they cause suffering. It also explains moral progress: Bentham and Mill opposed slavery and supported the rights of women and animals by counting everyone’s suffering equally.',
          reply: 'Utility ignores the separateness of persons. Adding up happiness treats people as containers for it, so one person’s great suffering can be outweighed by many people’s small pleasures, as with an innocent framed to calm a mob.',
          counter: 'Mill tries to absorb justice into utility: rights are the interests so important to human well-being that society must protect them absolutely. This explains why we feel justice so strongly, though critics reply that it makes rights depend on calculation.',
        },
        {
          point: 'Singer’s preference utilitarianism improves on hedonism: what matters is satisfying people’s interests, not producing pleasure. That respects what people actually want and fits Nozick’s experience machine: we want real lives, not just pleasant feelings.',
          reply: 'Williams’ case of Jim and the Indians shows another problem: utility says Jim should obviously shoot one captive to save nineteen, but it treats Jim’s own integrity and responsibility as irrelevant.',
          counter: 'Many utilitarians bite the bullet: Jim should shoot, and his discomfort is understandable but not decisive. That may be right in Jim’s case, which shows utility often gives the right answer to hard cases, even if it gives it too easily.',
        },
      ],
      judgement: 'Utility is a central part of right and wrong: any theory that ignores consequences is incomplete. But it cannot be the only measure, because it can approve sacrificing an individual for the sum, which ignores justice and the separateness of persons. Right and wrong are best judged by utility within limits set by rights.',
      traps: [
        'Ignoring Mill’s account of justice, which is utilitarianism’s best answer to the injustice objection.',
        'Treating Jim and the Indians as an obvious defeat. Many people think Jim should shoot.',
      ],
      hint: 'Show what utility explains well, then test it on a case where the sum and justice come apart.',
      model:
        'Utility explains far more of morality than its critics allow. Lying, theft and cruelty are wrong in most cases precisely because they cause suffering, and by counting everyone’s suffering equally, Bentham and Mill reached conclusions about slavery, women and animals well ahead of their time. The difficulty is that utility treats happiness as a total to be maximised, ignoring whose happiness it is. If framing an innocent man would calm a riot and save many lives, the sum favours framing him, yet this is a clear injustice, because it sacrifices one person for others as though persons were interchangeable containers of happiness. Mill’s reply is that justice is itself grounded in utility: rights protect interests so vital to well-being that society must guard them without exception. This explains why justice feels so binding, but it makes the innocent man’s protection depend on a calculation that, in his case, comes out against him. Singer’s shift to preferences improves the account of what is good, but not the account of how goods may be distributed. Utility is therefore indispensable to judging right and wrong, but not sufficient: consequences matter in every decision, yet only within limits set by the rights of each individual.',
      why: [
        'It credits utilitarianism with real moral insight before objecting.',
        'It names the core objection precisely (the separateness of persons).',
        'It weighs Mill’s best reply and explains why it falls short.',
      ],
      cards: [
        ['argument', 'How utility explains common moral rules', 'Lying, theft and cruelty are wrong because they cause suffering.'],
        ['term', 'The separateness of persons', 'The objection that adding up happiness ignores whose happiness it is.'],
        ['argument', 'Mill’s account of justice', 'Rights protect interests so vital to well-being that society must guard them absolutely.'],
        ['who', 'Who devised the case of Jim and the Indians?', 'Bernard Williams (1973).'],
        ['argument', 'What Jim and the Indians is meant to show', 'Utilitarianism ignores integrity and personal responsibility.'],
        ['who', 'Whose “experience machine” argues we value more than pleasure?', 'Robert Nozick (1974).'],
        ['debate', 'The judgement: is right and wrong judged by utility?', 'Utility is central but not sufficient: it must work within limits set by rights.'],
      ],
    },
    {
      id: 'measure',
      deck: 'measuring good',
      question: 'Is it possible to measure good or pleasure and then reach a moral decision?',
      asked: ['To what extent can pleasure be measured to make moral decisions?', '‘The hedonic calculus is unworkable.’ Discuss.'],
      line: 'Good can be measured roughly, and rough measurement is enough for many decisions (QALYs, comparing obvious harms). It cannot be measured precisely, especially across different kinds of good and different people, so in hard cases the measurement settles nothing.',
      moves: [
        {
          point: 'Bentham’s calculus gives seven measurable dimensions: intensity, duration, certainty, propinquity, fecundity, purity and extent. In practice, we do compare: we know a broken arm is worse than a stubbed toe, and health economists measure QALYs.',
          reply: 'There is no common unit. How many hours of mild pleasure equal one hour of intense pain? And how can one person’s pleasure be compared with another’s, when each experiences it differently?',
          counter: 'Rough comparisons are enough when differences are large, which is most of the time. Precision is only needed in close cases, and in close cases any theory struggles.',
        },
        {
          point: 'Mill: some pleasures are higher (intellectual, moral) than others (bodily), judged by competent judges who have experienced both. “Better to be Socrates dissatisfied than a fool satisfied.”',
          reply: 'This makes measurement harder, not easier: if quality matters as well as quantity, there is no single scale at all. And the “competent judges” may simply be educated people preferring their own tastes, which Bentham’s push-pin remark rejects.',
          counter: 'Singer avoids the problem by measuring preferences rather than pleasures. But preferences can be uninformed or manipulated, and they still need comparing across people, so the difficulty moves rather than disappears.',
        },
      ],
      judgement: 'Good can be measured well enough to guide many decisions, especially in public policy where outcomes differ greatly. It cannot be measured precisely, because there is no common unit across kinds of good or between people, and Mill’s higher pleasures make this worse. So measurement can support a moral decision, but rarely settle a difficult one.',
      traps: [
        'Listing the seven dimensions without saying whether they work.',
        'Missing interpersonal comparison: comparing different people’s pleasures is the deepest problem.',
      ],
      hint: 'Show where rough measurement works, then explain why precise measurement is impossible.',
      model:
        'Good can be measured roughly, and rough measurement is often all a decision needs. Bentham’s seven dimensions, from intensity to extent, capture real features of experience, and when options differ greatly we compare them easily: a broken arm is plainly worse than a stubbed toe, and health economists use quality-adjusted life years to rank treatments. The problem lies in close or mixed cases. There is no common unit in which to weigh an hour of mild pleasure against a minute of intense pain, and no way to compare one person’s pleasure directly with another’s. Mill makes this harder still by insisting that some pleasures are higher in quality, judged by those who have known both: if Socrates dissatisfied is better than a fool satisfied, no single scale of quantity can capture value, and the judges may simply be educated people preferring their own tastes, which is exactly what Bentham’s remark about push-pin and poetry warned against. Singer’s preference utilitarianism measures preferences rather than pleasures, but still needs to compare them across people. So good can be measured well enough to support decisions where the differences are large, but not precisely enough to settle the hard cases, which is where moral guidance is most needed.',
      why: [
        'It concedes rough measurement works and gives real examples.',
        'It names the deepest problem (no common unit; comparing people).',
        'It shows Mill’s higher pleasures make measurement harder, a less obvious point.',
      ],
      cards: [
        ['argument', 'The seven dimensions of Bentham’s hedonic calculus', 'Intensity, duration, certainty, propinquity, fecundity, purity, extent.'],
        ['term', 'Propinquity', 'How near or remote the pleasure or pain is.'],
        ['term', 'Fecundity', 'How likely the pleasure is to lead to further pleasures.'],
        ['argument', 'The deepest problem with measuring pleasure', 'There is no common unit across kinds of pleasure or between different people.'],
        ['argument', 'How Mill decides which pleasures are higher', 'By the preference of competent judges who have experienced both.'],
        ['argument', 'Why Mill’s higher pleasures make measurement harder', 'If quality matters as well as quantity, there is no single scale.'],
        ['quote', 'Bentham: “Prejudice apart, the game of push-pin is of equal value with…', '…the arts and sciences of music and poetry.”'],
        ['debate', 'The judgement: can good be measured?', 'Roughly, enough for large differences; not precisely enough to settle hard cases.'],
      ],
    },
  ],
  essayPlan: {
    question: '‘Utilitarianism provides a helpful method of moral decision-making.’ Discuss.',
    thesis: 'Utilitarianism is a helpful method for public decisions where outcomes for many can be roughly measured, but an unhelpful one for individual decisions, where it either permits injustice or ceases to be distinctively utilitarian.',
    paragraphs: [
      'Strength: one clear, impartial question; used in policy (NICE and QALYs).',
      'Measurement: rough comparison works; precise measurement fails (no common unit; Mill’s higher pleasures).',
      'Injustice: act utilitarianism permits framing the innocent or the surgeon case; Mill’s account of justice as a reply.',
      'Rule utilitarianism: solves injustice but is unstable (Smart’s “rule worship”, or collapse into act).',
      'Singer’s preferences improve what is measured, not how it is distributed.',
    ],
    conclusion: 'Utilitarianism is right that outcomes always matter, and indispensable in policy; but as a complete method it needs limits set by rights that it cannot itself justify.',
  },
}
