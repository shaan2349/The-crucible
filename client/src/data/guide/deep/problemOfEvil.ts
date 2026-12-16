import type { Upgrade } from './types'

export const PROBLEM_OF_EVIL: Upgrade = {
  exam: [
    { p: 'The problem of evil is a Year 12 topic on Paper 1 (Philosophy of Religion). Each essay is worth 40 marks: 16 for knowledge (AO1) and 24 for evaluation (AO2). It covers the logical problem (Epicurus, Mackie), the evidential problem (Rowe), and the theodicies of Augustine and Hick.' },
    {
      table: {
        head: ['The question asks…', 'What it is really testing'],
        rows: [
          ['‘Augustine’s theodicy successfully defends God against the problem of evil.’ Discuss.', 'Privation and the Fall, tested against science, natural evil and hell'],
          ['‘Hick’s soul-making theodicy justifies the extent of evil.’ Discuss.', 'Whether soul-making explains the amount and kind of suffering'],
          ['‘The evidential problem of evil is a greater challenge than the logical problem.’ Discuss.', 'Mackie against Rowe, and the free will defence'],
          ['To what extent can God be justified in allowing natural evil?', 'Natural evil as the hardest test for both theodicies'],
        ],
      },
    },
    { tip: 'Separate moral evil (caused by free agents) from natural evil (earthquakes, disease). Most theodicies handle moral evil far better, and the best answers say so.' },
  ],
  quotes: [
    ['Epicurus’ trilemma', '“Is he willing to prevent evil, but not able? then is he impotent. Is he able, but not willing? then is he malevolent. Is he both able and willing? whence then is evil?”', 'Epicurus, as quoted in Hume, Dialogues Concerning Natural Religion, X (1779)'],
    ['Mackie: the inconsistent triad', 'God is omnipotent, God is wholly good, and evil exists: if any two are true, the third is false.', 'J.L. Mackie, “Evil and Omnipotence” (1955)'],
    ['Mackie: free will', 'God could have made beings who would act freely but always go right.', 'Mackie, “Evil and Omnipotence” (1955)'],
    ['Rowe: the fawn', 'A fawn trapped in a forest fire suffers for days and dies, unseen: intense suffering that seems to serve no greater good.', 'William Rowe, “The Problem of Evil and Some Varieties of Atheism” (1979)'],
    ['Augustine: evil as privation', 'Evil has no positive nature; the loss of good has received the name “evil”.', 'Augustine, City of God, XI.9'],
    ['Augustine: sin and punishment', 'All evil is either sin or the punishment for sin.', 'Augustine'],
    ['Irenaeus: image and likeness', 'Humans were made in God’s image, and must grow into his likeness.', 'Irenaeus, Against Heresies'],
    ['Hick: soul-making', 'The world is a “vale of soul-making”, where people develop goodness by freely meeting challenges.', 'John Hick, Evil and the God of Love (1966)'],
    ['Hick: epistemic distance', 'God keeps an epistemic distance, so that humans can freely choose to love him.', 'Hick, Evil and the God of Love (1966)'],
    ['Ivan Karamazov', 'No future harmony is worth the tears of one tortured child: “I most respectfully return him the ticket.”', 'Dostoevsky, The Brothers Karamazov (1880)'],
    ['Darwin: the ichneumon wasp', 'He could not believe a beneficent God would have created wasps that feed within the living bodies of caterpillars.', 'Charles Darwin, letter to Asa Gray (1860)'],
    ['Plantinga: free will defence', 'A world with free creatures who sometimes do wrong may be better than a world without freedom.', 'Alvin Plantinga, God, Freedom, and Evil (1974)'],
  ],
  deep: [
    {
      id: 'augustine-test',
      deck: 'does Augustine succeed?',
      question: 'Does Augustine’s theodicy spare God from blame?',
      asked: ['‘Augustine’s theodicy successfully defends God against the problem of evil.’ Discuss.', 'Evaluate Augustine’s theodicy.'],
      line: 'Augustine’s account of moral evil (privation and free will) is strong and still influential. But his account of natural evil depends on a literal Fall that science contradicts, and blaming all evil on sin makes innocent suffering hard to justify. He spares God from blame for moral evil only.',
      moves: [
        {
          point: 'Augustine: God created everything good; evil is not a thing but a privation, an absence of good, as blindness is the absence of sight. So God did not create evil. Evil entered through the free choice of angels and humans to turn from God (the Fall).',
          reply: 'Schleiermacher: if creation was perfect, how could it go wrong? A perfect world going wrong is a contradiction; God must be responsible for whatever made the Fall possible.',
          counter: 'Augustine can say freedom made it possible: a world with free creatures must allow the possibility of turning away. This is the core of Plantinga’s free will defence.',
        },
        {
          point: 'Natural evil is the result of the Fall, which disordered nature; “all evil is either sin or the punishment for sin”. Everyone shares in Adam’s guilt (seminally present in Adam).',
          reply: 'Evolution shows suffering and death existed long before humans; there was no perfect world to fall from. And it is unjust to punish people for the sin of someone else.',
          counter: 'Some read the Fall as a symbol of human turning from God. But then it no longer explains natural evil, which was the work it was doing.',
        },
      ],
      judgement: 'Augustine succeeds in part. His account of evil as privation and of moral evil as the misuse of freedom remains strong, and underlies the free will defence. But his explanation of natural evil depends on a historical Fall that evolution contradicts, and on inherited guilt that seems unjust. So he spares God blame for moral evil, but not for natural evil.',
      traps: [
        'Ignoring science: the evolutionary objection is the strongest point.',
        'Forgetting privation is about what evil is, not why God allows it.',
      ],
      hint: 'Judge Augustine separately on moral evil (strong) and natural evil (weak).',
      model:
        'Augustine’s theodicy rests on two claims: that evil is not a created thing, and that it entered the world through the misuse of freedom. The first, that evil is a privation, the absence of a good that should be present, as blindness is the absence of sight, means God did not create evil. The second explains moral evil: angels and humans freely turned from God, and the Fall followed. Schleiermacher objected that a perfectly created world could not go wrong, so God must be responsible for whatever made the Fall possible. But Augustine can reply that freedom itself made it possible, since free creatures must be able to turn away, and this reply survives in Plantinga’s free will defence. On moral evil, then, Augustine is strong. On natural evil he is far weaker. He explains earthquakes and disease as the consequence of the Fall, which disordered nature, so that all evil is either sin or the punishment for sin. But evolution shows that suffering and death existed for millions of years before humans, so there was no perfect world to fall from, and holding all humanity guilty for Adam’s sin seems unjust. Reading the Fall symbolically avoids the scientific problem, but then it no longer explains natural evil at all. Augustine therefore spares God blame for moral evil, but not for natural evil, which his theodicy cannot account for.',
      why: [
        'It separates the two claims and judges them on moral and natural evil.',
        'It answers Schleiermacher with the free will defence.',
        'It shows why the symbolic reading does not rescue the theodicy.',
      ],
      cards: [
        ['term', 'Theodicy', 'A justification of God’s goodness and power in the face of evil.'],
        ['term', 'Privatio boni', 'Augustine: evil is the absence of good, not a thing in itself.'],
        ['argument', 'Augustine’s explanation of natural evil', 'The Fall disordered nature; all evil is sin or punishment for sin.'],
        ['term', 'Seminal presence', 'Augustine: all humans were present in Adam, so share his guilt.'],
        ['argument', 'Schleiermacher’s objection', 'A perfectly created world going wrong is a contradiction.'],
        ['argument', 'The evolutionary objection to Augustine', 'Suffering and death existed long before humans; there was no perfect world to fall from.'],
        ['debate', 'The judgement on Augustine', 'Strong on moral evil; fails on natural evil.'],
      ],
    },
    {
      id: 'soul-making',
      deck: 'soul-making and its extent',
      question: 'Can a “vale of soul-making” justify the extent of evil?',
      asked: ['‘Hick’s soul-making theodicy justifies the extent of evil.’ Discuss.', 'Evaluate Hick’s theodicy.'],
      line: 'Hick explains why a world with some suffering is better than a world without it, which is a real advance on Augustine. But he cannot explain the extent and kind of suffering: much suffering destroys people rather than building them, and children and animals suffer without growing.',
      moves: [
        {
          point: 'Hick (following Irenaeus): humans were created in God’s image but must grow into his likeness. Goodness developed by freely meeting challenges is more valuable than goodness simply given, so the world must contain real dangers. God keeps an epistemic distance so that we can freely choose him.',
          reply: 'Much suffering does not build souls but destroys them. The Holocaust broke and killed millions; a child dying of cancer has no chance to grow. Dostoevsky’s Ivan: no future harmony is worth the tears of one tortured child.',
          counter: 'Hick argues for universal salvation: soul-making continues after death, so no suffering is finally wasted. The good end justifies the process.',
        },
        {
          point: 'Hick also argues that if suffering were always visibly purposeful, it would not test us; its apparent pointlessness is part of the soul-making.',
          reply: 'This explains why some suffering seems pointless, but not why there is so much. Rowe’s fawn suffers unseen, building no one’s soul.',
          counter: 'D.Z. Phillips: treating suffering as a means to an end is itself morally wrong; love never uses such means. The theodicy fails morally, not only factually.',
        },
      ],
      judgement: 'Hick shows why a world with some suffering may be better than one without it, and avoids Augustine’s scientific problems. But he cannot justify the extent of evil: suffering that destroys people, or falls on animals and children who cannot grow, does not make souls. Universal salvation rescues the theodicy only by making all suffering, however terrible, a price worth paying, which many find morally unacceptable.',
      traps: [
        'Calling Hick’s theodicy “Irenaean” without explaining what Hick adds (epistemic distance, universal salvation).',
        'Forgetting animal suffering, which soul-making cannot explain.',
      ],
      hint: 'Grant soul-making explains why there is suffering, then test it against how much and what kind.',
      model:
        'Hick, developing Irenaeus, argues that humans were created in God’s image but must grow into his likeness, and that goodness developed by freely meeting challenges is more valuable than goodness simply given. The world must therefore contain real dangers, and God keeps an epistemic distance so that we are free to choose him. This is a real advance on Augustine: it needs no historical Fall and fits an evolving world. It explains why a world with some suffering may be better than one without. But the question is about the extent of evil, and here Hick is weakest. Much suffering destroys rather than builds souls: the Holocaust broke and killed millions, and a child dying of cancer has no chance to grow. Dostoevsky’s Ivan Karamazov refuses any future harmony bought with the tears of one tortured child. Hick replies that soul-making continues after death, so that, through universal salvation, no suffering is finally wasted. But this makes every horror a price worth paying, which seems to condone it; D.Z. Phillips argues that a loving God would never use suffering as a means at all. Animal suffering, such as Rowe’s fawn dying unseen in a forest fire, builds no one’s soul. Hick therefore justifies the existence of some evil, but not its extent, and his solution to that problem raises serious moral objections of its own.',
      why: [
        'It credits Hick’s advance over Augustine before criticising him.',
        'It keeps to the question’s key word: extent.',
        'It shows why universal salvation creates a moral problem rather than solving one.',
      ],
      cards: [
        ['argument', 'Irenaeus: image and likeness', 'Humans are made in God’s image and must grow into his likeness.'],
        ['quote', 'Hick describes the world as…', '…a “vale of soul-making” (Evil and the God of Love, 1966).'],
        ['term', 'Epistemic distance', 'God keeps his existence hidden enough for humans to choose him freely.'],
        ['argument', 'Why goodness must be developed (Hick)', 'Goodness gained by meeting challenges is more valuable than goodness given.'],
        ['argument', 'The extent objection to Hick', 'Much suffering destroys rather than builds souls (the Holocaust, dying children).'],
        ['argument', 'Hick’s universal salvation', 'Soul-making continues after death, so no suffering is finally wasted.'],
        ['who', 'Who argued that love never uses suffering as a means to an end?', 'D.Z. Phillips.'],
        ['debate', 'The judgement on Hick', 'Justifies some suffering, not its extent.'],
      ],
    },
    {
      id: 'which-problem',
      deck: 'logical or evidential?',
      question: 'Which poses the greater challenge to belief in God: the logical or the evidential problem of evil?',
      asked: ['‘The evidential problem of evil is a greater challenge than the logical problem.’ Discuss.', 'Evaluate whether the logical problem of evil has been answered.'],
      line: 'The evidential problem is the greater challenge. The logical problem claims too much: the free will defence shows God and evil are not strictly contradictory. The evidential problem claims less (evil makes God improbable), and so is much harder to answer.',
      moves: [
        {
          point: 'The logical problem (Epicurus, Mackie): God is omnipotent, wholly good, and evil exists; these three are inconsistent. If successful, it proves God does not exist.',
          reply: 'Plantinga’s free will defence: a world with free creatures who sometimes do wrong may be better than a world without freedom, and God cannot make people freely always do right. So the three claims are consistent.',
          counter: 'Mackie: God could have made beings who freely always choose the good. But if freedom means genuinely being able to choose otherwise, this is incoherent, so most philosophers judge Plantinga successful.',
        },
        {
          point: 'The evidential problem (Rowe): there is intense suffering, such as a fawn dying unseen in a forest fire, that an all-powerful, good God could have prevented without losing any greater good. So God probably does not exist.',
          reply: 'Skeptical theism: we cannot expect to see God’s reasons; our failure to find a purpose does not show there is none.',
          counter: 'This reply comes at a cost: if we cannot judge God’s reasons, we cannot judge his goodness either, which undermines theism’s own claims about God.',
        },
      ],
      judgement: 'The evidential problem is the greater challenge. The logical problem has been largely answered by the free will defence, since it only has to show consistency. The evidential problem asks only that evil makes God improbable, and the amount and kind of suffering, especially natural evil and animal suffering, are hard to fit to a good God. Skeptical theism answers it only at a cost.',
      traps: [
        'Treating the two problems as the same. One is about consistency, the other about probability.',
        'Using the free will defence against natural evil, which it does not cover.',
      ],
      hint: 'Show that the logical problem claims more (and so is easier to refute) than the evidential.',
      model:
        'The logical and evidential problems differ in what they claim, and this decides which is the greater challenge. The logical problem, from Epicurus to Mackie, claims that God’s omnipotence, his goodness and the existence of evil are inconsistent, so that God cannot exist. Because it claims so much, it needs only one consistent story to defeat it, and Plantinga provides one: a world with free creatures who sometimes do wrong may be better than a world without freedom, and God cannot make people freely always do right. Mackie replied that God could have made beings who freely always choose the good, but if freedom means genuinely being able to choose otherwise, this seems incoherent, and most philosophers judge that the logical problem has been answered. The evidential problem claims much less, only that evil makes God’s existence improbable. Rowe’s example of a fawn suffering for days in a forest fire, unseen by anyone, is suffering that serves no apparent good and that a good God could have prevented. The free will defence does not cover it, since no free choice caused it. Skeptical theists reply that we cannot expect to see God’s reasons, but if God’s reasons are beyond us, so is our judgement of his goodness, which undermines theism itself. The evidential problem is therefore the greater challenge, because it claims less, and so is far harder to answer.',
      why: [
        'It makes the comparison turn on what each problem claims, which is the key insight.',
        'It shows why the free will defence answers one problem and not the other.',
        'It identifies the cost of skeptical theism.',
      ],
      cards: [
        ['quote', 'Epicurus: “Is he willing to prevent evil, but not able?…', '…then is he impotent. Is he able, but not willing? then is he malevolent…whence then is evil?”'],
        ['term', 'The inconsistent triad (Mackie)', 'God omnipotent, God wholly good, evil exists: they cannot all be true.'],
        ['term', 'Free will defence (Plantinga)', 'A world with free creatures who sometimes do wrong may be better than a world without freedom.'],
        ['argument', 'Mackie’s reply to the free will defence', 'God could have made beings who freely always do right.'],
        ['argument', 'Rowe’s fawn', 'Intense suffering, unseen, that seems to serve no greater good.'],
        ['term', 'Skeptical theism', 'We cannot expect to understand God’s reasons for allowing suffering.'],
        ['argument', 'The cost of skeptical theism', 'If we cannot judge God’s reasons, we cannot judge his goodness either.'],
        ['debate', 'The judgement: logical or evidential?', 'The evidential problem: it claims less, so is harder to answer.'],
      ],
    },
  ],
  essayPlan: {
    question: '‘Hick’s soul-making theodicy justifies the extent of evil.’ Discuss.',
    thesis: 'Hick justifies the existence of some evil, but not its extent.',
    paragraphs: [
      'The problem: Epicurus, Mackie, and Rowe’s evidential version.',
      'Hick’s theodicy: Irenaeus, image and likeness, epistemic distance; advance on Augustine.',
      'Extent: suffering that destroys (the Holocaust, Ivan Karamazov).',
      'Universal salvation and the moral objection (D.Z. Phillips).',
      'Natural and animal suffering: Rowe’s fawn; Darwin’s wasp.',
    ],
    conclusion: 'Soul-making explains why a good God might allow suffering, but the amount and kind of suffering in the world exceed what soul-making can justify.',
  },
}
