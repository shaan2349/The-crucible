import type { RawCard } from '../types'

/**
 * Cards for what the OCR specification names that the decks did not yet
 * cover: set passages, suggested scholars and texts, and debates. Each list
 * is added to the end of the named part of its topic.
 */
export const SPEC_CARDS: Record<string, Record<string, RawCard[]>> = {
  'ancient-influences': {
    forms: [
      ['text', 'Which parts of the Republic does the specification set?', '474c–480 (knowledge and opinion), 506b–509c (the sun), 509d–511e (the divided line) and 514a–517c (the cave).'],
      ['text', 'The analogy of the sun', 'As the sun gives light so eyes can see and makes things grow, the Form of the Good gives truth to the Forms so the mind can know them, and is the source of their being.'],
      ['text', 'The divided line: the four levels', 'Imagination (eikasia: shadows), belief (pistis: physical things), thought (dianoia: mathematics), understanding (noesis: the Forms by pure reason).'],
      ['argument', 'How do the sun, the line and the cave fit together?', 'The cave dramatises the climb up the divided line, ending in the vision of the sun, which is the Good.'],
    ],
    causes: [['text', 'Where does Aristotle set out the four causes?', 'Physics II.3 (and Metaphysics V.2), the passages the specification sets.']],
  },
  'soul-mind-body': {
    descartes: [['text', 'Which Descartes passage does the specification set?', 'Principles of Philosophy, I.60–65, on the real distinction between mind and body.']],
    dawkins: [['who', 'Which scholar of consciousness does the specification suggest?', 'Susan Blackmore, Consciousness: An Introduction (2010).']],
  },
  'arguments-observation': {
    hume: [
      ['text', 'Which part of Hume’s Dialogues is set?', 'Part II, where Philo attacks Cleanthes’ analogy between the world and a machine.'],
      ['text', 'Which chapters of Paley are set?', 'Natural Theology, chapters 1 and 2 (the watch).'],
    ],
  },
  'religious-experience': {
    mystical: [
      ['who', 'Who described the numinous?', 'Rudolf Otto, The Idea of the Holy (1917).'],
      ['term', 'The numinous', 'Otto: an awareness of the holy as “wholly other”, a unique category of experience.'],
      ['term', 'Mysterium tremendum et fascinans', 'Otto: a mystery that is overwhelming and awe-inspiring yet also attractive and fascinating.'],
      ['text', 'Which lectures of James are set?', 'Lectures 9 and 10 (conversion), 16 and 17 (mysticism) and 20 (conclusions).'],
    ],
    conversion: [
      ['text', 'The three accounts of Paul’s conversion', 'Acts 9:4–8, 22:6–10 and 26; they differ slightly, for example over whether companions heard the voice.'],
      ['who', 'Which mystic’s Autobiography does the specification suggest?', 'Teresa of Avila.'],
    ],
    challenges: [
      ['argument', 'Three ways to understand an experience (specification)', 'As union with a greater power; as a psychological effect such as illusion; as the product of a physiological effect.'],
    ],
  },
  'problem-of-evil': {
    debates: [
      ['debate', 'Which poses the greater challenge, the logical or the evidential problem?', 'Often the evidential: the free will defence answers the logical problem, but the amount of suffering still weighs against God.'],
      ['debate', 'Can monotheism be defended in the face of evil?', 'Possibly as coherent, but defending it as reasonable given actual suffering is harder.'],
      ['debate', 'Does Augustine’s view of the origins of evil spare God from blame?', 'It places blame on free creatures; critics ask why a perfect creation could fall.'],
      ['debate', 'Can a “vale of soul-making” justify the extent of evil?', 'Hick: excess is needed for real freedom. Critics: some suffering destroys rather than builds.'],
      ['text', 'Which parts of Augustine and Hick are set?', 'Augustine, The City of God; Hick, Evil and the God of Love, Part IV.'],
    ],
  },
  'nature-of-god': {
    omnipotence: [['text', 'Matthew 19:26', '“With man this is impossible, but with God all things are possible”, said of salvation for the rich.']],
    'anselm-swinburne': [['debate', 'Should God’s attributes be limited by logic or by self-limitation?', 'Aquinas: logic. Others: God freely limits himself out of love.']],
  },
  'religious-language-2': {
    wittgenstein: [
      ['argument', 'Non-cognitive approaches and religious texts', 'Texts like the creation stories can be read as expressing trust and wonder, not factual reports; critics say this empties them of truth.'],
      ['debate', 'How far does Aquinas’ analogy remain valuable?', 'It still lets believers say true things about God without full understanding; critics say it assumes a link only believers accept.'],
      ['text', 'Which Ayer text does the specification set?', '“God Talk is Evidently Nonsense” (from Language, Truth and Logic).'],
    ],
  },
  'natural-law': {
    evaluation: [
      ['debate', 'Does human nature have an orientation towards the good?', 'Aquinas: yes. Evolution and existentialism (Sartre) say there is no fixed purpose.'],
      ['debate', 'Can double effect justify killing in self-defence?', 'Aquinas’ own example: yes, if the intention is to save one’s life and the force is proportionate.'],
      ['text', 'Where does the Catechism restate natural law?', 'Catechism of the Catholic Church 1954–1960.'],
      ['text', 'Which part of the Summa is set for natural law?', 'Summa Theologica I–II, questions 93–95.'],
    ],
  },
  'situation-ethics': {
    cases: [
      ['debate', 'Is Fletcher’s agape really religious?', 'He grounds it in faith and the New Testament, but in practice it can mean simply wanting the best for people.'],
      ['who', 'Who distinguished affection, friendship, eros and charity?', 'C. S. Lewis, The Four Loves (1960), chapter 6 on charity.'],
      ['argument', 'Lewis’ charity versus Fletcher’s agape', 'For Lewis, charity is a gift from God, richer than Fletcher’s practical calculation.'],
      ['debate', 'Does rejecting absolute rules make ethics subjective?', 'Fletcher: love is an objective standard. Critics: each person still decides, with no check on bias.'],
    ],
  },
  'kantian-ethics': {
    evaluation: [
      ['who', 'Who applied Kant to world hunger?', 'Onora O’Neill, “Kantian Approaches to Some Famine Problems”.'],
      ['argument', 'O’Neill’s argument', 'Leaving people too poor to refuse exploitative terms treats them merely as means; we must support their capacity to act as rational agents.'],
      ['debate', 'Does Kant unduly reject sympathy, empathy and love?', 'Critics: yes. Defenders: Kant valued them but held only duty is reliable.'],
    ],
  },
  utilitarianism: {
    rule: [
      ['term', 'Preference utilitarianism', 'Peter Singer: the right action best satisfies the preferences of all affected, not just maximises pleasure.'],
      ['text', 'Singer’s book applying preference utilitarianism', 'Practical Ethics (1979, revised 1993).'],
      ['argument', 'Why does Singer extend concern to animals?', 'They have interests and preferences; ignoring them is “speciesism”.'],
      ['argument', 'A criticism of preference utilitarianism', 'Preferences can be uninformed or harmful, and are as hard to weigh as pleasures.'],
    ],
  },
  euthanasia: {
    sanctity: [
      ['text', 'The Catholic Declaration on Euthanasia (1980)', 'Nothing can authorise killing an innocent person, but disproportionate treatment may be refused and pain relief that shortens life is allowed.'],
    ],
    quality: [
      ['who', 'Who argued that what matters is a “worthwhile life”?', 'Jonathan Glover, Causing Death and Saving Life (1977).'],
      ['who', 'Who argued the sanctity of life ethic has collapsed?', 'Peter Singer, Rethinking Life and Death (1994): medicine already makes quality-of-life decisions.'],
    ],
  },
  'business-ethics': {
    csr: [
      ['debate', 'Is CSR “hypocritical window-dressing”?', 'Some firms advertise responsibility while acting otherwise; indices like FTSE4Good set measurable standards.'],
      ['term', 'FTSE4Good', 'A stock-market index that includes only companies meeting environmental, social and governance standards.'],
    ],
    global: [
      ['debate', 'Can humans flourish under capitalism and consumerism?', 'Markets create wealth and choice; critics say consumerism breeds greed and alienation.'],
      ['who', 'A standard textbook on business ethics suggested by the specification', 'Crane and Matten, Business Ethics (2003).'],
    ],
  },
  'meta-ethics': {
    emotivism: [
      ['term', 'Error theory', 'Mackie: moral statements try to state objective facts, but all are false because there are none.'],
      ['text', 'Mackie’s book', 'Ethics: Inventing Right and Wrong (1977).'],
      ['argument', 'Mackie’s argument from relativity', 'Moral codes vary between societies, better explained by ways of life than by perceptions of objective values.'],
      ['debate', 'Is the meaning of “good” the defining question of ethics?', 'Moore: yes. Others: how we should live matters more.'],
    ],
  },
  conscience: {
    compare: [
      ['text', 'Which texts does the specification set for conscience?', 'Aquinas, Summa Theologica I, q.79; Freud, The Ego and the Id.'],
      ['who', 'Which writer’s Very Short Introduction to conscience is suggested?', 'Paul Strohm, Conscience: A Very Short Introduction (2011).'],
      ['text', 'Fromm’s book on conscience', 'Man for Himself (1947).'],
    ],
  },
  'sexual-ethics': {
    change: [
      ['text', 'Issues in Human Sexuality (1991)', 'Church of England bishops: heterosexual marriage the ideal; clergy not to be in sexually active same-sex relationships; faithful lay couples could be welcomed.'],
      ['quote', 'Mill, On Liberty, chapter 1', '“The only purpose for which power can be rightfully exercised over any member of a civilised community, against his will, is to prevent harm to others.”'],
    ],
  },
  'augustine-human-nature': {
    sin: [
      ['argument', 'Original sin and society (specification)', 'It causes selfishness, loss of true free will, and lack of stability and corruption in all human societies.'],
      ['term', 'Summum bonum (Augustine)', 'The highest good, union with God, reached only through grace.'],
      ['text', 'Catechism on the Fall', 'Paragraphs 385–409: original sin is real, though Genesis uses “figurative language”.'],
    ],
    cities: [
      ['debate', 'Is there a distinctive human nature?', 'Augustine: yes. Existentialists: humans create their own nature by their choices.'],
      ['debate', 'Is the teaching on a historical Fall wrong?', 'Most scholars read Genesis 3 as myth expressing truths; the Catechism keeps a real event in figurative language.'],
      ['text', 'Which parts of Augustine are set?', 'City of God, Book 14, chapters 16–26; Confessions, Book 8.'],
    ],
  },
  'death-afterlife': {
    heaven: [
      ['argument', 'The three interpretations (specification)', 'Actual places; spiritual states after death; or symbols of a person’s spiritual and moral life on Earth.'],
      ['argument', 'The symbolic view', 'Heaven and hell describe how we live now; John 17:3 calls eternal life knowing God. Critics: it abandons the hope of resurrection.'],
      ['text', 'Revelation 21:1–4', '“A new heaven and a new earth”; God “will wipe every tear from their eyes”: heaven as the renewal of all creation.'],
      ['who', 'Who suggested growth towards God continues after death?', 'John Hick, Death and Eternal Life (1976).'],
      ['debate', 'Are heaven and hell eternal?', 'Traditional teaching: yes. Universalists and annihilationists question eternal hell.'],
      ['debate', 'Is heaven the transformation of the whole creation?', 'Revelation 21 suggests so: not escape from the world but its renewal.'],
    ],
    judgement: [
      ['debate', 'Does judgement happen at death or at the end of time?', 'Catholic teaching holds both: particular judgement at death, general judgement at the end.'],
      ['debate', 'Is purgatory a state everyone goes through?', 'Catholic teaching: only those who die imperfectly purified; some theologians say everyone needs purification.'],
    ],
  },
  'knowledge-of-god': {
    natural: [
      ['argument', 'Three aspects of the innate sense of God (specification)', 'Openness to beauty and goodness; the intellectual ability to recognise God; and the desire to know God, as made in his image.'],
      ['text', 'Romans 1:21', '“Their thinking became futile and their foolish hearts were darkened”: natural knowledge distorted by sin.'],
      ['text', 'Acts 17:23', 'Paul in Athens finds an altar “to an unknown god” and proclaims him as the creator.'],
      ['text', 'Acts 17:28', '“In him we live and move and have our being.”'],
    ],
    barth: [
      ['debate', 'Is natural knowledge of God the same as revealed knowledge?', 'No: natural shows that God exists; revealed shows who God is as redeemer.'],
      ['debate', 'Is believing God exists enough to trust him?', 'Calvin: no; true knowledge of God includes trust and love, not just assent.'],
    ],
  },
  'person-of-jesus': {
    son: [
      ['text', 'Mark 6:47–52', 'Jesus walks on the water in a storm: “Take courage! It is I. Don’t be afraid”; power over nature like God’s.'],
      ['text', 'John 9:1–41', 'Jesus heals a man born blind (“I am the light of the world”); the man is expelled from the synagogue and worships Jesus.'],
      ['argument', 'What does John 9 contrast?', 'Physical sight and spiritual sight: the healed man sees, the Pharisees are blind.'],
      ['debate', 'Was Jesus’ relationship with God very special or truly unique?', 'Liberal view: a uniquely inspired human. Creedal view: the incarnate Son.'],
    ],
    teacher: [
      ['text', 'Matthew 5:17–48', 'Jesus fulfils and intensifies the law: anger as well as murder, lust as well as adultery; love your enemies.'],
      ['argument', 'Inner purity and moral motivation', 'Jesus’ focus on the heart: what matters is the intention, not just the outward act.'],
      ['text', 'Luke 15:11–32', 'The Prodigal Son: the father runs to welcome his returning son; the resentful elder brother.'],
    ],
    liberator: [
      ['text', 'Mark 5:24–34', 'A woman bleeding for twelve years, ritually unclean, touches Jesus’ cloak; he calls her “Daughter” and restores her.'],
      ['text', 'Luke 10:25–37', 'The Good Samaritan: the despised Samaritan, not the priest or Levite, is the true neighbour.'],
      ['debate', 'Was Jesus more than a political liberator?', 'Liberation theology: his politics matter. Others: his liberation was mainly from sin.'],
      ['who', 'Whose novel The Shadow of the Galilean presents the historical Jesus?', 'Gerd Theissen.'],
    ],
  },
  'christian-moral-principles': {
    theonomous: [['text', 'Exodus 20:1–17', 'The Ten Commandments: the central example of biblical moral law.']],
    autonomous: [
      ['text', '1 Corinthians 13:4', '“Love is patient, love is kind.”'],
      ['debate', 'Are Christian ethics distinctive?', 'In motive (love of God) and some content (love of enemies); much overlaps with secular ethics.'],
      ['debate', 'Is love sufficient to live a good life?', 'Autonomous ethics: yes. Critics: love needs wisdom, rules and community.'],
    ],
  },
  'christian-moral-action': {
    state: [
      ['text', 'Romans 13:1–7', 'Be subject to the governing authorities, which God has established; Bonhoeffer: this assumes the state serves good.'],
      ['debate', 'Is it possible always to know God’s will?', 'Bonhoeffer: it must be discerned in each situation without certainty, accepting the risk of guilt.'],
    ],
    church: [['text', 'Luke 10:38–42', 'Martha serves while Mary listens to Jesus, who says she “has chosen what is better”; Finkenwalde joined prayer and action.']],
  },
  'pluralism-theology': {
    pluralism: [
      ['debate', 'Will all good people be saved?', 'Exclusivists: salvation is by grace through faith, not goodness (Ephesians 2:8–9). Inclusivists and pluralists: goodness may show grace at work.'],
      ['text', 'Ephesians 2:8–9', '“By grace you have been saved, through faith… not by works.”'],
    ],
  },
  'pluralism-society': {
    documents: [
      ['text', 'Redemptoris Missio 55–57', 'Dialogue is “part of the Church’s evangelising mission”; it does not mean abandoning beliefs; other religions are a positive challenge.'],
      ['text', 'The Mystery of Salvation (1995)', 'Church of England Doctrine Commission: salvation is through Christ, but God’s grace may work among people of other faiths.'],
    ],
    sr: [
      ['argument', 'Ford on scriptural reasoning', '“Mutual hospitality”: participants host each other’s texts and form friendships across deep differences.'],
      ['argument', 'How does scriptural reasoning help with conflicting truth claims?', 'It clarifies where real disagreements lie and lets people disagree with understanding and respect.'],
    ],
  },
  'gender-society': {
    roles: [['who', 'Which survey of feminist thought does the specification suggest?', 'Rosemarie Tong, Feminist Thought (2013).']],
  },
  'gender-theology': {
    compare: [
      ['who', 'Who wrote Texts of Terror (1984)?', 'Phyllis Trible, reading Old Testament stories of violence against women “in memoriam”.'],
      ['text', 'Luke 24:9–12', 'Women announce the empty tomb first; the apostles think it “nonsense”.'],
      ['text', 'Acts 16:13–15', 'Lydia, a businesswoman, is the first recorded convert in Europe and hosts the church.'],
    ],
  },
  secularism: {
    'freud-dawkins': [
      ['argument', 'Why would society be happier without Christianity, for Freud and Dawkins?', 'It is infantile, repressive and causes conflict.'],
      ['debate', 'Is Christianity a major cause of personal and social problems?', 'Critics cite conflict and abuse; defenders cite wellbeing, charity and Christian institutions.'],
    ],
    public: [
      ['who', 'Who wrote “The Challenge of Secularism” (1956)?', 'Christopher Dawson: secularism leaves a spiritual vacuum; Christians should renew Christian culture, especially in education.'],
      ['term', 'Humanists UK', 'Formerly the British Humanist Association; campaigns for a secular state and against new faith schools.'],
    ],
  },
  'liberation-theology': {
    liberation: [
      ['argument', 'Which institutions can embody structural sin (specification)?', 'Capitalism, and institutions such as schools, churches and the state.'],
      ['argument', 'Why include churches as structural sin?', 'Churches that sided with elites and taught the poor to accept their lot.'],
      ['argument', 'Gutiérrez’s three levels of liberation', 'Political and economic; human liberation through history; and liberation from sin into communion with God.'],
    ],
  },
}
