import type { Depth } from './types'

/** The A* layer: Philosophy of Religion, Years 12 and 13. */
export const PHILOSOPHY_DEPTH: Record<string, Depth> = {
  'ancient-influences': {
    lines: [
      { thesis: 'Aristotle’s four causes are more convincing than Plato’s Forms because they explain the world from evidence we can test.', evidence: 'The four causes start from observable change; the Forms are known only by reason and cannot be checked.', mustAnswer: 'Plato’s point that we grasp perfect concepts (justice, equality) we never fully meet in experience.' },
      { thesis: 'Plato is more convincing on knowledge, Aristotle on the natural world: they answer different questions.', evidence: 'The Forms explain universal concepts; the causes explain why particular things change.', mustAnswer: 'The charge that this sits on the fence: say which question matters more for the essay set.' },
      { thesis: 'Neither the Prime Mover nor the Form of the Good can be the God of Christianity.', evidence: 'Both are impersonal and unchanging; the Prime Mover does not even know the world exists.', mustAnswer: 'Aquinas’ use of Aristotle, and Augustine’s use of Plato, to build Christian theology.' },
    ],
    conversations: [
      { who: 'Aristotle', replyTo: 'Plato', point: 'Forms do not exist in a separate world; form is found in things themselves (the “third man” style problem of infinite Forms).' },
      { who: 'Aquinas', replyTo: 'Aristotle', point: 'Takes the unmoved mover but adds an efficient, creating cause: God makes the universe, not just attracts it.' },
      { who: 'Augustine', replyTo: 'Plato (via Neoplatonism)', point: 'Treats the Forms as ideas in the mind of God, making them compatible with a creator.' },
    ],
    texts: [
      { text: 'Plato, Republic, Book VII (the cave)', claim: 'Education is turning the soul from shadows to reality; the philosopher who sees the Good has a duty to return and rule.' },
      { text: 'Aristotle, Metaphysics, Book XII', claim: 'The Prime Mover is pure actuality, eternal and unchanging, moving all things as an object of desire and thinking only of itself.' },
    ],
    mistakes: [
      'Calling the Prime Mover the efficient cause of the universe: it moves things as a final cause, by attraction.',
      'Retelling the cave in detail without saying what each part means or evaluating it.',
      'Treating the Forms and Aristotle’s formal cause as the same thing.',
    ],
    links: [
      { topic: 'arguments-observation', link: 'Aquinas’ First and Second Ways build directly on Aristotle’s potentiality, actuality and causation.' },
      { topic: 'soul-mind-body', link: 'Plato’s and Aristotle’s views of the soul follow from their views of form.' },
    ],
  },
  'soul-mind-body': {
    lines: [
      { thesis: 'Substance dualism cannot survive the interaction problem.', evidence: 'A non-physical mind causing physical effects breaks the causal closure that science assumes; Descartes’ pineal gland only relocates the problem.', mustAnswer: 'The dualist reply that we do not need to know how interaction works to know that it happens.' },
      { thesis: 'The soul is best understood as Aristotle and Dawkins’ “soul two” describe it: our capacities, not a separate thing.', evidence: 'Brain damage changes personality and reasoning, which fits the mind depending on the body.', mustAnswer: 'The hard problem: why physical processes feel like anything at all.' },
      { thesis: 'Consciousness remains the strongest evidence that the mind is more than the brain.', evidence: 'The felt quality of experience (pain itself) is not obviously captured by any physical description.', mustAnswer: 'Ryle: this treats the mind as a thing, a category error.' },
    ],
    conversations: [
      { who: 'Aristotle', replyTo: 'Plato', point: 'The soul is the form of the body, not a prisoner in it; it cannot exist separately.' },
      { who: 'Ryle', replyTo: 'Descartes', point: 'Dualism is a “ghost in the machine”: mental words describe behaviour and dispositions, not a hidden substance.' },
      { who: 'Dawkins', replyTo: 'traditional dualists', point: 'Rejects “soul one” (immaterial and immortal) but accepts “soul two” (intellectual and spiritual capacities).' },
    ],
    texts: [
      { text: 'Descartes, Meditations, VI', claim: 'Because I can clearly conceive the mind without the body, and the body is divisible while the mind is not, they are distinct substances.' },
      { text: 'Ryle, The Concept of Mind (1949), chapter 1', claim: 'Cartesian dualism makes a category mistake, treating the mind as an entity alongside the body.' },
    ],
    mistakes: [
      'Saying Aristotle believed in an immortal soul like Plato.',
      'Using Ryle’s university example without explaining what a category error is.',
      'Confusing materialism with “not believing in anything spiritual”: Dawkins’ soul two shows the difference.',
    ],
    links: [
      { topic: 'ancient-influences', link: 'Plato’s Forms and Aristotle’s form and matter shape their views of the soul.' },
      { topic: 'death-afterlife', link: 'Whether the soul can survive death affects Christian beliefs about heaven, hell and resurrection.' },
    ],
  },
  'arguments-observation': {
    lines: [
      { thesis: 'The teleological argument fails as a proof but survives as a probabilistic case.', evidence: 'Hume and Darwin defeat Paley’s certainty; fine-tuning arguments (Tennant, Swinburne) argue design is more probable than chance.', mustAnswer: 'The multiverse and the anthropic principle as alternatives to design.' },
      { thesis: 'The cosmological argument from contingency is stronger than the arguments from motion and causation.', evidence: 'Copleston’s version does not depend on a first moment in time, so an infinite regress does not defeat it.', mustAnswer: 'Russell: the universe may be a “brute fact”, needing no explanation.' },
      { thesis: 'A posteriori arguments can at most show a first cause or designer, not the God of classical theism.', evidence: 'Hume: an imperfect world could come from many gods or an apprentice god.', mustAnswer: 'Swinburne’s use of simplicity to favour one infinite God.' },
    ],
    conversations: [
      { who: 'Hume', replyTo: 'design arguments', point: 'The analogy between the world and a machine is weak, and the designer could be many or imperfect.' },
      { who: 'Paley', replyTo: 'Hume (by anticipation)', point: 'Even an imperfect watch shows design; purpose is seen in parts working together, not in perfection.' },
      { who: 'Russell', replyTo: 'Copleston', point: 'Asking for the cause of the universe as a whole commits the fallacy of composition.' },
      { who: 'Copleston', replyTo: 'Russell', point: 'If every member of the series is contingent, the series needs an explanation outside itself.' },
    ],
    texts: [
      { text: 'Aquinas, Summa Theologica, I, q.2, a.3 (the Five Ways)', claim: 'God’s existence can be demonstrated from motion, causation, contingency, degrees of being and the order of nature.' },
      { text: 'Hume, Dialogues Concerning Natural Religion (1779)', claim: 'Through the characters of Philo and Cleanthes, the design argument is shown to be weak and unable to establish the God of theism.' },
    ],
    mistakes: [
      'Saying Hume replied to Paley: Hume’s Dialogues were published (1779) before Paley’s Natural Theology (1802).',
      'Treating Aquinas’ Ways as claims that the universe began in time: Aquinas thought a beginning could not be proved by reason.',
      'Describing the arguments at length and leaving evaluation to the last paragraph.',
    ],
    links: [
      { topic: 'ancient-influences', link: 'The First Way depends on Aristotle’s account of change and the Prime Mover.' },
      { topic: 'problem-of-evil', link: 'The existence of suffering is a key objection to a good designer (Hume’s Philo).' },
    ],
  },
  'arguments-reason': {
    lines: [
      { thesis: 'Kant’s objection that existence is not a predicate defeats every form of the ontological argument.', evidence: 'No concept can guarantee that something answers to it.', mustAnswer: 'Anselm’s second form, which rests on necessary existence rather than existence.' },
      { thesis: 'Gaunilo’s island fails, because Anselm’s argument only applies to a maximally great being.', evidence: 'An island has no intrinsic maximum; there is always a better one.', mustAnswer: 'Whether “that than which nothing greater can be conceived” is coherent at all.' },
      { thesis: 'A priori arguments are more persuasive in form but less persuasive in content than a posteriori ones.', evidence: 'They are certain if valid, but may show only what follows from definitions.', mustAnswer: 'The believer’s view that the argument is faith seeking understanding, not proof for the unbeliever.' },
    ],
    conversations: [
      { who: 'Gaunilo', replyTo: 'Anselm', point: 'The same logic would prove a perfect island; so the form of argument is flawed.' },
      { who: 'Anselm', replyTo: 'Gaunilo', point: 'The argument applies only to the greatest conceivable being, not to things with no intrinsic maximum.' },
      { who: 'Kant', replyTo: 'Descartes', point: 'Existence is not a real predicate; a hundred real thalers contain no more than a hundred possible ones.' },
    ],
    texts: [
      { text: 'Anselm, Proslogion 2–3', claim: 'God is that than which nothing greater can be conceived; such a being must exist in reality, and cannot be conceived not to exist.' },
      { text: 'Descartes, Meditations, V', claim: 'Existence belongs to the idea of a supremely perfect being as necessarily as three angles to a triangle.' },
    ],
    mistakes: [
      'Calling Kant’s objection “existence is not a property” without explaining what a predicate adds to a concept.',
      'Forgetting that Anselm wrote the Proslogion as a prayer, not as a proof for atheists.',
      'Running Anselm and Descartes together as one argument.',
    ],
    links: [
      { topic: 'arguments-observation', link: 'The a priori against a posteriori comparison is a common essay question.' },
      { topic: 'religious-language-2', link: 'Whether “God exists” is analytic links to Ayer’s verification principle.' },
    ],
  },
  'religious-experience': {
    lines: [
      { thesis: 'Religious experience justifies belief for the person who has it, but not for others.', evidence: 'Swinburne’s credulity applies to my own experience; testimony from others is weakened by conflicting reports.', mustAnswer: 'Swinburne’s principle of testimony, which extends trust to others’ reports.' },
      { thesis: 'Natural explanations do not defeat religious experience, because God could work through natural causes.', evidence: 'A physiological cause explains how an experience happens, not whether it is of something real.', mustAnswer: 'Ockham’s razor: if natural causes explain the experience fully, God is unnecessary.' },
      { thesis: 'Corporate experiences are no more credible than individual ones.', evidence: 'Group expectation and suggestion (as critics say of the Toronto Blessing) can produce shared experiences.', mustAnswer: 'More witnesses normally strengthen a claim in ordinary life.' },
    ],
    conversations: [
      { who: 'James', replyTo: 'critics of mysticism', point: 'Judge experiences by their fruits; they are authoritative for those who have them.' },
      { who: 'Swinburne', replyTo: 'sceptics', point: 'Credulity and testimony put the burden of proof on those who doubt the experience.' },
      { who: 'Freud', replyTo: 'believers', point: 'Religious feelings come from psychological needs, a longing for a father figure.' },
    ],
    texts: [
      { text: 'William James, The Varieties of Religious Experience (1902)', claim: 'Mystical states are ineffable, noetic, transient and passive; they are authoritative for the individual but not binding on others.' },
    ],
    mistakes: [
      'Listing types of experience without evaluating whether they justify belief.',
      'Saying James proves God exists: he argues for the value and authority of the experience, cautiously.',
      'Treating “caused by the brain” as automatically meaning “not real”.',
    ],
    links: [
      { topic: 'secularism', link: 'Freud’s wish fulfilment challenges both religious experience and religion in general.' },
      { topic: 'knowledge-of-god', link: 'Religious experience is one route to revealed knowledge of God.' },
    ],
  },
  'problem-of-evil': {
    lines: [
      { thesis: 'The free will defence answers the logical problem of evil but not the evidential one.', evidence: 'Plantinga shows God and evil are logically compatible; but the amount of suffering still counts against God.', mustAnswer: 'Rowe’s fawn: suffering no one learns from and no free choice explains.' },
      { thesis: 'Hick’s theodicy is more convincing than Augustine’s because it fits what we know about the world.', evidence: 'Soul-making fits evolution; Augustine’s historical Fall conflicts with science.', mustAnswer: 'The scale of suffering, and Hick’s reliance on universal salvation.' },
      { thesis: 'No theodicy succeeds, so the believer must rely on faith.', evidence: 'Every theodicy either limits God or makes suffering instrumental.', mustAnswer: 'That this concedes the argument: is faith then reasonable?' },
    ],
    conversations: [
      { who: 'Mackie', replyTo: 'free will defenders', point: 'An omnipotent God could have made people who always freely choose the good.' },
      { who: 'Hick', replyTo: 'Augustine', point: 'Humans were created immature, not perfect; suffering is part of growth, not a punishment.' },
      { who: 'Schleiermacher', replyTo: 'Augustine', point: 'A perfectly created world going wrong is a logical contradiction.' },
    ],
    texts: [
      { text: 'Hick, Evil and the God of Love (1966)', claim: 'The world is a vale of soul-making; epistemic distance allows humans freely to grow into God’s likeness.' },
      { text: 'Mackie, “Evil and Omnipotence” (1955)', claim: 'The traditional beliefs about God and the existence of evil are logically inconsistent.' },
    ],
    mistakes: [
      'Saying Irenaeus developed the soul-making theodicy: Hick developed it from Irenaeus’ ideas.',
      'Ignoring natural evil when evaluating free will theodicies.',
      'Not distinguishing the logical and evidential problems.',
    ],
    links: [
      { topic: 'augustine-human-nature', link: 'Augustine’s theodicy depends on his account of the Fall and original sin.' },
      { topic: 'nature-of-god', link: 'Responses to evil often depend on what omnipotence and benevolence mean.' },
    ],
  },
  'nature-of-god': {
    lines: [
      { thesis: 'Boethius succeeds logically but at the cost of a personal God.', evidence: 'The eternal present removes foreknowledge, but a timeless God cannot respond to prayer.', mustAnswer: 'The claim that God’s timeless response is present to every moment.' },
      { thesis: 'Swinburne’s everlasting God is more faithful to scripture than Boethius’ eternal God.', evidence: 'The Bible describes a God who acts, changes plans and responds.', mustAnswer: 'That an everlasting God who does not know the future seems less than perfect.' },
      { thesis: 'Omnipotence is best understood as the power to do what is logically possible.', evidence: 'Aquinas: the logically impossible is not a “thing” that God fails to do.', mustAnswer: 'Divine self-limitation, as in the incarnation.' },
    ],
    conversations: [
      { who: 'Anselm', replyTo: 'Boethius', point: 'Develops the eternal present into a four-dimensional view in which all times are real to God.' },
      { who: 'Swinburne', replyTo: 'Boethius', point: 'A timeless God is incoherent and unbiblical; God is everlasting.' },
    ],
    texts: [
      { text: 'Boethius, The Consolation of Philosophy, Book V', claim: 'God’s knowledge is like seeing, not foreseeing; it imposes only conditional necessity on our choices.' },
      { text: 'Anselm, De Concordia', claim: 'Foreknowledge, predestination and grace are compatible with free choice.' },
      { text: 'Swinburne, The Coherence of Theism, Part II', claim: 'Analyses God’s attributes; argues God is everlasting and his omniscience limited to what can be known.' },
    ],
    mistakes: [
      'Confusing eternal (timeless) with everlasting (in time, without end).',
      'Treating the paradox of the stone as a decisive refutation without Aquinas’ reply.',
      'Forgetting the question of justice: rewarding or punishing foreknown actions.',
    ],
    links: [
      { topic: 'problem-of-evil', link: 'What omnipotence and benevolence mean shapes every theodicy.' },
      { topic: 'death-afterlife', link: 'Foreknowledge and election (Calvin) raise the same questions about freedom and justice.' },
    ],
  },
  'religious-language-1': {
    lines: [
      { thesis: 'The via negativa protects God’s transcendence but cannot sustain a religious life.', evidence: 'Worship and prayer need positive claims, such as that God loves.', mustAnswer: 'Mystical traditions that value silence over speech.' },
      { thesis: 'Aquinas’ analogy is the most successful approach because it allows true but limited knowledge.', evidence: 'Attribution and proportion avoid both anthropomorphism and emptiness.', mustAnswer: 'That analogy assumes a causal link only believers accept.' },
      { thesis: 'Tillich’s symbols best capture how religious language actually works.', evidence: 'Religious language moves and transforms people, which literal claims do not explain.', mustAnswer: 'That symbols are too vague to be true or false.' },
    ],
    conversations: [
      { who: 'Aquinas', replyTo: 'the via negativa', point: 'We can speak positively of God by analogy, without claiming full understanding.' },
      { who: 'Tillich', replyTo: 'literalism', point: 'God is the ground of being, not a being among others; only symbols can point to him.' },
    ],
    texts: [
      { text: 'Aquinas, Summa Theologica, I, q.13', claim: 'Names applied to God and creatures are used analogically, neither univocally nor equivocally.' },
      { text: 'Tillich, Dynamics of Faith (1957)', claim: 'Faith is ultimate concern, and its language is necessarily symbolic.' },
    ],
    mistakes: [
      'Mixing up the analogy of attribution and the analogy of proportion.',
      'Treating Tillich’s signs and symbols as the same thing.',
      'Describing the via negativa without explaining why it appeals (transcendence).',
    ],
    links: [
      { topic: 'religious-language-2', link: 'Analogy and symbol are both answers to the twentieth-century challenges.' },
      { topic: 'nature-of-god', link: 'How we describe God’s attributes depends on how religious language works.' },
    ],
  },
  'religious-language-2': {
    lines: [
      { thesis: 'The verification principle fails, but its challenge to religious language survives.', evidence: 'It is self-refuting, yet religious claims still need to say what difference they make.', mustAnswer: 'Hick’s eschatological verification.' },
      { thesis: 'Mitchell gives the strongest response in the falsification symposium.', evidence: 'He admits evidence counts against faith, but shows reasonable trust can survive it.', mustAnswer: 'Flew: if nothing could ever make the believer give up, the claim is empty.' },
      { thesis: 'Wittgenstein’s language games make religious language meaningful but cost it its claim to truth.', evidence: 'Meaning as use protects religious language from verification.', mustAnswer: 'That believers think they are stating facts about God, not just playing a game.' },
    ],
    conversations: [
      { who: 'Flew', replyTo: 'believers', point: 'The invisible gardener: unfalsifiable claims die the death of a thousand qualifications.' },
      { who: 'Hare', replyTo: 'Flew', point: 'Religious beliefs are bliks: unfalsifiable but meaningful, because they shape how we live.' },
      { who: 'Mitchell', replyTo: 'Flew', point: 'The partisan lets evidence count against his trust in the Stranger, but trust can reasonably continue.' },
    ],
    texts: [
      { text: 'Ayer, Language, Truth and Logic (1936)', claim: 'Only analytic and empirically verifiable statements are meaningful; theology is literally nonsense.' },
      { text: 'Flew, Hare and Mitchell, “Theology and Falsification” (1950s)', claim: 'A symposium on whether religious claims assert anything if nothing could count against them.' },
    ],
    mistakes: [
      'Confusing verification (Ayer) with falsification (Flew).',
      'Retelling the parables at length instead of evaluating them.',
      'Saying Wittgenstein’s language games prove religious claims are true.',
    ],
    links: [
      { topic: 'meta-ethics', link: 'Ayer’s emotivism follows from the verification principle.' },
      { topic: 'religious-language-1', link: 'Analogy and symbol as alternative accounts of meaning.' },
    ],
  },
}
