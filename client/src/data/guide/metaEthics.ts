import type { Guide } from './types'

/** Meta-ethical theories. */
export const META_ETHICS: Guide = {
  nutshell: [
    'Meta-ethics asks what ethical words such as “good” and “right” mean, and whether moral statements can be true or false. Normative ethics asks what we should do; meta-ethics asks what we are doing when we say it.',
    'Naturalism: moral values can be defined by natural properties in the world (such as happiness or human flourishing), so moral statements are factual and can be true or false. This supports absolutism.',
    'Intuitionism (G. E. Moore): “good” is a simple, indefinable property, like yellow. We know basic moral truths by intuition, because they are self-evident. Naturalism commits the naturalistic fallacy.',
    'Emotivism (A. J. Ayer): moral statements are not facts but expressions of approval or disapproval: “Boo to stealing!” This leads to relativism.',
    'J. L. Mackie’s error theory: moral statements try to state objective facts, but there are none, so they are all false.',
    'The exam asks whether “good” is the defining question, whether moral terms are objective, subjective or meaningless, and whether we just know right and wrong by common sense.',
  ],
  checklist: [
    'Naturalism: values defined by natural properties, and its application to absolutism',
    'Intuitionism: basic moral truths are indefinable but self-evident, and its application to the term “good”',
    'Emotivism: ethical terms evince approval or disapproval, and its application to relativism',
  ],
  sections: [
    {
      heading: '1. What meta-ethics asks',
      blocks: [
        {
          table: {
            head: ['', 'Cognitivist', 'Non-cognitivist'],
            rows: [
              ['Moral statements are', 'Factual claims, true or false', 'Not factual: expressions of attitudes or commands'],
              ['Theories', 'Naturalism, intuitionism (and error theory)', 'Emotivism, prescriptivism'],
              ['Linked view', 'Moral realism, often absolutism', 'Anti-realism, often relativism'],
            ],
          },
        },
        { tip: 'Begin meta-ethics essays by separating meta-ethics (meaning) from normative ethics (what to do). Examiners reward that precision.' },
      ],
    },
    {
      heading: '2. Naturalism',
      blocks: [
        { p: 'Ethical naturalism holds that moral values can be defined in terms of natural properties in the world, which we can observe. “Good” means something like “what produces happiness” (Bentham) or “what fulfils human nature” (Aristotle, Aquinas). Moral statements can be checked like scientific ones.' },
        { p: 'Application to absolutism: if goodness is a fact about the world or human nature, then moral truths are objective and the same for everyone. Natural law is a naturalist and absolutist theory.' },
        {
          strengths: [
            'Makes morality objective and explains moral disagreement as factual error.',
            'Fits how we argue about morals, using evidence.',
          ],
          weaknesses: [
            'Hume’s is-ought gap: you cannot derive what ought to be from what is.',
            'Moore’s naturalistic fallacy (below).',
            'Natural facts are disputed: what is “natural” for humans?',
          ],
        },
      ],
    },
    {
      heading: '3. Intuitionism: Moore, Prichard and Ross',
      blocks: [
        { p: 'G. E. Moore, in Principia Ethica (1903, chapter II), argued that “good” is a simple, indefinable, non-natural property. Just as you cannot explain “yellow” to someone who has never seen it, you cannot define “good”; you can only recognise it.' },
        { p: 'The open question argument: for any natural definition (“good is pleasure”), we can still ask meaningfully, “but is pleasure good?” If good really meant pleasure, the question would be as pointless as “is pleasure pleasure?” So good cannot be defined naturally. Trying to do so is the naturalistic fallacy.' },
        { p: 'We know what is good by intuition: basic moral truths are self-evident to a mature, reflective mind, like mathematical axioms.' },
        { scholar: 'H. A. Prichard', view: 'Moral obligations are known directly by intuition. We do not reason our way to them; we see that we ought to do something.' },
        { scholar: 'W. D. Ross', view: 'We intuit several prima facie duties: fidelity, reparation, gratitude, justice, beneficence, self-improvement and non-maleficence. When they conflict, intuition tells us which is our actual duty in the situation.' },
        {
          strengths: [
            'Explains the feeling that some things are just obviously wrong.',
            'Avoids the is-ought gap.',
            'Keeps morality objective.',
          ],
          weaknesses: [
            'Intuitions differ between people and cultures, so how do we settle disagreements?',
            'Non-natural properties are mysterious: how do we detect them?',
            'Mackie: such properties would be “queer”, unlike anything else in the universe.',
          ],
        },
      ],
    },
    {
      heading: '4. Emotivism: Ayer',
      blocks: [
        { p: 'A. J. Ayer, in Language, Truth and Logic (1936, chapter 6), applied the verification principle to ethics. Moral statements are neither analytic nor empirically verifiable, so they are not factual. They are expressions of feeling.' },
        { p: 'Saying “stealing is wrong” evinces disapproval of stealing, as if one said “stealing!” in a horrified tone. This is often called the “boo-hurrah” theory. Moral argument is really about facts (what happened, what the consequences are), or attempts to change others’ feelings.' },
        { p: 'C. L. Stevenson developed emotivism: moral statements express attitudes and also try to persuade others to share them.' },
        { p: 'Application to relativism: if moral statements only express feelings, there are no objective moral truths. What is right is relative to individuals and their attitudes.' },
        {
          strengths: [
            'Explains why moral disagreements are so hard to resolve.',
            'Fits a scientific, empiricist view of the world.',
            'Explains the emotional force of moral language.',
          ],
          weaknesses: [
            'Based on the verification principle, which is self-refuting.',
            'We seem to reason about morals, not just emote.',
            'Implies the Holocaust was not really wrong, only disliked.',
            'Rachels: emotivism cannot explain moral progress.',
          ],
        },
      ],
    },
    {
      heading: '5. Mackie: error theory',
      blocks: [
        { p: 'J. L. Mackie, in Ethics: Inventing Right and Wrong (1977), argues that moral statements are cognitive: they try to describe objective moral facts. But there are no such facts, so every moral statement is false.' },
        {
          list: [
            'The argument from relativity: moral codes vary greatly between societies, which is better explained by different ways of life than by perception of objective values.',
            'The argument from queerness: objective values would be very strange entities, unlike anything else, and would need a strange faculty to detect them.',
          ],
        },
        { p: 'We invent right and wrong, but morality is still useful for living together.' },
      ],
    },
  ],
  debates: [
    {
      question: 'Is the meaning of “good” the defining question in ethics?',
      for: [
        'Moore: until we know what good means, normative ethics has no foundation.',
        'Every normative theory assumes a meaning of good.',
      ],
      against: [
        'Practical ethics (euthanasia, business) can proceed without settling meta-ethics.',
        'Aristotle and Aquinas focus on how to live, not definitions.',
      ],
      judgement: 'The meaning of good is foundational, but it need not be settled first; ethics can make progress on practical questions alongside it.',
    },
    {
      question: 'Do ethical terms have an objective basis, or reflect only the mind of the speaker?',
      for: [
        'Objective: naturalism and intuitionism; some acts seem wrong in every culture.',
      ],
      against: [
        'Subjective: emotivism and Mackie; disagreement and cultural variety suggest morals are invented.',
      ],
      judgement: 'Widespread agreement on basic values (Ross’ duties) gives some support to objectivity, but how to justify moral facts remains unresolved.',
    },
    {
      question: 'Do people just know right and wrong by common sense?',
      for: [
        'Intuitionism: basic truths are self-evident.',
        'Synderesis (Aquinas): everyone knows to do good and avoid evil.',
      ],
      against: [
        'Intuitions have differed widely in history (slavery was once accepted).',
        'Freud: “common sense” morality is internalised social conditioning.',
      ],
      judgement: 'People do have strong shared intuitions, but they need reasoning to test them, as the history of slavery shows.',
    },
  ],
  essayPlan: {
    question: '“Ethical statements are just expressions of emotion.” Discuss.',
    thesis: 'Emotivism captures the emotional force of moral language, but fails because moral reasoning and moral progress show that ethical statements are more than emotion.',
    paragraphs: [
      'Ayer’s emotivism: the verification principle and the boo-hurrah theory; Stevenson.',
      'Strength: explains disagreement and fits empiricism. Weakness: the verification principle is self-refuting.',
      'Naturalism and intuitionism as cognitivist alternatives, and their problems (is-ought gap, queerness).',
      'Moral reasoning and progress: emotivism cannot explain why abolishing slavery was an improvement.',
    ],
    conclusion: 'Ethical statements are not just expressions of emotion: they express attitudes, but they also make claims we can reason about, even if the nature of moral facts remains disputed.',
  },
  terms: [
    ['Meta-ethics', 'The study of the meaning of moral language.'],
    ['Cognitivism', 'Moral statements can be true or false.'],
    ['Non-cognitivism', 'Moral statements are not factual.'],
    ['Naturalism', 'Moral values defined by natural properties.'],
    ['Naturalistic fallacy', 'Moore: defining good in natural terms.'],
    ['Open question argument', 'Moore: it is always open to ask whether a natural property is good.'],
    ['Intuitionism', 'Moral truths are self-evident and known by intuition.'],
    ['Prima facie duty', 'Ross: a duty that holds unless overridden by a stronger one.'],
    ['Emotivism', 'Moral statements express approval or disapproval.'],
    ['Error theory', 'Mackie: moral statements aim at facts, but are all false.'],
    ['Is-ought gap', 'Hume: you cannot derive an ought from an is.'],
  ],
}
