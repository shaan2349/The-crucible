import type { Upgrade } from './types'

export const NATURE_OF_GOD: Upgrade = {
  exam: [
    { p: 'The nature or attributes of God is a Year 13 topic on Paper 1 (Philosophy of Religion). Each essay is worth 40 marks: 16 for knowledge (AO1) and 24 for evaluation (AO2). It covers omnipotence, omniscience, eternity and benevolence, and the problem of God’s foreknowledge and human free will (Boethius, Anselm, Swinburne).' },
    {
      table: {
        head: ['The question asks…', 'What it is really testing'],
        rows: [
          ['‘It is impossible to resolve the conflicts between the divine attributes.’ Discuss.', 'Whether foreknowledge, freedom, goodness and power can be reconciled'],
          ['‘Boethius gives the most useful account of God and time.’ Discuss.', 'Eternal (Boethius, Anselm) against everlasting (Swinburne)'],
          ['‘God’s omnipotence is limited by logic.’ Discuss.', 'Aquinas and Descartes, the paradox of the stone, and self-limitation'],
          ['To what extent is God’s omniscience compatible with human free will?', 'Boethius’ two kinds of necessity, and whether they work'],
        ],
      },
    },
    { tip: 'Learn the difference between eternal (timeless, outside time) and everlasting (in time, without beginning or end). Most questions on this topic turn on it.' },
  ],
  quotes: [
    ['Aquinas: omnipotence and contradiction', 'Whatever implies a contradiction does not come within the scope of divine omnipotence; “it is better to say that such things cannot be done, than that God cannot do them.”', 'Aquinas, Summa Theologica, I, q.25, a.3'],
    ['Descartes: unlimited power', 'God is not bound by the laws of logic: he could have made it possible for contradictories to be true together.', 'Descartes, letter to Mesland (1644)'],
    ['Boethius: eternity', 'Eternity is “the complete, simultaneous and perfect possession of everlasting life”.', 'Boethius, The Consolation of Philosophy, Book V (c.524)'],
    ['Boethius: two necessities', 'Simple necessity (all men are mortal) differs from conditional necessity (if you see a man walking, he must be walking).', 'Boethius, The Consolation of Philosophy, Book V'],
    ['Anselm: God beyond time', '“You were not, then, yesterday, nor will you be tomorrow; but yesterday and today and tomorrow you are.”', 'Anselm, Proslogion, ch.19'],
    ['Swinburne: everlasting God', 'A timeless God could not act in or respond to the world; God is everlasting, existing through all time.', 'Richard Swinburne, The Coherence of Theism (1977)'],
    ['God’s omniscience in scripture', '“Before a word is on my tongue you, Lord, know it completely.”', 'Psalm 139:4'],
    ['God’s unchangingness', '“I the Lord do not change.”', 'Malachi 3:6'],
    ['God’s name', '“I am who I am.”', 'Exodus 3:14'],
    ['Self-limitation (kenosis)', 'Christ “made himself nothing” (literally, “emptied himself”), taking the form of a servant.', 'Philippians 2:7'],
    ['The paradox of the stone', 'Can God create a stone so heavy that he cannot lift it? Either answer seems to limit his power.', 'Traditional; discussed by Mavrodes (1963) and Savage (1967)'],
  ],
  deep: [
    {
      id: 'conflicts',
      deck: 'resolving the conflicts',
      question: 'Is it possible, or necessary, to resolve the conflicts between the divine attributes?',
      asked: ['‘It is impossible to resolve the conflicts between the divine attributes.’ Discuss.', 'Evaluate whether God’s omniscience is compatible with human free will.'],
      line: 'The conflicts can be resolved, but only at a price: Boethius reconciles foreknowledge with freedom by making God timeless, which creates a new conflict with God acting in time. Resolution is necessary for a coherent theism, but each resolution reshapes what the attributes mean.',
      moves: [
        {
          point: 'The central conflict: if God knows today what I will do tomorrow, it seems I cannot do otherwise, so I am not free, and God could not justly reward or punish me.',
          reply: 'Boethius: God is eternal, seeing all time at once from outside it, as one sees a man walking from a high place. God does not foresee; he sees. Seeing an action does not cause it (conditional necessity, not simple necessity).',
          counter: 'Even if God’s knowledge does not cause my action, it is infallible, so my action is fixed. Boethius’ distinction answers the causal worry, but not the worry about fixedness.',
        },
        {
          point: 'Is resolution necessary? If the attributes conflict, the God of classical theism is incoherent, as critics like Mackie argue. Theism must resolve the conflicts to be rational.',
          reply: 'Some believers say God is beyond human understanding, so apparent conflicts need not be resolved (the via negativa, or faith).',
          counter: 'But if God’s attributes cannot be understood, it is unclear what believers are claiming when they call him good or powerful.',
        },
      ],
      judgement: 'The conflicts can be resolved, and resolving them is necessary if belief in God is to be coherent. But each resolution has a cost: Boethius saves freedom by making God timeless, which makes it hard to see how God acts or responds in time; Swinburne saves God’s action by making him everlasting, which limits his foreknowledge. The attributes can be reconciled only by redefining them.',
      traps: [
        'Explaining Boethius without evaluating whether his solution works.',
        'Forgetting the moral stakes: reward and punishment depend on freedom.',
      ],
      hint: 'Show each solution fixing one conflict and creating another.',
      model:
        'The sharpest conflict between the divine attributes is between God’s omniscience and human freedom. If God knows today what I will do tomorrow, it seems I cannot do otherwise, and if I cannot do otherwise, God could not justly reward or punish me. Boethius’ solution is to make God eternal: God sees all time at once, from outside it, as someone on a hill sees a man walking below. God does not foresee my action; he sees it, and seeing does not cause it. Boethius distinguishes simple necessity, such as all humans being mortal, from conditional necessity: if you see a man walking, he must be walking, but only because he chose to walk. This answers the worry that God’s knowledge causes my action. It does not fully answer the worry that God’s infallible knowledge fixes it, since if God timelessly knows I will choose X, it remains true that I will not choose otherwise. And Boethius’ solution creates a new conflict: a timeless God seems unable to act in time or respond to prayer, which is why Swinburne argues God is everlasting instead, though this limits his knowledge of free future choices. The conflicts between the attributes can therefore be resolved, and must be for theism to be coherent, but every resolution reshapes the attributes, so that a God who is timeless, all-knowing and responsive cannot all be held at once.',
      why: [
        'It explains Boethius’ distinction precisely, then finds where it stops working.',
        'It shows each solution creating a new conflict, which answers “possible”.',
        'It addresses “necessary” as well, which many answers ignore.',
      ],
      cards: [
        ['argument', 'The conflict between omniscience and freedom', 'If God knows what I will do, it seems I cannot do otherwise.'],
        ['argument', 'Why the conflict matters morally', 'Without freedom, God could not justly reward or punish.'],
        ['argument', 'Boethius’ image of the man on the hill', 'God sees all time at once, as someone above sees a man walking below.'],
        ['term', 'Simple necessity (Boethius)', 'Something that must be true by nature (all humans are mortal).'],
        ['term', 'Conditional necessity (Boethius)', 'Something necessary only given a condition (if you see him walking, he walks).'],
        ['argument', 'The limit of Boethius’ solution', 'Infallible knowledge still seems to fix the future, even if it does not cause it.'],
        ['debate', 'The judgement on the conflicts', 'Resolvable, but each solution reshapes the attributes.'],
      ],
    },
    {
      id: 'time',
      deck: 'God and time',
      question: 'Who gives the most useful account of God and time: Boethius, Anselm or Swinburne?',
      asked: ['‘Boethius gives the most useful account of God’s relationship with time.’ Discuss.', 'Evaluate whether God is best understood as eternal or everlasting.'],
      line: 'Boethius (and Anselm) give the account most useful for solving the problem of foreknowledge and for God’s perfection, but Swinburne’s everlasting God is more useful for the God of the Bible, who acts, responds and has relationships. Which is most useful depends on which problem one needs to solve.',
      moves: [
        {
          point: 'Boethius: eternity is “the complete, simultaneous and perfect possession of everlasting life”. A timeless God is perfect and unchanging (“I the Lord do not change”) and can know the future without determining it. Anselm adds that all times are present to God: “yesterday and today and tomorrow you are”.',
          reply: 'Swinburne: a timeless God could not act in the world, answer prayers, or have a relationship with people, which the Bible describes constantly. A God who cannot respond is not the God of Christianity.',
          counter: 'Defenders of the eternal God say God can timelessly will effects that occur at different times; his one eternal act is experienced by us in sequence.',
        },
        {
          point: 'Swinburne: God is everlasting, existing through all time, without beginning or end. He can act, respond, and genuinely love.',
          reply: 'An everlasting God changes and so is not perfect; and he cannot know free future choices, which limits his omniscience.',
          counter: 'Swinburne accepts the limit: God knows everything that is logically possible to know, and free future choices are not yet there to be known.',
        },
      ],
      judgement: 'Boethius’ account is most useful philosophically, because it solves the foreknowledge problem and protects God’s perfection. Swinburne’s is most useful religiously, because it fits a God who acts, responds and loves. Since the God of Christianity must do both, neither is wholly satisfactory, but Swinburne gives up less of what believers actually need.',
      traps: [
        'Confusing eternal (timeless) with everlasting (in time, without end).',
        'Leaving Anselm out. His four-dimensional view adds to Boethius.',
      ],
      hint: 'Judge each account by what it is useful for: philosophy or religious life.',
      model:
        'Which account of God and time is most useful depends on what we need it for. Boethius defines eternity as “the complete, simultaneous and perfect possession of everlasting life”: God is outside time, experiencing all of it at once. Anselm develops this, telling God that “yesterday and today and tomorrow you are”, as if all times were equally present to him. This account has two great strengths. It protects God’s perfection, since a timeless God cannot change, and it solves the problem of foreknowledge, since God does not foresee our choices but sees them in his eternal present. Swinburne’s objection is that a timeless God could not act in the world, answer prayer, or have the relationships the Bible describes on almost every page. Defenders reply that God can timelessly will effects that occur at different times, but it is hard to see how this is a response to prayer rather than a plan that merely looks like one. Swinburne’s everlasting God, existing through all time, can act and love, but he changes, and cannot know free future choices. Swinburne accepts this, arguing God knows everything it is logically possible to know. Boethius’ account is therefore more useful philosophically, but Swinburne’s is more useful for the God Christians worship, and since that God must act and respond, Swinburne gives up less of what matters most to believers.',
      why: [
        'It sets a criterion (useful for what?) and applies it to both accounts.',
        'It gives the defence of the eternal God and judges whether it works.',
        'The judgement is clear while recognising both accounts’ strengths.',
      ],
      cards: [
        ['term', 'Eternal (timeless)', 'God exists outside time, without succession.'],
        ['term', 'Everlasting (sempiternal)', 'God exists through all time, without beginning or end.'],
        ['quote', 'Boethius: eternity is “the complete, simultaneous and perfect possession…', '…of everlasting life” (Consolation of Philosophy V).'],
        ['quote', 'Anselm (Proslogion 19): “You were not, then, yesterday, nor will you be tomorrow…', '…but yesterday and today and tomorrow you are.”'],
        ['argument', 'Swinburne’s objection to a timeless God', 'He could not act, answer prayer or have relationships.'],
        ['argument', 'The cost of Swinburne’s everlasting God', 'He changes, and cannot know free future choices.'],
        ['debate', 'The judgement on God and time', 'Boethius is more useful philosophically; Swinburne religiously.'],
      ],
    },
    {
      id: 'limits',
      deck: 'logic or self-limitation?',
      question: 'Are God’s attributes limited by logic, or by divine self-limitation?',
      asked: ['‘God’s omnipotence is limited by logic.’ Discuss.', 'Evaluate whether God’s power is best understood as self-limited.'],
      line: 'Aquinas is right that omnipotence does not include doing the logically impossible, and this is not a real limit, since contradictions are not “things” to be done. But some limits are better understood as self-chosen: God limits his power to allow freedom, which is how the Bible and the cross present him.',
      moves: [
        {
          point: 'Aquinas: whatever implies a contradiction is outside omnipotence; “it is better to say that such things cannot be done, than that God cannot do them.” The paradox of the stone asks for a contradiction, so it is no limit.',
          reply: 'Descartes: God is not bound by logic; he could make contradictions true. Anything less is not omnipotence.',
          counter: 'Descartes’ view makes God’s nature unintelligible and destroys the meaning of all our claims about him, including that he is good. Most theists accept Aquinas.',
        },
        {
          point: 'Self-limitation: God chooses to restrict his power to give creatures real freedom. Philippians 2:7 says Christ “emptied himself” (kenosis), and Christian belief in a God who suffers on the cross suggests chosen weakness.',
          reply: 'A God who could intervene to stop the Holocaust but chooses not to seems morally responsible for not doing so; self-limitation sharpens the problem of evil.',
          counter: 'This is the free will defence’s cost: a God who always intervened would remove freedom. Self-limitation makes the problem of evil a question of whether freedom is worth its price.',
        },
      ],
      judgement: 'God’s omnipotence is limited by logic only in a way that is not really a limit, as Aquinas shows. The more significant limits are self-chosen: God restricts his power to allow freedom, which fits Christian belief about creation and the cross. Self-limitation explains more of the God of Christianity than logical limits do, though it leaves God responsible for what he permits.',
      traps: [
        'Spending the essay on the paradox of the stone. It is a quick point, not the debate.',
        'Forgetting the problem of evil, which self-limitation directly affects.',
      ],
      hint: 'Show logical limits are not real limits, then weigh self-limitation and its link to evil.',
      model:
        'Whether God’s attributes are limited by logic or by self-limitation depends on what counts as a limit. Aquinas argued that whatever implies a contradiction does not fall within omnipotence, and that it is better to say such things cannot be done than that God cannot do them. On this view, puzzles such as whether God can create a stone too heavy to lift are not challenges to his power, since “a stone an omnipotent being cannot lift” describes nothing. Descartes disagreed, holding that God is not bound even by logic, but this makes God unintelligible: if contradictions could be true, the claim that God is good could be true and false at once. So logical limits are not really limits at all. The more significant question is whether God limits himself. Christian tradition suggests he does: Philippians says Christ “emptied himself”, and the cross presents a God who chooses weakness. Self-limitation explains how creatures can be genuinely free. Yet it sharpens the problem of evil, since a God who could stop the Holocaust but chooses not to seems responsible for not acting. The free will defence replies that a God who always intervened would abolish freedom. God’s omnipotence is therefore limited by logic only in a way that is no real limit, but self-limitation is a genuine and illuminating account of his power, though it makes God accountable for what he permits.',
      why: [
        'It deals with the paradox of the stone quickly and moves to the real issue.',
        'It explains why Descartes’ view collapses.',
        'It connects self-limitation to the problem of evil, which shows synoptic thinking.',
      ],
      cards: [
        ['quote', 'Aquinas on contradictions: “it is better to say that such things cannot be done…', '…than that God cannot do them.”'],
        ['argument', 'Descartes on omnipotence', 'God is not bound by logic; he could make contradictions true.'],
        ['argument', 'Why Descartes’ view fails', 'It makes God unintelligible: “God is good” could be both true and false.'],
        ['term', 'The paradox of the stone', 'Can God make a stone he cannot lift? Either answer seems to limit him.'],
        ['term', 'Kenosis', 'Self-emptying: Christ “made himself nothing” (Philippians 2:7).'],
        ['argument', 'How self-limitation affects the problem of evil', 'A God who could stop evil but chooses not to seems responsible.'],
        ['debate', 'The judgement on God’s limits', 'Logical limits are not real limits; self-limitation is the significant account.'],
      ],
    },
  ],
  essayPlan: {
    question: '‘It is impossible to resolve the conflicts between the divine attributes.’ Discuss.',
    thesis: 'The conflicts can be resolved, and must be, but every resolution reshapes the attributes.',
    paragraphs: [
      'The attributes: omnipotence, omniscience, eternity, benevolence; where they conflict.',
      'Foreknowledge and freedom: Boethius’ eternal God and two necessities.',
      'Anselm’s four-dimensional view; Swinburne’s everlasting God and limited foreknowledge.',
      'Omnipotence: Aquinas and Descartes; logical limits are not real limits.',
      'Benevolence and power: self-limitation and the problem of evil.',
    ],
    conclusion: 'A coherent God is possible, but only by choosing which attributes to reinterpret: timelessness or responsiveness, full foreknowledge or freedom.',
  },
}
