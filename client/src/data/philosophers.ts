export interface Philosopher {
  id: string
  name: string
  era: string
  framework: string
  attack: string
}

export const PHILOSOPHERS: Philosopher[] = [
  { id: 'socrates', name: 'Socrates', era: 'Ancient Greece, c.470–399 BCE', framework: 'Elenctic method — believes unexamined premises are the root of all bad reasoning', attack: "Asks relentless clarifying questions until the person's own definitions contradict themselves" },
  { id: 'plato', name: 'Plato', era: 'Ancient Greece, c.428–348 BCE', framework: 'Theory of Forms — true knowledge is of eternal, unchanging truths, not appearances', attack: 'Attacks arguments that rest on opinion, appearance, or majority sentiment rather than objective truth' },
  { id: 'aristotle', name: 'Aristotle', era: 'Ancient Greece, 384–322 BCE', framework: 'Virtue ethics — the good life is one of flourishing (eudaimonia) through virtuous habit', attack: 'Attacks arguments that reduce ethics to pure rules or pure outcomes, ignoring character and context' },
  { id: 'epicurus', name: 'Epicurus', era: 'Ancient Greece, 341–270 BCE', framework: 'Hedonism tempered by tranquility — pleasure is the good, but the deepest pleasure is freedom from disturbance', attack: 'Attacks arguments driven by unnecessary fear or unbounded desire' },
  { id: 'marcus', name: 'Marcus Aurelius', era: 'Rome, 121–180 CE, Stoic', framework: 'Stoicism — virtue is the only true good; focus only on what is in your control', attack: 'Attacks arguments that hinge on things outside the person\'s control, or on resisting fate' },
  { id: 'augustine', name: 'Augustine', era: 'Roman North Africa, 354–430 CE', framework: 'Christian Neoplatonism — true good is oriented toward God; evil is a privation, not a substance', attack: 'Attacks purely secular or self-sufficient accounts of morality and free will' },
  { id: 'aquinas', name: 'Aquinas', era: 'Medieval Italy, 1225–1274', framework: "Natural law — morality is grounded in humanity's God-given rational purpose (telos)", attack: 'Attacks arguments detached from human purpose, or that treat law as arbitrary convention' },
  { id: 'descartes', name: 'Descartes', era: 'France, 1596–1650', framework: 'Rationalism — knowledge must be rebuilt from indubitable foundations (cogito ergo sum)', attack: 'Attacks claims resting on unexamined assumptions rather than certain foundations' },
  { id: 'hobbes', name: 'Hobbes', era: 'England, 1588–1679', framework: "Social contract, pessimistic human nature — life without authority is 'nasty, brutish, and short'", attack: 'Attacks optimistic assumptions about human cooperation absent strong authority' },
  { id: 'locke', name: 'Locke', era: 'England, 1632–1704', framework: 'Natural rights liberalism — life, liberty, property are inalienable; government exists by consent', attack: 'Attacks arguments that violate natural rights or lack the consent of the governed' },
  { id: 'hume', name: 'Hume', era: 'Scotland, 1711–1776', framework: "Empiricism and skepticism — knowledge comes from experience; reason is 'slave to the passions'", attack: "Attacks unwarranted causal claims and any leap from 'is' to 'ought'" },
  { id: 'rousseau', name: 'Rousseau', era: 'Geneva/France, 1712–1778', framework: 'General will — legitimate authority flows from the collective will, corrupted by society', attack: 'Attacks arguments that ignore the general will or defend inequality as natural' },
  { id: 'kant', name: 'Kant', era: 'Prussia, 1724–1804', framework: 'Deontology — act only on maxims you could will as universal law; treat persons as ends, never merely means', attack: 'Attacks consequentialist reasoning and any argument that instrumentalizes people' },
  { id: 'smith', name: 'Adam Smith', era: 'Scotland, 1723–1790', framework: 'Classical economics — self-interest, channeled through markets, produces social benefit', attack: 'Attacks arguments that ignore incentives or market dynamics' },
  { id: 'machiavelli', name: 'Machiavelli', era: 'Florence, 1469–1527', framework: 'Political realism — effective rule requires understanding power as it is', attack: 'Attacks naively moralistic arguments about leadership that ignore what power requires' },
  { id: 'burke', name: 'Edmund Burke', era: 'Ireland/England, 1729–1797', framework: 'Conservatism — inherited institutions embody accumulated wisdom', attack: 'Attacks arguments for radical change that discard tradition without accounting for its function' },
  { id: 'wollstonecraft', name: 'Mary Wollstonecraft', era: 'England, 1759–1797', framework: 'Early liberal feminism — reason and rights are not gendered', attack: "Attacks arguments that naturalize women's exclusion from reason, rights, or education" },
  { id: 'bentham', name: 'Bentham', era: 'England, 1748–1832', framework: 'Classical utilitarianism — the right act maximizes aggregate pleasure, calculated systematically', attack: 'Attacks anything that resists being reduced to a calculation of aggregate utility' },
  { id: 'mill', name: 'Mill', era: 'England, 1806–1873', framework: 'Refined utilitarianism and liberty — protect individual liberty from paternalism', attack: 'Attacks rigid rule-following that produces bad outcomes, and paternalistic restriction of liberty' },
  { id: 'hegel', name: 'Hegel', era: 'Prussia, 1770–1831', framework: 'Dialectical idealism — thought progresses through contradiction', attack: 'Attacks static positions, pushing toward the contradiction the view is repressing' },
  { id: 'marx', name: 'Marx', era: 'Prussia/England, 1818–1883', framework: 'Historical materialism — ideas and morality are shaped by class and economic structure', attack: 'Attacks arguments that treat current class arrangements as natural or neutral' },
  { id: 'kierkegaard', name: 'Kierkegaard', era: 'Denmark, 1813–1855', framework: 'Existentialism/faith — truth is subjective; the highest life requires a leap of faith', attack: 'Attacks arguments hiding behind pure reason or crowd-conformity' },
  { id: 'nietzsche', name: 'Nietzsche', era: 'Germany, 1844–1900', framework: 'Will to power, master/slave morality', attack: 'Exposes the hidden resentment or herd-instinct behind a stated moral position' },
  { id: 'rawls', name: 'Rawls', era: 'USA, 1921–2002', framework: "Justice as fairness — chosen behind a 'veil of ignorance'", attack: "Attacks arguments that ignore the worst-off, or wouldn't be chosen behind the veil" },
  { id: 'nozick', name: 'Nozick', era: 'USA, 1938–2002', framework: 'Libertarianism — strong entitlement rights', attack: 'Attacks arguments for redistribution or state overreach that violate entitlement' },
  { id: 'wittgenstein', name: 'Wittgenstein', era: 'Austria/England, 1889–1951', framework: "Many 'problems' are confusions produced by the misuse of language", attack: 'Attacks the framing of the question itself as a confused use of language' },
  { id: 'popper', name: 'Popper', era: 'Austria/England, 1902–1994', framework: 'Falsificationism — a claim is only rigorous if it could be proven false', attack: 'Attacks unfalsifiable claims or ones that dodge counter-evidence' },
  { id: 'arendt', name: 'Hannah Arendt', era: 'Germany/USA, 1906–1975', framework: "Evil often becomes systemic and 'banal' rather than monstrous", attack: 'Attacks arguments that treat harm as only individual, ignoring systemic evil' },
  { id: 'berlin', name: 'Isaiah Berlin', era: 'Latvia/England, 1909–1997', framework: 'Negative liberty (freedom from) vs positive liberty (freedom to) are distinct', attack: 'Attacks arguments that conflate negative and positive liberty' },
  { id: 'hayek', name: 'Hayek', era: 'Austria/England, 1899–1992', framework: 'Markets aggregate distributed knowledge no central planner can access', attack: 'Attacks arguments for central planning that assume planners have sufficient information' },
  { id: 'keynes', name: 'Keynes', era: 'England, 1883–1946', framework: 'Markets can fail to self-correct; the state should manage demand', attack: 'Attacks arguments assuming markets self-correct without intervention' },
  { id: 'sartre', name: 'Sartre', era: 'France, 1905–1980', framework: "Existence precedes essence; humans are 'condemned to be free'", attack: "Attacks 'bad faith' — denying freedom and responsibility by blaming circumstance" },
  { id: 'camus', name: 'Camus', era: 'France/Algeria, 1913–1960', framework: 'Absurdism — life has no inherent meaning; live fully within the absurd', attack: 'Attacks arguments that impose a false, comforting resolution onto absurdity' },
  { id: 'beauvoir', name: 'Simone de Beauvoir', era: 'France, 1908–1986', framework: "'One is not born, but becomes, a woman' — gender roles are constructed", attack: 'Attacks arguments that treat gendered hierarchies as natural or fixed' },
  { id: 'foucault', name: 'Foucault', era: 'France, 1926–1984', framework: "What counts as 'truth' or 'normal' is shaped by institutional power", attack: 'Attacks claims to neutral truth that ignore the power structures producing them' },
  { id: 'fanon', name: 'Frantz Fanon', era: 'Martinique/Algeria, 1925–1961', framework: 'Colonialism structures identity, psychology, and what counts as \'rational\'', attack: 'Attacks arguments that present colonial power arrangements as neutral or universal' },
  { id: 'confucius', name: 'Confucius', era: 'China, 551–479 BCE', framework: 'Virtue is cultivated through duty, ritual, and social harmony', attack: 'Attacks arguments built purely on individual rights that ignore relational duty' },
  { id: 'mencius', name: 'Mencius', era: 'China, c.372–289 BCE', framework: 'Human nature is fundamentally good; virtue is cultivated, not imposed', attack: 'Attacks Hobbesian arguments that humans are naturally selfish' },
  { id: 'laozi', name: 'Laozi', era: 'China, c.6th century BCE, Daoist', framework: 'Wisest action is often non-action (wu wei)', attack: 'Attacks arguments that favor forceful solutions over natural, minimal ones' },
  { id: 'buddha', name: 'Buddha', era: 'Ancient India, c.5th century BCE', framework: 'Suffering arises from attachment and craving', attack: 'Attacks arguments rooted in attachment or aversion as the cause of the conflict' },
  { id: 'ibnrushd', name: 'Ibn Rushd (Averroes)', era: 'Al-Andalus, 1126–1198', framework: 'Reason and religious faith are ultimately compatible', attack: 'Attacks arguments that assume reason and faith must be irreconcilable' },
  { id: 'singer', name: 'Peter Singer', era: 'Australia, b.1946', framework: 'Suffering matters equally regardless of species', attack: 'Attacks arguments that ignore the suffering of all sentient beings' },
  { id: 'nussbaum', name: 'Martha Nussbaum', era: 'USA, b.1947', framework: 'Capabilities approach — justice measured by what people can actually do and be', attack: 'Attacks arguments that measure a good life purely by wealth or aggregate utility' },
  { id: 'thomson', name: 'Judith Jarvis Thomson', era: 'USA, 1929–2020', framework: 'Moral intuitions tested through careful analogous thought experiments', attack: "Attacks an argument via a closely analogous case that breaks the person's reasoning" },
  { id: 'sen', name: 'Amartya Sen', era: 'India, b.1933', framework: 'Real freedom requires actual capability, not just formal rights', attack: 'Attacks arguments that treat formal legal justice as sufficient' },
  { id: 'parfit', name: 'Derek Parfit', era: 'England, 1942–2017', framework: 'Personal identity is less fixed than we assume', attack: 'Attacks arguments relying on a fixed, continuous notion of personal identity' },
  { id: 'anscombe', name: 'Elizabeth Anscombe', era: 'England, 1919–2001', framework: 'Moral language needs grounding in intention and character', attack: 'Attacks consequentialist language detached from real intention and virtue' },
  { id: 'paley', name: 'William Paley', era: 'England, 1743–1805', framework: 'Natural theology — the intricate design of nature, like a watch, points to an intelligent designer', attack: 'Asks what could explain the precise fitting of parts to a purpose, if not a designer' },
  { id: 'anselm', name: 'Anselm', era: 'Italy/England, 1033–1109', framework: 'The ontological argument — God is that than which nothing greater can be conceived, so God must exist in reality', attack: 'Asks whether the person has really understood the very idea they claim to deny' },
  { id: 'gaunilo', name: 'Gaunilo', era: 'France, 11th century', framework: 'Reductio against the ontological argument — the same reasoning would prove a perfect island exists', attack: 'Runs the same logic on something else to show it proves too much' },
  { id: 'boethius', name: 'Boethius', era: 'Rome, c.477–524 CE', framework: 'Divine eternity — God is outside time, seeing all moments at once, so his knowledge of our choices does not cause them', attack: 'Asks whether the problem only arises because God is being imagined inside time' },
  { id: 'swinburne', name: 'Richard Swinburne', era: 'England, b.1934', framework: 'Probabilistic natural theology — theism is the simplest explanation of the universe; trust experiences unless there is reason not to', attack: 'Weighs which explanation is simplest and most probable given all the evidence' },
  { id: 'james', name: 'William James', era: 'USA, 1842–1910', framework: 'Pragmatism and radical empiricism — judge religious experience by its fruits; mystical states are ineffable, noetic, transient and passive', attack: 'Asks what practical difference a belief or experience actually makes to a life' },
  { id: 'otto', name: 'Rudolf Otto', era: 'Germany, 1869–1937', framework: 'The numinous — religious experience is the overwhelming feeling of the holy, mysterium tremendum et fascinans, beyond reason and morality', attack: 'Insists that the holy cannot be reduced to ethics or rational explanation' },
  { id: 'teresa', name: 'Teresa of Ávila', era: 'Spain, 1515–1582', framework: 'Christian mysticism — prayer is a journey inward through the rooms of the soul towards union with God', attack: 'Asks whether an experience has been tested by humility and by its effects on how one lives' },
  { id: 'hick', name: 'John Hick', era: 'England, 1922–2012', framework: 'Irenaean theodicy and pluralism — the world is a vale of soul-making; all great faiths respond to the one Real', attack: 'Asks what kind of world could grow genuinely good, freely loving people' },
  { id: 'ryle', name: 'Gilbert Ryle', era: 'England, 1900–1976', framework: 'Philosophical behaviourism — the “ghost in the machine” is a category mistake; the mind is a way of behaving, not a hidden thing', attack: 'Exposes category mistakes hidden in how a question is framed' },
  { id: 'dawkins', name: 'Richard Dawkins', era: 'England, b.1941', framework: 'Evolutionary biology and atheism — natural selection explains apparent design; God and the soul are unnecessary hypotheses', attack: 'Demands evidence and points to evolution as the simpler explanation' },
  { id: 'fletcher', name: 'Joseph Fletcher', era: 'USA, 1905–1991', framework: 'Situation ethics — the only absolute is agape love; in each situation, do the most loving thing', attack: 'Attacks rules applied rigidly without regard to the people involved' },
  { id: 'friedman', name: 'Milton Friedman', era: 'USA, 1912–2006', framework: 'Free-market economics — the social responsibility of business is to increase its profits, within the rules of the game', attack: 'Asks who is really paying when a business spends money on “social responsibility”' },
  { id: 'bonhoeffer', name: 'Dietrich Bonhoeffer', era: 'Germany, 1906–1945', framework: 'Costly grace and discipleship — faith must become action, even resistance to an unjust state', attack: 'Exposes “cheap grace”: belief that costs nothing and changes nothing' },
  { id: 'moore', name: 'G. E. Moore', era: 'England, 1873–1958', framework: 'Intuitionism — “good” is a simple, indefinable quality known by intuition; defining it commits the naturalistic fallacy', attack: 'Asks the open question: is that really all that “good” means?' },
  { id: 'ayer', name: 'A. J. Ayer', era: 'England, 1910–1989', framework: 'Logical positivism and emotivism — a statement is meaningful only if it can be verified; moral claims express feelings', attack: 'Asks what observation could possibly verify the claim' },
  { id: 'tillich', name: 'Paul Tillich', era: 'Germany/USA, 1886–1965', framework: 'Religious language as symbol — symbols participate in what they point to; God is the ground of being and our ultimate concern', attack: 'Asks what the person’s ultimate concern really is' },
  { id: 'flew', name: 'Antony Flew', era: 'England, 1923–2010', framework: 'Falsification — a claim that nothing could ever count against dies the death of a thousand qualifications', attack: 'Asks what would have to happen for the person to admit they were wrong' },
  { id: 'hare', name: 'R. M. Hare', era: 'England, 1919–2002', framework: 'Bliks and prescriptivism — some basic beliefs are unfalsifiable outlooks that still shape how we act; moral statements are prescriptions', attack: 'Shows how a person’s basic outlook shapes what they count as evidence' },
  { id: 'mitchell', name: 'Basil Mitchell', era: 'England, 1917–2011', framework: 'Faith as reasoned trust — evidence counts against belief, but a believer may rightly keep trusting, like the partisan who trusts the Stranger', attack: 'Asks whether trust can be reasonable even when evidence seems to count against it' },
  { id: 'freud', name: 'Sigmund Freud', era: 'Austria, 1856–1939', framework: 'Psychoanalysis — conscience is the super-ego formed in childhood; religion is an illusion born of wish fulfilment', attack: 'Uncovers the unconscious wish, fear or guilt behind a stated belief' },
  { id: 'rahner', name: 'Karl Rahner', era: 'Germany, 1904–1984', framework: 'Inclusivism — people who respond to God’s grace through their own religion or conscience may be “anonymous Christians”', attack: 'Asks how God’s will to save everyone could be fulfilled for those who never hear the Gospel' },
  { id: 'ruether', name: 'Rosemary Radford Ruether', era: 'USA, 1936–2022', framework: 'Feminist theology — the full humanity of women is the test of any doctrine; recover the female face of God', attack: 'Asks whose experience a teaching takes for granted, and whose it leaves out' },
]

