import type { Notes } from './types'

/** Revision notes: Religion and Ethics (H573/02), Year 12 topics. */
export const ETHICS_NOTES: Record<string, Notes> = {
  'natural-law': {
    overview:
      'Aquinas’ natural law is a deontological, absolutist theory. Morality is grounded in the purpose God has given human beings, and anyone can work out what it requires by using reason.',
    sections: [
      {
        heading: 'Telos and the four tiers of law',
        points: [
          'Following Aristotle, everything has a telos, a purpose. The ultimate human purpose is union with God.',
          'Eternal law: God’s plan for the universe. Divine law: what God reveals, in the Bible. Natural law: the moral law built into human nature, known by reason. Human law: the laws societies make, which should follow natural law.',
          'Synderesis is our basic, innate grasp that we should “do good and avoid evil”.',
        ],
      },
      {
        heading: 'The precepts',
        points: [
          'Primary precepts follow from our human purposes: preserve life, reproduce, educate the young, live in an ordered society, and worship God.',
          'Secondary precepts are specific rules worked out from them, such as “do not murder” from the precept to preserve life.',
          'We can be mistaken: a real good fits our telos, while an apparent good only seems good. Both the act (exterior) and the intention (interior) must be good.',
        ],
      },
      {
        heading: 'The doctrine of double effect',
        points: [
          'An action with a bad side effect can be allowed if the action itself is good or neutral, the bad effect is not intended, the good effect is not brought about by means of the bad one, and there is a serious enough reason.',
          'Aquinas used it for self-defence: you may defend your life even if your attacker dies, as long as you intend to protect yourself, not to kill.',
          'It is also used in medicine: strong painkillers that may shorten life can be given if the intention is to relieve pain.',
        ],
      },
    ],
    terms: [
      ['Telos', 'purpose or end'],
      ['Synderesis', 'the innate principle to do good and avoid evil'],
      ['Primary precepts', 'the basic purposes of human life'],
      ['Secondary precepts', 'specific rules derived from the primary precepts'],
      ['Double effect', 'an action with a bad side effect may be allowed if the bad effect is not intended'],
      ['Real / apparent good', 'what truly fits our purpose / what only seems to'],
    ],
    evaluation: {
      for: [
        'It gives clear, universal rules, and is based on reason, so it is open to everyone, religious or not.',
        'It focuses on human flourishing, and underlies ideas of universal human rights.',
        'Double effect gives some flexibility in hard cases.',
      ],
      against: [
        'Hume’s is–ought gap and Moore’s naturalistic fallacy: what is natural is not automatically what is right.',
        'Evolution suggests there is no fixed human purpose, and people differ widely.',
        'It can be rigid in hard cases (contraception, IVF), and double effect can be used to excuse almost anything.',
        'Fletcher would call it legalism: rules applied without regard for the people involved.',
      ],
    },
    examTips: [
      'Spec debates: is it a helpful method? can good be judged by telos? is human nature oriented to the good? can double effect justify killing in self-defence?',
      'Apply it accurately to euthanasia: preservation of life, double effect, and no duty to accept extraordinary, burdensome treatment.',
    ],
  },

  'situation-ethics': {
    overview:
      'Joseph Fletcher’s situation ethics (1966) is a relativist, teleological Christian ethic. There is only one absolute, agape love; in each situation you should do the most loving thing.',
    sections: [
      {
        heading: 'The middle way',
        points: [
          'Fletcher rejected legalism (rigidly following rules) and antinomianism (having no principles at all).',
          'Rules are useful guides, “illuminators”, but they may be set aside when love requires it.',
          'Agape is selfless, unconditional love for others, rooted in Jesus’ command to love your neighbour (and 1 Corinthians 13).',
        ],
      },
      {
        heading: 'The four working principles',
        points: [
          'Pragmatism: what is right must work in practice.',
          'Relativism: there are no fixed rules; everything is relative to love.',
          'Positivism: the theory starts from a decision of faith to put love first, which cannot be proved.',
          'Personalism: people come before rules or laws.',
        ],
      },
      {
        heading: 'The six propositions',
        points: [
          'Only love is intrinsically good. Love is the ruling norm of Christian decision-making. Love and justice are the same.',
          'Love wills the neighbour’s good whether we like them or not. Only the end justifies the means. Love decides each situation as it comes.',
          'Fletcher saw conscience as a verb, not a noun: something we do when we decide, not a voice inside us.',
          'His example: Mrs Bergmeier, a prisoner of war, became pregnant by a guard so she would be released to rejoin her family; Fletcher suggested this could be the loving act.',
        ],
      },
    ],
    terms: [
      ['Agape', 'selfless, unconditional love'],
      ['Legalism', 'rigidly following rules whatever the situation'],
      ['Antinomianism', 'having no moral rules at all'],
      ['Personalism', 'people matter more than rules'],
      ['Relativism', 'right and wrong depend on the situation'],
    ],
    evaluation: {
      for: [
        'It is flexible and compassionate, and puts people before rules.',
        'It reflects Jesus’ own example, such as healing on the Sabbath.',
        'It can deal with hard cases that rigid rules handle badly.',
      ],
      against: [
        'It makes decisions individualistic and subjective (a spec debate).',
        'Consequences are hard to predict, and “love” is vague: it may become utilitarianism with a Christian label.',
        'Pope Pius XII condemned situation ethics in 1952, and William Barclay argued people need rules because they are not always loving.',
        'Is it really religious? Its starting point, positivism, is a faith decision, but much of it works without God.',
      ],
    },
    examTips: [
      'Spec debates: helpful method? judgement based on agape? is agape really religious? does rejecting absolute rules make it subjective?',
      'Apply it to euthanasia with care: Fletcher himself supported voluntary euthanasia.',
    ],
  },

  'kantian-ethics': {
    overview:
      'Kant’s ethics is deontological and absolutist: right actions are those done from duty, and duty is worked out by reason alone, not by consequences or feelings.',
    sections: [
      {
        heading: 'Duty and the good will',
        points: [
          'The only thing good without qualification is a good will, one that acts from duty.',
          'Acting in accordance with duty is not enough: a shopkeeper who gives correct change only to protect his reputation has no moral worth. Acting from duty does.',
          'Moral rules are a priori, known by reason, and apply to every rational being.',
        ],
      },
      {
        heading: 'Hypothetical and categorical imperatives',
        points: [
          'A hypothetical imperative depends on a goal: “if you want to pass, revise.”',
          'A categorical imperative applies to everyone unconditionally: it is what morality commands.',
          'Formula of the law of nature: act only on a maxim you could will to be a universal law. A lying promise fails, because if everyone made them, promising would collapse.',
          'Formula of the end in itself: treat humanity always as an end, never merely as a means.',
          'Formula of the kingdom of ends: act as if you were a law-making member of a community where everyone is treated as an end.',
        ],
      },
      {
        heading: 'The three postulates',
        points: [
          'Freedom: “ought implies can”, so we must be free.',
          'Immortality: we must be able to reach the highest good, the summum bonum, which needs more than one lifetime.',
          'God: there must be a God to make sure virtue and happiness are finally united.',
        ],
      },
    ],
    terms: [
      ['Deontological', 'judging actions by duty, not consequences'],
      ['Maxim', 'the rule behind an action'],
      ['Categorical imperative', 'an unconditional moral command'],
      ['Universalisability', 'whether a maxim could apply to everyone'],
      ['Summum bonum', 'the highest good, virtue joined with happiness'],
    ],
    evaluation: {
      for: [
        'It treats every person with dignity, and is the basis of human rights.',
        'It is consistent and impartial, and does not require predicting consequences.',
        'It explains why some acts, like using people, are wrong whatever the outcome.',
      ],
      against: [
        'Duties can conflict, and Kant gives no way to rank them: in the murderer-at-the-door case he says you must not lie, which seems wrong to most people.',
        'It ignores consequences, even terrible ones.',
        'It sets aside emotions like sympathy and love (a spec debate), and can seem cold.',
        'Maxims can be worded to pass the universalisability test, and it can be too abstract for real decisions.',
      ],
    },
    examTips: [
      'Spec debates: helpful method? judgement by duty? too abstract? too reliant on reason over sympathy, empathy and love?',
      'Apply all three formulations, not only the first: the end-in-itself formula is often the strongest in business ethics.',
    ],
  },

  utilitarianism: {
    overview:
      'Utilitarianism is consequentialist: the right action is the one that produces the greatest happiness for the greatest number. Bentham judged by the quantity of pleasure; Mill added quality.',
    sections: [
      {
        heading: 'Bentham',
        points: [
          'Humans are governed by pleasure and pain, so the right act maximises pleasure and minimises pain: the principle of utility.',
          'The hedonic calculus measures pleasure by intensity, duration, certainty, propinquity (nearness), fecundity (leading to more pleasure), purity (free from pain) and extent (how many people).',
          'This is act utilitarianism: each act is judged on its own consequences. Every person counts equally.',
        ],
      },
      {
        heading: 'Mill',
        points: [
          'Some pleasures are higher (intellectual, moral, creative) and some lower (bodily). “It is better to be a human being dissatisfied than a pig satisfied; better to be Socrates dissatisfied than a fool satisfied.”',
          'Those who have experienced both, competent judges, prefer the higher pleasures.',
          'Mill is often read as a rule utilitarian: follow rules, such as keeping promises, that generally produce the greatest happiness. His harm principle protects liberty.',
        ],
      },
    ],
    terms: [
      ['Utility', 'usefulness in producing happiness'],
      ['Hedonic calculus', 'Bentham’s method of measuring pleasure'],
      ['Act utilitarianism', 'judging each act by its consequences'],
      ['Rule utilitarianism', 'following rules that generally maximise happiness'],
      ['Consequentialism', 'judging acts by their results'],
    ],
    evaluation: {
      for: [
        'It is simple, practical and democratic: everyone’s happiness counts equally.',
        'It is secular, so it works for people of any belief, and it takes consequences seriously.',
        'Mill’s version values the quality of a life, and rule utilitarianism protects rights.',
      ],
      against: [
        'Happiness is hard to predict and measure (a spec debate).',
        'It can justify harming a minority if the majority gains (Omelas, the utility monster).',
        'It ignores motives, justice and personal integrity.',
        'Mill’s higher pleasures may be elitist, and rule utilitarianism may collapse back into act utilitarianism when breaking a rule produces more happiness.',
      ],
    },
    examTips: [
      'Spec debates: helpful method? judgement by utility? can good or pleasure be measured?',
      'Compare Bentham and Mill directly rather than describing each separately.',
    ],
  },

  euthanasia: {
    overview:
      'Euthanasia means a “good death”: ending a life to relieve suffering. The course asks about voluntary and non-voluntary euthanasia, the ideas of sanctity of life, quality of life and autonomy, and how natural law and situation ethics apply.',
    sections: [
      {
        heading: 'Key ideas',
        points: [
          'Voluntary euthanasia: at the request of the person. Non-voluntary: when the person cannot consent, for example in a persistent vegetative state (as in the case of Tony Bland, 1993).',
          'Active euthanasia ends a life deliberately; passive euthanasia withholds or withdraws treatment.',
          'Sanctity of life: life is sacred and God-given (Genesis 1:27; “you shall not murder”, Exodus 20:13), so only God may end it.',
          'Quality of life: the value of a life depends partly on its quality, so ending it can sometimes be right (Peter Singer).',
          'Autonomy: the right to make decisions about your own life and death.',
        ],
      },
      {
        heading: 'Applying the theories',
        points: [
          'Natural law: euthanasia breaks the primary precept to preserve life, so it is wrong. But double effect allows pain relief that may shorten life, and there is no duty to accept extraordinary, burdensome treatment.',
          'Situation ethics: if agape is best served by ending a life of unbearable suffering, voluntary euthanasia could be right. Fletcher himself supported it.',
        ],
      },
    ],
    terms: [
      ['Voluntary euthanasia', 'at the person’s request'],
      ['Non-voluntary euthanasia', 'when the person cannot consent'],
      ['Sanctity of life', 'life is sacred because it is God-given'],
      ['Quality of life', 'the value of a life depends on its experiences and wellbeing'],
      ['Autonomy', 'self-rule: the right to decide for yourself'],
    ],
    evaluation: {
      forLabel: 'For allowing euthanasia',
      againstLabel: 'Against allowing euthanasia',
      for: [
        'Autonomy: people should be free to decide about their own lives and deaths.',
        'Compassion: it can end unbearable suffering.',
        'Rachels argued there is no moral difference between killing and letting die, so if passive euthanasia is allowed, active should be too.',
      ],
      against: [
        'Sanctity of life: life is God’s gift, not ours to end.',
        'The slippery slope: vulnerable people may feel pressure to die, and the law may widen over time.',
        'It changes the role of doctors, who are meant to heal, and good palliative care can relieve most suffering.',
      ],
    },
    examTips: [
      'Spec debates: application of natural law and situation ethics; sanctity of life in 21st-century medicine; complete autonomy; intervention against non-intervention.',
      'Use the theories to reach a judgement, not just describe what each would say.',
    ],
  },

  'business-ethics': {
    overview:
      'Business ethics asks how businesses should behave. The course looks at corporate social responsibility, whistle-blowing, “good ethics is good business” and globalisation, and how Kantian ethics and utilitarianism apply.',
    sections: [
      {
        heading: 'Key ideas',
        points: [
          'Corporate social responsibility (CSR): businesses have responsibilities to all stakeholders (workers, customers, communities and the environment), not just shareholders.',
          'Milton Friedman (1970): the social responsibility of business is to increase its profits within the law. Spending on other causes uses money that belongs to the owners.',
          'Whistle-blowing: an employee revealing wrongdoing inside their organisation, setting loyalty against the public interest.',
          '“Good ethics is good business”: ethical behaviour builds trust and reputation, and pays in the long run.',
          'Globalisation: the growth of an interconnected world economy. It brings jobs and growth, but also cheap labour and unsafe factories, as in the Rana Plaza collapse in Bangladesh (2013).',
        ],
      },
      {
        heading: 'Applying the theories',
        points: [
          'Kant: workers and customers must never be treated merely as a means to profit. Lying in advertising fails universalisability. Whistle-blowing may be a duty to honesty.',
          'Utilitarianism: judge business decisions by their effects on everyone’s happiness. This can support CSR, but could also justify harming a few for overall gain.',
        ],
      },
    ],
    terms: [
      ['CSR', 'a business’s responsibilities beyond profit'],
      ['Stakeholders', 'everyone affected by a business'],
      ['Shareholders', 'the owners of a company'],
      ['Whistle-blowing', 'exposing wrongdoing inside an organisation'],
      ['Globalisation', 'the growing connection of the world’s economies'],
    ],
    evaluation: {
      forLabel: 'For CSR and ethical business',
      againstLabel: 'Against, or sceptical',
      for: [
        'Businesses affect many people and the planet, so they have responsibilities beyond profit.',
        'Ethical businesses often do better through trust, loyal staff and customers.',
        'Kant gives a strong case for treating workers with dignity.',
      ],
      against: [
        'Friedman: managers spending owners’ money on social causes is unfair, and governments, not businesses, should decide such things.',
        'CSR can be “hypocritical window-dressing” (greenwashing) covering a drive for profit (a spec debate).',
        'Consumerism and capitalism may stop people flourishing, whatever individual businesses do.',
      ],
    },
    examTips: [
      'Spec debates: Kant and utilitarianism applied; CSR as window-dressing; flourishing under capitalism; does globalisation help or hinder good ethics?',
      'Use real examples briefly to support a point, never as the whole answer.',
    ],
  },
}
