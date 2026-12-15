import type { Guide } from './types'

/** Natural law (Aquinas). */
export const NATURAL_LAW: Guide = {
  nutshell: [
    'Natural law is Aquinas’ ethical theory: God made everything with a purpose (telos), and humans can work out how to live well by using reason to discover the purposes built into human nature.',
    'It comes from Aristotle’s idea that everything has a final cause, developed by Aquinas in a Christian framework: our ultimate purpose is union with God.',
    'There are four tiers of law: eternal (God’s plan, fully known only to God), divine (revealed in the Bible), natural (God’s law in human nature, discovered by reason) and human (the laws of nations).',
    'The key precept is “do good and avoid evil”. From it come five primary precepts: preserve life, order society, worship God, educate children, reproduce. Secondary precepts apply them to situations.',
    'The doctrine of double effect allows an action with a bad side effect if the act itself is good, the bad effect is not intended, and there is a proportionate reason.',
    'The exam asks whether natural law is a helpful method, whether goodness can be based on telos, whether humans and the universe really have a telos, and whether double effect works.',
  ],
  checklist: [
    'Telos: its origins in Aristotle and development in Aquinas',
    'The four tiers of law (eternal, divine, natural, human) and how they relate',
    'The key precept: do good, avoid evil',
    'The five primary precepts and how they relate to secondary precepts',
    'The doctrine of double effect (in the debates)',
    'Source: Summa Theologica I–II, questions 93–95',
  ],
  sections: [
    {
      heading: '1. Telos: from Aristotle to Aquinas',
      blocks: [
        { p: 'Aristotle argued that everything has a final cause or telos: the purpose it naturally aims at. A good knife cuts well. A good human is one who fulfils the human telos, which is eudaimonia (flourishing), achieved by living according to reason.' },
        { p: 'Thomas Aquinas (1225–1274) took this up in a Christian framework. God created everything with a purpose. The ultimate human telos is union with God in the beatific vision (seeing God after death). In this life, we move towards it by acting in line with our nature as rational creatures.' },
        { p: 'So for Aquinas, an action is good if it fulfils the purposes God built into human nature, and bad if it goes against them.' },
        { tip: 'Natural law is deontological in that it gives fixed rules (precepts), but it is grounded in a teleological view of nature. Say both.' },
      ],
    },
    {
      heading: '2. The four tiers of law',
      blocks: [
        {
          table: {
            head: ['Law', 'What it is', 'How we know it'],
            rows: [
              ['Eternal law', 'The principles by which God made and controls the universe', 'Fully known only to God'],
              ['Divine law', 'God’s law revealed in the Bible, especially the Ten Commandments and the Sermon on the Mount', 'Revelation'],
              ['Natural law', 'The moral law of God within human nature', 'Reason'],
              ['Human law', 'The laws of nations', 'Made by governments; should follow natural law'],
            ],
          },
        },
        { p: 'How they relate: natural law is human reason’s share in God’s eternal law. Divine law is needed because reason can go wrong and because our final goal (God) is beyond reason. Human law should be derived from natural law; an unjust human law that contradicts it is not really a law.' },
      ],
    },
    {
      heading: '3. The precepts',
      blocks: [
        { quote: 'Good is to be done and pursued, and evil is to be avoided.', source: 'Aquinas, Summa Theologica I–II, q.94, a.2' },
        { p: 'Synderesis is the innate, God-given tendency to know and follow this first principle. All humans have it. Conscientia (conscience) is reason applying it to particular situations.' },
        {
          table: {
            head: ['Primary precept', 'Example of a secondary precept'],
            rows: [
              ['Preservation of life', 'Do not commit murder or suicide'],
              ['Ordering of society', 'Do not steal; obey just laws'],
              ['Worship of God', 'Keep the Sabbath'],
              ['Education of children', 'Parents should teach and care for children'],
              ['Reproduction', 'Sex should be open to procreation (so no contraception, in Catholic teaching)'],
            ],
          },
        },
        { p: 'Primary precepts are absolute and the same for everyone. Secondary precepts are derived from them by reason. They are generally true but can be less certain and can change with circumstances (Aquinas says, for example, that returning borrowed goods is generally right but not if they will be used to attack your country).' },
        { p: 'A useful way to remember the primary precepts is POWER: Preserve life, Ordered society, Worship God, Educate children, Reproduce.' },
      ],
    },
    {
      heading: '4. Real and apparent goods; interior and exterior acts',
      blocks: [
        { p: 'Humans always aim at what seems good. When we do wrong, it is because we pursue an apparent good (something that seems good but does not fulfil our nature, like an affair) instead of a real good. Wrongdoing is a failure of reason, not a desire for evil.' },
        { p: 'Aquinas distinguishes interior acts (the intention) from exterior acts (the action). Both must be good. Giving to charity to look generous is a good exterior act with a bad interior act; helping someone to steal is the reverse.' },
      ],
    },
    {
      heading: '5. The doctrine of double effect',
      blocks: [
        { p: 'Aquinas discusses killing in self-defence (Summa II–II, q.64, a.7). One act can have two effects: saving my life (intended) and killing the attacker (foreseen but not intended). The act is allowed if:' },
        {
          list: [
            'The act itself is good or neutral (defending yourself).',
            'The bad effect is not intended, only foreseen.',
            'The good effect does not come about by means of the bad effect.',
            'There is a proportionate reason: the good outweighs the harm (using no more force than necessary).',
          ],
        },
        { p: 'Modern example: a pregnant woman with uterine cancer may have a hysterectomy to save her life, though the fetus dies, because the death is a side effect. Directly killing the fetus would not be allowed.' },
        {
          strengths: [
            'Allows a strict rule-based theory to handle hard cases.',
            'Matches the intuition that intention matters.',
          ],
          weaknesses: [
            'The line between intending and foreseeing is hard to draw; it can feel like word play.',
            'Consequentialists say if the outcome is the same, intention is irrelevant.',
          ],
        },
      ],
    },
    {
      heading: '6. Strengths and weaknesses of natural law',
      blocks: [
        {
          strengths: [
            'Gives clear, universal rules, so it is consistent and fair.',
            'Based on reason, so available to everyone, religious or not.',
            'Recognises shared human values (life, society, education).',
            'Still underlies Catholic teaching (Catechism 1954–1960) and ideas of human rights.',
          ],
          weaknesses: [
            'Hume’s is-ought gap and Moore’s naturalistic fallacy: you cannot move from what is natural to what ought to be done.',
            'Evolution suggests nature has no designed purposes.',
            'Too rigid in hard cases (contraception to prevent HIV).',
            'What is “natural” is disputed: homosexuality occurs in nature, and sex has purposes besides reproduction.',
            'Aquinas assumes one human nature; people differ.',
          ],
        },
        { p: 'Proportionalism (Bernard Hoose) is a modern revision: precepts are generally right, but may be broken if there is a proportionate reason. The Catholic Church rejected it in Veritatis Splendor (1993).' },
      ],
    },
  ],
  debates: [
    {
      question: 'Does natural law provide a helpful method of moral decision-making?',
      for: [
        'Clear rules make decisions easy and consistent.',
        'Accessible to everyone by reason.',
        'Double effect gives flexibility in hard cases.',
      ],
      against: [
        'Rigid in complex situations; ignores consequences.',
        'Secondary precepts are disputed (contraception, homosexuality).',
      ],
      judgement: 'Natural law is helpful as a framework of basic goods, but needs flexibility (as proportionalism suggests) to be usable in complex modern cases.',
    },
    {
      question: 'Can goodness be based on whether something fulfils its telos?',
      for: [
        'Fits how we judge knives, doctors and athletes: by how they fulfil their purpose.',
        'Aristotle and Aquinas give a rich account of human flourishing.',
      ],
      against: [
        'The naturalistic fallacy: “natural” does not mean “good”.',
        'Darwin: nature has no designed purposes, only adaptations.',
      ],
      judgement: 'Telos works if there is a designer; without that belief, it gives at most a theory of flourishing, not a theory of moral obligation.',
    },
    {
      question: 'Does human nature have an orientation towards the good?',
      for: [
        'Synderesis: people across cultures recognise basic goods.',
        'Most wrongdoing pursues an apparent good, as Aquinas says.',
      ],
      against: [
        'Augustine: human nature is corrupted by original sin.',
        'Evil acts such as genocide suggest humans are not naturally oriented to good.',
      ],
      judgement: 'Aquinas is more optimistic than Augustine, and the evidence of shared values gives him some support, but human evil shows the orientation is weak.',
    },
    {
      question: 'Can double effect justify killing in self-defence?',
      for: [
        'Intention genuinely matters morally (killing in panic vs murder).',
      ],
      against: [
        'Consequences are the same; the distinction may be convenient.',
      ],
      judgement: 'Double effect gives a reasonable justification for self-defence, but its use in medicine is more open to the charge of hair-splitting.',
    },
  ],
  essayPlan: {
    question: '“Natural law is a helpful method of moral decision-making.” Discuss.',
    thesis: 'Natural law is helpful because it identifies real human goods, but its rigid secondary precepts make it unhelpful in many modern cases.',
    paragraphs: [
      'Telos, four tiers of law and the precepts: how decisions are made.',
      'Strengths: clarity, universality, based on reason.',
      'Weaknesses: the is-ought gap and rigidity, with an example (contraception).',
      'Double effect and proportionalism as attempts to add flexibility; are they successful?',
    ],
    conclusion: 'Natural law is helpful at the level of primary precepts, which most people share, but less helpful at the level of secondary precepts unless it allows the flexibility proportionalism offers.',
  },
  terms: [
    ['Telos', 'Purpose or end.'],
    ['Eternal law', 'God’s plan for the universe.'],
    ['Divine law', 'God’s law revealed in the Bible.'],
    ['Natural law', 'God’s moral law in human nature, known by reason.'],
    ['Human law', 'The laws of states.'],
    ['Synderesis', 'The innate tendency to do good and avoid evil.'],
    ['Primary precepts', 'The five basic purposes of human life.'],
    ['Secondary precepts', 'Rules derived from the primary precepts.'],
    ['Apparent good', 'Something that seems good but does not fulfil human nature.'],
    ['Double effect', 'An act with a good intended effect and a foreseen bad side effect.'],
    ['Proportionalism', 'Precepts can be broken for a proportionate reason.'],
  ],
}