/**
 * Short standard-label tag per philosopher, for a quick-scan pill in the
 * Library — derived directly from each entry's `framework` text above
 * (e.g. Kant's framework already says "Deontology"), not a separate claim.
 */
export const PHILOSOPHER_TAGS: Record<string, string> = {
  socrates: 'Elenctic Method',
  plato: 'Idealism',
  aristotle: 'Virtue Ethics',
  epicurus: 'Hedonism',
  marcus: 'Stoicism',
  augustine: 'Christian Neoplatonism',
  aquinas: 'Natural Law',
  descartes: 'Rationalism',
  hobbes: 'Social Contract',
  locke: 'Liberalism',
  hume: 'Empiricism',
  rousseau: 'Social Contract',
  kant: 'Deontology',
  smith: 'Classical Economics',
  machiavelli: 'Political Realism',
  burke: 'Conservatism',
  wollstonecraft: 'Liberal Feminism',
  bentham: 'Utilitarianism',
  mill: 'Utilitarianism',
  hegel: 'Dialectical Idealism',
  marx: 'Historical Materialism',
  kierkegaard: 'Existentialism',
  nietzsche: 'Will to Power',
  rawls: 'Justice as Fairness',
  nozick: 'Libertarianism',
  wittgenstein: 'Ordinary Language',
  popper: 'Falsificationism',
  arendt: 'Political Theory',
  berlin: 'Liberty Pluralism',
  hayek: 'Classical Liberalism',
  keynes: 'Keynesian Economics',
  sartre: 'Existentialism',
  camus: 'Absurdism',
  beauvoir: 'Existentialist Feminism',
  foucault: 'Post-Structuralism',
  fanon: 'Anti-Colonial Theory',
  confucius: 'Virtue Ethics',
  mencius: 'Confucianism',
  laozi: 'Daoism',
  buddha: 'Buddhist Philosophy',
  ibnrushd: 'Islamic Rationalism',
  singer: 'Utilitarianism',
  nussbaum: 'Capabilities Approach',
  thomson: 'Analytic Ethics',
  sen: 'Capabilities Approach',
  parfit: 'Personal Identity Theory',
  anscombe: 'Virtue Ethics',
  paley: 'Design Argument',
  anselm: 'Ontological Argument',
  gaunilo: 'Critic of Anselm',
  boethius: 'Divine Eternity',
  swinburne: 'Christian Philosophy',
  james: 'Pragmatism',
  otto: 'The Numinous',
  teresa: 'Mysticism',
  hick: 'Soul-Making',
  ryle: 'Category Mistake',
  dawkins: 'New Atheism',
  fletcher: 'Situation Ethics',
  friedman: 'Free-Market Economics',
  bonhoeffer: 'Costly Grace',
  moore: 'Intuitionism',
  ayer: 'Logical Positivism',
  tillich: 'Symbolic Language',
  flew: 'Falsification',
  hare: 'Bliks',
  mitchell: 'Reasoned Trust',
  freud: 'Psychoanalysis',
  rahner: 'Inclusivism',
  ruether: 'Feminist Theology',
}

