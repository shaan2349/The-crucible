import type { Guide } from './types'

/** Utilitarianism. */
export const UTILITARIANISM: Guide = {
  nutshell: [
    'Utilitarianism is teleological and consequentialist: the right action is the one that produces the greatest balance of good over evil (pleasure over pain), for the greatest number.',
    'Jeremy Bentham: pleasure and pain are the only things that matter. His hedonic calculus measures pleasure by seven factors, including intensity, duration and extent.',
    'J. S. Mill: some pleasures are higher (intellectual, moral) and some lower (bodily); quality matters, not just quantity.',
    'Act utilitarianism (Bentham) calculates the consequences of each situation separately. Rule utilitarianism (often linked to Mill) follows rules that generally lead to the greatest good.',
    'Peter Singer’s preference utilitarianism aims to satisfy the preferences of all those affected, including animals.',
    'The exam asks whether it is a helpful method, whether right and wrong can be based on utility, and whether pleasure or good can actually be measured.',
  ],
  checklist: [
    'Utility: the greatest balance of good over evil, in teleological and relativist approaches',
    'The hedonic calculus: what it is and its use to measure individual pleasure',
    'Act utilitarianism: each situation on its own merits',
    'Rule utilitarianism: following rules that lead to the greatest good, promoting the common good',
  ],
  sections: [
    {
      heading: '1. Bentham and the principle of utility',
      blocks: [
        { p: 'Jeremy Bentham (1748–1832), a social reformer, wrote An Introduction to the Principles of Morals and Legislation (1789).' },
        { quote: 'Nature has placed mankind under the governance of two sovereign masters, pain and pleasure.', source: 'Bentham, An Introduction to the Principles of Morals and Legislation, chapter 1' },
        { p: 'Bentham was a psychological hedonist (we all seek pleasure) and an ethical hedonist (pleasure is the only good). The principle of utility: an action is right if it tends to produce the greatest happiness of the greatest number.' },
        { p: 'It is relativist: no action is right or wrong in itself; it depends on the consequences in each case. It is democratic: “each to count for one, and none for more than one”.' },
      ],
    },
    {
      heading: '2. The hedonic calculus',
      blocks: [
        { p: 'The hedonic (felicific) calculus measures the pleasure and pain an action would cause, so that we can compare options.' },
        {
          table: {
            head: ['Factor', 'Question'],
            rows: [
              ['Intensity', 'How strong is the pleasure?'],
              ['Duration', 'How long will it last?'],
              ['Certainty', 'How likely is it?'],
              ['Propinquity (remoteness)', 'How soon will it come?'],
              ['Fecundity', 'Will it lead to more pleasures?'],
              ['Purity', 'Is it free from pain afterwards?'],
              ['Extent', 'How many people will it affect?'],
            ],
          },
        },
        { p: 'Bentham said quantity is what matters: “the game of push-pin is of equal value with the arts and sciences of music and poetry”, if it gives as much pleasure.' },
        {
          strengths: [
            'Gives a practical, step-by-step way of comparing actions.',
            'Considers everyone affected equally.',
          ],
          weaknesses: [
            'Pleasures cannot really be measured or compared on one scale.',
            'Consequences are hard to predict.',
            'Too slow for real decisions.',
          ],
        },
      ],
    },
    {
      heading: '3. Mill: higher and lower pleasures',
      blocks: [
        { p: 'John Stuart Mill (1806–1873), in Utilitarianism (1863), responded to the charge that Bentham’s theory was a “doctrine worthy only of swine”.' },
        { quote: 'It is better to be a human being dissatisfied than a pig satisfied; better to be Socrates dissatisfied than a fool satisfied.', source: 'Mill, Utilitarianism, chapter 2' },
        {
          list: [
            'Higher pleasures (intellectual, aesthetic, moral) are of a higher quality than lower pleasures (eating, sex, sleep).',
            'The test: competent judges who have experienced both prefer the higher.',
            'Mill also argued that justice and rights are rules that, generally followed, produce the most happiness; he is often seen as a rule utilitarian.',
            'Harm principle (On Liberty): the only reason to restrict someone’s freedom is to prevent harm to others.',
          ],
        },
        { p: 'Criticism: Mill’s distinction is elitist (who decides what is “higher”?), and it abandons pure hedonism, since quality is something other than pleasure.' },
      ],
    },
    {
      heading: '4. Act and rule utilitarianism',
      blocks: [
        {
          table: {
            head: ['', 'Act utilitarianism', 'Rule utilitarianism'],
            rows: [
              ['Method', 'Calculate the consequences of each situation on its own merits', 'Follow accepted rules that generally lead to the greatest good'],
              ['Associated with', 'Bentham', 'Mill (on many readings)'],
              ['Strength', 'Flexible: always the best outcome in the case', 'Protects rights and the common good; predictable'],
              ['Weakness', 'Can justify terrible acts (punishing an innocent to stop a riot)', 'Rule worship: following a rule when breaking it would be better'],
            ],
          },
        },
        { p: 'Strong rule utilitarianism: never break the rules. Weak rule utilitarianism: break them in exceptional circumstances where the result is clearly better. Critics such as J. J. C. Smart say weak rule utilitarianism collapses back into act utilitarianism.' },
        { tip: 'Use the example of a surgeon killing one healthy patient to save five with his organs: act utilitarianism seems to allow it; rule utilitarianism forbids it, because a rule allowing it would cause general fear.' },
      ],
    },
    {
      heading: '5. Singer: preference utilitarianism',
      blocks: [
        { p: 'Peter Singer (Practical Ethics, 1993) argues that we should act to satisfy the preferences (interests) of all those affected, not simply maximise pleasure.' },
        {
          list: [
            'The equal consideration of interests: like interests count equally, whoever has them.',
            'Animals have an interest in not suffering, so their suffering counts (speciesism is a prejudice, like racism).',
            'Distance does not matter: we have a duty to help people in famine far away as much as people nearby.',
          ],
        },
        { p: 'R. M. Hare also developed preference utilitarianism.' },
      ],
    },
    {
      heading: '6. Strengths and weaknesses',
      blocks: [
        {
          strengths: [
            'Common sense: consequences matter morally.',
            'Equal and impartial: everyone counts.',
            'Secular and rational: no need for religious belief.',
            'Practical: used in public policy and medical rationing (NICE).',
          ],
          weaknesses: [
            'Tyranny of the majority: minorities can be sacrificed.',
            'Ignores justice and rights (the innocent scapegoat).',
            'Cannot measure or compare pleasures.',
            'Cannot predict consequences reliably.',
            'Bernard Williams’ Jim and the Indians: it ignores integrity, treating people as channels for producing good outcomes.',
          ],
        },
      ],
    },
  ],
  debates: [
    {
      question: 'Is utilitarianism a helpful method of moral decision-making?',
      for: [
        'Gives a clear goal (maximise happiness) and a method (the calculus).',
        'Works well for public policy decisions.',
      ],
      against: [
        'Prediction and measurement are unreliable.',
        'Can justify injustice.',
      ],
      judgement: 'Rule utilitarianism is helpful for policy and laws, but act utilitarianism is unreliable for individual dilemmas.',
    },
    {
      question: 'Can right and wrong be based on utility?',
      for: [
        'Happiness and suffering are what matter to people.',
      ],
      against: [
        'Some acts are wrong whatever the outcome (punishing the innocent).',
        'Kant: people must never be used merely as means.',
      ],
      judgement: 'Utility is an important part of morality but cannot be the whole of it, because it cannot explain the wrongness of injustice.',
    },
    {
      question: 'Is it possible to measure good or pleasure?',
      for: [
        'Rough comparisons are possible and are used in medicine (quality-adjusted life years) and economics.',
      ],
      against: [
        'Pleasures are subjective and incomparable.',
        'Mill’s higher and lower pleasures cannot go on one scale.',
      ],
      judgement: 'Precise measurement is impossible, but rough comparisons are enough for many practical decisions; Singer’s preferences are easier to compare than Bentham’s pleasures.',
    },
  ],
  essayPlan: {
    question: '“Utilitarianism is a helpful method of moral decision-making.” Discuss.',
    thesis: 'Rule utilitarianism is helpful, especially for public decisions, but act utilitarianism fails because it cannot measure pleasure and can justify injustice.',
    paragraphs: [
      'Bentham: the principle of utility and the hedonic calculus.',
      'Problems of measurement and prediction; Mill’s higher pleasures make measurement harder.',
      'Justice: act utilitarianism and the innocent scapegoat; rule utilitarianism’s answer.',
      'Singer’s preference utilitarianism as the strongest modern version.',
    ],
    conclusion: 'Utilitarianism is helpful when it is used as rule utilitarianism, guiding laws and policies, but unhelpful as a method for every individual choice.',
  },
  terms: [
    ['Utility', 'Usefulness in producing the greatest happiness.'],
    ['Teleological', 'Judging actions by their ends.'],
    ['Consequentialism', 'Rightness depends on consequences.'],
    ['Hedonism', 'Pleasure is the only good.'],
    ['Hedonic calculus', 'Bentham’s seven factors for measuring pleasure.'],
    ['Higher pleasures', 'Mill: intellectual, aesthetic and moral pleasures.'],
    ['Act utilitarianism', 'Calculate each situation separately.'],
    ['Rule utilitarianism', 'Follow rules that generally maximise good.'],
    ['Preference utilitarianism', 'Singer: satisfy the interests of all affected.'],
    ['Tyranny of the majority', 'The majority’s happiness overriding a minority’s rights.'],
  ],
}
