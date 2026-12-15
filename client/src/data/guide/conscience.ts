import type { Guide } from './types'

/** Conscience: Aquinas and Freud. */
export const CONSCIENCE: Guide = {
  nutshell: [
    'Conscience is the faculty or process by which we judge right and wrong. The specification compares a theological approach (Aquinas) with a psychological one (Freud).',
    'Aquinas: conscience is reason making moral judgements. Ratio is the reason God gives every person; synderesis is our inner principle directing us to good; conscientia is reason applying it to particular cases.',
    'Conscience can err. Vincible ignorance is ignorance we are responsible for (and to blame for); invincible ignorance is ignorance we could not help (not to blame).',
    'Freud: conscience is part of the super-ego, formed in childhood by internalising the rules of parents and society. It produces guilt when the ego gives in to the id.',
    'Freud’s structure of the mind: the id (instinctive desires seeking pleasure), the ego (mediating with reality) and the super-ego (internalised ideals, punishing with guilt).',
    'The exam compares guilt, God’s role and decision-making in each, asks whether conscience is linked to reason or the unconscious, and whether conscience exists at all or is an umbrella term.',
  ],
  checklist: [
    'Aquinas: ratio (reason in every person, made in God’s image)',
    'Aquinas: synderesis (inner principle directing towards good)',
    'Aquinas: conscientia (reason making moral judgements)',
    'Aquinas: vincible and invincible ignorance',
    'Freud: psychosexual development (early awareness of libido)',
    'Freud: id, ego and super-ego',
    'Sources: Aquinas, Summa Theologica I q.79; Freud, The Ego and the Id',
  ],
  sections: [
    {
      heading: '1. Aquinas: conscience as reason',
      blocks: [
        { p: 'For Aquinas, conscience is not a separate voice or feeling. It is reason working on moral questions.' },
        {
          table: {
            head: ['Term', 'Meaning'],
            rows: [
              ['Ratio', 'Reason, placed in every person because they are made in the image of God.'],
              ['Synderesis', 'An inner principle directing us towards good and away from evil. It never errs: everyone knows to do good and avoid evil.'],
              ['Conscientia', 'A person’s reason making moral judgements about particular situations. It can err.'],
            ],
          },
        },
        { p: 'Conscientia works in two ways: it judges what to do before acting, and afterwards it bears witness, accusing or excusing us (which is where guilt comes from).' },
        { p: 'Conscience can be mistaken because we apply principles wrongly, or lack knowledge.' },
        {
          table: {
            head: ['Ignorance', 'Meaning', 'Blame?', 'Example'],
            rows: [
              ['Vincible', 'Lack of knowledge for which a person is responsible: they could and should have known', 'Yes', 'A doctor who does not bother to check a patient’s allergies'],
              ['Invincible', 'Lack of knowledge for which a person is not responsible: they could not have known', 'No', 'Someone raised in a culture where a wrong was accepted, with no way to know better'],
            ],
          },
        },
        { p: 'Aquinas holds that we must always follow our conscience, even if it is mistaken, because acting against it is acting against what we believe to be right. But we also have a duty to inform our conscience well.' },
        {
          strengths: [
            'Explains why people across cultures share basic morals (synderesis).',
            'Explains moral mistakes and degrees of blame.',
            'Treats people as responsible, rational agents.',
          ],
          weaknesses: [
            'Assumes God and a designed human nature.',
            'Reason can be used to justify terrible acts.',
            'Does not explain irrational guilt (feeling guilty for things that were not wrong).',
          ],
        },
      ],
    },
    {
      heading: '2. Freud: conscience as the super-ego',
      blocks: [
        { p: 'Sigmund Freud (1856–1939), the founder of psychoanalysis, saw conscience as a product of the unconscious mind and childhood experience, not of God or reason.' },
        {
          table: {
            head: ['Part', 'What it does'],
            rows: [
              ['Id', 'Instinctive impulses that seek satisfaction in pleasure (the pleasure principle). Present from birth; includes the libido.'],
              ['Ego', 'Mediates between the id and the demands of social interaction and reality (the reality principle).'],
              ['Super-ego', 'Opposes the id, based on internalised ideals from parents and society. Tries to make the ego behave morally, and punishes with guilt.'],
            ],
          },
        },
        { p: 'Psychosexual development: Freud believed children have early awareness of the libido (sexual energy) and pass through oral, anal and phallic stages. In the phallic stage, the Oedipus complex arises: a boy desires his mother and sees his father as a rival, but fears punishment. He resolves this by identifying with the father and internalising his rules. This forms the super-ego.' },
        { p: 'So conscience is the voice of internalised parental and social authority. Guilt is the tension between the super-ego and the ego. Too strong a super-ego can lead to neurosis and excessive guilt.' },
        { p: 'Erich Fromm (Man for Himself, 1947) distinguished an authoritarian conscience (the internalised voice of authority, like Freud’s super-ego) from a humanistic conscience (our own voice calling us to develop our potential).' },
        {
          strengths: [
            'Explains irrational guilt and why conscience can be harsh.',
            'Explains why consciences differ by upbringing and culture.',
            'Fits evidence that moral attitudes are learned.',
          ],
          weaknesses: [
            'Untestable: Freud’s theories cannot be falsified (Popper).',
            'Based on a small number of patients in Vienna.',
            'The Oedipus complex is widely rejected today.',
            'Cannot explain people who go against their upbringing for moral reasons (reformers).',
          ],
        },
      ],
    },
    {
      heading: '3. Aquinas and Freud compared',
      blocks: [
        {
          table: {
            head: ['', 'Aquinas', 'Freud'],
            rows: [
              ['Source of conscience', 'God-given reason', 'Parents and society, internalised in childhood'],
              ['Nature', 'Rational, conscious', 'Largely unconscious'],
              ['Guilt', 'A sign of real wrongdoing; leads to repentance', 'Tension between super-ego and ego; can be unhealthy'],
              ['God', 'Present: conscience reflects God’s law', 'Absent: God is an illusion, a projected father figure'],
              ['Decision-making', 'Reason applies principles to situations', 'The ego balances the id’s desires and the super-ego’s demands'],
              ['Can it be wrong?', 'Yes (conscientia errs; ignorance)', 'Yes (it reflects whatever was learned)'],
            ],
          },
        },
        { tip: 'Both agree conscience can be mistaken and that it develops. This is a good point of comparison before the differences.' },
      ],
    },
  ],
  debates: [
    {
      question: 'Is conscience linked to reason or to the unconscious mind?',
      for: [
        'Reason: we can think through moral problems and change our minds (Aquinas).',
      ],
      against: [
        'Unconscious: guilt often appears without reasoning, and early experiences shape it (Freud).',
      ],
      judgement: 'Conscience involves both: early, unconscious formation (Freud) and later rational reflection (Aquinas). A mature conscience is one where reason examines what upbringing gave us.',
    },
    {
      question: 'Does conscience exist, or is it an umbrella term?',
      for: [
        'Exists: Aquinas sees it as a definite act of reason; religious believers experience it as God’s voice.',
      ],
      against: [
        'Umbrella term: what we call conscience is a mix of culture, environment, genetic predisposition and education.',
        'Evolutionary psychology: moral feelings evolved to help group living.',
      ],
      judgement: 'There is no single faculty called conscience, but the word usefully names the real process of moral judgement, however it is formed.',
    },
    {
      question: 'Which better explains guilt: Aquinas or Freud?',
      for: [
        'Freud explains irrational and excessive guilt.',
      ],
      against: [
        'Aquinas explains appropriate guilt as recognising real wrongdoing.',
      ],
      judgement: 'Freud better explains unhealthy guilt; Aquinas better explains guilt as a guide to moral improvement.',
    },
  ],
  essayPlan: {
    question: 'Critically compare Aquinas’ and Freud’s views of conscience.',
    thesis: 'Freud explains how conscience is formed, but Aquinas explains how it can be a reliable moral guide, so Aquinas’ account is more useful for ethics.',
    paragraphs: [
      'Aquinas: ratio, synderesis, conscientia, vincible and invincible ignorance.',
      'Freud: id, ego, super-ego, psychosexual development and guilt.',
      'Comparison: guilt, God’s presence or absence, decision-making.',
      'Evaluation: Freud is empirically weak but explains irrational guilt; Aquinas assumes God but explains moral responsibility.',
    ],
    conclusion: 'The two accounts complement each other: Freud shows where conscience comes from, Aquinas shows what it should become.',
  },
  terms: [
    ['Ratio', 'Reason, given by God.'],
    ['Synderesis', 'The inner principle directing us to good.'],
    ['Conscientia', 'Reason applying moral principles to cases.'],
    ['Vincible ignorance', 'Ignorance for which we are responsible.'],
    ['Invincible ignorance', 'Ignorance for which we are not responsible.'],
    ['Id', 'Instinctive desires seeking pleasure.'],
    ['Ego', 'The part that mediates between id and reality.'],
    ['Super-ego', 'Internalised parental and social ideals; source of guilt.'],
    ['Libido', 'Sexual or life energy.'],
    ['Oedipus complex', 'Freud: a boy’s desire for his mother and rivalry with his father.'],
  ],
}