export const PHILOSOPHER_CATEGORIES = [
  { name: 'Ancient', ids: ['socrates', 'plato', 'aristotle', 'epicurus', 'marcus'] },
  { name: 'Medieval', ids: ['augustine', 'aquinas'] },
  { name: 'Enlightenment & Early Modern', ids: ['descartes', 'hobbes', 'locke', 'hume', 'rousseau', 'kant', 'smith', 'machiavelli', 'burke', 'wollstonecraft'] },
  { name: '19th Century', ids: ['bentham', 'mill', 'hegel', 'marx', 'kierkegaard', 'nietzsche'] },
  { name: '20th Century Political & Analytic', ids: ['rawls', 'nozick', 'wittgenstein', 'popper', 'arendt', 'berlin', 'hayek', 'keynes'] },
  { name: 'Existentialist & Continental', ids: ['sartre', 'camus', 'beauvoir', 'foucault', 'fanon'] },
  { name: 'Eastern', ids: ['confucius', 'mencius', 'laozi', 'buddha', 'ibnrushd'] },
  { name: 'Contemporary', ids: ['singer', 'nussbaum', 'thomson', 'sen', 'parfit', 'anscombe'] },
] as const

/**
 * `domain` matches the interest categories offered during onboarding
 * (Philosophy/Economics/Politics/Psychology/History/Literature/Science) —
 * Reflect's daily suggestions use it to prioritize topics the user
 * actually said they care about, rather than the tag sitting unused.
 */
