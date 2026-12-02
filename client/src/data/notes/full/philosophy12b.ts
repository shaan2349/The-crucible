import type { Notes } from '../types'

/** Full notes: arguments based on observation; arguments based on reason. */
export const PHILOSOPHY12B: Record<string, Notes> = {
  'arguments-observation': {
    overview:
      'Arguments from observation (a posteriori arguments) start from features of the world we experience and reason to God as their best explanation. The teleological argument starts from order and purpose; the cosmological argument starts from the existence of things and causes. You need Aquinas’ versions of both, Paley’s design argument, Hume’s criticisms, the challenge of evolution, and the 1948 Copleston–Russell debate.',
    sections: [
      {
        heading: 'Inductive and a posteriori reasoning',
        body: [
          'An a posteriori argument depends on experience. It is usually inductive: the premises make the conclusion probable but do not guarantee it. So even a good teleological or cosmological argument can at most show that God’s existence is likely, unlike a valid deductive argument.',
          'This matters for evaluation: criticising these arguments for not proving God with certainty misses their aim. The real question is whether God is the best explanation of what we observe.',
        ],
      },
      {
        heading: 'Aquinas’ teleological argument (the Fifth Way)',
        body: [
          'In the Summa Theologica, Aquinas observes that things in nature which lack intelligence, such as plants and planets, still act regularly towards an end, achieving what is best. Something without knowledge cannot direct itself towards a goal unless it is directed by something with knowledge, as an arrow is directed to its target by an archer.',
          'Therefore there exists an intelligent being by whom all natural things are directed to their end, “and this being we call God”. This is design qua regularity and purpose: the argument depends on Aristotle’s idea that everything has a telos.',
        ],
        evaluate: [
          'Strength: it fits a common intuition that natural order needs explaining.',
          'Weakness: it assumes that natural things really have purposes; evolution and modern physics explain regular behaviour without purpose.',
        ],
      },
      {
        heading: 'Paley’s design argument',
        body: [
          'William Paley, in Natural Theology (1802), imagined crossing a heath and finding a watch. Unlike a stone, the watch has parts that work together for a purpose: telling the time. Even if we had never seen a watch made, or it sometimes went wrong, or we did not understand every part, we would still infer a watchmaker.',
          'The natural world shows far more complex purposive arrangement, above all in living things. The eye, for example, has lens, retina and muscles fitted together for sight. So nature implies a designer, and given its scale, that designer is God. This is design qua purpose.',
          'Paley also used design qua regularity: the orderly motion of the planets, following laws such as gravity, points to a designer of those laws.',
        ],
        evaluate: [
          'Strength: the argument is intuitive and, in Paley’s time, offered the best explanation of complex adaptation.',
          'Weakness: Darwin’s theory of natural selection (1859) explains complex adaptation by gradual change and survival, without a designer.',
          'Paley anticipated some objections (an imperfect watch still shows design), so critics must target the analogy itself.',
        ],
      },
      {
        heading: 'Hume’s criticisms',
        body: [
          'David Hume’s Dialogues Concerning Natural Religion (published 1779, after his death, and before Paley wrote) attack design arguments through the character Philo.',
          'The analogy is weak: arguments from analogy are only as strong as the similarity between the two things. The universe is not much like a machine; it might as well be compared to an animal or a vegetable, which grow rather than being made.',
          'We have no experience of universes being made, so we cannot know what causes them. We infer a watchmaker from a watch because we have seen watches made; we have never seen a world made.',
          'Even if the world were designed, the designer need not be God. An imperfect world could be the work of an infant or apprentice god, a team of gods, or a god now dead. The argument cannot show the designer is one, infinite or good.',
          'The Epicurean hypothesis: given infinite time, matter in random motion could eventually fall into a stable, ordered arrangement that looks designed.',
        ],
        evaluate: [
          'Hume’s most damaging point is not the weak analogy but the gap between “a designer” and the God of classical theism.',
          'Defenders such as Swinburne reply that the argument only shows a designer is probable, and that one simple, infinite God is the simplest explanation.',
          'Because Hume wrote before Paley, never say Hume “replied to” Paley; say Paley’s argument is vulnerable to criticisms Hume had already made.',
        ],
      },
      {
        heading: 'Aquinas’ cosmological arguments (the first three Ways)',
        body: [
          'The First Way, from motion (change): things in the world change from potentiality to actuality. Nothing can move itself from potentiality to actuality; it needs something already actual. The chain cannot go back to infinity, or there would be no first mover and so no motion now. So there must be a first, unmoved mover, which everyone understands to be God.',
          'The Second Way, from causation: everything has an efficient cause, and nothing can cause itself, since it would have to exist before itself. An infinite chain of causes is impossible, because without a first cause there would be no intermediate causes and no present effects. So there is a first, uncaused cause: God.',
          'The Third Way, from contingency: things in the world are contingent: they come into and go out of existence. If everything were contingent, then at some time nothing would have existed, and since nothing comes from nothing, nothing would exist now. Since things do exist, there must be a necessary being, whose existence does not depend on anything else: God.',
          'Aquinas is not arguing that the universe had a beginning in time. He thought reason alone could not prove that, and accepted it by faith. His argument concerns what sustains things in existence now.',
        ],
        evaluate: [
          'Strength: they ask why anything exists at all, a question science does not obviously answer.',
          'Weakness: why can’t there be an infinite regress? Mathematics deals with infinite series.',
          'The Third Way seems to commit a quantifier shift: even if each thing at some time does not exist, it does not follow that there is a time when nothing exists.',
        ],
      },
      {
        heading: 'Hume, Russell and the Copleston debate',
        body: [
          'Hume argued that our idea of causation comes from experience of events following one another. We cannot apply it beyond experience to the universe as a whole. He also argued that if each part of a series is explained, it makes no sense to ask for an extra explanation of the whole.',
          'In 1948, on BBC radio, the Jesuit philosopher Frederick Copleston debated Bertrand Russell. Copleston argued from contingency: the world is made up of contingent things, none of which explains its own existence; the totality cannot explain itself either, so there must be a necessary being outside it.',
          'Russell replied that “necessary being” is meaningless, since necessity applies only to statements, not things. He argued that Copleston commits the fallacy of composition: every human has a mother, but the human race does not have a mother. Asking for a cause of the universe as a whole is a mistake. His conclusion: “I should say that the universe is just there, and that’s all.”',
        ],
        quotes: [['I should say that the universe is just there, and that’s all.', 'Bertrand Russell, BBC radio debate with Copleston (1948)']],
        evaluate: [
          'Russell’s “brute fact” position is consistent, but many find it unsatisfying: we normally seek explanations, and refusing one here can look arbitrary.',
          'Copleston replied that if one refuses even to ask the question, discussion becomes impossible.',
          'The fallacy of composition is not always a fallacy: if every brick in a wall is red, the wall is red. The question is whether “contingent” is a property that transfers to the whole.',
        ],
      },
    ],
    terms: [
      ['A posteriori', 'based on experience'],
      ['Inductive argument', 'premises make the conclusion probable, not certain'],
      ['Teleological argument', 'from order or purpose in the world to a designer'],
      ['Design qua purpose / qua regularity', 'design shown by parts working to an end / by orderly laws'],
      ['Cosmological argument', 'from the existence of the universe to a first cause or necessary being'],
      ['Contingent being', 'one that depends on something else and might not exist'],
      ['Necessary being', 'one that cannot not exist'],
      ['Infinite regress', 'a chain of causes with no first member'],
      ['Fallacy of composition', 'assuming the whole has a property because its parts do'],
      ['Epicurean hypothesis', 'order could arise from random matter over infinite time'],
    ],
    evaluation: {
      forLabel: 'For the arguments',
      againstLabel: 'Against',
      for: [
        'They start from evidence everyone shares.',
        'Fine-tuning of physical constants gives the design argument a modern form evolution does not answer.',
        'The question of why anything exists seems to need an answer beyond the universe.',
      ],
      against: [
        'Evolution explains apparent design.',
        'An infinite regress may be possible, and the universe may be a brute fact.',
        'At most they show a first cause or designer, not the God of classical theism.',
      ],
    },
    examTips: [
      'Specification debates: whether a posteriori arguments are more persuasive than a priori ones; whether teleological arguments can be defended against chance; whether cosmological arguments jump to a transcendent creator without sufficient explanation; whether they contain fallacies.',
      'Get the chronology right: Hume (1779) before Paley (1802).',
      'Aquinas’ Ways are about dependence now, not a beginning in time.',
    ],
  },

  'arguments-reason': {
    overview:
      'The ontological argument is a priori: it claims God’s existence follows from the very concept of God, without any appeal to experience. You need Anselm’s two forms, Gaunilo’s reply and Anselm’s answer, Descartes’ version, and Kant’s objection that existence is not a predicate.',
    sections: [
      {
        heading: 'A priori and deductive reasoning',
        body: [
          'An a priori argument is known independently of experience, through reason alone. The ontological argument is also deductive: if its premises are true and its logic valid, the conclusion must be true. So if it works, it gives certainty, unlike the cosmological and teleological arguments.',
          'An analytic statement is true by definition (“a triangle has three sides”). The ontological argument effectively claims that “God exists” is analytic: denying it is a contradiction.',
        ],
      },
      {
        heading: 'Anselm’s first form (Proslogion 2)',
        body: [
          'Anselm of Canterbury (1033–1109) wrote the Proslogion as a meditation and prayer, “faith seeking understanding”. He begins from Psalm 14: “The fool says in his heart, ‘There is no God.’”',
          'God is “that than which nothing greater can be conceived”. Even the fool understands this definition, so God exists at least in the understanding.',
          'But something that exists in reality as well as in the understanding is greater than something that exists in the understanding alone. If God existed only in the understanding, we could conceive of something greater: the same being existing in reality. That would be a contradiction. Therefore God exists in reality as well.',
        ],
        quotes: [['That than which nothing greater can be conceived.', 'Anselm, Proslogion 2']],
      },
      {
        heading: 'Anselm’s second form (Proslogion 3)',
        body: [
          'In chapter 3, Anselm argues that God cannot even be conceived not to exist. A being that cannot be thought not to exist is greater than one that can. So if God is that than which nothing greater can be conceived, God must exist necessarily.',
          'This version rests on necessary existence, not merely existence. It was later developed by Norman Malcolm and Alvin Plantinga, who argued that necessary existence is a perfection, unlike ordinary existence.',
        ],
      },
      {
        heading: 'Gaunilo’s reply and Anselm’s answer',
        body: [
          'Gaunilo, a monk, wrote “On Behalf of the Fool”. He imagined a lost island, more excellent than any other. By Anselm’s reasoning, since an island that exists is greater than one that does not, the most excellent island must exist. That is absurd, so the form of Anselm’s argument must be flawed.',
          'Gaunilo also argued that we cannot really understand “that than which nothing greater can be conceived”, so it does not exist even in the understanding in the way Anselm needs.',
          'Anselm replied that his argument applies only to God. An island is a contingent thing with no intrinsic maximum: however good an island is, a better one can always be imagined. Only God is by definition the greatest conceivable being, and only for such a being does existence follow.',
        ],
        evaluate: [
          'Anselm’s reply is strong: Gaunilo’s parody fails because “the greatest island” is not a coherent concept with a maximum.',
          'But it raises the question of whether “the greatest conceivable being” is coherent either.',
        ],
      },
      {
        heading: 'Descartes’ ontological argument',
        body: [
          'In Meditation V, Descartes argues that he has a clear and distinct idea of God as a supremely perfect being. Existence is a perfection. So existence belongs to the essence of God, just as having angles adding to two right angles belongs to the essence of a triangle.',
          'He adds the image of a mountain and a valley: you cannot conceive of a mountain without a valley; you cannot conceive of God without existence. Thinking of God as not existing is a contradiction.',
        ],
      },
      {
        heading: 'Kant: existence is not a predicate',
        body: [
          'Immanuel Kant, in the Critique of Pure Reason (1781), argued that existence is not a real predicate. A predicate adds something to the concept of a thing (red, heavy). Saying a thing exists adds nothing to its concept; it says that something in reality corresponds to the concept.',
          'His example: a hundred real thalers (coins) contain no more coins than a hundred imagined ones. The concept is the same; only my financial position differs.',
          'Kant also argued that if you accept the subject of a judgement you must accept its necessary predicates (if a triangle exists, it has three angles), but you can reject the subject altogether without contradiction. We can deny that God exists, with all his predicates, without contradiction.',
        ],
        evaluate: [
          'Kant’s objection is decisive against Descartes, who treats existence as one perfection among others.',
          'It is less obviously decisive against Anselm’s second form, which turns on necessary existence. But Kant’s deeper point applies: no concept can guarantee that anything matches it.',
        ],
      },
    ],
    terms: [
      ['A priori', 'known independently of experience'],
      ['Deductive argument', 'if the premises are true, the conclusion must be true'],
      ['Analytic statement', 'true by definition'],
      ['Ontological argument', 'argument from the concept of God to God’s existence'],
      ['Necessary existence', 'existence that cannot fail'],
      ['Predicate', 'a property ascribed to a subject'],
      ['Reductio ad absurdum', 'showing a claim false by deriving a contradiction from it (Anselm’s method)'],
    ],
    evaluation: {
      forLabel: 'For the ontological argument',
      againstLabel: 'Against',
      for: [
        'If valid, it proves God with certainty.',
        'Anselm’s reply to Gaunilo shows the argument only works for a maximally great being.',
        'Necessary existence may be a genuine perfection.',
      ],
      against: [
        'Kant: existence is not a predicate.',
        'A concept cannot guarantee its own instantiation.',
        'It may only convince those who already believe, as Anselm’s prayerful setting suggests.',
      ],
    },
    examTips: [
      'Specification debates: whether a priori or a posteriori arguments are more persuasive; whether existence is a predicate.',
      'Distinguish Anselm’s two forms and Descartes clearly; they are not one argument.',
      'Explain exactly what a predicate is before evaluating Kant.',
    ],
  },
}
