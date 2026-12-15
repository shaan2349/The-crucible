import type { Guide } from './types'

/** Euthanasia. */
export const EUTHANASIA: Guide = {
  nutshell: [
    'Euthanasia means “good death”: deliberately ending a life to relieve suffering. Voluntary euthanasia is at the person’s request; non-voluntary is without their consent, because they cannot give it (for example, in a persistent vegetative state), with the consent of someone representing their interests.',
    'Sanctity of life is a religious idea: human life is made in God’s image and is sacred, so only God may end it.',
    'Quality of life is a secular idea: life has value because of certain qualities (awareness, relationships, freedom from pain), and if these are lost, ending it may be right.',
    'Natural law (preserve life) forbids euthanasia, though double effect allows pain relief that shortens life. Situation ethics may allow it if it is the most loving act.',
    'Autonomy: should people have complete control over their own lives and deaths?',
    'The exam asks how natural law and situation ethics apply, whether sanctity of life still has meaning, whether autonomy should be complete, and whether killing differs morally from letting die.',
  ],
  checklist: [
    'Sanctity of life: its religious origins (made in God’s image, sacred)',
    'Quality of life: its secular origins (life needs certain attributes to have value)',
    'Voluntary euthanasia and its use for incurable or terminal illness',
    'Non-voluntary euthanasia and its use for patients in a persistent vegetative state',
    'Applying natural law and situation ethics to euthanasia',
  ],
  sections: [
    {
      heading: '1. Types of euthanasia',
      blocks: [
        {
          table: {
            head: ['Type', 'Meaning'],
            rows: [
              ['Voluntary', 'At the request, or with the consent, of the person. Usually for incurable or terminal illness.'],
              ['Non-voluntary', 'The person cannot consent (coma, persistent vegetative state, a newborn); someone representing their interests consents.'],
              ['Involuntary', 'Against the person’s wishes. Almost universally condemned as murder.'],
              ['Active', 'A deliberate act ends life (a lethal injection).'],
              ['Passive', 'Treatment is withheld or withdrawn so the person dies (switching off a ventilator).'],
              ['Assisted dying', 'The person takes the final action themselves, with help (prescribed medication).'],
            ],
          },
        },
        { p: 'Law: assisted dying is legal in some places (Switzerland, the Netherlands, Belgium, Canada, several US states). In England and Wales, assisting suicide is a crime under the Suicide Act 1961; Parliament has been debating a bill on assisted dying for terminally ill adults, so check the current position. In the Tony Bland case (1993), the courts allowed doctors to withdraw feeding from a man in a persistent vegetative state.' },
      ],
    },
    {
      heading: '2. Sanctity of life',
      blocks: [
        { p: 'The religious origins: human life is made in God’s image (Genesis 1:27), so it is sacred and has a special value that does not depend on its quality.' },
        {
          list: [
            'Life is a gift from God, and only God may take it: “the Lord gave, and the Lord has taken away” (Job 1:21).',
            '“You shall not murder” (Exodus 20:13).',
            'God knew us before we were born (Jeremiah 1:5; Psalm 139).',
            'Suffering can have meaning, united with the suffering of Christ.',
          ],
        },
        { p: 'Strong sanctity of life: life must always be preserved. Weak sanctity of life: life is sacred, but it need not be preserved at all costs; it can be right to stop burdensome treatment.' },
        { p: 'The Catholic Declaration on Euthanasia (1980): nothing can authorise killing an innocent human being, but one may refuse “disproportionate” treatment, and pain relief that may shorten life is allowed (double effect). Hospice care is the Christian alternative.' },
      ],
    },
    {
      heading: '3. Quality of life and autonomy',
      blocks: [
        { p: 'Quality of life has secular origins: life is valuable because of what it contains, not just because it is biologically human. When pain, loss of awareness or loss of dignity remove these qualities, life may no longer be worth living for that person.' },
        { scholar: 'Jonathan Glover (Causing Death and Saving Life, 1977)', view: 'What matters is a “worthwhile life”, not life as such. Respect for a person’s autonomy is a strong reason to allow voluntary euthanasia.' },
        { scholar: 'Peter Singer (Rethinking Life and Death)', view: 'The traditional sanctity of life ethic has collapsed: medicine already makes quality-of-life decisions (withdrawing treatment). It should be replaced by an ethic based on personhood and quality of life.' },
        { p: 'Autonomy is the right to make decisions about your own life. Mill’s harm principle supports it: if an action harms no one else, the state should not stop it.' },
        { p: 'Arguments against complete autonomy: people under pressure (feeling a burden) may not choose freely; the slippery slope (from voluntary to non-voluntary to involuntary); doctors’ role is to heal, not kill (the Hippocratic tradition).' },
      ],
    },
    {
      heading: '4. Applying natural law',
      blocks: [
        { p: 'The primary precept to preserve life forbids voluntary euthanasia and suicide. Life has an intrinsic purpose given by God.' },
        {
          list: [
            'Double effect: giving high doses of painkillers to relieve pain, foreseeing but not intending that they may shorten life, is allowed.',
            'Ordinary and extraordinary means: we must give ordinary care (food, water, basic treatment) but need not use extraordinary or burdensome treatment. So withdrawing futile treatment in a persistent vegetative state may be allowed, though food and water are usually seen as ordinary care.',
            'Euthanasia also harms the ordering of society, since it changes the role of doctors and pressures the vulnerable.',
          ],
        },
        {
          strengths: ['Protects the vulnerable; clear rules for doctors.', 'Double effect allows good palliative care.'],
          weaknesses: ['Forces people to suffer against their will.', 'The line between intending and foreseeing death is thin.'],
        },
      ],
    },
    {
      heading: '5. Applying situation ethics',
      blocks: [
        { p: 'Fletcher would ask what the most loving action is in each situation. Personalism puts the patient, not the rule, at the centre. If a person is in great pain with no hope of recovery and asks to die, euthanasia may be the most loving act.' },
        { p: 'Fletcher himself supported voluntary euthanasia. But situation ethics would also consider the family, the doctors and the effect on others, and might reject euthanasia if the person were under pressure.' },
        {
          strengths: ['Compassionate; responds to real suffering.', 'Respects the person’s wishes.'],
          weaknesses: ['Hard to know what is most loving.', 'Each case decided alone could lead to a slippery slope.'],
        },
      ],
    },
    {
      heading: '6. Killing and letting die',
      blocks: [
        { p: 'Is there a moral difference between active euthanasia (intervention) and passive euthanasia (non-intervention)?' },
        { p: 'Yes: the Catholic Church and UK law distinguish between them. Withdrawing treatment allows the disease to take its course; killing is a direct act.' },
        { p: 'No: James Rachels (“Active and Passive Euthanasia”, 1975) argues that if the intention and result are the same, there is no moral difference. Passive euthanasia can even be crueller, since it may mean a slow death. His Smith and Jones example: both want their young cousin dead for an inheritance. Smith drowns the boy in the bath; Jones finds him slipping under the water and simply watches him drown. Jones is no less guilty.' },
      ],
    },
  ],
  debates: [
    {
      question: 'Does sanctity of life still have meaning in twenty-first century medical ethics?',
      for: [
        'It protects the vulnerable and underpins the principle that doctors do not kill.',
        'Weak sanctity of life fits modern palliative care.',
        'Even secular ethics speaks of the intrinsic value of human life (human rights).',
      ],
      against: [
        'Singer: it has collapsed in practice, as doctors already withdraw treatment.',
        'In a secular society, a religious idea cannot set the law for all.',
      ],
      judgement: 'Strong sanctity of life is hard to sustain, but weak sanctity of life, as intrinsic human value, remains meaningful even in secular medical ethics.',
    },
    {
      question: 'Should a person have complete autonomy over their own life?',
      for: [
        'Mill’s harm principle.',
        'It respects dignity and choice.',
      ],
      against: [
        'Choices are shaped by pressure, depression and fear of being a burden.',
        'Our lives affect others; we are not completely separate.',
        'Christianity: life belongs to God.',
      ],
      judgement: 'Autonomy matters greatly, but cannot be complete, because choices about death affect others and can be distorted; safeguards are needed.',
    },
    {
      question: 'Is there a moral difference between killing and letting die?',
      for: [
        'Intention and cause differ: in letting die, the disease kills.',
        'Double effect and ordinary/extraordinary means rest on this distinction.',
      ],
      against: [
        'Rachels: the outcome and intention can be identical.',
        'Letting die can be slower and crueller.',
      ],
      judgement: 'There is a moral difference when the intention differs, but not when the intention in both cases is the person’s death.',
    },
  ],
  essayPlan: {
    question: '“Situation ethics is the best approach to euthanasia.” Discuss.',
    thesis: 'Situation ethics responds best to suffering in individual cases, but natural law provides safeguards that make it the better basis for law.',
    paragraphs: [
      'Definitions: voluntary and non-voluntary; sanctity and quality of life.',
      'Natural law: preserve life, double effect, ordinary and extraordinary means. Strong on protection, weak on compassion.',
      'Situation ethics: agape and personalism. Strong on compassion, weak on predictability and the slippery slope.',
      'Autonomy and Glover/Singer: the secular case.',
    ],
    conclusion: 'Situation ethics is the most compassionate approach to individual cases, but a law based purely on it would be dangerous; the best approach combines its compassion with natural law’s concern to protect the vulnerable.',
  },
  terms: [
    ['Euthanasia', 'Deliberately ending a life to relieve suffering.'],
    ['Voluntary euthanasia', 'At the person’s request or with their consent.'],
    ['Non-voluntary euthanasia', 'Without the person’s consent, as they cannot give it.'],
    ['Persistent vegetative state', 'A condition of wakefulness without awareness.'],
    ['Sanctity of life', 'Life is sacred because made in God’s image.'],
    ['Quality of life', 'Life’s value depends on its qualities.'],
    ['Autonomy', 'The right to make decisions about your own life.'],
    ['Palliative care', 'Care focused on relieving pain and suffering.'],
    ['Ordinary / extraordinary means', 'Required basic care / optional burdensome treatment.'],
    ['Slippery slope', 'Allowing one thing will lead to worse.'],
  ],
}