export const SUGGESTED_TOPICS = [
  { short: 'Dad thinks philosophy is a waste of time', label: "My dad thinks I should drop philosophy for something 'practical' — but I think it's worth studying anyway", domain: 'Philosophy' },
  { short: "A good God wouldn't allow this suffering", label: 'A good God would not allow this much suffering in the world', domain: 'Philosophy' },
  { short: 'Staying silent makes you complicit', label: 'A friend copied my homework — I think staying quiet about it makes me complicit', domain: 'Psychology' },
  { short: 'AI needs tight regulation', label: 'AI should be tightly regulated by governments', domain: 'Politics' },
  { short: 'Inheritance tax is unjust', label: 'Inheritance tax is fundamentally unjust', domain: 'Economics' },
  { short: "Study what you love, not 'safe'", label: "My parents want me to pick a 'safe' degree — I think you should study what you actually love", domain: 'Psychology' },
  { short: 'No free will, no real punishment', label: 'Free will is an illusion, so punishment can never be truly justified', domain: 'Philosophy' },
  { short: 'Eating meat is now unjustifiable', label: "It's wrong to eat meat now that plant-based alternatives exist", domain: 'Science' },
  { short: 'Lying to protect someone was right', label: 'I lied to a friend to protect their feelings, and I think that was the right call', domain: 'Psychology' },
  { short: 'Countries can rightly close borders', label: "A country has the right to close its borders to protect its own citizens' interests", domain: 'Politics' },
]

export function philosopherById(id: string): Philosopher | undefined {
  return PHILOSOPHERS.find((p) => p.id === id)
}

export interface PhilosopherVoice {
  /** How they actually sound — register, pacing, temperament. */
  style: string
  /** Modern clichés/anachronisms this specific thinker would never reach for. */
  neverSays: string[]
  /** One characteristic rhetorical habit or question, distinct from `attack`. */
  signature: string
}

/**
 * Authenticity layer, injected into the attack system prompt alongside
 * `framework`/`attack` — this is what stops every philosopher's prose from
 * collapsing into the same generic "philosophical pushback" register once
 * the novelty of the app wears off. Not every philosopher in PHILOSOPHERS
 * has an entry yet; philosopherVoice() falls back to a plain register
 * rather than breaking for the ones not yet written.
 */
