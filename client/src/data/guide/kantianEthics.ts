import type { Guide } from './types'

/** Kantian ethics. */
export const KANTIAN_ETHICS: Guide = {
  nutshell: [
    'Kant’s ethics is deontological and absolutist: an action is right if it is done from duty, whatever the consequences. Morality is worked out by reason alone.',
    'The only thing good without qualification is a good will: the will to do your duty because it is your duty, not from feeling or self-interest.',
    'A hypothetical imperative says “if you want X, do Y”. It is not moral, because it depends on wants. The moral law is a categorical imperative: “do Y”, binding on every rational being.',
    'The categorical imperative has three formulations: universal law (could everyone act on your maxim?), end in itself (never treat people merely as a means) and the kingdom of ends (act as a member of a society of rational beings who all treat each other as ends).',
    'In acting morally we must assume three postulates: freedom, immortality and God.',
    'The exam asks whether Kant is a helpful method, whether duty decides right and wrong, whether it is too abstract, and whether it relies so much on reason that it ignores love and empathy.',
  ],
  checklist: [
    'Duty: its origins in deontological and absolutist approaches',
    'The hypothetical imperative, and why it is not the imperative of morality',
    'The categorical imperative and why it is the imperative of morality',
    'Formulation 1: the law of nature (universal law)',
    'Formulation 2: the end in itself',
    'Formulation 3: the kingdom of ends',
    'The three postulates: freedom, immortality, God',
    'Source: Groundwork of the Metaphysic of Morals, Chapter 2',
  ],
  sections: [
    {
      heading: '1. Duty and the good will',
      blocks: [
        { p: 'Immanuel Kant (1724–1804) wrote the Groundwork of the Metaphysic of Morals (1785). He believed morality must be based on reason, so that it applies to every rational being, and is a priori (not based on experience or consequences).' },
        { quote: 'It is impossible to conceive anything at all in the world, or even out of it, which can be taken as good without qualification, except a good will.', source: 'Kant, Groundwork, opening of Section I' },
        { p: 'Talents (intelligence, courage) and gifts of fortune (wealth, health) can be used badly. Only a good will is good in itself. A good will acts from duty: doing the right thing because it is right.' },
        { p: 'Kant’s shopkeeper: a shopkeeper who gives correct change only because cheating would be bad for business acts in accordance with duty, but not from duty. His act is right, but it has no moral worth.' },
        {
          table: {
            head: ['', 'Deontological', 'Teleological'],
            rows: [
              ['Focus', 'The act and its motive (duty)', 'The consequences'],
              ['Examples', 'Kant, natural law (in part)', 'Utilitarianism, situation ethics'],
              ['Rules', 'Absolute', 'Relative to outcomes'],
            ],
          },
        },
      ],
    },
    {
      heading: '2. Hypothetical and categorical imperatives',
      blocks: [
        {
          table: {
            head: ['', 'Hypothetical imperative', 'Categorical imperative'],
            rows: [
              ['Form', '“If you want X, do Y”', '“Do Y”'],
              ['Example', '“If you want to pass, revise”', '“Do not lie”'],
              ['Binding on', 'Only those who want X', 'All rational beings'],
              ['Moral?', 'No: depends on desires', 'Yes: good in itself, regardless of consequences'],
            ],
          },
        },
        { p: 'Morality cannot be hypothetical, because then someone who did not want the goal would have no reason to be moral. The moral law must bind everyone unconditionally, like a law of logic.' },
      ],
    },
    {
      heading: '3. The three formulations of the categorical imperative',
      blocks: [
        { quote: 'Act only according to that maxim whereby you can at the same time will that it should become a universal law.', source: 'Kant, Groundwork, Section II' },
        { p: 'Formulation 1, the law of nature: a maxim is the rule behind your action. Test it by asking whether it could become a universal law.' },
        {
          list: [
            'Contradiction in conception: the maxim cannot even be imagined as universal. Lying promises (“I will promise to repay money I cannot repay”): if everyone did this, nobody would believe promises, so the maxim destroys itself. This gives a perfect duty (never do it).',
            'Contradiction in will: the maxim could exist universally, but no rational person could will it. Never helping others in need: a world like this could exist, but we would not want it, since we all need help sometimes. This gives an imperfect duty (do it sometimes).',
          ],
        },
        { p: 'Formulation 2, the end in itself: act so that you treat humanity, in yourself or anyone else, never merely as a means, but always also as an end. People have dignity because they are rational and autonomous. Using a taxi driver is fine; treating them as merely a tool (not paying, deceiving) is not.' },
        { p: 'Formulation 3, the kingdom of ends: act as if you were a law-making member of a kingdom of ends: an ideal society of rational beings, each of whom makes the moral law and treats every other as an end.' },
        { tip: 'Use a single example through all three formulations (lying promises works for every one): it shows you understand how they fit together.' },
      ],
    },
    {
      heading: '4. The three postulates',
      blocks: [
        { p: 'In the Critique of Practical Reason, Kant argues that when we obey the moral law we are assuming three things, which cannot be proved but must be accepted.' },
        {
          table: {
            head: ['Postulate', 'Why we must accept it'],
            rows: [
              ['Freedom', '“Ought implies can”: if we are obliged to do something, we must be free to do it.'],
              ['Immortality', 'We should aim at the highest good (summum bonum): perfect virtue rewarded with happiness. This cannot be reached in one lifetime, so the soul must continue.'],
              ['God', 'Only God can guarantee that virtue and happiness are finally brought together.'],
            ],
          },
        },
      ],
    },
    {
      heading: '5. Strengths, weaknesses and an application',
      blocks: [
        {
          strengths: [
            'Respects human dignity and rights (formulation 2).',
            'Universal and impartial: the same rules for everyone.',
            'Clear absolute duties (do not lie, do not murder).',
            'Motive matters, which fits our intuitions.',
          ],
          weaknesses: [
            'The murderer at the door: Kant says you must not lie even to a murderer looking for your friend. This seems monstrous.',
            'Conflicting duties: Kant gives no way to choose between them. W. D. Ross’ prima facie duties offer a fix.',
            'Ignores consequences, which often matter morally.',
            'Too abstract, and too focused on reason: feelings such as love and compassion seem to lack moral worth.',
            'Hegel: the universal law test is “empty formalism”: almost any maxim can be universalised if described precisely enough.',
          ],
        },
        { scholar: 'Onora O’Neill, “Kantian Approaches to Some Famine Problems”', view: 'Kant can be applied to real issues: we must not treat famine victims merely as means (e.g. through exploitative trade or deceptive aid), and we have a duty of beneficence to help them develop their own capacity to act.' },
      ],
    },
  ],
  debates: [
    {
      question: 'Is Kantian ethics a helpful method of moral decision-making?',
      for: [
        'Clear tests (universalise, respect persons) that anyone can apply.',
        'Protects individuals from being sacrificed for the majority.',
      ],
      against: [
        'Conflicting duties leave us stuck.',
        'Rigid: the murderer at the door.',
      ],
      judgement: 'Kant is helpful for identifying what we must never do (use people), but less helpful in dilemmas where duties clash.',
    },
    {
      question: 'Is Kantian ethics too abstract to apply?',
      for: [
        'Maxims can be described in many ways, so the test can give any answer.',
        'Real decisions are complex and involve consequences.',
      ],
      against: [
        'O’Neill applies it effectively to famine.',
        'Formulation 2 is simple and widely used (medical consent).',
      ],
      judgement: 'The first formulation is abstract, but the second is concrete and practical, so Kant is applicable.',
    },
    {
      question: 'Does Kant rely too much on reason and ignore love, sympathy and empathy?',
      for: [
        'The shopkeeper and the person who helps from compassion have no moral worth, which seems wrong.',
        'Care ethics and virtue ethics give emotions a central place.',
      ],
      against: [
        'Emotions are unreliable and partial; reason makes morality fair.',
        'Kant allows feelings, as long as duty is the motive.',
      ],
      judgement: 'Kant is right that morality must not depend on feelings, but wrong to deny moral worth to compassionate acts; this is a real weakness.',
    },
  ],
  essayPlan: {
    question: '“Kantian ethics is too abstract to be useful.” Discuss.',
    thesis: 'Kant’s universal law test is abstract, but the end-in-itself formulation makes his ethics useful, especially for protecting human dignity.',
    paragraphs: [
      'Duty, the good will and the categorical imperative.',
      'Universal law: contradiction in conception and will; Hegel’s empty formalism and the problem of describing maxims.',
      'End in itself and kingdom of ends: practical, as in O’Neill on famine and medical consent.',
      'Rigidity and conflicts of duty (murderer at the door), and Ross as a fix.',
    ],
    conclusion: 'Kant’s ethics is not too abstract to be useful: its central idea, respect for persons, is one of the most practical principles in ethics, even though his absolutism needs softening.',
  },
  terms: [
    ['Deontological', 'Ethics based on duty and the nature of the act.'],
    ['Good will', 'The will to do duty for duty’s sake.'],
    ['Maxim', 'The rule behind an action.'],
    ['Hypothetical imperative', 'A command depending on a desired goal.'],
    ['Categorical imperative', 'An unconditional command, binding on all rational beings.'],
    ['Perfect duty', 'A duty that must always be followed (from contradiction in conception).'],
    ['Imperfect duty', 'A duty to be followed sometimes (from contradiction in will).'],
    ['Kingdom of ends', 'An ideal community of rational beings treating each other as ends.'],
    ['Summum bonum', 'The highest good: virtue rewarded with happiness.'],
    ['Autonomy', 'Self-governance by reason.'],
  ],
}
