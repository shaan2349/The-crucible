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
}
