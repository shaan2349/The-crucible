import type { Upgrade } from './types'

export const EUTHANASIA: Upgrade = {
  exam: [
    { p: 'Euthanasia is a Year 12 applied topic on Paper 2 (Religion and Ethics). Each essay is worth 40 marks: 16 for knowledge (AO1) and 24 for evaluation (AO2). The specification requires you to apply natural law and situation ethics to it, so knowing both theories well is essential.' },
    {
      table: {
        head: ['The question asks…', 'What it is really testing'],
        rows: [
          ['“Natural law provides the best approach to euthanasia.” Discuss.', 'Applying natural law and situation ethics precisely, and judging which gives the better answer'],
          ['“The sanctity of life has no meaning in 21st-century medicine.” Discuss.', 'Whether a religious concept still guides decisions in a secular, high-tech medical world'],
          ['To what extent should a person have complete autonomy over their own life?', 'Mill’s harm principle against pressure on the vulnerable, depression and the slippery slope'],
          ['Is there a moral difference between killing and letting die?', 'Rachels’ Smith and Jones against the intention-based view and the law (Bland)'],
        ],
      },
    },
    { tip: 'Get the types right before you argue: voluntary, non-voluntary and involuntary; active and passive. Many essays lose marks by mixing them up.' },
  ],
  quotes: [
    ['Sanctity: humans made in God’s image', '“So God created man in his own image.”', 'Genesis 1:27'],
    ['Sanctity: life belongs to God', '“The LORD gave, and the LORD hath taken away; blessed be the name of the LORD.”', 'Job 1:21'],
    ['Catholic teaching', 'Euthanasia is “a grave violation of the law of God”.', 'John Paul II, Evangelium Vitae (1995)'],
    ['Autonomy', '“Over himself, over his own body and mind, the individual is sovereign.”', 'Mill, On Liberty (1859)'],
    ['Quality of life', 'The traditional sanctity-of-life ethic has collapsed and should be replaced by an ethic based on quality of life.', 'Singer, Rethinking Life and Death (1994)'],
    ['Killing and letting die', 'Smith drowns his cousin for an inheritance; Jones watches his cousin drown and does nothing. Neither is less guilty.', 'Rachels, “Active and Passive Euthanasia” (1975)'],
    ['The law on withdrawal', 'Withdrawing feeding from a patient in a persistent vegetative state was lawful, as an omission in the patient’s best interests.', 'Airedale NHS Trust v Bland (1993)'],
    ['The law on assisting', 'Diane Pretty, dying of motor neurone disease, lost her case for her husband to be allowed to help her die.', 'Pretty v United Kingdom (2002)'],
    ['The slippery slope', 'The Netherlands’ Groningen Protocol (2004) set out criteria for ending the lives of severely ill newborns, who cannot consent.', 'Groningen Protocol'],
    ['A situationist view', 'Fletcher supported voluntary euthanasia as the loving response to unbearable suffering.', 'Fletcher, Morals and Medicine (1954)'],
  ],
  deep: [
    {
      id: 'apply',
      deck: 'natural law or situation ethics?',
      question: 'How do natural law and situation ethics apply to euthanasia, and which is better?',
      asked: ['‘Natural law provides the best approach to euthanasia.’ Discuss.', 'Evaluate whether situation ethics is a better approach to euthanasia than natural law.'],
      line: 'Natural law gives firmer protection to the vulnerable; situation ethics gives a more compassionate response to individual suffering. Natural law is closer than it looks to situation ethics, through double effect and the refusal of burdensome treatment, which makes it the better approach for law, if not always for individual cases.',
      moves: [
        {
          point: 'Natural law: the primary precept to preserve life forbids intentionally killing an innocent person, including oneself. Voluntary euthanasia is therefore always wrong.',
          reply: 'This seems cruel to a dying patient in unbearable pain who begs to die. Situation ethics asks what love requires for this person, and Fletcher concluded that ending suffering may be the most loving act.',
          counter: 'Natural law is less harsh than it looks: double effect permits pain relief that may shorten life (death foreseen, not intended), and Catholic teaching allows refusing extraordinary, burdensome treatment. Much suffering can be relieved without intentional killing.',
        },
        {
          point: 'Situation ethics treats each case on its merits: personalism puts the patient before the rule, and pragmatism asks what actually relieves suffering.',
          reply: 'Case-by-case judgement is dangerous in law. A patient may feel a burden, be depressed or be pressured by relatives; the situationist judgement “this is loving” is exactly what a coercive relative would claim.',
          counter: 'Situationists can support strict safeguards, but then they are arguing for rules, conceding natural law’s point that firm rules protect the vulnerable better than individual judgement.',
        },
      ],
      judgement: 'Situation ethics gives the more compassionate answer in an individual case where consent is clear and suffering unbearable. Natural law gives the better basis for law and medical practice, because firm rules protect the vulnerable, and double effect allows most suffering to be relieved anyway. On balance, natural law is the better approach, but only because its flexibility (double effect, extraordinary means) narrows the gap with situation ethics.',
      traps: [
        'Applying only the primary precept. Double effect and ordinary/extraordinary means are natural law’s best tools here.',
        'Treating situation ethics as automatically pro-euthanasia: personalism also counts the risk to vulnerable people.',
      ],
      hint: 'Apply both theories to one patient, then judge which would make better law.',
      model:
        'Applied to a dying patient in unbearable pain who asks to die, the two theories seem to give opposite answers. Natural law’s primary precept to preserve life forbids intentionally killing the innocent, including oneself, while situation ethics, putting the person before the rule, may conclude with Fletcher that ending such suffering is the most loving act. Yet natural law is more flexible than this contrast suggests. Through double effect, a doctor may give pain relief knowing it may shorten life, since the death is foreseen rather than intended, and Catholic teaching permits refusing extraordinary treatment that is overly burdensome. Between them, these allow most suffering to be relieved without intentional killing. Situation ethics, by contrast, struggles when applied to law rather than to a single case. The judgement that death is the loving choice is precisely what a depressed patient, or a relative who stands to inherit, might sincerely reach, and once situationists propose strict safeguards to prevent this, they are relying on rules, conceding natural law’s central claim. Situation ethics therefore offers the more compassionate answer in an ideal individual case, but natural law offers the better approach to euthanasia overall, because it protects the vulnerable while, through double effect, still answering much of the suffering that situation ethics rightly takes seriously.',
      why: [
        'It applies both theories to the same case, precisely.',
        'It uses natural law’s less obvious tools (double effect, extraordinary means).',
        'Its judgement distinguishes individual cases from law, which is where the theories differ most.',
      ],
      cards: [
        ['argument', 'Natural law’s verdict on voluntary euthanasia', 'Always wrong: it intentionally kills an innocent person, against the precept to preserve life.'],
        ['argument', 'How double effect applies at the end of life', 'Pain relief that may shorten life is permitted: death is foreseen, not intended.'],
        ['term', 'Extraordinary means', 'Treatment that is overly burdensome or disproportionate, which Catholic teaching says may be refused.'],
        ['argument', 'Fletcher’s view of voluntary euthanasia', 'It can be the loving response to unbearable suffering (Morals and Medicine, 1954).'],
        ['argument', 'The problem with situation ethics as a basis for law', 'The judgement “death is loving” is what a depressed or pressured patient might reach.'],
        ['argument', 'Why safeguards concede natural law’s point', 'They are firm rules protecting the vulnerable.'],
        ['debate', 'The judgement: which theory is better on euthanasia?', 'Situation ethics in an ideal single case; natural law as the basis for law and practice.'],
      ],
    },
    {
      id: 'sanctity-today',
      deck: 'sanctity of life today',
      question: 'Does the religious idea of sanctity of life have any meaning in 21st-century medical ethics?',
      asked: ['‘The religious concept of sanctity of life has no meaning in 21st-century medical ethics.’ Discuss.', 'Evaluate the importance of sanctity of life in modern medicine.'],
      line: 'The strong, religious version (life belongs to God and must never be ended) is no longer shared by most people. But a weaker, secular version (each human life has a special worth that must not be weighed against convenience or cost) still shapes medical ethics deeply.',
      moves: [
        {
          point: 'Singer: the sanctity-of-life ethic has already collapsed in practice. Doctors withdraw treatment, switch off ventilators and give life-shortening pain relief every day; we already make quality-of-life judgements.',
          reply: 'This confuses sanctity with vitalism. Sanctity of life never required preserving life at all costs: Catholic teaching has long permitted refusing extraordinary treatment. Withdrawing futile treatment is consistent with sanctity; intentional killing is not.',
          counter: 'But the line between “letting nature take its course” and ending life is blurred in practice, as in Bland, where withdrawing feeding was held to be an omission. Sanctity is now a principle applied with heavy reliance on quality-of-life judgements.',
        },
        {
          point: 'Sanctity of life depends on belief in God (life as God’s gift, Job 1:21), which a secular society no longer shares.',
          reply: 'Its core idea survives without religion: the right to life (Article 2 of the European Convention on Human Rights), equal worth regardless of disability or age, and the refusal to ration care by a person’s usefulness.',
          counter: 'These are “weak sanctity” views. They give life great value but allow it to be weighed against suffering and autonomy, which is a real change from the religious doctrine.',
        },
      ],
      judgement: 'Strong sanctity of life, the view that human life is God’s and may never be intentionally ended, has lost its hold on medical law in many countries. But the idea is not meaningless: a weak, secular sanctity (equal, non-negotiable worth of every human life) still guides medicine, especially in protecting disabled and elderly patients. The religious concept survives as a source of that principle, even where its full religious form is rejected.',
      traps: [
        'Equating sanctity with keeping people alive at all costs (vitalism).',
        'Missing the distinction between strong and weak sanctity, which is the key evaluative move.',
      ],
      hint: 'Distinguish strong (religious) from weak (secular) sanctity, and test each against real medical practice.',
      model:
        'Whether the sanctity of life still has meaning depends on which version is meant. In its strong religious form, human life belongs to God, so that “the LORD gave, and the LORD hath taken away”, and may never be intentionally ended; this view is no longer shared by most people in secular societies, and several countries have legalised assisted dying. Singer goes further, arguing that sanctity has already collapsed in practice, because doctors routinely withdraw treatment and give life-shortening pain relief. But this mistakes sanctity of life for vitalism, the demand to preserve life at all costs, which the Church itself has never required; refusing extraordinary treatment has always been permitted. What Singer’s point does show is that medicine now relies heavily on quality-of-life judgements, as in Bland, where withdrawing feeding from a patient in a persistent vegetative state was treated as a lawful omission. Yet a weaker sanctity survives everywhere in medical ethics: the right to life protected by Article 2 of the European Convention, and the insistence that care is never rationed by a patient’s usefulness or disability. The religious concept therefore still has meaning, not as the absolute rule it once was, but as the source of the principle that every human life has equal and non-negotiable worth.',
      why: [
        'It distinguishes strong from weak sanctity and vitalism.',
        'It turns Singer’s evidence into a more precise point than he makes.',
        'The judgement explains in what sense the concept still has meaning.',
      ],
      cards: [
        ['term', 'Strong sanctity of life', 'Human life belongs to God and may never be intentionally ended.'],
        ['term', 'Weak sanctity of life', 'Human life has special, equal worth, but may be weighed against suffering and autonomy.'],
        ['term', 'Vitalism', 'The view that life must be preserved at all costs. Not the same as sanctity of life.'],
        ['who', 'Who argued in Rethinking Life and Death (1994) that the sanctity-of-life ethic has collapsed?', 'Peter Singer.'],
        ['argument', 'What Airedale NHS Trust v Bland (1993) decided', 'Withdrawing feeding from a patient in a persistent vegetative state was a lawful omission.'],
        ['argument', 'A secular form of sanctity of life in law', 'The right to life, Article 2 of the European Convention on Human Rights.'],
        ['debate', 'The judgement on sanctity of life today', 'Strong sanctity has lost its hold; weak sanctity still guides medicine.'],
      ],
    },
    {
      id: 'autonomy',
      deck: 'autonomy',
      question: 'Should or can a person have complete autonomy over their own life?',
      asked: ['To what extent should a person have complete autonomy over their own life?', '‘Respect for autonomy means allowing voluntary euthanasia.’ Discuss.'],
      line: 'Autonomy should carry great weight, and Mill is right that we are sovereign over our own bodies. But complete autonomy is impossible in practice, because decisions about dying are made under illness, depression and pressure, and involve doctors and families. Autonomy should be protected, not treated as absolute.',
      moves: [
        {
          point: 'Mill’s harm principle: “over himself, over his own body and mind, the individual is sovereign.” A competent adult choosing death harms no one else, so the state has no right to stop them.',
          reply: 'Euthanasia is not a private act: it requires a doctor to kill or help kill, and it changes medicine for everyone. Others are involved, so the harm principle does not straightforwardly apply.',
          counter: 'Assisted suicide (where the patient takes the final step) and conscientious objection for doctors reduce this problem. Several jurisdictions, such as Oregon since 1997, allow it with doctors free to refuse.',
        },
        {
          point: 'Autonomy is limited by the conditions of choice. Terminally ill patients often have depression, and many cite fear of being a burden. A choice made from depression or pressure is not fully autonomous.',
          reply: 'Safeguards can test capacity and exclude coercion: assessments by two doctors, waiting periods, psychiatric review.',
          counter: 'Critics such as Keown argue safeguards erode over time (the slippery slope): the Netherlands moved from terminally ill adults to the Groningen Protocol for newborns who cannot consent at all.',
        },
      ],
      judgement: 'People should have great, but not complete, autonomy over their lives. Complete autonomy is not possible, because decisions about death are shaped by illness and pressure and involve others. The strongest position protects autonomy through strict safeguards, accepting that the right to die must be limited by the duty to protect those whose choices are least free.',
      traps: [
        'Quoting Mill without applying his own limit: the harm principle concerns harm to others.',
        'Asserting the slippery slope without evidence. Name a case or jurisdiction.',
      ],
      hint: 'Use Mill’s harm principle, then test whether the choice to die is ever fully free and private.',
      model:
        'Mill’s harm principle makes a powerful case for autonomy: “over himself, over his own body and mind, the individual is sovereign”, so a competent adult who chooses to die harms no one and should not be prevented. Yet complete autonomy over one’s death is not possible in practice, for two reasons. First, the choice is not private: euthanasia requires a doctor’s help and changes the practice of medicine, so others are involved. This objection can be reduced, as in Oregon since 1997, by allowing assisted suicide, where the patient takes the final step, and protecting doctors’ conscientious objection. The second problem is harder to solve: the conditions under which people choose death often undermine their autonomy. Many terminally ill patients have depression, and many cite fear of being a burden, so a request to die may reflect pressure rather than free choice. Safeguards, such as two medical opinions and waiting periods, can catch some of this, but Keown argues they erode over time, and the Netherlands’ Groningen Protocol for newborns shows how practice can extend to those who cannot consent at all. Autonomy should therefore carry great weight, but not complete authority: a right to die must be limited by the duty to protect those whose choices are least free.',
      why: [
        'It applies Mill precisely, including his own limit (harm to others).',
        'It distinguishes two objections and shows one can be answered and one cannot easily be.',
        'The slippery slope is supported with a specific example.',
      ],
      cards: [
        ['quote', 'Mill: “Over himself, over his own body and mind…', '…the individual is sovereign.” (On Liberty, 1859)'],
        ['term', 'Harm principle', 'Mill: the only reason to restrict someone’s liberty is to prevent harm to others.'],
        ['argument', 'Why euthanasia is not purely private', 'It requires a doctor’s help and changes medical practice for everyone.'],
        ['argument', 'Why autonomy may be compromised at the end of life', 'Depression, fear of being a burden, and family pressure.'],
        ['term', 'Assisted suicide', 'The patient takes the final step, with means provided by someone else (often a doctor).'],
        ['argument', 'Where assisted dying has been legal since 1997', 'Oregon (Death with Dignity Act).'],
        ['term', 'Slippery slope argument', 'Allowing voluntary euthanasia will lead, step by step, to non-voluntary or involuntary euthanasia.'],
        ['debate', 'The judgement on autonomy', 'Great weight, not complete authority: limited by protecting those whose choices are least free.'],
      ],
    },
    {
      id: 'killing-letting-die',
      deck: 'killing and letting die',
      question: 'Is there a moral difference between ending a life by intervention and by non-intervention?',
      asked: ['To what extent is there a moral difference between killing and letting die?', '‘Active euthanasia is no worse than passive euthanasia.’ Discuss.'],
      line: 'The difference between doing and allowing is not morally decisive in itself (Rachels is right about Smith and Jones). But intention is: withdrawing burdensome treatment need not aim at death, whereas active euthanasia does. The real moral line runs between intending death and accepting it.',
      moves: [
        {
          point: 'Rachels: Smith drowns his cousin for an inheritance; Jones watches his cousin slip and drown and does nothing, wanting the same inheritance. Jones is no better than Smith, so killing and letting die are not morally different in themselves.',
          reply: 'Both men intend the death. In medicine, a doctor withdrawing futile treatment usually does not intend death but accepts it, which is a real difference that Rachels’ example hides.',
          counter: 'This shifts the morally important line from “doing versus allowing” to “intending versus foreseeing”, which is double effect. Rachels is right that the act/omission distinction alone does no work.',
        },
        {
          point: 'Rachels adds that passive euthanasia can be crueller: letting a patient die slowly over days when a quick death was possible and wanted produces more suffering.',
          reply: 'The law and most doctors still hold the distinction: in Bland (1993) withdrawing feeding was lawful as an omission, while active killing remains murder in the UK.',
          counter: 'Some judges in Bland admitted the distinction was hard to defend morally while keeping it in law. The legal line may be justified by its role in protecting patients rather than by a deep moral difference.',
        },
      ],
      judgement: 'There is no moral difference between killing and letting die in themselves: Rachels shows the same intention makes both equally bad. But there is a moral difference between intending death and accepting it as a side effect, and most passive euthanasia is of the second kind. The law’s line between acts and omissions is best defended as a safeguard rather than as a deep moral truth.',
      traps: [
        'Getting Smith and Jones wrong: both want the cousin dead; the point is that their intentions are the same.',
        'Forgetting that the law (Bland) still uses the distinction.',
      ],
      hint: 'Use Rachels’ Smith and Jones accurately, then ask whether intention, not action, is what really matters.',
      model:
        'Rachels’ case of Smith and Jones shows that the difference between killing and letting die is not morally significant in itself. Smith drowns his young cousin to inherit his fortune; Jones, with the same aim, sees the boy slip and drown and simply does nothing. If letting die were morally better, Jones would be less guilty, but he plainly is not, because he wanted the same death for the same reason. Rachels adds that in medicine passive euthanasia can be crueller, leaving a patient to die slowly when a quick death was wanted. Yet the example works only because both men intend the death. A doctor who withdraws futile treatment typically does not aim at the patient’s death but accepts it as the result of ending a burden, and that difference is real. The moral line, then, runs not between acting and omitting but between intending death and foreseeing it, which is the logic of double effect. The law in Bland, which treated withdrawing feeding as a lawful omission while active killing remains murder, keeps the act/omission line, but it is best defended as a safeguard protecting patients rather than as a deep moral truth. There is therefore no moral difference between killing and letting die as such, but there is one between intending death and accepting it.',
      why: [
        'It reports Rachels’ example accurately, including the shared intention.',
        'It moves the debate to the more precise line (intention), using double effect.',
        'It explains why the law keeps the distinction, separating legal from moral reasons.',
      ],
      cards: [
        ['who', 'Who wrote “Active and Passive Euthanasia” (1975)?', 'James Rachels.'],
        ['argument', 'Smith and Jones in one line', 'Smith drowns his cousin for money; Jones lets him drown for the same reason; Jones is no better.'],
        ['argument', 'What Smith and Jones shows', 'Killing and letting die are not morally different in themselves.'],
        ['argument', 'Rachels’ point about cruelty', 'Passive euthanasia can mean a slower, more painful death than active euthanasia.'],
        ['argument', 'The reply to Rachels from double effect', 'The real line is intending death versus foreseeing it; most withdrawal of treatment does not intend death.'],
        ['argument', 'How UK law treats the distinction', 'Withdrawal can be a lawful omission (Bland, 1993); active killing remains murder.'],
        ['debate', 'The judgement on killing and letting die', 'No difference in itself; the difference is between intending death and accepting it.'],
      ],
    },
  ],
  essayPlan: {
    question: '‘Natural law provides the best approach to euthanasia.’ Discuss.',
    thesis: 'Natural law gives the best approach to euthanasia as a matter of law and practice, because it protects the vulnerable while, through double effect, still allowing most suffering to be relieved.',
    paragraphs: [
      'Natural law applied: the precept to preserve life; double effect; ordinary and extraordinary means.',
      'Situation ethics applied: personalism and Fletcher; more compassionate in an ideal case.',
      'Autonomy: Mill’s harm principle against depression, pressure and the slippery slope (Keown, Groningen).',
      'Sanctity today: strong sanctity weakened, weak sanctity still central (Article 2; protecting the disabled).',
      'Killing and letting die: Rachels against intention; the law’s line as a safeguard.',
    ],
    conclusion: 'Situation ethics answers the hardest individual cases more compassionately, but natural law gives the safer and still humane framework for medicine and law.',
  },
}
