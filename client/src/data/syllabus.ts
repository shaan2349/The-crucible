/**
 * The OCR A Level Religious Studies course (H573), as this app follows it:
 * Philosophy of religion (01), Religion and ethics (02) and Developments in
 * Christian thought (03). Every exam question is a 40-mark essay (AO1
 * knowledge 40%, AO2 analysis and evaluation 60%); learners answer three of
 * four on each two-hour paper.
 *
 * Topics marked year 12 are those the specification marks as common to AS
 * and A Level (usually taught first); year 13 topics are A Level only.
 * `debates` paraphrase the issues the specification says learners should be
 * able to discuss, which is where essay questions come from.
 * `thinkers` lists ids of thinkers in the app; `alsoNamed` lists others the
 * specification or its suggested reading names.
 */
export type PaperId = 'philosophy' | 'ethics' | 'christianity'

export interface Topic {
  id: string
  paper: PaperId
  year: 12 | 13
  title: string
  summary: string
  thinkers: string[]
  alsoNamed?: string[]
  debates: string[]
}

export const PAPERS: { id: PaperId; code: string; title: string; short: string }[] = [
  { id: 'philosophy', code: 'H573/01', title: 'Philosophy of Religion', short: 'Philosophy' },
  { id: 'ethics', code: 'H573/02', title: 'Religion and Ethics', short: 'Ethics' },
  { id: 'christianity', code: 'H573/03', title: 'Developments in Christian Thought', short: 'Christianity' },
]

export const EXAM = {
  board: 'OCR',
  course: 'A Level Religious Studies (H573)',
  marksPerEssay: 40,
  ao1Share: 0.4,
  ao2Share: 0.6,
  essaysPerPaper: 3,
  minutesPerPaper: 120,
  commandWords: ['Assess', 'Evaluate', 'To what extent', 'Discuss', 'Critically compare', 'Analyse'],
}

