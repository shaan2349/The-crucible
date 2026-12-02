import type { Notes } from '../types'

/** Full notes: utilitarianism; euthanasia; business ethics. */
export const ETHICS12B: Record<string, Notes> = {
  utilitarianism: {
    overview:
      'Utilitarianism judges actions by their consequences: the right action is the one that produces the greatest happiness (or least pain) for the greatest number. You need Jeremy Bentham’s act utilitarianism and hedonic calculus, John Stuart Mill’s higher and lower pleasures, and the difference between act and rule utilitarianism.',
    sections: [
      {
        heading: 'Bentham: the principle of utility',
        body: [
          'Jeremy Bentham (1748–1832), a reformer concerned with law and prisons, set out his theory in An Introduction to the Principles of Morals and Legislation (1789). He began from a psychological claim: humans naturally seek pleasure and avoid pain. This is psychological hedonism.',
          'From this he derived the principle of utility: an action is right if it tends to increase happiness, and wrong if it tends to decrease it. Happiness means pleasure and the absence of pain. Everyone counts equally: “each to count for one, and none for more than one”.',
        ],
        quotes: [['Nature has placed mankind under the governance of two sovereign masters, pain and pleasure.', 'Bentham, An Introduction to the Principles of Morals and Legislation, chapter 1']],
      },
      {
        heading: 'The hedonic calculus',
        body: [
          'To measure the pleasure an action will produce, Bentham proposed the hedonic (or felicific) calculus, with seven factors. Intensity: how strong the pleasure is. Duration: how long it lasts. Certainty: how likely it is to occur. Propinquity: how soon it will occur. Fecundity: how likely it is to lead to further pleasures. Purity: how free it is from pain. Extent: how many people it affects.',
          'For Bentham, all pleasures are equal in kind: what matters is quantity. As he reportedly put it, the game of pushpin (a simple children’s game) is as good as poetry if it gives as much pleasure.',
        ],
        evaluate: [
          'Strength: it offers a practical, democratic method that takes everyone’s wellbeing seriously.',
          'Weakness: pleasures cannot really be measured or compared on one scale, and predicting consequences is uncertain.',
          'Critics called it a “philosophy for swine”, since it seemed to rank all pleasures alike.',
        ],
      },
      {
        heading: 'Mill: higher and lower pleasures',
        body: [
          'John Stuart Mill (1806–1873), in Utilitarianism (1863), defended the theory against the charge that it was fit only for pigs. He argued that pleasures differ in quality, not just quantity. Higher pleasures, of the intellect, imagination, moral feelings and the arts, are better than lower pleasures of the body.',
          'How do we know? Mill’s test of competent judges: anyone who has experienced both kinds will prefer the higher, even with some discomfort attached.',
          'Mill also argued, by a contested “proof”, that happiness is desirable because people desire it, and that the general happiness is a good to all.',
        ],
        quotes: [['It is better to be a human being dissatisfied than a pig satisfied; better to be Socrates dissatisfied than a fool satisfied.', 'Mill, Utilitarianism, chapter 2']],
        evaluate: [
          'Strength: it captures the intuition that some lives are richer than others.',
          'Weakness: it makes utilitarianism harder to apply (how do we weigh a small higher pleasure against a large lower one?) and seems elitist.',
          'Mill’s “proof” is often criticised: something being desired does not show it is desirable, in the sense of ought to be desired.',
        ],
      },
      {
        heading: 'Act and rule utilitarianism',
        body: [
          'Act utilitarianism, associated with Bentham, judges each individual action by its own consequences. It is flexible but can justify terrible acts, such as punishing an innocent person to calm a riot, if they produce more happiness in that case.',
          'Rule utilitarianism judges rules: we should follow the rules which, if generally followed, produce the greatest happiness. Rules such as “do not punish the innocent” and “keep promises” protect individuals and give stability. Mill is often read as a rule utilitarian, though scholars disagree; he speaks of “secondary principles” built up by experience.',
          'Strong rule utilitarians never break the rules; weak rule utilitarians allow exceptions when following a rule would clearly cause great harm. J. J. C. Smart criticised rule utilitarianism as “rule worship”: if breaking a rule would produce more happiness, why keep it?',
        ],
      },
      {
        heading: 'Problems for utilitarianism',
        body: [
          'Justice: utilitarianism can justify harming a minority if it benefits the majority, since it considers only the total of happiness, not how it is distributed.',
          'Integrity: Bernard Williams argued that it treats people as channels for producing outcomes. In his example, Jim is told that if he shoots one villager, the others will be spared; utilitarianism simply says he should, ignoring what it means for Jim to kill.',
          'Prediction: we cannot know all the consequences of our actions, especially in the long term.',
          'Special obligations: it seems to ignore that we have special duties to family and friends.',
        ],
      },
    ],
    terms: [
      ['Utilitarianism', 'the right action produces the greatest happiness for the greatest number'],
      ['Principle of utility', 'Bentham: actions are right as they increase happiness'],
      ['Hedonic calculus', 'Bentham’s seven measures of pleasure'],
      ['Psychological hedonism', 'humans naturally seek pleasure and avoid pain'],
      ['Higher and lower pleasures', 'Mill: pleasures of mind versus body'],
      ['Act utilitarianism', 'judge each act by its consequences'],
      ['Rule utilitarianism', 'follow rules that maximise happiness'],
      ['Harm principle', 'Mill: liberty may be restricted only to prevent harm to others'],
    ],
    evaluation: {
      forLabel: 'Strengths',
      againstLabel: 'Weaknesses',
      for: [
        'Simple, democratic and focused on real effects on people.',
        'Everyone’s happiness counts equally.',
        'Rule utilitarianism protects individuals while staying consequentialist.',
        'It fits how governments make policy.',
      ],
      against: [
        'Happiness cannot be measured; consequences cannot be predicted.',
        'It can justify injustice to minorities.',
        'It ignores integrity, motives and special obligations.',
        'Rule utilitarianism collapses into act utilitarianism or rule worship.',
      ],
    },
    examTips: [
      'Specification debates: whether utilitarianism provides a helpful method of moral decision-making; whether an ethical judgement about something being good, right or wrong can be based on the extent to which it produces happiness; whether it is possible to measure happiness.',
      'Apply, don’t just list, the hedonic calculus.',
      'You will need to apply utilitarianism to business ethics (Year 12) and sexual ethics (Year 13).',
    ],
  },

  euthanasia: {
    overview:
      'Euthanasia means bringing about a gentle and easy death, usually for someone suffering from an incurable condition. The course asks you to understand key ideas (sanctity of life, quality of life, autonomy), types of euthanasia, and to apply natural law and situation ethics to the issue.',
    sections: [
      {
        heading: 'Types of euthanasia',
        body: [
          'Voluntary euthanasia is carried out at the request of a competent person who wishes to die. Assisted dying (or assisted suicide) is where the person takes the final action themselves, with help, such as prescribed medication.',
          'Non-voluntary euthanasia is ending the life of someone who cannot express a wish, such as a person in a persistent vegetative state or a severely ill newborn. This differs from involuntary euthanasia, against the person’s will, which is generally regarded as murder.',
          'Active euthanasia involves doing something to end life, such as a lethal injection. Passive euthanasia involves withholding or withdrawing treatment, allowing the person to die. Many argue there is a morally important difference between killing and letting die; others (such as James Rachels) argue there is not, since the result and intention can be the same.',
          'The law varies between countries and has been changing. Assisted dying is legal in some places (such as several US states, Canada, the Netherlands, Belgium and Switzerland). In England and Wales, assisted suicide has been illegal under the Suicide Act 1961, and Parliament has been debating legislation on assisted dying; check the current position before relying on it in an exam.',
        ],
      },
      {
        heading: 'Sanctity of life',
        body: [
          'The religious principle of the sanctity of life holds that human life is sacred because it is created by God, made in God’s image (Genesis 1:27), and belongs to God. “The Lord gave and the Lord has taken away” (Job 1:21). Humans are stewards, not owners, of their lives.',
          'Strong sanctity of life views hold that life must never be deliberately ended. Weaker versions allow that life need not be preserved at all costs: Catholic teaching permits refusing extraordinary or burdensome treatment, and supports palliative care.',
          'There are also secular versions of the idea, holding that human life has intrinsic value whatever its quality.',
        ],
      },
      {
        heading: 'Quality of life and autonomy',
        body: [
          'Quality of life views hold that life’s value depends on its quality: the capacity for relationships, freedom from severe pain, and the ability to pursue one’s interests. Peter Singer argues that what matters morally is personhood (self-awareness, rationality), not merely biological human life.',
          'Autonomy is the right of competent people to make decisions about their own lives, including their deaths. Mill’s harm principle supports this: the state should only restrict liberty to prevent harm to others.',
          'Critics reply that autonomy at the end of life is fragile: people may feel a burden on family or carers, be depressed, or be under subtle pressure. The slippery slope argument holds that legalising voluntary euthanasia could lead to non-voluntary euthanasia or pressure on vulnerable groups.',
        ],
      },
      {
        heading: 'Applying natural law',
        body: [
          'Natural law’s primary precept of preservation of life means deliberately ending an innocent life, including one’s own, is always wrong. Euthanasia and assisted suicide are therefore prohibited.',
          'However, the doctrine of double effect allows a doctor to give pain relief that may hasten death, if the intention is to relieve pain, not to kill. Natural law also does not require using extraordinary means to keep someone alive, so withdrawing burdensome treatment can be permitted.',
        ],
        evaluate: [
          'Strength: it gives a clear, firm rule that protects the vulnerable.',
          'Weakness: the distinction between intending and foreseeing death can seem artificial when the outcome is the same.',
        ],
      },
      {
        heading: 'Applying situation ethics',
        body: [
          'Situation ethics asks what agape requires in each situation. Personalism puts the suffering person first; pragmatism asks what will actually help. In a case of great suffering, with a clear wish to die, ending life could be the most loving act. Fletcher himself supported voluntary euthanasia.',
          'But a situationist might also judge that legalising euthanasia would harm vulnerable people overall, so love might support careful limits.',
        ],
        evaluate: [
          'Strength: it responds to the real suffering of the individual.',
          'Weakness: it is hard to know what is most loving, and the individual approach struggles with law, which must make general rules.',
        ],
      },
    ],
    terms: [
      ['Voluntary euthanasia', 'at the request of a competent person'],
      ['Non-voluntary euthanasia', 'when the person cannot express a wish'],
      ['Active / passive euthanasia', 'acting to end life / withholding treatment'],
      ['Sanctity of life', 'life is sacred and given by God'],
      ['Quality of life', 'life’s value depends on its quality'],
      ['Autonomy', 'the right to make decisions about one’s own life'],
      ['Personhood', 'having the features (such as self-awareness) that give moral status'],
      ['Slippery slope', 'one change leads to worse ones'],
    ],
    evaluation: {
      forLabel: 'For voluntary euthanasia',
      againstLabel: 'Against',
      for: [
        'Respects autonomy and dignity.',
        'Relieves suffering that cannot otherwise be relieved.',
        'We already allow refusal of treatment.',
      ],
      against: [
        'Life is sacred and given by God.',
        'Risk of pressure on vulnerable people; slippery slope.',
        'Palliative care can relieve most suffering.',
      ],
    },
    examTips: [
      'Specification debates: whether the religious concept of sanctity of life has any meaning in 21st-century medical ethics; whether a person should or can have complete autonomy over their own life and decisions; whether there is a moral difference between medical intervention to end life and medical non-intervention.',
      'Apply natural law and situation ethics specifically, not in general terms.',
      'Be careful with the current law: it is changing.',
    ],
  },

  'business-ethics': {
    overview:
      'Business ethics applies moral principles to commercial life. The course covers corporate social responsibility, whistle-blowing, “good ethics is good business”, and globalisation, and asks you to apply Kantian ethics and utilitarianism to them.',
    sections: [
      {
        heading: 'Corporate social responsibility (CSR)',
        body: [
          'CSR is the idea that businesses have responsibilities to all their stakeholders, not only to shareholders: employees, customers, suppliers, local communities and the environment. Examples include fair pay and conditions, honest marketing, reducing environmental harm and supporting communities.',
          'Milton Friedman (1970) argued the opposite: the social responsibility of business is to increase its profits, within the rules of the game. Using shareholders’ money on social causes is spending other people’s money without their consent.',
        ],
        evaluate: [
          'Defenders say business depends on society and should give back; critics say CSR is often public relations (“greenwashing”).',
        ],
      },
      {
        heading: 'Whistle-blowing',
        body: [
          'Whistle-blowing is when an employee exposes wrongdoing within their organisation to people who can act on it: managers, regulators or the public. It can expose fraud, danger to the public or abuse.',
          'Whistle-blowers often face loyalty conflicts and retaliation. In the UK, the Public Interest Disclosure Act 1998 offers some legal protection.',
        ],
      },
      {
        heading: '“Good ethics is good business”',
        body: [
          'This slogan claims that ethical behaviour is profitable: trust, reputation, loyal customers and motivated staff bring long-term success, while scandals can destroy companies.',
          'The difficulty: if ethics is justified by profit, then when wrongdoing is profitable and unlikely to be discovered, the slogan gives no reason to be ethical. Kant would say such behaviour acts in accordance with duty but not from duty, like his shopkeeper.',
        ],
      },
      {
        heading: 'Globalisation',
        body: [
          'Globalisation is the growing integration of the world’s economies through trade, investment and communication. Supporters argue it has helped lift hundreds of millions out of extreme poverty and spread technology and opportunity.',
          'Critics point to exploitation of cheap labour in poorer countries (such as unsafe factories), environmental damage, tax avoidance, and multinational companies having more power than some governments.',
        ],
      },
      {
        heading: 'Applying Kant and utilitarianism',
        body: [
          'Kant: employees and customers must be treated as ends, never merely as means. Exploiting workers or deceiving customers fails the humanity formula; deceptive practices, such as false advertising, fail universalisability. Ethical behaviour done only for profit has no moral worth.',
          'Utilitarianism: business decisions should be judged by their effects on the happiness of everyone affected. CSR can be justified if it increases overall wellbeing; globalisation may be justified if it reduces poverty overall, even if some lose out. Rule utilitarianism could support rules like honesty and fair pay as generally beneficial.',
        ],
        evaluate: [
          'Kant protects individuals but may seem unrealistic in a competitive market.',
          'Utilitarianism fits business’s focus on outcomes but may justify harm to a minority (workers in poorer countries) for the majority’s benefit.',
        ],
      },
    ],
    terms: [
      ['Corporate social responsibility', 'responsibility to all stakeholders'],
      ['Stakeholders', 'everyone affected by a business'],
      ['Shareholders', 'owners of the business'],
      ['Whistle-blowing', 'exposing wrongdoing within an organisation'],
      ['Globalisation', 'growing integration of the world’s economies'],
    ],
    evaluation: {
      forLabel: 'For ethical business',
      againstLabel: 'Against',
      for: [
        'Builds trust, reputation and long-term profit.',
        'Respects the dignity of workers and customers.',
        'Benefits society overall.',
      ],
      against: [
        'Friedman: a business’s duty is profit within the law.',
        'CSR can be public relations.',
        'Competition pressures make ethical choices costly.',
      ],
    },
    examTips: [
      'Specification debates: whether the concept of corporate social responsibility is nothing more than “good ethics is good business”; whether globalisation promotes or undermines ethical business; which of Kant and utilitarianism is more helpful.',
      'Apply the theories to specific issues such as whistle-blowing or globalisation.',
    ],
  },
}
