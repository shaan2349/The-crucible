/**
 * Quick quizzes for the knowledge half of the marks (AO1): key terms,
 * thinkers and arguments for each Year 12 topic of the OCR course.
 * Written in advance, so they are instant and free. `answer` is the index
 * of the correct option; `why` is shown once the student has chosen.
 */
export interface QuizItem {
  q: string
  options: string[]
  answer: number
  why: string
}

const item = (q: string, options: string[], answer: number, why: string): QuizItem => ({ q, options, answer, why })

export const QUIZZES: Record<string, QuizItem[]> = {
  'ancient-influences': [
    item('In Plato’s analogy of the cave, what do the shadows on the wall stand for?', ['The world of appearances we know through the senses', 'The Forms', 'The Form of the Good', 'The philosopher-rulers'], 0, 'The shadows are copies of copies: the changing world of the senses, which most people mistake for reality.'),
    item('Which is the highest Form for Plato?', ['The Form of Beauty', 'The Form of Justice', 'The Form of the Good', 'The Prime Mover'], 2, 'Like the sun in the cave analogy, the Form of the Good illuminates all the other Forms and makes them knowable.'),
    item('Which of Aristotle’s four causes is the purpose or goal of a thing?', ['Material cause', 'Formal cause', 'Efficient cause', 'Final cause'], 3, 'The final cause is the telos: what a thing is for. A knife’s final cause is cutting.'),
    item('How does Aristotle’s Prime Mover cause things to move?', ['By pushing them', 'By creating them from nothing', 'As an object of attraction, a final cause', 'By designing them'], 2, 'The Prime Mover is unmoved and unchanging; everything moves towards it as an object of love or desire.'),
    item('Which best describes Plato’s and Aristotle’s approaches to knowledge?', ['Plato: the senses; Aristotle: reason', 'Plato: reason (rationalism); Aristotle: the senses (empiricism)', 'Both rely only on reason', 'Both rely only on revelation'], 1, 'Plato distrusted the senses and relied on reason to know the Forms; Aristotle began from observing the world.'),
  ],
  'soul-mind-body': [
    item('Descartes’ substance dualism says that mind and body are…', ['the same substance', 'two distinct substances', 'both physical', 'both illusions'], 1, 'For Descartes the mind is a thinking, non-extended substance and the body an extended, non-thinking one.'),
    item('For Aristotle, the soul is…', ['an immaterial substance that survives death', 'the form of the body', 'trapped in the body until death', 'made of atoms'], 1, 'Aristotle’s soul is what makes a body the living thing it is, so it cannot exist apart from the body.'),
    item('Plato believed the soul is…', ['mortal and dies with the body', 'the form of the body', 'immortal and only temporarily united with the body', 'a product of the brain'], 2, 'For Plato the soul is the essential, immaterial part of a person, which existed before birth and continues after death.'),
    item('Ryle called Descartes’ dualism “the ghost in the machine” because he thought it was…', ['a category mistake', 'a contradiction', 'a scientific discovery', 'a religious truth'], 0, 'Ryle argued that treating the mind as a thing alongside the body is like asking where the university is after seeing all its colleges.'),
    item('Materialism holds that the mind…', ['survives the death of the body', 'can be fully explained by physical processes', 'is a separate spiritual substance', 'is the form of the body'], 1, 'Materialists such as Dawkins reject a soul as a spiritual substance: consciousness is what the brain does.'),
  ],
  'arguments-observation': [
    item('Aquinas’ Fifth Way argues from…', ['motion', 'contingency', 'the order and purpose in nature', 'degrees of perfection'], 2, 'Things without intelligence act towards an end, as an arrow does only because an archer aims it.'),
    item('Which of these is NOT one of Aquinas’ first three Ways?', ['Motion', 'Causation', 'Contingency', 'Degrees of goodness'], 3, 'The first three Ways argue from motion, cause and contingency. Degrees of goodness is the Fourth Way.'),
    item('Paley’s watch analogy argues from…', ['the parts of things working together for a purpose', 'the existence of morality', 'religious experiences', 'the definition of God'], 0, 'This is design qua purpose: the watch’s parts fit together to tell the time, so it must have a maker.'),
    item('The teleological and cosmological arguments are both…', ['a priori', 'a posteriori', 'ontological', 'based on revelation'], 1, 'They begin from features of the world we observe, so they are a posteriori, inductive arguments.'),
    item('Hume suggested the universe might be more like…', ['a watch', 'a house', 'an animal or vegetable', 'a ship'], 2, 'If the world grows like a living thing, it need not have a designer outside it, which weakens the machine analogy.'),
    item('What does Hume say we can conclude about a designer, even if there is one?', ['It must be the God of Christianity', 'It could be several gods, or a limited or imperfect one', 'It must be perfect and all-powerful', 'Nothing could be said against it'], 1, 'Like effects suggest like causes: an imperfect world suggests an imperfect or limited designer, perhaps more than one.'),
  ],
  'arguments-reason': [
    item('How does Anselm define God?', ['The unmoved mover', '“That than which nothing greater can be conceived”', 'The ground of being', 'The first cause'], 1, 'The argument depends on this definition: a God existing in reality is greater than one existing only in the mind.'),
    item('The ontological argument is…', ['a priori', 'a posteriori', 'based on evidence from nature', 'based on religious experience'], 0, 'It reasons from the concept of God alone, before any experience of the world.'),
    item('What did Gaunilo use to criticise Anselm?', ['A watch on a heath', 'A perfect island', 'A hundred coins', 'An invisible gardener'], 1, 'If the reasoning worked, it would prove that the most excellent island exists, which is absurd.'),
    item('What was Kant’s main objection to the ontological argument?', ['God is not perfect', 'Existence is not a predicate', 'The universe has no cause', 'Religious language is meaningless'], 1, 'Saying something exists adds nothing to the concept of it: a hundred real coins contain no more coins than a hundred imagined ones.'),
    item('Anselm’s second form of the argument says God’s existence is…', ['contingent', 'probable', 'necessary', 'impossible'], 2, 'A being that cannot be thought not to exist is greater than one that can, so God exists necessarily.'),
  ],
  'religious-experience': [
    item('What are William James’ four marks of mystical experience?', ['Ineffable, noetic, transient, passive', 'Visual, aural, physical, emotional', 'Personal, corporate, sudden, gradual', 'Numinous, mystical, conversion, corporate'], 0, 'Mystical states cannot be put into words, give knowledge, do not last long, and happen to the person rather than being done by them.'),
    item('What does “noetic” mean in James’ account?', ['Brief', 'Giving knowledge or insight', 'Impossible to describe', 'Shared by a group'], 1, 'Mystics say they come away knowing something they did not know before.'),
    item('Otto described the numinous as…', ['mysterium tremendum et fascinans', 'the ground of being', 'a vale of soul-making', 'the cloud of unknowing'], 0, 'A mystery that is both terrifying and fascinating, “wholly other” from ordinary experience.'),
    item('St Paul’s experience on the road to Damascus is an example of…', ['a corporate experience', 'a conversion experience', 'a mystical experience in prayer', 'a numinous experience in worship'], 1, 'It turned Saul, a persecutor of Christians, into Paul, the apostle.'),
    item('Teresa of Ávila described the soul’s journey towards God in…', ['The Interior Castle', 'The Cost of Discipleship', 'The Idea of the Holy', 'The Varieties of Religious Experience'], 0, 'She pictured the soul as a castle with seven mansions, moving inwards towards union with God.'),
  ],
  'problem-of-evil': [
    item('The logical problem of evil claims an inconsistency between evil and God being…', ['eternal and simple', 'omnipotent and omnibenevolent', 'transcendent and immanent', 'personal and creator'], 1, 'If God is all-powerful and all-good, why does evil exist at all?'),
    item('What is the evidential problem of evil about?', ['Whether evil can be defined', 'The amount and intensity of suffering, which makes God’s existence unlikely', 'Whether God created evil', 'Whether evil is a substance'], 1, 'It does not claim a contradiction, but that the evidence of so much terrible suffering counts against God.'),
    item('For Augustine, evil is…', ['a substance created by God', 'a privation, or absence, of good', 'necessary for soul-making', 'an illusion'], 1, 'God created everything good; evil is what is lacking when something falls short of what it should be.'),
    item('Hick’s theodicy reworks the ideas of…', ['Augustine', 'Irenaeus', 'Aquinas', 'Boethius'], 1, 'Irenaeus distinguished the image of God, which humans have, from the likeness of God, which they must grow into.'),
    item('What does Hick call the world?', ['A city of God', 'A vale of soul-making', 'The best of all possible worlds', 'A world of appearances'], 1, 'Suffering gives the chance to develop real goodness, courage and compassion freely.'),
    item('What does Hick mean by “epistemic distance”?', ['God is too far away to care', 'God keeps himself hidden so humans can freely choose to love him', 'Humans can know nothing about evil', 'Heaven is far from earth'], 1, 'If God were obvious, we could not freely come to faith or goodness.'),
  ],
  'natural-law': [
    item('Natural law is based on the idea that everything has a…', ['telos, or purpose', 'price', 'right to happiness', 'duty to obey'], 0, 'For Aquinas, following Aristotle, acting morally means fulfilling our God-given human purpose.'),
    item('Which of these is NOT one of Aquinas’ four tiers of law?', ['Eternal law', 'Divine law', 'Human law', 'Papal law'], 3, 'The four tiers are eternal, divine, natural and human law.'),
    item('Which of these is NOT one of the primary precepts?', ['Preserve life', 'Reproduce', 'Seek pleasure', 'Worship God'], 2, 'The primary precepts are to preserve life, reproduce, educate the young, live in an ordered society and worship God.'),
    item('What are secondary precepts?', ['Optional suggestions', 'More specific rules derived from the primary precepts', 'Laws made by governments only', 'Rules from the Bible only'], 1, 'For example, “do not murder” follows from the primary precept to preserve life.'),
    item('The doctrine of double effect allows an action with a bad side effect if…', ['the bad effect is intended', 'the bad effect is not intended and the action itself is good', 'the outcome produces happiness', 'the law allows it'], 1, 'Giving strong painkillers that may shorten life can be allowed if the intention is to relieve pain, not to kill.'),
  ],
  'situation-ethics': [
    item('What is the only absolute in situation ethics?', ['The Ten Commandments', 'Agape, selfless love', 'Natural law', 'Duty'], 1, 'Fletcher held that only love is always good; rules are guides that may be set aside when love requires it.'),
    item('Which are Fletcher’s four working principles?', ['Pragmatism, relativism, positivism, personalism', 'Intensity, duration, certainty, extent', 'Life, reproduction, education, worship', 'Freedom, immortality, God, duty'], 0, 'Situation ethics is practical, relative to the situation, starts from faith in love, and puts people first.'),
    item('What does “personalism” mean?', ['Each person decides their own rules', 'People come before rules or laws', 'Only personal experience counts', 'Ethics is private'], 1, 'Laws exist for the sake of people, not people for the sake of laws.'),
    item('Fletcher rejected two extremes. What were they?', ['Legalism and antinomianism', 'Realism and idealism', 'Act and rule utilitarianism', 'Theism and atheism'], 0, 'Legalism follows rules rigidly; antinomianism has no rules at all. Situation ethics is a middle way.'),
    item('Which of these is one of Fletcher’s six propositions?', ['Love and justice are the same', 'The end never justifies the means', 'Always obey the law', 'Pleasure is the only good'], 0, 'Justice is love distributed: love working out fairly among many people.'),
  ],
  'kantian-ethics': [
    item('A hypothetical imperative is…', ['a command that applies to everyone always', 'an “if” command that depends on a goal you want', 'a rule from God', 'a rule about consequences'], 1, '“If you want to pass, revise.” It only binds you if you want the goal.'),
    item('The formula of the law of nature says…', ['act only on a maxim you could will to be a universal law', 'maximise happiness', 'do what love requires', 'follow your conscience'], 0, 'Test your rule by imagining everyone following it: lying promises would destroy promising itself.'),
    item('The formula of the end in itself says…', ['treat people always as ends, never merely as means', 'the ends justify the means', 'aim for the greatest happiness', 'follow the law of the land'], 0, 'People have dignity and their own purposes; they must never be used merely as tools.'),
    item('What are Kant’s three postulates?', ['Freedom, immortality and God', 'Life, liberty and property', 'Love, justice and duty', 'Reason, emotion and will'], 0, 'Morality only makes sense if we are free, if we can reach the highest good beyond this life, and if God guarantees it.'),
    item('For Kant, a good will acts…', ['from inclination', 'for the best consequences', 'from duty', 'from love'], 2, 'An action has moral worth only when done because it is right, not because we feel like it.'),
  ],
  utilitarianism: [
    item('Bentham’s hedonic calculus measures…', ['duty', 'pleasure and pain', 'virtue', 'love'], 1, 'Actions are right in proportion as they produce happiness, which for Bentham means pleasure and the absence of pain.'),
    item('Which is NOT part of Bentham’s hedonic calculus?', ['Intensity', 'Duration', 'Extent', 'Quality'], 3, 'Bentham counted quantity only. It was Mill who distinguished higher and lower quality pleasures.'),
    item('Who said it is “better to be Socrates dissatisfied than a fool satisfied”?', ['Bentham', 'Mill', 'Kant', 'Singer'], 1, 'Mill argued that higher pleasures of the mind are worth more than lower bodily ones.'),
    item('Rule utilitarianism says we should…', ['judge each act by its own consequences', 'follow rules that generally produce the greatest happiness', 'follow God’s rules', 'never break any rule'], 1, 'Rules like “keep promises” usually maximise happiness, so we follow them even when breaking one might seem better.'),
    item('Utilitarianism is a…', ['deontological theory', 'consequentialist theory', 'virtue theory', 'divine command theory'], 1, 'Whether an action is right depends entirely on its consequences.'),
  ],
  euthanasia: [
    item('Voluntary euthanasia is…', ['ending a life at the request of the person', 'ending a life without the person’s consent when they cannot give it', 'refusing all medical treatment', 'a natural death'], 0, 'The person themselves asks for their life to be ended.'),
    item('Non-voluntary euthanasia is…', ['against the person’s stated wishes', 'when the person cannot consent, for example in a coma', 'at the person’s request', 'refusing treatment'], 1, 'Someone else decides because the patient cannot give consent.'),
    item('The sanctity of life principle holds that…', ['life is only valuable if it is happy', 'life is sacred and God-given, so only God may take it', 'people own their own lives', 'quality of life matters most'], 1, 'Many Christians hold that humans are made in the image of God, so life has intrinsic value.'),
    item('The quality of life approach holds that…', ['all life is equally sacred', 'the value of a life depends partly on its quality and experience', 'life must always be preserved', 'only God can decide'], 1, 'If suffering is great and there is no hope, ending a life may be justified.'),
    item('How does natural law usually view euthanasia?', ['As permitted if it maximises happiness', 'As wrong, because it breaks the primary precept to preserve life', 'As right if love requires it', 'As a private matter'], 1, 'Though double effect can allow pain relief that may shorten life, if death is not intended.'),
  ],
  'business-ethics': [
    item('Corporate social responsibility is the idea that a business…', ['should only make profit', 'has responsibilities to society and the environment beyond profit', 'should be owned by the state', 'should avoid all risk'], 1, 'Businesses affect workers, communities and the planet, not just shareholders.'),
    item('Milton Friedman argued that the social responsibility of business is to…', ['support charities', 'increase its profits within the rules', 'protect the environment', 'pay higher wages'], 1, 'Spending owners’ money on causes they did not choose is, he argued, a kind of taxation without consent.'),
    item('Whistle-blowing is…', ['revealing wrongdoing inside an organisation', 'advertising a product', 'competing unfairly', 'a type of contract'], 0, 'An employee exposes illegal or unethical practice, often at personal cost.'),
    item('“Good ethics is good business” means…', ['ethics is bad for profit', 'ethical behaviour tends to be profitable in the long run', 'businesses should ignore ethics', 'only charities can be ethical'], 1, 'Trust, reputation and loyal staff and customers can make ethical businesses more successful.'),
    item('Which Kantian idea most applies to how businesses treat workers?', ['The hedonic calculus', 'Treating people never merely as a means', 'Agape', 'The doctrine of double effect'], 1, 'Workers and customers must not be used simply as tools for profit.'),
  ],
  'augustine-human-nature': [
    item('Before the Fall, Augustine says Adam and Eve lived in…', ['conflict', 'friendship, with their will in control of their bodies', 'ignorance', 'slavery'], 1, 'Their relationship was one of companionship, and desire was governed by reason and will.'),
    item('Concupiscence means…', ['grace', 'uncontrolled desire, especially sexual desire', 'forgiveness', 'faith'], 1, 'After the Fall, desire is no longer fully under the control of the will.'),
    item('Original sin is…', ['the first sin anyone commits', 'the state of sin inherited by all humans from Adam', 'a sin against the Church', 'a sin that cannot be forgiven'], 1, 'Augustine believed all humans share in Adam’s sin and its effects.'),
    item('For Augustine, humans can only be saved by…', ['their own good deeds', 'God’s grace', 'knowledge', 'obeying the law'], 1, 'Human will is too damaged by sin to reach the good unaided.'),
    item('Which of these did Augustine write?', ['The Confessions and The City of God', 'The Cost of Discipleship', 'Summa Theologiae', 'Situation Ethics'], 0, 'The Confessions tells of his conversion; The City of God contrasts the earthly city and the heavenly one.'),
  ],
  'death-afterlife': [
    item('In Catholic teaching, purgatory is…', ['a place of eternal punishment', 'a state of cleansing before entering heaven', 'another name for heaven', 'the end of time'], 1, 'Those who die in God’s grace but not yet perfected are purified before the beatific vision.'),
    item('Calvin’s doctrine of double predestination says…', ['everyone is saved', 'God has already chosen who will be saved and who will be damned', 'we choose our own fate', 'there is no afterlife'], 1, 'The elect are saved by grace alone; the rest are not.'),
    item('In the parable of the sheep and the goats, people are judged by…', ['their beliefs', 'how they treated the hungry, the stranger and the sick', 'their church attendance', 'their wealth'], 1, '“Whatever you did for one of the least of these… you did for me” (Matthew 25).'),
    item('The particular judgement takes place…', ['at the end of time', 'immediately after a person’s death', 'at baptism', 'never'], 1, 'The general judgement, by contrast, happens at the end of time for all.'),
    item('The beatific vision is…', ['seeing God face to face in heaven', 'a vision of hell', 'a religious experience on earth', 'a prophecy'], 0, 'For Aquinas, the final happiness of humans is the direct vision of God.'),
  ],
  'knowledge-of-god': [
    item('Natural knowledge of God comes through…', ['the Bible only', 'reason, the natural world and an innate sense of the divine', 'Jesus only', 'the Church only'], 1, 'For example, the order of creation, as Romans 1:20 suggests.'),
    item('Revealed knowledge of God comes through…', ['observing nature', 'God revealing himself, for example in Jesus and through faith', 'philosophy alone', 'science'], 1, 'Knowledge that humans could not reach by reason alone.'),
    item('Calvin’s “sense of the divine” (sensus divinitatis) is…', ['a church ritual', 'an innate awareness of God in every human', 'a type of miracle', 'a theory of evolution'], 1, 'Calvin thought everyone has it, though sin distorts it.'),
    item('Which theologian rejected natural theology entirely?', ['Aquinas', 'Karl Barth', 'Paley', 'Swinburne'], 1, 'Barth argued God can only be known through his own revelation in Christ.'),
    item('Romans 1:20 is often used to support…', ['revealed knowledge only', 'natural knowledge of God through creation', 'atheism', 'situation ethics'], 1, '“God’s invisible qualities… have been clearly seen, being understood from what has been made.”'),
  ],
  'person-of-jesus': [
    item('The OCR course considers Jesus’ authority as…', ['Son of God, teacher of wisdom and liberator', 'king, priest and judge', 'prophet only', 'philosopher only'], 0, 'These are the three ways of understanding Jesus as a source of authority.'),
    item('Which of these supports Jesus being more than a teacher?', ['The Sermon on the Mount', 'His claim “I and the Father are one” (John 10:30)', 'His parables', 'His travels in Galilee'], 1, 'Christians see claims like this, with the resurrection, as evidence of his divinity.'),
    item('Seeing Jesus as a liberator is especially associated with…', ['liberation theology', 'natural law', 'Calvinism', 'the ontological argument'], 0, 'He challenged religious and political power and stood with the poor and excluded.'),
    item('Jesus’ teaching through parables is evidence of him as…', ['a political leader', 'a teacher of wisdom', 'a priest', 'a philosopher-king'], 1, 'Parables like the Good Samaritan teach moral and spiritual truths.'),
  ],
  'christian-moral-principles': [
    item('Theonomous Christian ethics holds that the source of moral authority is…', ['love alone', 'the Bible alone', 'reason alone', 'the state'], 1, 'Theonomy: God’s law, as revealed in scripture, is the only authority.'),
    item('Heteronomous Christian ethics draws on…', ['the Bible only', 'the Bible, Church teaching and reason together', 'love only', 'personal feeling'], 1, 'Many Catholic and Anglican approaches combine several sources.'),
    item('Autonomous Christian ethics is based on…', ['love (agape) as the only principle', 'the Bible only', 'the Pope', 'natural law'], 0, 'Fletcher’s situation ethics is an example.'),
    item('Which normative theory fits autonomous Christian ethics?', ['Natural law', 'Situation ethics', 'Kantian ethics', 'Utilitarianism'], 1, 'Situation ethics makes agape the only absolute, freeing the Christian to decide in each case.'),
  ],
  'christian-moral-action': [
    item('What did Bonhoeffer mean by “cheap grace”?', ['Grace that costs nothing and changes nothing', 'Free education', 'Forgiveness after confession', 'The grace of baptism'], 0, 'Grace without discipleship: forgiveness preached without repentance or following Christ.'),
    item('Bonhoeffer’s book about following Christ at any cost is…', ['Life Together', 'The Cost of Discipleship', 'Letters and Papers from Prison', 'Ethics'], 1, 'Published in 1937, it contrasts cheap grace with costly grace.'),
    item('The Confessing Church was…', ['the official Nazi church', 'Protestants who refused Nazi control of the Church', 'a Catholic order', 'a church in America'], 1, 'Bonhoeffer was one of its leaders and ran its underground seminary at Finkenwalde.'),
    item('Why was Bonhoeffer executed in 1945?', ['For preaching in America', 'For his links to the resistance against Hitler', 'For leaving the Church', 'For writing about ethics'], 1, 'He was arrested in 1943 and hanged at Flossenbürg weeks before the war ended.'),
    item('Bonhoeffer’s view that Christians may sometimes resist the state is an example of…', ['civil disobedience', 'situation ethics', 'theonomy', 'pacifism'], 0, 'He believed obedience to God could require acting against an unjust state.'),
  ],

  /* ------------------------------------ Year 13 ------------------------------------ */
  'nature-of-god': [
    item('Boethius defined eternity as…', ['time going on forever', '“the complete possession all at once of illimitable life”', 'the moment of creation', 'life after death'], 1, 'God experiences all of time at once, in an eternal present.'),
    item('For Boethius, God’s knowledge of our choices is like…', ['a puppet-master pulling strings', 'seeing someone walk, which does not make them walk', 'a guess about the future', 'a law of nature'], 1, 'Seeing an action does not cause it, so God’s knowledge does not remove our freedom.'),
    item('Anselm’s approach in De Concordia is called…', ['four-dimensionalist', 'process theology', 'deism', 'pantheism'], 0, 'All times are equally real, and God is present to all of them.'),
    item('Swinburne argues God is…', ['timeless', 'everlasting, existing within time', 'unable to act', 'outside the universe and unaware of it'], 1, 'A God within time can act, respond to prayer and have relationships.'),
    item('For Swinburne, omniscience means knowing…', ['literally everything, including future free choices', 'everything it is logically possible to know', 'only the past', 'only what is in the Bible'], 1, 'Future free choices are not yet there to be known.'),
  ],
  'religious-language-1': [
    item('The via negativa describes God by…', ['analogy', 'saying what God is not', 'symbols', 'verification'], 1, 'Also called the apophatic way, associated with Pseudo-Dionysius and Maimonides.'),
    item('Univocal language means a word…', ['has the same meaning in both uses', 'has completely different meanings', 'is a symbol', 'is meaningless'], 0, 'Aquinas thought univocal language would make God too human; equivocal language would say nothing.'),
    item('Aquinas’ example of “healthy” urine illustrates…', ['the analogy of attribution', 'the via negativa', 'falsification', 'a language game'], 0, 'Urine is called healthy because it shows health in the animal: a word applied because of a causal relation.'),
    item('For Tillich, a symbol differs from a sign because it…', ['is written down', 'participates in what it points to', 'can be verified', 'is always religious'], 1, 'A road sign merely points; a flag participates in the nation it stands for.'),
    item('Tillich described God as…', ['the ground of being', 'the invisible gardener', 'the unmoved mover', 'the Stranger'], 0, 'God is not a being among beings, but being itself, our ultimate concern.'),
  ],
  'religious-language-2': [
    item('Ayer’s verification principle says a statement is meaningful only if it is…', ['believed by many people', 'analytic or empirically verifiable', 'found in scripture', 'emotionally powerful'], 1, 'So Ayer judged “God exists” to be literally meaningless.'),
    item('Flew’s parable of the invisible gardener shows…', ['God exists', 'a claim that allows nothing to count against it dies the death of a thousand qualifications', 'all language is symbolic', 'gardens prove design'], 1, 'Flew argued believers keep qualifying their claims until they assert nothing.'),
    item('Hare’s term for an unfalsifiable way of seeing the world is a…', ['blik', 'language game', 'symbol', 'form of life'], 0, 'His example: a student convinced the dons want to murder him.'),
    item('Mitchell’s parable of the partisan and the Stranger suggests…', ['faith is irrational', 'believers do let evidence count against belief, but trust can reasonably continue', 'religious language is meaningless', 'only science is meaningful'], 1, 'The partisan admits the Stranger’s behaviour is a problem, yet keeps trusting him.'),
    item('Wittgenstein held that the meaning of a word is…', ['its use within a form of life', 'what it refers to', 'how it is verified', 'its dictionary definition'], 0, 'Religious language is a language game, meaningful to those who take part in it.'),
  ],
  'meta-ethics': [
    item('Naturalism holds that moral terms…', ['express feelings', 'can be defined in terms of natural properties', 'are meaningless', 'come only from God'], 1, 'For example, “good” might mean “what produces happiness”.'),
    item('Moore’s naturalistic fallacy is the mistake of…', ['believing in nature', 'defining “good” in terms of a natural property', 'following intuition', 'ignoring consequences'], 1, 'For Moore, good is simple and indefinable, like yellow.'),
    item('The open question argument asks…', ['whether God exists', 'whether it still makes sense to ask if a given natural property is good', 'whether morality is relative', 'whether we have free will'], 1, 'If “but is pleasure good?” is an open question, good cannot simply mean pleasure.'),
    item('Emotivism says “murder is wrong” really…', ['states a fact', 'expresses disapproval of murder', 'is a command from God', 'is self-evident'], 1, 'Ayer’s “boo/hurrah” theory, set out in Language, Truth and Logic chapter 6.'),
    item('Which philosophers are intuitionists?', ['Ayer and Mackie', 'Moore, Prichard and Ross', 'Bentham and Mill', 'Fletcher and Robinson'], 1, 'They held that basic moral truths are self-evident.'),
  ],
  conscience: [
    item('For Aquinas, synderesis is…', ['the voice of God', 'the innate principle to do good and avoid evil', 'guilt', 'a type of sin'], 1, 'It is the starting point from which conscience reasons.'),
    item('Aquinas’ conscientia is…', ['reason applied to particular moral judgements', 'a feeling', 'the super-ego', 'divine command'], 0, 'Conscience is reason making moral decisions, and can be mistaken.'),
    item('Invincible ignorance is…', ['ignorance we could and should have overcome', 'ignorance we are not responsible for', 'deliberate wrongdoing', 'a lack of education'], 1, 'Acting wrongly out of invincible ignorance is not blameworthy.'),
    item('For Freud, the super-ego is formed from…', ['reason', 'ideals internalised from parents and society', 'God', 'the id alone'], 1, 'It opposes the id and punishes the ego with guilt.'),
    item('In Freud’s theory, the ego…', ['seeks instinctive pleasure', 'mediates between the id and the demands of reality', 'is the voice of God', 'is formed at puberty'], 1, 'The id seeks pleasure; the super-ego imposes moral ideals; the ego mediates.'),
  ],
  'sexual-ethics': [
    item('Traditional Catholic teaching holds that sex should be…', ['purely for pleasure', 'unitive and open to new life within marriage', 'a private matter only', 'decided by situation'], 1, 'Set out, for example, in Humanae Vitae (1968).'),
    item('Mill’s harm principle suggests that consenting adults’ sexual choices are…', ['always wrong', 'their own business, unless they harm others', 'a matter for the Church', 'decided by intuition'], 1, 'Liberty may be limited only to prevent harm to others.'),
    item('Natural law tends to judge same-sex sexual acts wrong because…', ['they cause unhappiness', 'they cannot fulfil the precept of reproduction', 'they break the law', 'they are unloving'], 1, 'Aquinas’ primary precepts include the reproduction of the species.'),
    item('Situation ethics would judge a sexual relationship by…', ['whether it is within marriage', 'whether it is the most loving thing to do', 'scripture alone', 'its legality'], 1, 'Agape is the only absolute.'),
    item('Same-sex marriage became legal in England and Wales in…', ['1967', '1994', '2014', '2023'], 2, 'The first marriages took place in March 2014, under the Marriage (Same Sex Couples) Act 2013.'),
  ],
  'pluralism-theology': [
    item('Exclusivism holds that…', ['all religions lead to God', 'only Christianity fully offers the means of salvation', 'no religion is true', 'good people of all faiths are saved'], 1, 'John 14:6: “No one comes to the Father except through me.”'),
    item('Rahner’s “anonymous Christians” are…', ['secret members of a church', 'people saved through Christ without explicit Christian faith', 'Christians who hide their faith', 'atheists'], 1, 'This is the inclusivist position.'),
    item('Hick’s pluralism holds that…', ['Christianity alone is true', 'the great faiths are different responses to the one ultimate Real', 'religion is an illusion', 'salvation needs baptism'], 1, 'He called this a “Copernican revolution” in theology.'),
    item('Which verse is used to support the view that God wants all to be saved?', ['John 14:6', '1 Timothy 2:4', 'Ephesians 5:22', 'Matthew 25:31'], 1, '“God… wants all people to be saved and to come to a knowledge of the truth.”'),
  ],
  'pluralism-society': [
    item('Scriptural reasoning involves…', ['converting others', 'people of different faiths reading their scriptures together', 'proving one scripture true', 'a court ruling'], 1, 'It aims at understanding and friendship, not agreement.'),
    item('Redemptoris Missio (1990) taught that…', ['mission is no longer needed', 'dialogue is part of the Church’s mission, but proclaiming Christ remains essential', 'all religions are equal', 'Christians should avoid other faiths'], 1, 'Pope John Paul II’s encyclical on mission.'),
    item('Sharing the Gospel of Salvation (2010) is a document from…', ['the Catholic Church', 'the Church of England', 'the World Council of Churches', 'the United Nations'], 1, 'It encourages Christians to share their faith respectfully with people of other faiths.'),
    item('Nostra Aetate (1965) said the Church…', ['rejects nothing that is true and holy in other religions', 'condemns other religions', 'abolished mission', 'accepted pluralism'], 0, 'A declaration of the Second Vatican Council.'),
  ],
  'gender-society': [
    item('Ephesians 5:22–33 teaches that…', ['husbands and wives have no duties', 'wives should submit to husbands, and husbands love wives as Christ loved the Church', 'marriage is optional', 'women should lead the Church'], 1, 'Some read it as hierarchy; others stress mutual submission (5:21).'),
    item('Mulieris Dignitatem (1988) presents men and women as…', ['identical in every way', 'equal in dignity but complementary', 'unequal', 'having no differences'], 1, 'John Paul II’s apostolic letter on the dignity of women.'),
    item('The Church of England first ordained women as priests in…', ['1944', '1994', '2014', 'never'], 1, 'Women bishops followed in 2014.'),
    item('Complementarity means…', ['men and women are equal but have different roles', 'men and women are unequal', 'gender does not exist', 'only men can work'], 0, 'Egalitarianism, by contrast, holds that roles should be equal.'),
  ],
  'gender-theology': [
    item('Who wrote “if God is male, then the male is God”?', ['Ruether', 'Mary Daly', 'Augustine', 'Rahner'], 1, 'From Beyond God the Father (1973).'),
    item('Daly described Christianity’s “unholy trinity” as…', ['sin, death and hell', 'rape, genocide and war', 'pride, greed and lust', 'church, state and family'], 1, 'She saw these as products of patriarchy.'),
    item('Ruether links Jesus with Sophia, which is…', ['a female saint', 'the female wisdom principle in scripture', 'a Greek goddess', 'a church'], 1, 'Jesus as the incarnation of Wisdom means God need not be pictured as male.'),
    item('The key difference between Ruether and Daly is that…', ['Ruether denies patriarchy', 'Ruether believes Christianity can be reformed; Daly believes it must be abandoned', 'Daly is a Catholic priest', 'they agree on everything'], 1, 'Both see patriarchy as real; they disagree on what to do about it.'),
    item('Ruether argues Jesus challenged the expectation of…', ['a male warrior-messiah', 'a priest', 'a prophet', 'a teacher'], 0, 'He sided with the poor and outcast instead of seizing power.'),
  ],
  secularism: [
    item('Freud saw religion as…', ['a source of truth', 'an illusion born of wish fulfilment', 'a scientific theory', 'a language game'], 1, 'From The Future of an Illusion (1927).'),
    item('In The God Delusion, Dawkins objects to…', ['schools teaching science', 'labelling children with their parents’ religion', 'charities', 'democracy'], 1, 'He argues children should not be called “Christian children” or “Muslim children”.'),
    item('Secularisation means…', ['the argument that religion should leave public life', 'the decline of religious belief and practice in society', 'a type of church', 'the growth of religion'], 1, 'Secularism is an argument; secularisation is a trend.'),
    item('Secular humanists argue Christianity should play no part in…', ['private life', 'public life, such as schools and government', 'charity', 'art'], 1, 'For example, faith schools and bishops in the House of Lords.'),
  ],
  'liberation-theology': [
    item('For Marx, alienation means…', ['travelling abroad', 'humans being dehumanised and unable to live fulfilling lives', 'religious experience', 'owning property'], 1, 'Workers are cut off from what they make and from each other.'),
    item('The preferential option for the poor means…', ['the poor must be converted first', 'Christians should give priority to the poor', 'the poor are morally better', 'charity is optional'], 1, 'Endorsed by the Latin American bishops at Medellín in 1968.'),
    item('Liberation theology puts orthopraxis before orthodoxy. Orthopraxis means…', ['right belief', 'right action', 'right worship', 'right knowledge'], 1, 'Theology begins from acting with the poor.'),
    item('Who wrote A Theology of Liberation?', ['Gustavo Gutiérrez', 'Karl Marx', 'Joseph Ratzinger', 'Óscar Romero'], 0, 'Published in 1971; the founding text of the movement.'),
    item('The 1984 Vatican Instruction warned liberation theologians against…', ['helping the poor', 'uncritical use of Marxism, such as class struggle', 'reading the Bible', 'base communities'], 1, 'Issued by the Congregation for the Doctrine of the Faith under Cardinal Ratzinger.'),
  ],
}
