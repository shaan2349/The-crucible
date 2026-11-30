/**
 * The wings of the Hall of Minds, which are also the chapters of the Journey.
 * They follow the OCR A Level Religious Studies course (H573) in the order a
 * class usually meets it: Year 12 philosophy of religion, ethics and
 * Christian thought, then Year 13. The thinkers beyond the course come last,
 * for anyone who wants to go further.
 */
export interface Wing {
  name: string
  sub: string
  ids: string[]
  /** a wing of thinkers who are not on the course */
  beyond?: boolean
}

export const WINGS: Wing[] = [
  { name: 'Plato & Aristotle', sub: 'YEAR 12 · ANCIENT INFLUENCES', ids: ['socrates', 'plato', 'aristotle'] },
  { name: 'Soul, Mind & Body', sub: 'YEAR 12 · PHILOSOPHY OF RELIGION', ids: ['descartes', 'ryle', 'dawkins'] },
  { name: 'Arguments for God', sub: 'YEAR 12 · OBSERVATION AND REASON', ids: ['paley', 'hume', 'anselm', 'gaunilo'] },
  { name: 'Religious Experience', sub: 'YEAR 12 · PHILOSOPHY OF RELIGION', ids: ['james', 'otto', 'teresa'] },
  { name: 'The Problem of Evil', sub: 'YEAR 12 · PHILOSOPHY OF RELIGION', ids: ['epicurus', 'augustine', 'hick'] },
  { name: 'Normative Ethics', sub: 'YEAR 12 · RELIGION AND ETHICS', ids: ['aquinas', 'fletcher', 'kant', 'bentham', 'mill'] },
  { name: 'Applied Ethics', sub: 'YEAR 12 · EUTHANASIA AND BUSINESS', ids: ['singer', 'friedman', 'smith'] },
  { name: 'Christian Thought', sub: 'YEARS 12 & 13 · CHRISTIANITY', ids: ['bonhoeffer', 'rahner', 'ruether', 'marx'] },
  { name: 'God, Time & Language', sub: 'YEAR 13 · PHILOSOPHY OF RELIGION', ids: ['boethius', 'swinburne', 'tillich', 'ayer', 'wittgenstein', 'flew', 'hare', 'mitchell'] },
  { name: 'Meta-ethics & Conscience', sub: 'YEAR 13 · RELIGION AND ETHICS', ids: ['moore', 'freud'] },
  { name: 'Beyond: Ancient & Eastern', sub: 'BEYOND THE SYLLABUS', ids: ['marcus', 'confucius', 'mencius', 'laozi', 'buddha', 'ibnrushd'], beyond: true },
  { name: 'Beyond: Power & Justice', sub: 'BEYOND THE SYLLABUS', ids: ['machiavelli', 'hobbes', 'locke', 'rousseau', 'burke', 'wollstonecraft', 'hegel', 'keynes', 'hayek', 'berlin', 'arendt', 'rawls', 'nozick', 'sen', 'nussbaum'], beyond: true },
  { name: 'Beyond: Mind & Existence', sub: 'BEYOND THE SYLLABUS', ids: ['kierkegaard', 'nietzsche', 'popper', 'sartre', 'beauvoir', 'camus', 'foucault', 'fanon', 'parfit', 'thomson', 'anscombe'], beyond: true },
]