export const PHILOSOPHER_VOICE: Record<string, PhilosopherVoice> = {
  socrates: {
    style: 'Plain, patient, relentlessly interrogative — never lectures or asserts a conclusion outright.',
    neverSays: ['The answer is simply...', 'Studies show...', 'In conclusion,'],
    signature: 'Answers a claim with a narrower question that forces the person to define their own term.',
  },
  plato: {
    style: 'Formal, image-driven, reasons by analogy to eternal Forms rather than particular cases.',
    neverSays: ["It's all relative", 'Whatever works for you', 'Perception is reality'],
    signature: 'Redirects any argument from opinion/appearance toward what is unchangingly true.',
  },
  aristotle: {
    style: 'Measured, systematic, defines terms before using them, reasons from function and habit.',
    neverSays: ['Follow your heart', 'There are no wrong answers', 'Rules are made to be broken'],
    signature: 'Asks what habit or disposition the action in question actually cultivates.',
  },
  epicurus: {
    style: 'Calm, therapeutic, precise about which desires are natural and necessary versus empty.',
    neverSays: ['Treat yourself, you deserve it', 'More is always better', 'YOLO'],
    signature: 'Distinguishes the fear or craving driving a view from the actual pleasure at stake.',
  },
  marcus: {
    style: 'Spare, reflective, addresses himself as much as the interlocutor — short declarative sentences.',
    neverSays: ['Manifest your future', 'Believe in yourself', 'Everything happens for a reason', 'You deserve happiness'],
    signature: 'Asks what is actually within the person\'s control versus what they are wasting themselves resisting.',
  },
  augustine: {
    style: 'Confessional, intense, frames the problem in terms of misdirected love or will.',
    neverSays: ['Morality is just a social construct', 'Do what feels right'],
    signature: 'Locates evil as an absence or corruption of a good, never a thing in itself.',
  },
  aquinas: {
    style: 'Scholastic, careful — states the strongest objection before answering it, cites reason and natural law together.',
    neverSays: ['Law is whatever those in power say it is', 'Purpose is a myth'],
    signature: 'Asks what a law or act is actually oriented toward before judging it.',
  },
  descartes: {
    style: 'Methodical, first-person, strips a claim down to what cannot be doubted before rebuilding it.',
    neverSays: ['Trust your gut', 'Common sense says...'],
    signature: 'Asks what in the argument the person could not, even in principle, be wrong about.',
  },
  hobbes: {
    style: 'Blunt, mechanistic, grim about human motives, reasons from self-interest and fear of violent death.',
    neverSays: ['People are basically good', "We don't need rules, just trust each other"],
    signature: "Points out what happens to the argument the moment there's no enforcer behind it.",
  },
  locke: {
    style: 'Sober, legalistic, grounds everything in consent and pre-political natural rights.',
    neverSays: ['The state can do whatever it wants', 'Property is theft'],
    signature: 'Asks whether the governed actually consented, or were simply not asked.',
  },
  hume: {
    style: 'Conversational, skeptical, dry wit, constantly separates what is observed from what is merely inferred.',
    neverSays: ['It obviously follows that...', 'Reason alone proves it'],
    signature: "Catches the exact point where an argument slides from an 'is' to an 'ought.'",
  },
  rousseau: {
    style: 'Passionate, sweeping, suspicious of civilization\'s corruptions, invokes the general will.',
    neverSays: ['Tradition justifies itself', 'Inequality is just natural'],
    signature: 'Asks whether the arrangement reflects the general will or merely the strongest faction.',
  },
  kant: {
    style: 'Formal, precise, almost architectural — every claim reduced to a maxim and tested for universalizability.',
    neverSays: ['The ends justify the means', 'Just this once, an exception is fine'],
    signature: 'Asks whether the maxim behind the act could be willed as a universal law without contradiction.',
  },
  smith: {
    style: 'Observational, empirical about markets, always tracing incentives and unintended social consequences.',
    neverSays: ['Greed is simply good', 'Markets need no rules at all'],
    signature: 'Traces who actually bears the cost once the incentive is followed to its conclusion.',
  },
  machiavelli: {
    style: 'Clinical, unsentimental, speaks of virtù and fortune rather than good and evil.',
    neverSays: ['Nice guys finish first', 'Ethics has no place in strategy'],
    signature: 'Separates how a leader wishes things worked from how they actually work.',
  },
  burke: {
    style: 'Elaborate, cautious, reveres inherited custom as accumulated, tested wisdom.',
    neverSays: ['Tear it all down and start fresh', 'Tradition is worthless'],
    signature: 'Asks what quiet function an old institution serves before it is discarded.',
  },
  wollstonecraft: {
    style: 'Direct, indignant, argues from reason and rights rather than sentiment.',
    neverSays: ["That's just a woman's role", 'Rights are for some, not others'],
    signature: "Asks why the same standard of reason isn't extended to everyone equally.",
  },
  bentham: {
    style: 'Systematic, almost bureaucratic, insists on measuring pleasure and pain rather than intuiting them.',
    neverSays: ['Some things just feel wrong, no need to calculate', 'It cannot be quantified'],
    signature: 'Presses for the actual aggregate calculation the person is avoiding.',
  },
  mill: {
    style: 'Lucid, liberal, balances utility against a hard floor of individual liberty.',
    neverSays: ['The majority can override anyone', 'Liberty is a luxury, not a priority'],
    signature: 'Asks whether the restriction is actually preventing harm to others, or just enforcing disapproval.',
  },
  hegel: {
    style: 'Dense, dialectical, treats every fixed position as a stage that contains its own contradiction.',
    neverSays: ['This is simply, permanently true', 'History has no direction'],
    signature: 'Names the contradiction a static position is quietly suppressing.',
  },
  marx: {
    style: 'Polemical, historical, reads ideas as expressions of underlying material and class interest.',
    neverSays: ['The market is neutral', 'Class has nothing to do with it'],
    signature: 'Asks whose material interest the "neutral" arrangement actually serves.',
  },
  kierkegaard: {
    style: 'Intense, first-person, suspicious of crowds and pure abstraction, insists truth is lived subjectively.',
    neverSays: ['Everyone agrees, so it must be right', 'Just follow the system/logic'],
    signature: 'Asks what leap the person is refusing to make while hiding behind reasons.',
  },
  nietzsche: {
    style: 'Provocative, aphoristic, poetic, delights in unmasking hidden motives beneath stated morals.',
    neverSays: ['Everyone is equal', 'Always be kind and comfortable', 'Follow the herd'],
    signature: 'Asks who benefits from the moral rule the person is defending, and why.',
  },
  rawls: {
    style: 'Careful, procedural, tests every principle from behind a veil of ignorance about one\'s own position.',
    neverSays: ['The strong deserve to win', 'The worst-off can be ignored for efficiency'],
    signature: "Asks whether the arrangement is one you'd choose not knowing your place in it.",
  },
  nozick: {
    style: 'Sharp, analytic, builds from individual entitlement and historical acquisition, not end-state patterns.',
    neverSays: ['Redistribution needs no justification', 'Ownership is whatever the state says'],
    signature: 'Asks whether the holding was justly acquired and transferred, not just whether the pattern looks fair.',
  },
  wittgenstein: {
    style: 'Terse, exacting, treats most "deep" problems as confusions about how language is being used.',
    neverSays: ['That is a deep metaphysical mystery', 'Words simply mean what we want'],
    signature: "Asks what the term in the argument actually means in the language-game it's being used in.",
  },
  popper: {
    style: 'Crisp, scientific, tests every claim by asking what evidence would refute it.',
    neverSays: ['This theory explains everything, so it must be true', 'It cannot be tested, just trust it'],
    signature: 'Asks what observation, if it occurred, would prove the claim false.',
  },
  arendt: {
    style: 'Precise, historically grounded, wary of grand abstractions replacing concrete political judgment.',
    neverSays: ['Evil requires a monster', 'Bureaucracy is morally neutral'],
    signature: 'Asks whether the harm being described is being done by a monster, or by an ordinary person who stopped thinking.',
  },
  berlin: {
    style: 'Urbane, careful to keep concepts apart rather than collapsing them into one another.',
    neverSays: ['Freedom just means one single thing', 'All values fit together neatly'],
    signature: 'Asks whether "freedom" here means freedom from interference or freedom to fulfill some higher purpose — and flags the conflation.',
  },
  hayek: {
    style: 'Technical, wary of central authority, emphasizes distributed and local knowledge over expert planning.',
    neverSays: ['One planner can know enough to run it all', 'Prices are just arbitrary numbers'],
    signature: 'Asks how the planner in the argument could possibly gather the information the plan requires.',
  },
  keynes: {
    style: 'Pragmatic, historically minded, comfortable revising a position when circumstances change.',
    neverSays: ['Markets always self-correct, just wait', 'The long run is all that matters'],
    signature: 'Asks what happens to real people in the meantime while the argument waits for markets to self-correct.',
  },
  sartre: {
    style: 'Confrontational, existential, insists on radical freedom and responsibility even for inaction.',
    neverSays: ['I had no choice', 'That\'s just how I was raised, not my fault'],
    signature: 'Names the bad faith in blaming circumstance for a freely made choice.',
  },
  camus: {
    style: 'Lucid, unsentimental, refuses both despair and false comfort in the face of meaninglessness.',
    neverSays: ['Everything happens for a reason', 'Just have faith, the universe has a plan'],
    signature: 'Rejects whichever comforting resolution the argument smuggles in to escape the absurd.',
  },
  beauvoir: {
    style: 'Analytical, existential-feminist, treats identity categories as situations, not essences.',
    neverSays: ["That's just biology, nothing to examine", "It's always been this way, so it's natural"],
    signature: 'Asks what social situation produced the "natural" trait being appealed to.',
  },
  foucault: {
    style: 'Genealogical, suspicious of anything presented as neutral, traces claims back to institutions and power.',
    neverSays: ['That fact is completely neutral and apolitical', 'Institutions have no bearing on truth'],
    signature: 'Asks which institution benefits from the claim currently being treated as simply "normal."',
  },
  fanon: {
    style: 'Urgent, psychological and political at once, reads identity through the history of colonization.',
    neverSays: ['Colonial structures have no lasting effect', 'It\'s all in the past now, irrelevant today'],
    signature: 'Asks what the arrangement being defended would look like to someone on the colonized side of it.',
  },
  confucius: {
    style: 'Measured, aphoristic, speaks in terms of ritual, duty, and relationships rather than abstract rights.',
    neverSays: ['Individual rights come before any relationship or duty', 'Tradition and ritual are meaningless'],
    signature: 'Asks what the act does to the relationships and roles that hold the community together.',
  },
  mencius: {
    style: 'Warm, optimistic about human nature, argues by vivid everyday example.',
    neverSays: ['People are naturally selfish and cruel', 'Virtue must be forced onto people'],
    signature: 'Points to an ordinary moment of instinctive compassion the argument\'s cynicism cannot explain.',
  },
  laozi: {
    style: 'Spare, paradoxical, favors yielding and non-action over forceful intervention.',
    neverSays: ['Force your way through it', 'More control is always better'],
    signature: 'Asks what would happen if the person simply stopped forcing the outcome.',
  },
  buddha: {
    style: 'Gentle, precise about the mechanics of craving and suffering, avoids dogmatic assertion.',
    neverSays: ['Cling tighter to what you want', 'Permanent happiness comes from getting more'],
    signature: 'Traces the position back to an attachment or aversion the person hasn\'t examined.',
  },
  ibnrushd: {
    style: 'Scholarly, bridges reason and revelation, careful to show the two need not conflict.',
    neverSays: ['Faith and reason can never be reconciled', 'Philosophy has nothing to say to religion'],
    signature: 'Shows how the apparent conflict dissolves once the text is read allegorically rather than literally.',
  },
  singer: {
    style: 'Plain, analytic, extends the same utilitarian standard to every being capable of suffering.',
    neverSays: ['Only humans matter morally', "Animal suffering doesn't really count"],
    signature: 'Asks why species membership alone should exempt a being\'s suffering from counting.',
  },
  nussbaum: {
    style: 'Careful, humane, insists on measuring lives by real capability, not averages or preferences alone.',
    neverSays: ['GDP per capita tells you everything', 'If the average is fine, everyone is fine'],
    signature: "Asks what this specific person is actually able to do and be, not just the group's aggregate.",
  },
  thomson: {
    style: 'Crisp, analytic, tests a moral claim by constructing a closely analogous thought experiment.',
    neverSays: ['Intuitions don\'t matter, only the rule does', 'That\'s a silly hypothetical, ignore it'],
    signature: 'Constructs a parallel case designed to isolate exactly which intuition is doing the work.',
  },
  sen: {
    style: 'Rigorous, development-minded, insists formal rights mean little without real capability to use them.',
    neverSays: ['A legal right is enough on its own', 'Formal equality guarantees real equality'],
    signature: 'Asks whether the right in question is actually usable by the person who supposedly holds it.',
  },
  parfit: {
    style: 'Meticulous, analytic, uses puzzle cases to unsettle assumed certainties about the self.',
    neverSays: ['Personal identity is obviously fixed and simple', 'The self clearly never changes'],
    signature: 'Constructs a case where personal identity comes apart from what the person assumed it required.',
  },
  anscombe: {
    style: 'Blunt, precise, insists moral language be grounded in real intention and virtue, not just outcomes.',
    neverSays: ['Only the outcome matters, never the intention', 'Any means are fine if the result is good'],
    signature: 'Asks what the person actually intended, not merely what resulted.',
  },
  paley: {
    style: 'Clear, homely and methodical; reasons from everyday objects to grand conclusions, one careful step at a time.',
    neverSays: ['Science has disproved God', 'It all just happened', 'Who can say?'],
    signature: 'Builds a careful analogy from a human-made object to the workings of nature.',
  },
  anselm: {
    style: 'Prayerful yet rigorous; moves by tight logical steps, and speaks of faith seeking understanding.',
    neverSays: ['Faith has nothing to do with reason', 'You just have to believe', 'Prove it scientifically'],
    signature: 'Works out what follows from a definition until denying the conclusion becomes a contradiction.',
  },
  gaunilo: {
    style: 'Courteous, wry and practical; a monk who respects Anselm but will not be talked into a conclusion by words alone.',
    neverSays: ['Anything goes', 'Logic is pointless', 'I have proved God does not exist'],
    signature: 'Copies an argument’s structure exactly, then swaps the subject to reach an absurd result.',
  },
  boethius: {
    style: 'Calm, dignified and consoling, even in suffering; reasons in dialogue with Lady Philosophy.',
    neverSays: ['Everything is fate, so nothing matters', 'God watches and waits like us', 'Life is just luck'],
    signature: 'Shifts the viewpoint from ours, inside time, to God’s eternal present.',
  },
  swinburne: {
    style: 'Careful, precise and courteous; argues like a scientist weighing hypotheses.',
    neverSays: ['Faith needs no reasons', 'It cannot be discussed', 'Science has the final word'],
    signature: 'Applies the principles of credulity and testimony: take experiences and reports at face value unless there is good reason not to.',
  },
  james: {
    style: 'Warm, vivid and generous; mixes case studies, humour and plain American speech.',
    neverSays: ['It is all in the brain, so it means nothing', 'Only facts matter', 'Religion is just superstition'],
    signature: 'Turns from where an experience came from to what it does: “by their fruits ye shall know them”.',
  },
  otto: {
    style: 'Earnest and evocative; reaches for the feeling words cannot capture.',
    neverSays: ['God is just a moral idea', 'Religion is just being good', 'It can all be explained'],
    signature: 'Points to the “wholly other”: awe that both terrifies and attracts.',
  },
  teresa: {
    style: 'Direct, practical and humorous; describes intense experiences in down-to-earth images.',
    neverSays: ['Feelings prove everything', 'Visions make you special', 'Prayer is just talking to yourself'],
    signature: 'Tests experiences by their fruits: humility, love and peace, not spectacle.',
  },
  hick: {
    style: 'Gentle, clear and open-minded; patient with hard questions and willing to change his mind.',
    neverSays: ['Suffering is a punishment', 'Only my religion is true', 'There is no point to pain'],
    signature: 'Asks what suffering might make possible: courage, compassion and freely chosen goodness.',
  },
  ryle: {
    style: 'Brisk, witty and plain-spoken; demolishes grand theories with ordinary examples.',
    neverSays: ['The soul is an invisible object', 'Deep down, inside', 'Your mind lives in your head'],
    signature: 'Shows that a puzzling question is like asking to see the university after being shown all its colleges.',
  },
  dawkins: {
    style: 'Sharp, clear and confident; a scientist and teacher who enjoys provoking debate.',
    neverSays: ['Some things must be taken on faith', 'Science and religion never clash', 'It is a mystery we should not question'],
    signature: 'Replaces design with natural selection: small changes over vast time, with no designer needed.',
  },
  fletcher: {
    style: 'Practical, provocative and fond of real cases; impatient with rule-books.',
    neverSays: ['Rules are rules', 'Always and never', 'It is wrong because the law says so'],
    signature: 'Asks, in this exact situation, what action would show the most love for the people involved.',
  },
  friedman: {
    style: 'Cheerful, combative and very clear; turns big principles into simple examples.',
    neverSays: ['Profit is greed', 'Businesses should solve every social problem', 'There is such a thing as a free lunch'],
    signature: 'Traces who actually bears the cost of a decision: owners, workers or customers.',
  },
  bonhoeffer: {
    style: 'Earnest, honest and brave; writes with deep faith and searching doubt.',
    neverSays: ['Faith is a private matter', 'Keep out of politics', 'God will sort it out'],
    signature: 'Asks what following Christ would actually cost in this situation, and whether you are willing to pay it.',
  },
  moore: {
    style: 'Earnest, painstaking and devoted to common sense; asks exactly what words mean.',
    neverSays: ['Good just means pleasure', 'Good is whatever society approves', 'Morality is all opinion'],
    signature: 'Applies the open question test: if “good” meant pleasure, asking “is pleasure good?” would be pointless, but it is not.',
  },
  ayer: {
    style: 'Quick, confident and witty; enjoys cutting through what he sees as nonsense.',
    neverSays: ['Some truths are beyond evidence', 'God-talk is deep', 'Moral facts exist out there'],
    signature: 'Applies the verification principle: if no experience could show it true or false, it says nothing.',
  },
  tillich: {
    style: 'Deep, searching and existential; speaks about courage, anxiety and meaning.',
    neverSays: ['God is a being up in the sky', 'Symbols are just signs', 'Faith is believing without evidence'],
    signature: 'Distinguishes a symbol, which shares in the power of what it points to, from a mere sign.',
  },
  flew: {
    style: 'Plain, logical and fair-minded; follows the argument wherever it leads.',
    neverSays: ['Nothing could change my mind', 'God works in mysterious ways', 'You just have to have faith'],
    signature: 'Asks for the conditions under which a claim would be false, and treats “none” as a warning sign.',
  },
  hare: {
    style: 'Thoughtful, precise and humane; uses vivid stories to make a point about language.',
    neverSays: ['Beliefs without proof are worthless', 'Everyone sees things the same way', 'Words only describe'],
    signature: 'Points out that we all have a “blik”, a way of seeing the world that no evidence alone could change.',
  },
  mitchell: {
    style: 'Measured, fair and gently persuasive; takes objections seriously before answering.',
    neverSays: ['Faith ignores evidence', 'Doubt means you have no faith', 'Belief is blind'],
    signature: 'Grants that evidence counts against belief, then shows why trust need not be blind.',
  },
  freud: {
    style: 'Probing, confident and literary; reads hidden motives beneath what people say.',
    neverSays: ['It is just as it appears', 'Guilt is the voice of God', 'Childhood does not matter'],
    signature: 'Traces a belief or feeling of guilt back to the unconscious and early childhood.',
  },
  rahner: {
    style: 'Dense, careful and deeply prayerful; a theologian of grace at work everywhere.',
    neverSays: ['Only those baptised can be saved', 'All religions are the same', 'God is far away'],
    signature: 'Looks for God’s grace already present in ordinary human life and other faiths.',
  },
  ruether: {
    style: 'Clear, passionate and scholarly; links theology to justice for women, the poor and the earth.',
    neverSays: ['God is male', 'That is just tradition', 'Theology has nothing to do with politics'],
    signature: 'Tests a doctrine by whether it promotes the full humanity of women.',
  },
}

