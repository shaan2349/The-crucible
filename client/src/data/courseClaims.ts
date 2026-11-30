/**
 * Positions a student can defend in the Temple, drawn from the debates the
 * OCR specification lists for each topic. Defending one, against thinkers
 * from the course, is practice for the AO2 half of an essay: argue, meet
 * the strongest objection, then defend, revise or concede.
 */
export const COURSE_CLAIMS: Record<string, string[]> = {
  'ancient-influences': ['Plato’s reliance on reason gives a better account of reality than Aristotle’s use of the senses.', 'Aristotle’s Prime Mover is a more convincing idea than Plato’s Form of the Good.'],
  'soul-mind-body': ['The mind is separate from the body.', 'The soul is best understood as a metaphor, not a reality.'],
  'arguments-observation': ['The design of the universe shows that God exists.', 'Hume’s criticisms defeat the cosmological argument.'],
  'arguments-reason': ['The ontological argument proves that God exists.', 'Existence cannot be a predicate, so the ontological argument fails.'],
  'religious-experience': ['Religious experiences prove that God exists.', 'Personal testimony is enough to show a religious experience is real.'],
  'problem-of-evil': ['The existence of evil shows there is no all-loving, all-powerful God.', 'Hick’s soul-making theodicy justifies the suffering in the world.'],
  'natural-law': ['Natural law is the best way to make moral decisions.', 'The doctrine of double effect can justify killing in self-defence.'],
  'situation-ethics': ['Love is the only thing that matters when making a moral decision.', 'Situation ethics makes morality too subjective to be useful.'],
  'kantian-ethics': ['Doing your duty is more important than the consequences of your actions.', 'Kantian ethics is too abstract to help with real moral decisions.'],
  utilitarianism: ['The right action is whatever produces the greatest happiness for the greatest number.', 'It is impossible to measure happiness well enough to make moral decisions.'],
  euthanasia: ['People should have the right to choose when they die.', 'The sanctity of life still matters in modern medical ethics.'],
  'business-ethics': ['The only responsibility of a business is to make a profit.', 'Corporate social responsibility is just hypocritical window-dressing.'],
  'augustine-human-nature': ['Augustine is right that humans can never be truly good without God’s grace.', 'Augustine’s view of human nature is too pessimistic.'],
  'death-afterlife': ['Heaven and hell are states of mind, not real places.', 'A loving God would not send anyone to hell for ever.'],
  'knowledge-of-god': ['God can be known through reason alone.', 'Faith is enough reason to believe in God.'],
  'christian-moral-principles': ['The Bible is a complete guide to how Christians should live.', 'Love is enough to live a good life.'],
  'christian-moral-action': ['Christians should break the law when the law is unjust.', 'Bonhoeffer’s idea of costly grace is still relevant today.'],
  'meta-ethics': ['Moral statements are just expressions of feeling.', 'We just know what is right and wrong by intuition.'],
  conscience: ['Conscience is the voice of God.', 'Conscience is just the result of how we were brought up.'],
  'religious-language-2': ['Talk about God is meaningless because it cannot be verified.'],
  'nature-of-god': ['If God knows what I will do, I cannot be free.'],
}