export const TOPICS: Topic[] = [
  /* ------------------------------ Philosophy of religion ------------------------------ */
  {
    id: 'ancient-influences',
    paper: 'philosophy',
    year: 12,
    title: 'Ancient philosophical influences',
    summary: 'Plato’s Forms and the analogy of the cave; Aristotle’s four causes and the Prime Mover.',
    thinkers: ['plato', 'aristotle', 'socrates'],
    debates: [
      'Plato’s Form of the Good compared with Aristotle’s Prime Mover',
      'Plato’s reliance on reason (rationalism) against Aristotle’s use of the senses (empiricism)',
    ],
  },
  {
    id: 'soul-mind-body',
    paper: 'philosophy',
    year: 12,
    title: 'Soul, mind and body',
    summary: 'Plato’s and Aristotle’s views of the soul; Descartes’ substance dualism; materialism.',
    thinkers: ['plato', 'aristotle', 'descartes', 'ryle', 'dawkins'],
    alsoNamed: ['Susan Blackmore'],
    debates: [
      'Materialist critiques of dualism, and dualist responses to materialism',
      'Whether the soul is best understood as a metaphor or a reality',
      'Whether the mind-body distinction is a category error',
    ],
  },
  {
    id: 'arguments-observation',
    paper: 'philosophy',
    year: 12,
    title: 'Arguments based on observation',
    summary: 'The teleological argument (Aquinas’ Fifth Way, Paley) and the cosmological argument (Aquinas’ first three Ways), with Hume’s criticisms and the challenge of evolution.',
    thinkers: ['aquinas', 'paley', 'hume', 'dawkins'],
    debates: [
      'Whether a posteriori or a priori arguments are more persuasive',
      'Whether teleological arguments can be defended against the challenge of chance',
      'Whether cosmological arguments jump to a transcendent creator without sufficient explanation',
      'Whether these arguments contain logical fallacies that cannot be overcome',
    ],
  },
  {
    id: 'arguments-reason',
    paper: 'philosophy',
    year: 12,
    title: 'Arguments based on reason',
    summary: 'The ontological argument from Anselm, with the criticisms of Gaunilo and Kant.',
    thinkers: ['anselm', 'gaunilo', 'kant'],
    alsoNamed: ['Peter van Inwagen', 'Alvin Plantinga'],
    debates: [
      'Whether a posteriori or a priori arguments are more persuasive',
      'Whether existence can be treated as a predicate',
      'Whether the ontological argument justifies belief',
      'Whether the argument contains logical fallacies that cannot be overcome',
    ],
  },
  {
    id: 'religious-experience',
    paper: 'philosophy',
    year: 12,
    title: 'Religious experience',
    summary: 'Mystical and conversion experiences, William James’ conclusions, and whether such experiences are union with a greater power, illusion or physiological effect.',
    thinkers: ['james', 'otto', 'teresa'],
    alsoNamed: ['St Paul (Acts 9)'],
    debates: [
      'Whether personal testimony is enough to support the validity of religious experience',
      'Whether corporate religious experiences are more reliable than individual ones',
      'Whether religious experience provides a basis for belief in God',
    ],
  },
  {
    id: 'problem-of-evil',
    paper: 'philosophy',
    year: 12,
    title: 'The problem of evil',
    summary: 'The logical and evidential problems of evil; Augustine’s theodicy and Hick’s reworking of the Irenaean theodicy.',
    thinkers: ['augustine', 'hick', 'epicurus'],
    debates: [
      'Whether Augustine’s account of moral and natural evil spares God from blame',
      'Whether a vale of soul-making justifies the existence and extent of evil',
      'Whether the logical or the evidential problem poses the greater challenge',
      'Whether monotheism can be defended in the face of evil',
    ],
  },
  {
    id: 'nature-of-god',
    paper: 'philosophy',
    year: 13,
    title: 'The nature of God',
    summary: 'Omnipotence, omniscience, benevolence and eternity, with Boethius, Anselm and Swinburne on divine foreknowledge and human free will.',
    thinkers: ['boethius', 'anselm', 'swinburne'],
    debates: [
      'Whether it is possible, or necessary, to resolve the apparent conflicts between the divine attributes',
      'Whether Boethius, Anselm or Swinburne best explains the relationship between God and time',
      'Whether any of them resolves the problems of divine knowledge, justice, eternity and human free will',
      'Whether the attributes are limited by logical possibility or by divine self-limitation',
    ],
  },
  {
    id: 'religious-language-1',
    paper: 'philosophy',
    year: 13,
    title: 'Religious language: negative, analogical or symbolic',
    summary: 'The apophatic way (via negativa), the cataphatic way, Aquinas’ analogy of attribution and proportion, and Tillich’s symbols.',
    thinkers: ['aquinas', 'tillich'],
    alsoNamed: ['Pseudo-Dionysius', 'Maimonides'],
    debates: [
      'Which approach to religious language is most useful',
      'Whether the apophatic way enables effective understanding',
      'Whether Aquinas’ analogy supports meaningful talk about God',
      'Whether religious discourse is comprehensible if religious language is symbolic',
    ],
  },
  {
    id: 'religious-language-2',
    paper: 'philosophy',
    year: 13,
    title: 'Religious language: twentieth-century perspectives',
    summary: 'Ayer’s verification principle, Wittgenstein’s language games, and the falsification symposium of Flew, Hare and Mitchell.',
    thinkers: ['ayer', 'wittgenstein', 'flew', 'hare', 'mitchell'],
    debates: [
      'Whether any version of the verification principle renders religious language meaningless',
      'Whether any participant in the falsification symposium gave a convincing account of religious language',
      'Whether a cognitive approach (Aquinas’ analogy) or a non-cognitive one (Wittgenstein’s language games) makes better sense of religious language',
    ],
  },

  /* --------------------------------- Religion and ethics --------------------------------- */
  {
    id: 'natural-law',
    paper: 'ethics',
    year: 12,
    title: 'Natural law',
    summary: 'Aquinas’ natural law: telos, the four tiers of law, the primary and secondary precepts, and the doctrine of double effect.',
    thinkers: ['aquinas', 'aristotle'],
    debates: [
      'Whether natural law provides a helpful method of moral decision-making',
      'Whether something can be judged good or bad by whether it achieves its telos',
      'Whether the universe is designed with a telos, or human nature is oriented towards the good',
      'Whether the doctrine of double effect can justify an action, such as killing in self-defence',
    ],
  },
  {
    id: 'situation-ethics',
    paper: 'ethics',
    year: 12,
    title: 'Situation ethics',
    summary: 'Fletcher’s situation ethics: agape, the six propositions and the four working principles (pragmatism, relativism, positivism, personalism).',
    thinkers: ['fletcher'],
    debates: [
      'Whether situation ethics provides a helpful method of moral decision-making',
      'Whether right and wrong can be judged by how far agape is best served in each situation',
      'Whether Fletcher’s agape is really religious, or just wanting the best for the person involved',
      'Whether rejecting absolute rules makes moral decisions entirely individualistic and subjective',
    ],
  },
  {
    id: 'kantian-ethics',
    paper: 'ethics',
    year: 12,
    title: 'Kantian ethics',
    summary: 'Duty, the hypothetical and categorical imperatives, the three formulations, and the postulates of freedom, immortality and God.',
    thinkers: ['kant'],
    alsoNamed: ['Onora O’Neill'],
    debates: [
      'Whether Kantian ethics provides a helpful method of moral decision-making',
      'Whether right and wrong can be judged by how far duty is best served',
      'Whether Kantian ethics is too abstract to apply to practical moral decisions',
      'Whether Kant relies so much on reason that he unduly rejects sympathy, empathy and love',
    ],
  },
  {
    id: 'utilitarianism',
    paper: 'ethics',
    year: 12,
    title: 'Utilitarianism',
    summary: 'Bentham’s act utilitarianism and the hedonic calculus; Mill’s higher and lower pleasures and rule utilitarianism.',
    thinkers: ['bentham', 'mill', 'singer'],
    debates: [
      'Whether utilitarianism provides a helpful method of moral decision-making',
      'Whether right and wrong can be judged by how far utility is best served',
      'Whether it is possible to measure good or pleasure and then reach a moral decision',
    ],
  },
  {
    id: 'euthanasia',
    paper: 'ethics',
    year: 12,
    title: 'Euthanasia',
    summary: 'Voluntary and non-voluntary euthanasia, sanctity and quality of life, and autonomy, applying natural law and situation ethics.',
    thinkers: ['aquinas', 'fletcher', 'singer'],
    debates: [
      'How natural law and situation ethics apply to euthanasia',
      'Whether the religious idea of sanctity of life has any meaning in 21st-century medical ethics',
      'Whether a person should or can have complete autonomy over their own life',
      'Whether there is a moral difference between ending a life by intervention and by non-intervention',
    ],
  },
  {
    id: 'business-ethics',
    paper: 'ethics',
    year: 12,
    title: 'Business ethics',
    summary: 'Corporate social responsibility, whistle-blowing, “good ethics is good business” and globalisation, applying Kantian ethics and utilitarianism.',
    thinkers: ['friedman', 'kant', 'bentham', 'mill', 'smith'],
    debates: [
      'How Kantian ethics and utilitarianism apply to business ethics',
      'Whether corporate social responsibility is just “hypocritical window-dressing” for profit',
      'Whether human beings can flourish under capitalism and consumerism',
      'Whether globalisation encourages or discourages good ethics as the foundation of good business',
    ],
  },
  {
    id: 'meta-ethics',
    paper: 'ethics',
    year: 13,
    title: 'Meta-ethical theories',
    summary: 'Naturalism, intuitionism (Moore, Prichard) and emotivism (Ayer): what we mean by “good”.',
    thinkers: ['moore', 'ayer', 'hume', 'bentham'],
    alsoNamed: ['H. A. Prichard', 'W. D. Ross'],
    debates: [
      'Whether what is meant by “good” is the defining question in ethics',
      'Whether ethical terms describe objective facts, reflect only the speaker’s mind, or are meaningless',
      'Whether, by common sense, people just know within themselves what is right and wrong',
    ],
  },
  {
    id: 'conscience',
    paper: 'ethics',
    year: 13,
    title: 'Conscience',
    summary: 'Aquinas’ theological account (synderesis and conscientia, reason) compared with Freud’s psychological one (id, ego, super-ego).',
    thinkers: ['aquinas', 'freud'],
    debates: [
      'Aquinas compared with Freud on guilt, on God’s presence in conscience or the super-ego, and on moral decision-making',
      'Whether conscience is linked to, or separate from, reason and the unconscious mind',
      'Whether conscience exists at all, or is an umbrella term for culture, environment, genes and education',
    ],
  },
  {
    id: 'sexual-ethics',
    paper: 'ethics',
    year: 13,
    title: 'Sexual ethics',
    summary: 'Premarital and extramarital sex and homosexuality: religious teaching, secularism, and the four normative theories applied.',
    thinkers: ['aquinas', 'fletcher', 'kant', 'mill'],
    debates: [
      'Whether religious beliefs about sex and relationships still have a role in sexual ethics',
      'Whether sexual choices should be entirely private, or subject to social norms and law',
      'Whether normative theories are useful in what they say about sexual ethics',
    ],
  },

  /* ----------------------------- Developments in Christian thought ----------------------------- */
  {
    id: 'augustine-human-nature',
    paper: 'christianity',
    year: 12,
    title: 'Augustine’s teaching on human nature',
    summary: 'Human relationships before and after the Fall, original sin, concupiscence, and the need for grace.',
    thinkers: ['augustine'],
    debates: [
      'Whether Augustine’s teaching on a historical Fall and Original Sin is wrong',
      'Whether Augustine is right that sin means humans can never be morally good',
      'Whether Augustine’s view of human nature is pessimistic or optimistic',
      'Whether there is a distinctive human nature',
    ],
  },
  {
    id: 'death-afterlife',
    paper: 'christianity',
    year: 12,
    title: 'Death and the afterlife',
    summary: 'Christian teaching on heaven, hell, purgatory, election and the parable of the sheep and the goats.',
    thinkers: ['augustine', 'aquinas'],
    alsoNamed: ['John Calvin'],
    debates: [
      'Whether God’s judgement happens immediately after death or at the end of time',
      'Whether heaven and hell are eternal',
      'Whether heaven is the transformation and perfection of the whole of creation',
      'Whether purgatory is a state everyone goes through',
    ],
  },
  {
    id: 'knowledge-of-god',
    paper: 'christianity',
    year: 12,
    title: 'Knowledge of God’s existence',
    summary: 'Natural knowledge (an innate sense of the divine, the order of creation) and revealed knowledge (faith, grace, Jesus Christ).',
    thinkers: ['aquinas'],
    alsoNamed: ['John Calvin', 'Karl Barth'],
    debates: [
      'Whether God can be known through reason alone',
      'Whether faith is sufficient reason for belief in God’s existence',
      'Whether the Fall has completely removed natural human knowledge of God',
      'Whether natural knowledge of God is the same as revealed knowledge',
      'Whether believing God exists is enough to put one’s trust in him',
    ],
  },
  {
    id: 'person-of-jesus',
    paper: 'christianity',
    year: 12,
    title: 'The person of Jesus Christ',
    summary: 'Jesus as Son of God, teacher of wisdom and liberator.',
    thinkers: [],
    debates: [
      'Whether Jesus was only a teacher of wisdom',
      'Whether Jesus was more than a political liberator',
      'Whether Jesus’ relationship with God was very special or truly unique',
      'Whether Jesus thought he was divine',
    ],
  },
  {
    id: 'christian-moral-principles',
    paper: 'christianity',
    year: 12,
    title: 'Christian moral principles',
    summary: 'Sources of Christian ethics: the Bible alone, the Bible with Church and reason, and love as the only principle.',
    thinkers: ['fletcher'],
    debates: [
      'Whether Christian ethics are distinctive',
      'Whether Christian ethics are personal or communal',
      'Whether the principle of love is sufficient to live a good life',
      'Whether the Bible is a comprehensive moral guide',
    ],
  },
  {
    id: 'christian-moral-action',
    paper: 'christianity',
    year: 12,
    title: 'Christian moral action',
    summary: 'Dietrich Bonhoeffer on duty to God and the state, the Church as community, discipleship and the cost of grace.',
    thinkers: ['bonhoeffer'],
    debates: [
      'Whether Christians should practise civil disobedience',
      'Whether it is always possible to know God’s will',
      'Whether Bonhoeffer puts too much emphasis on suffering',
      'Whether Bonhoeffer’s theology has relevance today',
    ],
  },
  {
    id: 'pluralism-theology',
    paper: 'christianity',
    year: 13,
    title: 'Religious pluralism and theology',
    summary: 'Exclusivism, inclusivism (Rahner’s anonymous Christians) and pluralism (Hick).',
    thinkers: ['hick', 'rahner'],
    debates: [
      'Whether, if Christ is the “truth”, there can be any other means of salvation',
      'Whether a loving God would ultimately deny anyone salvation',
      'Whether all good people will be saved',
      'Whether theological pluralism undermines central Christian beliefs',
    ],
  },
  {
    id: 'pluralism-society',
    paper: 'christianity',
    year: 13,
    title: 'Religious pluralism and society',
    summary: 'Christian responses to living in a multi-faith society: interfaith dialogue and mission.',
    thinkers: ['hick', 'rahner'],
    debates: [
      'Whether inter-faith dialogue has practically helped social cohesion',
      'Whether Christian communities should seek to convert people of other faiths',
      'Whether scriptural reasoning relativises religious beliefs',
      'Whether Christians should have a mission to those of no faith',
    ],
  },
  {
    id: 'gender-society',
    paper: 'christianity',
    year: 13,
    title: 'Gender and society',
    summary: 'Christian responses to changing views of gender, motherhood and family.',
    thinkers: ['beauvoir'],
    alsoNamed: ['Mulieris Dignitatem (John Paul II)'],
    debates: [
      'Whether official Christian teaching should resist current secular views of gender',
      'Whether secular views of gender equality have undermined Christian gender roles',
      'Whether motherhood is liberating or restricting',
      'Whether the idea of family is entirely culturally determined',
    ],
  },
  {
    id: 'gender-theology',
    paper: 'christianity',
    year: 13,
    title: 'Gender and theology',
    summary: 'Feminist theology: Rosemary Radford Ruether and Mary Daly on God-language and the Church.',
    thinkers: ['ruether'],
    alsoNamed: ['Mary Daly'],
    debates: [
      'Ruether and Daly compared: patriarchy in the Church, and whether Christianity should be changed or abandoned',
      'Whether Christianity is essentially sexist',
      'Whether a male saviour can save women',
      'Whether only women can develop a genuine spirituality',
      'Whether the Christian God can be presented in female terms',
    ],
  },
  {
    id: 'secularism',
    paper: 'christianity',
    year: 13,
    title: 'The challenge of secularism',
    summary: 'Freud and Dawkins on religion as illusion or harmful, and whether Christianity should play a public role.',
    thinkers: ['freud', 'dawkins'],
    debates: [
      'Whether spiritual values are just human values',
      'Whether there is evidence that Christianity causes personal and social problems',
      'Whether secularism is an opportunity for Christianity to develop new ways of thinking and acting',
      'Whether Christianity is, or should be, a significant contributor to society’s culture and values',
    ],
  },
  {
    id: 'liberation-theology',
    paper: 'christianity',
    year: 13,
    title: 'Liberation theology and Marx',
    summary: 'Marx on alienation and exploitation; liberation theology’s preferential option for the poor.',
    thinkers: ['marx'],
    alsoNamed: ['Gustavo Gutiérrez', 'Leonardo Boff'],
    debates: [
      'Whether Christian theology should engage with atheist secular ideologies',
      'Whether Christianity tackles social issues more effectively than Marxism',
      'Whether liberation theology has engaged with Marxism fully enough',
      'Whether it is right for Christians to prioritise one group over another',
    ],
  },
]

export function topicsFor(paper: PaperId, year?: 12 | 13) {
  return TOPICS.filter((t) => t.paper === paper && (year === undefined || t.year === year))
}

export function topicsForThinker(id: string) {
  return TOPICS.filter((t) => t.thinkers.includes(id))
}