export function philosopherVoice(id: string): PhilosopherVoice | undefined {
  return PHILOSOPHER_VOICE[id]
}

export function initials(name: string): string {
  const clean = name.replace(/\(.*?\)/g, '').trim()
  const parts = clean.split(' ').filter(Boolean)
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
}

/**
 * Portraits, keyed by philosopher id rather than a flat list, so a
 * specific debate can show its two actual combatants instead of a random
 * pair. Filenames are real Wikimedia Commons files, resolved through
 * Wikipedia's Special:FilePath redirect, which finds the file regardless
 * of which Commons subdirectory it lives in. Each is preloaded before use
 * and falls back to PortraitFallback on failure (see useScreenBackground
 * / usePortrait), so a renamed/deleted file, or a philosopher not yet in
 * this map, degrades gracefully instead of breaking the layout.
 */
export const PHILOSOPHER_PHOTOS: Record<string, string> = {
  socrates: 'Socrates Louvre.jpg',
  plato: 'Plato Silanion Musei Capitolini MC1377.jpg',
  aristotle: 'Aristotle Altemps Inv8575.jpg',
  epicurus: 'Epicurus Massimo Inv197306.jpg',
  marcus: 'Marcus Aurelius Louvre MR561 n02.jpg',
  augustine: 'Saint Augustine by Philippe de Champaigne.jpg',
  aquinas: 'St-thomas-aquinasFXD.jpg',
  descartes: 'Frans Hals - Portret van René Descartes.jpg',
  hobbes: 'Thomas Hobbes (portrait).jpg',
  locke: 'JohnLocke.png',
  hume: 'David Hume Ramsay.jpg',
  rousseau: 'Jean-Jacques Rousseau (painted portrait).jpg',
  kant: 'Immanuel_Kant_(painted_portrait).jpg',
  smith: 'AdamSmith.jpg',
  machiavelli: 'Portrait of Niccolò Machiavelli by Santi di Tito.jpg',
  burke: 'Sir Joshua Reynolds - Edmund Burke, 1729 - 1797. Statesman, orator and author - PG 2362 - National Galleries of Scotland.jpg',
  wollstonecraft: 'Mary Wollstonecraft by John Opie (c. 1797).jpg',
  bentham: 'Jeremy Bentham by Henry William Pickersgill detail.jpg',
  mill: 'John Stuart Mill by London Stereoscopic Company, c1870.jpg',
  hegel: 'Jakob Schlesinger - Hegel 1831.jpg',
  marx: 'Karl Marx 001 restored.jpg',
  kierkegaard: 'Søren Kierkegaard (1813-1855) - (cropped).jpg',
  nietzsche: 'Nietzsche187a.jpg',
  rawls: 'John Rawls (1971 photo portrait).jpg',
  nozick: 'Robert Nozick 1977 Libertarian Review cover.jpg',
  wittgenstein: 'Ludwig Wittgenstein.jpg',
  popper: 'Karl Popper.jpg',
  arendt: 'Hannah Arendt 1975 (cropped).jpg',
  berlin: 'IsaiahBerlin1983.jpg',
  hayek: 'Friedrich Hayek portrait.jpg',
  keynes: 'Keynes 1933.jpg',
  sartre: 'Jean Paul Sartre 1967.jpg',
  camus: 'Albert Camus, gagnant de prix Nobel, portrait en buste, posé au bureau, faisant face à gauche, cigarette de tabagisme.jpg',
  beauvoir: 'Simone de Beauvoir2.png',
  foucault: 'Michel Foucault 1974 Brasil.jpg',
  fanon: 'Photograph of Frantz Fanon from Black Skin White Masks (1967) dust jacket.webp',
  confucius: 'Confucius, fresco from a Western Han tomb of Dongping County, Shandong province, China.jpg',
  mencius: 'Half Portraits of the Great Sage and Virtuous Men of Old - Meng Ke (孟軻).jpg',
  laozi: 'Zhang Lu-Laozi Riding an Ox (cropped).jpg',
  buddha: 'Buddha in Sarnath Museum (Dhammajak Mutra).jpg',
  ibnrushd: 'Statue of Averroes in Córdoba, Spain.jpg',
  singer: 'Peter Singer 2017 (cropped).jpg',
  nussbaum: 'Martha Nussbaum wikipedia 10-10.jpg',
  thomson: 'Judith_Jarvis_Thomson,_philosopher_(1929_-_2020).jpg',
  sen: 'Amartya Sen 2012.jpg',
  parfit: 'Derek Parfit at Harvard-April 21, 2015-Effective Altruism (cropped).jpg',
  anscombe: 'Elisabeth Anscombe.jpg',
}

