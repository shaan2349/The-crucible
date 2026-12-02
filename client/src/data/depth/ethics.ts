import type { Depth } from './types'

/** The A* layer: Religion and Ethics, Years 12 and 13. */
export const ETHICS_DEPTH: Record<string, Depth> = {
  'natural-law': {
    lines: [
      { thesis: 'Natural law is more flexible than its critics claim.', evidence: 'Secondary precepts vary with circumstances; double effect allows hard cases.', mustAnswer: 'That double effect rests on a thin line between intending and foreseeing.' },
      { thesis: 'Natural law fails because it moves from what is natural to what is right.', evidence: 'Hume’s is–ought gap; evolution suggests no fixed human purpose.', mustAnswer: 'Finnis and others who ground natural law in basic goods, not biology.' },
      { thesis: 'Natural law gives the most secure basis for ethics because it rests on shared human goods.', evidence: 'Life, knowledge and community are valued in every culture.', mustAnswer: 'That agreement on goods does not settle disagreement about acts.' },
    ],
    conversations: [
      { who: 'Aquinas', replyTo: 'Aristotle', point: 'Takes Aristotle’s telos and roots it in God’s eternal law.' },
      { who: 'Fletcher', replyTo: 'natural law', point: 'Legalism: rules followed against the good of people.' },
    ],
    texts: [{ text: 'Aquinas, Summa Theologica, I–II, q.94', claim: 'The first precept of natural law is that good is to be done and evil avoided; the other precepts follow from natural inclinations.' }],
    mistakes: [
      'Calling double effect Aquinas’ own fully developed doctrine: it was developed later from his discussion of self-defence.',
      'Listing the primary precepts without showing how secondary precepts are derived.',
      'Ignoring interior and exterior acts when evaluating intentions.',
    ],
    links: [
      { topic: 'euthanasia', link: 'Natural law is the theory the specification asks you to apply to euthanasia.' },
      { topic: 'sexual-ethics', link: 'Natural law’s view of the purpose of sex drives traditional teaching.' },
    ],
  },
  'situation-ethics': {
    lines: [
      { thesis: 'Situation ethics is the most Christian ethical theory because it puts love first.', evidence: 'Jesus summed up the law in love (Matthew 22) and broke rules for people’s good.', mustAnswer: 'That Jesus also gave firm commands, and fulfilled rather than abolished the law (Matthew 5:17).' },
      { thesis: 'Situation ethics fails because agape gives no clear guidance.', evidence: 'It depends on predicting consequences, like utilitarianism.', mustAnswer: 'Fletcher: rules give a false certainty that can harm people.' },
      { thesis: 'Situation ethics works for extreme cases but not everyday moral life.', evidence: 'Fletcher’s examples are extraordinary dilemmas.', mustAnswer: 'That most moral choices are ordinary, where rules usually capture what love requires.' },
    ],
    conversations: [
      { who: 'Fletcher', replyTo: 'legalism and antinomianism', point: 'Situationism keeps rules as illuminators but lets love decide.' },
      { who: 'William Barclay', replyTo: 'Fletcher', point: 'Situation ethics works for extreme cases but rules are needed for ordinary life.' },
      { who: 'Pope Pius XII', replyTo: 'situation ethics', point: 'Condemned it as making the individual the judge of morality.' },
    ],
    texts: [{ text: 'Fletcher, Situation Ethics (1966)', claim: 'Love is the only norm; four working principles and six fundamental principles guide its application.' }],
    mistakes: [
      'Treating situation ethics as having no rules at all (that is antinomianism).',
      'Forgetting it is a Christian theory based on positivism (accepting agape by faith).',
      'Using only Fletcher’s own examples without testing them.',
    ],
    links: [
      { topic: 'christian-moral-principles', link: 'It is the main example of autonomous Christian ethics.' },
      { topic: 'euthanasia', link: 'The specification asks you to apply it to euthanasia.' },
    ],
  },
  'kantian-ethics': {
    lines: [
      { thesis: 'Kant’s ethics succeeds because it protects human dignity unconditionally.', evidence: 'The humanity formula forbids using anyone merely as a means.', mustAnswer: 'The murderer at the door: rules followed against people.' },
      { thesis: 'Kant’s ethics fails because duties conflict and it gives no way to decide between them.', evidence: 'Truth-telling and protecting life can clash.', mustAnswer: 'Ross’ prima facie duties as a way of weighing duties.' },
      { thesis: 'Kant is right that moral worth lies in motive, not outcome.', evidence: 'The shopkeeper who is honest for profit has no moral worth.', mustAnswer: 'That compassion seems a better motive than duty.' },
    ],
    conversations: [
      { who: 'Benjamin Constant', replyTo: 'Kant', point: 'A duty to tell the truth to a murderer is absurd.' },
      { who: 'Ross', replyTo: 'Kant', point: 'Duties are prima facie, and can be outweighed by stronger duties.' },
    ],
    texts: [{ text: 'Kant, Groundwork of the Metaphysics of Morals (1785)', claim: 'The good will is the only unconditional good; morality rests on the categorical imperative, discovered by reason.' }],
    mistakes: [
      'Saying Kant ignored consequences entirely: universalisability often considers them.',
      'Confusing hypothetical and categorical imperatives.',
      'Not distinguishing acting in accordance with duty from acting from duty.',
    ],
    links: [
      { topic: 'business-ethics', link: 'The specification asks you to apply Kant to business ethics.' },
      { topic: 'sexual-ethics', link: 'Treating people as ends applies to sexual relationships.' },
    ],
  },
  utilitarianism: {
    lines: [
      { thesis: 'Rule utilitarianism answers the main criticisms of act utilitarianism.', evidence: 'General rules protect individuals and are easier to apply.', mustAnswer: 'Smart’s charge of “rule worship” when breaking a rule would be better.' },
      { thesis: 'Utilitarianism fails because happiness cannot be measured.', evidence: 'The hedonic calculus cannot compare different kinds of pleasure.', mustAnswer: 'That we make rough comparisons of wellbeing all the time.' },
      { thesis: 'Mill improves utilitarianism as a theory of value but weakens it as a method.', evidence: 'Higher pleasures add quality but remove a common measure.', mustAnswer: 'The charge of elitism in the competent judges test.' },
    ],
    conversations: [
      { who: 'Mill', replyTo: 'Bentham', point: 'Quality of pleasure matters, not just quantity.' },
      { who: 'Bernard Williams', replyTo: 'utilitarians', point: 'It ignores integrity: Jim and the Indians, where Jim is asked to kill one to save many.' },
    ],
    texts: [
      { text: 'Bentham, An Introduction to the Principles of Morals and Legislation (1789)', claim: 'Pleasure and pain govern us; the principle of utility judges actions by their tendency to increase happiness.' },
      { text: 'Mill, Utilitarianism (1863)', claim: 'Actions are right as they tend to promote happiness; some pleasures are higher in quality.' },
    ],
    mistakes: [
      'Calling Mill straightforwardly a rule utilitarian: scholars disagree.',
      'Listing the seven parts of the hedonic calculus without applying them.',
      'Ignoring the problem of justice for minorities.',
    ],
    links: [
      { topic: 'business-ethics', link: 'The specification asks you to apply utilitarianism to business.' },
      { topic: 'situation-ethics', link: 'Both are consequentialist; Fletcher’s pragmatism mirrors utility.' },
    ],
  },
  euthanasia: {
    lines: [
      { thesis: 'Autonomy justifies voluntary euthanasia in principle but not in law.', evidence: 'Competent patients can already refuse treatment.', mustAnswer: 'The risk of pressure on vulnerable people.' },
      { thesis: 'Sanctity of life remains a strong argument even without religion.', evidence: 'Secular versions hold that life has intrinsic, not just instrumental, value.', mustAnswer: 'Quality of life arguments: life can be a burden.' },
      { thesis: 'Situation ethics gives better guidance on euthanasia than natural law.', evidence: 'It attends to the suffering person, not just the act.', mustAnswer: 'That double effect already allows palliative care.' },
    ],
    conversations: [
      { who: 'Peter Singer', replyTo: 'sanctity of life', point: 'Quality of life and personhood matter, not mere biological life.' },
      { who: 'Catholic teaching', replyTo: 'autonomy', point: 'Life is a gift held in trust; we are not its owners.' },
    ],
    mistakes: [
      'Confusing non-voluntary and involuntary euthanasia.',
      'Stating the current law as fact without checking it: laws on assisted dying are changing in several countries.',
      'Applying natural law without mentioning double effect.',
    ],
    links: [
      { topic: 'natural-law', link: 'Primary precept of preservation of life and double effect.' },
      { topic: 'situation-ethics', link: 'Agape applied to end-of-life suffering.' },
    ],
  },
  'business-ethics': {
    lines: [
      { thesis: 'Corporate social responsibility is valuable only if it is not merely profitable.', evidence: 'Ethics justified by profit will be dropped when it stops paying.', mustAnswer: 'That good outcomes matter whatever the motive.' },
      { thesis: 'Utilitarianism is more useful than Kant for business, because business deals in outcomes.', evidence: 'Decisions affect many stakeholders and must weigh consequences.', mustAnswer: 'That utilitarianism can justify exploiting a few for many.' },
      { thesis: 'Globalisation is good overall, but only with strong rules.', evidence: 'Trade has reduced global poverty, but can exploit workers and weaken protections.', mustAnswer: 'That rules may be impossible to enforce across countries.' },
    ],
    conversations: [
      { who: 'Milton Friedman', replyTo: 'CSR', point: 'The social responsibility of business is to increase its profits, within the law.' },
      { who: 'Kant', replyTo: 'profit-driven honesty', point: 'Acting in accordance with duty for gain has no moral worth.' },
    ],
    mistakes: [
      'Describing CSR without evaluating whether it works.',
      'Applying the theories generally instead of to specific business issues (whistle-blowing, globalisation).',
    ],
    links: [
      { topic: 'kantian-ethics', link: 'Treating employees and customers as ends.' },
      { topic: 'utilitarianism', link: 'Stakeholders as the “greatest number”.' },
    ],
  },
  'meta-ethics': {
    lines: [
      { thesis: 'Naturalism fails because of Moore’s open question argument.', evidence: 'Any natural definition of good leaves an open question.', mustAnswer: 'That “water is H₂O” was once an open question too, yet true.' },
      { thesis: 'Emotivism explains moral language’s emotional force but not its logic.', evidence: 'Two expressions of feeling cannot contradict, yet moral claims do.', mustAnswer: 'Ayer: disagreements are really about facts.' },
      { thesis: 'Intuitionism best matches moral experience but cannot settle disagreement.', evidence: 'We seem to just know some things are wrong.', mustAnswer: 'Mackie’s argument from queerness against strange moral properties.' },
    ],
    conversations: [
      { who: 'Moore', replyTo: 'naturalists', point: 'Defining good naturally commits the naturalistic fallacy.' },
      { who: 'Ayer', replyTo: 'intuitionists', point: 'Unverifiable intuitions are not knowledge; moral terms express feelings.' },
      { who: 'Mackie', replyTo: 'moral realists', point: 'Objective values would be “queer” entities, unlike anything else.' },
    ],
    texts: [
      { text: 'Moore, Principia Ethica (1903)', claim: 'Good is a simple, indefinable, non-natural property known by intuition.' },
      { text: 'Ayer, Language, Truth and Logic, chapter 6', claim: 'Ethical terms are pseudo-concepts expressing feeling.' },
    ],
    mistakes: [
      'Mixing up meta-ethics (what “good” means) and normative ethics (what is good).',
      'Calling Moore a naturalist.',
      'Using “boo/hurrah” as if it were Ayer’s exact phrase (it is a later summary).',
    ],
    links: [
      { topic: 'religious-language-2', link: 'Ayer’s emotivism follows from the verification principle.' },
      { topic: 'natural-law', link: 'Natural law is a naturalist theory.' },
    ],
  },
  conscience: {
    lines: [
      { thesis: 'Freud explains the feeling of conscience better; Aquinas its authority.', evidence: 'Irrational guilt fits the super-ego; principled dissent fits reason.', mustAnswer: 'That Freud’s theory is hard to test.' },
      { thesis: 'Aquinas’ account is more convincing because conscience can be educated.', evidence: 'Vincible ignorance can be overcome; conscience improves with knowledge.', mustAnswer: 'That people’s consciences often reflect their culture.' },
      { thesis: 'Conscience is better seen as an umbrella term than as a faculty.', evidence: 'Upbringing, culture, genes and reasoning all shape moral judgement.', mustAnswer: 'That we still experience conscience as a single voice.' },
    ],
    conversations: [
      { who: 'Aquinas', replyTo: 'Augustine (conscience as God’s voice)', point: 'Conscience is reason, not a direct voice from God.' },
      { who: 'Freud', replyTo: 'religious accounts', point: 'Conscience is the internalised authority of parents and society.' },
    ],
    texts: [{ text: 'Freud, The Ego and the Id (1923)', claim: 'The mind has three parts; the super-ego, formed from parental authority, judges the ego and causes guilt.' }],
    mistakes: [
      'Confusing synderesis (the principle) with conscientia (its application).',
      'Saying Aquinas thought conscience is infallible.',
      'Describing Freud’s psychosexual stages in detail without linking them to conscience.',
    ],
    links: [
      { topic: 'secularism', link: 'Freud also explains religion itself as an illusion.' },
      { topic: 'christian-moral-action', link: 'Bonhoeffer acted on conscience against the state.' },
    ],
  },
  'sexual-ethics': {
    lines: [
      { thesis: 'Religious teaching still has a role in sexual ethics, but as guidance, not law.', evidence: 'It values commitment and faithfulness, which protect people.', mustAnswer: 'Mill’s harm principle: private choices are not the law’s business.' },
      { thesis: 'Natural law’s guidance rests on a weak inference.', evidence: 'Sex having a reproductive purpose does not show every act must be open to it.', mustAnswer: 'That the unitive and procreative purposes cannot be separated.' },
      { thesis: 'Situation ethics and utilitarianism give more convincing modern guidance.', evidence: 'They judge relationships by love and harm, not form.', mustAnswer: 'That they can justify adultery if it seems loving.' },
    ],
    conversations: [
      { who: 'Catholic teaching (Humanae Vitae)', replyTo: 'liberal views', point: 'The unitive and procreative meanings of sex are inseparable.' },
      { who: 'Mill', replyTo: 'social control', point: 'Society may limit liberty only to prevent harm to others.' },
    ],
    mistakes: [
      'Treating all Christians as holding one view: churches differ widely.',
      'Applying the theories in general terms without the specific issues (premarital, extramarital, homosexuality).',
      'Stating historical dates without accuracy (e.g. the 1967 partial decriminalisation, same-sex marriage in 2014).',
    ],
    links: [
      { topic: 'natural-law', link: 'Primary precept of reproduction.' },
      { topic: 'secularism', link: 'Secularisation has changed law and attitudes.' },
    ],
  },
}
