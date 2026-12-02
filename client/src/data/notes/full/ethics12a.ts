import type { Notes } from '../types'

/** Full notes: natural law; situation ethics; Kantian ethics. */
export const ETHICS12A: Record<string, Notes> = {
  'natural-law': {
    overview:
      'Natural law, developed by Thomas Aquinas (1225–1274) from Aristotle, holds that morality is built into human nature by God and can be discovered by reason. Humans have a purpose (telos); actions are right when they fulfil it. It is deontological (concerned with the nature of acts) and largely absolutist, though more flexible than it first appears.',
    sections: [
      {
        heading: 'Telos and the four tiers of law',
        body: [
          'Aquinas took from Aristotle the idea that everything has a telos, a purpose or end. For humans, the ultimate end is union with God (the beatific vision); in this life, we flourish by acting according to our rational nature.',
          'Aquinas distinguished four tiers of law. Eternal law is God’s mind and plan for the universe, which humans cannot fully know. Divine law is the part of eternal law revealed in scripture, such as the Ten Commandments and the teaching of Jesus. Natural law is the part of eternal law that humans can grasp by reason, from reflection on human nature. Human law is the laws made by societies, which should be based on natural law; an unjust human law is “not law but a corruption of law”.',
          'Because natural law is accessible by reason, Aquinas held that everyone, believer or not, can know basic morality.',
        ],
      },
      {
        heading: 'Synderesis and the primary precepts',
        body: [
          'The first principle of natural law, which Aquinas calls self-evident, is synderesis: good is to be done and pursued, and evil avoided. Everyone naturally seeks what they perceive as good.',
          'From our natural inclinations, reason identifies primary precepts: the preservation of life; reproduction; the education of the young (and the pursuit of knowledge); living in an ordered society; and the worship of God. These are often remembered as POWER or PLOWS.',
          'The primary precepts are absolute and universal: they hold for all people at all times.',
        ],
        quotes: [['Good is to be done and pursued, and evil is to be avoided.', 'Aquinas, Summa Theologica I–II, q.94, a.2']],
      },
      {
        heading: 'Secondary precepts',
        body: [
          'Secondary precepts are more specific rules derived from the primary precepts. For example, from the preservation of life comes “do not murder”; from reproduction, traditional Catholic teaching derives “do not use artificial contraception”.',
          'Aquinas held that secondary precepts are less certain than primary precepts and can vary with circumstances: the more specific a rule, the more likely it is to have exceptions. His example: returning goods held in trust is generally right, but not if they would be used to attack one’s country.',
          'This makes natural law more flexible than it is often presented. Much of its reputation for rigidity comes from later Catholic teaching applying secondary precepts absolutely.',
        ],
        evaluate: [
          'Strength: the distinction lets natural law combine firm basic principles with sensitivity to circumstances.',
          'Weakness: there is disagreement about which secondary precepts follow; the move from “sex is for reproduction” to “contraception is wrong” is disputed even by some Catholics.',
        ],
      },
      {
        heading: 'Real and apparent goods; interior and exterior acts',
        body: [
          'Since everyone seeks the good, wrongdoing comes from mistaking an apparent good for a real one. A real good fits our true human nature; an apparent good merely seems good, as adultery may seem to offer love or happiness. Sin is the use of reason gone wrong.',
          'Aquinas distinguished the interior act (the intention) from the exterior act (what is done). Both must be good for an action to be good. Giving to charity to be admired is a good exterior act with a bad interior act; helping someone in a way that harms them may have a good intention but a bad exterior act.',
        ],
      },
      {
        heading: 'The doctrine of double effect',
        body: [
          'Developed from Aquinas’ discussion of killing in self-defence (Summa Theologica II–II, q.64, a.7), the doctrine of double effect addresses actions with both a good and a bad effect. It is permissible if: the act itself is good or neutral; the bad effect is not intended, only foreseen; the bad effect is not the means to the good effect; and there is a proportionate reason for allowing it.',
          'Example: a doctor gives a dying patient high doses of morphine to relieve pain, foreseeing that it may shorten life. The intention is pain relief, not death, so it can be permitted. Similarly, removing a cancerous womb from a pregnant woman to save her life may be allowed, although the foetus dies, whereas a direct abortion would not.',
        ],
        evaluate: [
          'Strength: it allows natural law to deal sensibly with hard cases without abandoning absolute principles.',
          'Weakness: critics say the line between intending and foreseeing is too thin to bear moral weight; the outcome for the patient or foetus is the same.',
        ],
      },
    ],
    terms: [
      ['Natural law', 'morality discovered by reason from the purposes built into human nature'],
      ['Telos', 'purpose or end'],
      ['Eternal, divine, natural, human law', 'Aquinas’ four tiers of law'],
      ['Synderesis', 'the first principle: do good and avoid evil'],
      ['Primary precepts', 'preservation of life, reproduction, education, ordered society, worship of God'],
      ['Secondary precepts', 'specific rules derived from the primary precepts'],
      ['Real and apparent goods', 'what fulfils our nature / what only seems to'],
      ['Interior and exterior acts', 'intention / the action itself'],
      ['Doctrine of double effect', 'a good act with a foreseen but unintended bad effect may be allowed'],
      ['Deontological', 'judging acts by their nature, not consequences'],
    ],
    evaluation: {
      forLabel: 'Strengths',
      againstLabel: 'Weaknesses',
      for: [
        'Universal and based on reason, so it applies to everyone.',
        'Gives clear guidance and a firm basis for human rights.',
        'Secondary precepts and double effect give real flexibility.',
        'Grounds ethics in human flourishing, which most people value.',
      ],
      against: [
        'It assumes a fixed human nature and purpose, which evolution and existentialists challenge.',
        'Hume’s is–ought gap: what is natural does not show what is right.',
        'It can produce harsh results in hard cases (contraception to prevent disease).',
        'Disagreement about secondary precepts shows reason does not lead everyone to the same rules.',
      ],
    },
    examTips: [
      'Specification debates: whether natural law provides a helpful method of moral decision-making; whether a judgement about something being good, right or wrong can be based on its fulfilment of a telos; whether natural law is too rigid.',
      'Use the secondary precepts and double effect to show you understand its flexibility.',
      'You will need to apply natural law to euthanasia (Year 12) and sexual ethics (Year 13).',
    ],
  },

  'situation-ethics': {
    overview:
      'Situation ethics, set out by the American theologian Joseph Fletcher in Situation Ethics (1966), holds that the only absolute is agape, Christian love. Rules are useful guides but must be broken when love demands it. It is a Christian, relativist and consequentialist theory, offered as a middle way between legalism and antinomianism.',
    sections: [
      {
        heading: 'Three approaches to ethics',
        body: [
          'Fletcher described three approaches to moral decisions. Legalism follows fixed rules in every situation, which he believed led to cruelty and absurd results, as with the Pharisees in the Gospels. Antinomianism rejects all rules and decides each case spontaneously, which he thought was unprincipled and chaotic.',
          'Situationism is the middle way: the situationist respects the moral rules of their tradition as “illuminators” of what usually is loving, but sets them aside when, in a particular situation, love requires it.',
        ],
      },
      {
        heading: 'Agape and its Christian basis',
        body: [
          'Agape is the Greek word used in the New Testament for selfless, unconditional love that seeks the good of the other, as distinct from eros (desire) or philia (friendship). Fletcher believed agape was the heart of Jesus’ teaching.',
          'He pointed to the greatest commandments, to love God and neighbour (Matthew 22:37–40); to Jesus healing on the Sabbath and his conflict with legalistic Pharisees; and to Paul: “love is the fulfilment of the law” (Romans 13:10). He also cited Augustine’s “love, and do what you will”.',
        ],
        quotes: [['Love, and do what you will.', 'Augustine, Homilies on the First Epistle of John 7.8']],
      },
      {
        heading: 'The four working principles',
        body: [
          'Pragmatism: a proposed course of action must work in practice; it must actually achieve the loving outcome.',
          'Relativism: there are no fixed rules; everything is relative to love. Fletcher stressed this is not “anything goes”: it is relativism with one absolute.',
          'Positivism: the commitment to love is accepted by faith, not proved by reason. One starts with a decision to believe that God is love.',
          'Personalism: people come first, not rules or things. Ethics is about people and their needs.',
        ],
      },
      {
        heading: 'The six fundamental principles',
        body: [
          'First, only one thing is intrinsically good: love. Second, the ruling norm of Christian decision is love, nothing else. Third, love and justice are the same, for justice is love distributed. Fourth, love wills the neighbour’s good whether we like them or not. Fifth, only the end justifies the means, nothing else. Sixth, love’s decisions are made situationally, not prescriptively.',
          'Fletcher also said conscience is a verb, not a noun: it is not an inner voice or faculty, but the act of deciding what love requires.',
        ],
      },
      {
        heading: 'Fletcher’s examples',
        body: [
          'Fletcher used real or realistic dilemmas. Mrs Bergmeier, held in a Soviet prison camp after the Second World War, could only be released if she were pregnant or ill; she asked a guard to make her pregnant so she could return to her family. Fletcher suggested her “sacrificial adultery” could be the loving act.',
          'Other cases include a woman who chose an abortion after being raped, and the question of whether to lie to save someone’s life. In each, he argued, rigid rules fail the people involved.',
        ],
        evaluate: [
          'Critics note that Fletcher’s examples are extreme; ordinary moral life rarely looks like this, and rules may serve love better in normal cases.',
        ],
      },
    ],
    terms: [
      ['Agape', 'selfless, unconditional love seeking the good of the other'],
      ['Legalism', 'following rules rigidly in every case'],
      ['Antinomianism', 'rejecting all moral rules'],
      ['Situationism', 'rules as guides, set aside when love requires'],
      ['Pragmatism, relativism, positivism, personalism', 'Fletcher’s four working principles'],
      ['Conscience as a verb', 'Fletcher: conscience is the act of deciding, not a faculty'],
      ['Teleological / consequentialist', 'judging actions by their outcomes'],
    ],
    evaluation: {
      forLabel: 'Strengths',
      againstLabel: 'Weaknesses',
      for: [
        'It is flexible and treats each situation and person individually.',
        'It reflects Jesus’ emphasis on love over law.',
        'It avoids the cruelty of rigidly applied rules.',
        'It is simple: one principle.',
      ],
      against: [
        'Predicting consequences is very hard, as with utilitarianism.',
        '“Love” is vague and can justify almost anything (William Barclay).',
        'It may be too individualistic: people are biased judges of their own cases.',
        'The Catholic Church condemned situation ethics (Pius XII, 1952), seeing rules as essential.',
      ],
    },
    examTips: [
      'Specification debates: whether situation ethics provides a helpful method of moral decision-making; whether an ethical judgement about something being good, right or wrong can be based on the extent to which it produces love; whether agape is the central principle of Christian ethics.',
      'It is a Christian theory based on faith (positivism): do not treat it as secular.',
      'You will need to apply it to euthanasia (Year 12) and sexual ethics (Year 13).',
    ],
  },

  'kantian-ethics': {
    overview:
      'Immanuel Kant (1724–1804) argued that morality is a matter of duty, discovered by reason, and that consequences do not make an action right. His categorical imperative gives absolute moral commands that apply to every rational being. The key text is the Groundwork of the Metaphysics of Morals (1785).',
    sections: [
      {
        heading: 'Duty and the good will',
        body: [
          'Kant opens the Groundwork with the claim that the only thing good without qualification is a good will. Intelligence, courage or wealth can be used for evil; only a will that acts from duty is good in itself.',
          'To act from duty is to do the right thing because it is right, out of respect for the moral law, not because of inclination, feeling or self-interest. Kant’s example is a shopkeeper who gives correct change. If he does so only to protect his reputation, he acts in accordance with duty but not from duty, and his action has no moral worth.',
        ],
        quotes: [['It is impossible to conceive anything at all in the world, or even out of it, which can be taken as good without qualification, except a good will.', 'Kant, Groundwork, opening of Section I']],
      },
      {
        heading: 'Hypothetical and categorical imperatives',
        body: [
          'A hypothetical imperative is a command that applies only if you want a certain end: “if you want to pass, revise”. It has no force if you do not share the goal.',
          'A categorical imperative is unconditional: it applies to every rational being whatever they want. Kant believed moral commands are categorical. “Do not lie” does not depend on whether lying would help you.',
        ],
      },
      {
        heading: 'The formulations of the categorical imperative',
        body: [
          'The formula of universal law: act only according to that maxim by which you can at the same time will that it should become a universal law. A maxim is the principle behind an action. If a maxim cannot be universalised without contradiction, it is wrong.',
          'Kant’s example is the false promise: if I borrow money promising to repay it, knowing I will not, my maxim is “make false promises when convenient”. Universalised, no one would believe any promise, so the practice of promising would collapse and the maxim defeats itself (a contradiction in conception). Other maxims, such as never helping anyone, could exist as laws but no rational person could will them, since they will need help one day (a contradiction in the will).',
          'The formula of humanity as an end: act so that you treat humanity, whether in your own person or in that of another, always as an end and never merely as a means. People have intrinsic worth and dignity, as rational, autonomous beings; we must never simply use them.',
          'The formula of the kingdom of ends: act as if you were a law-making member of a kingdom of ends, a community in which everyone is treated as an end and the moral laws are ones all rational beings could agree to.',
        ],
        quotes: [['Act only according to that maxim whereby you can at the same time will that it should become a universal law.', 'Kant, Groundwork, Section II']],
      },
      {
        heading: 'The three postulates',
        body: [
          'In the Critique of Practical Reason, Kant argued that morality requires us to assume three things. Freedom: “ought implies can”; we must be free to act morally. Immortality: we are obliged to seek the summum bonum (highest good), virtue rewarded with happiness, which cannot be achieved in one lifetime. God: only God can guarantee that virtue and happiness are finally united.',
          'These are postulates, not proofs: Kant argued that reason cannot prove God, but morality gives us reason to believe.',
        ],
      },
      {
        heading: 'Problems for Kant',
        body: [
          'The murderer at the door: in “On a Supposed Right to Lie”, replying to Benjamin Constant, Kant argued that one may not lie even to a murderer asking where your friend is hiding. Many see this as showing that ignoring consequences leads to monstrous results.',
          'Conflicting duties: if keeping a promise means failing to save a life, the categorical imperative gives no clear way to decide. W. D. Ross responded with prima facie duties, which can be outweighed by stronger duties.',
          'Universalisability can be manipulated: a maxim can be made so specific (“lie to murderers on Tuesdays”) that it universalises easily.',
          'Kant downgrades emotion: many think compassion is a better moral motive than duty.',
        ],
      },
    ],
    terms: [
      ['Good will', 'the will to do one’s duty; the only unconditional good'],
      ['Duty', 'acting from respect for the moral law'],
      ['Maxim', 'the principle behind an action'],
      ['Hypothetical imperative', 'a command depending on a goal'],
      ['Categorical imperative', 'an unconditional moral command'],
      ['Universalisability', 'whether a maxim could be a law for everyone'],
      ['Autonomy', 'self-governance by reason'],
      ['Summum bonum', 'the highest good: virtue and happiness united'],
      ['Postulates', 'freedom, immortality and God, assumed by morality'],
    ],
    evaluation: {
      forLabel: 'Strengths',
      againstLabel: 'Weaknesses',
      for: [
        'It respects human dignity and grounds human rights.',
        'It is universal and impartial: the same for everyone.',
        'It does not depend on uncertain predictions of consequences.',
        'It explains why motive matters morally.',
      ],
      against: [
        'Ignoring consequences can give monstrous results (the murderer at the door).',
        'No way to resolve conflicts of duty.',
        'Maxims can be framed to pass the test.',
        'It downplays compassion and emotion.',
      ],
    },
    examTips: [
      'Specification debates: whether Kantian ethics provides a helpful method of moral decision-making; whether an ethical judgement about something being good, right or wrong can be based on duty; whether Kant’s ethics is too abstract.',
      'Explain the difference between acting in accordance with duty and from duty.',
      'You will need to apply Kant to business ethics (Year 12) and sexual ethics (Year 13).',
    ],
  },
}