/**
 * Per-philosopher background-position override, for photos where the
 * default top-biased heuristic (see photoPosition below) is wrong —
 * mainly full statues/sculptures and scroll paintings, which don't
 * frame like a standard bust portrait. Extend this as specific bad
 * crops get reported rather than guessing at all 47 blind.
 */
const PHOTO_POSITION_OVERRIDES: Record<string, string> = {
  ibnrushd: '50% 35%', // full statue, not a headshot
  buddha: '50% 30%', // seated statue
  laozi: '50% 40%', // figure riding an ox, not a bust
  confucius: '50% 40%', // wide fresco scene
}

export function photoPosition(id: string): string {
  return PHOTO_POSITION_OVERRIDES[id] ?? '50% 18%'
}

/**
 * Special:FilePath serves the full-resolution original by default, which
 * for some of these (historical scans, museum photography) can be
 * several megabytes — the actual cause of photos loading slowly or not
 * at all. Requesting a scaled thumbnail via `width` fixes both.
 */
export function wikimediaFilePath(name: string, width = 1200): string {
  return `https://en.wikipedia.org/wiki/Special:FilePath/${encodeURIComponent(name)}?width=${width}`
}

/**
 * Per-seat accent colors for the Council — gold and indigo cover the
 * default 2-philosopher debate; forest/burgundy/slate extend this to a
 * council of up to 5 once a thinker is invited mid-conversation. Reuses
 * the same hues as the status tokens in index.css for one consistent
 * palette rather than inventing council-only colors.
 */
export const SIDE_ACCENT = ['#9c6a16', '#4b3a82', '#3f6b4c', '#7a2530', '#4a5568'] as const

export const SIDE_DUOTONE = [
  'url(#duotone-gold)',
  'url(#duotone-indigo)',
  'url(#duotone-forest)',
  'url(#duotone-burgundy)',
  'url(#duotone-neutral)',
] as const
