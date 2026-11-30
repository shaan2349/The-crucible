/**
 * Practice essay questions for the OCR A Level Religious Studies course
 * (H573). Each is a 40-mark question (AO1 16, AO2 24), written in the forms
 * OCR uses: “To what extent…”, “‘…’ Discuss.”, “Evaluate the view that…”,
 * “Assess…” and “Critically compare…”. They are original questions in the
 * style of the course, not past-paper questions, and each draws on the
 * debates the specification lists for its topic (see syllabus.ts).
 */
export interface ExamQuestion {
  id: string
  topic: string
  text: string
}

const q = (topic: string, ...texts: string[]): ExamQuestion[] => texts.map((text, i) => ({ id: `${topic}-${i + 1}`, topic, text }))

export const EXAM_QUESTIONS: ExamQuestion[] = [
  /* Philosophy of religion, Year 12 */
  ...q(
    'ancient-influences',
    'Critically compare Plato’s Form of the Good with Aristotle’s Prime Mover.',
    '‘Aristotle’s use of the senses gives a better understanding of reality than Plato’s reliance on reason.’ Discuss.',
    'Evaluate the view that Plato’s analogy of the cave has no relevance today.',
  ),
  ...q(
    'soul-mind-body',
    '‘The soul is best understood as a metaphor.’ Discuss.',
    'To what extent is Descartes’ substance dualism convincing?',
    'Evaluate the view that the mind-body distinction is a category error.',
  ),
  ...q(
    'arguments-observation',
    'To what extent do Hume’s criticisms defeat the teleological argument?',
    '‘The cosmological argument jumps to the conclusion of a creator without sufficient explanation.’ Discuss.',
    'Assess whether the theory of evolution makes the design argument redundant.',
  ),
  ...q(
    'arguments-reason',
    '‘Existence cannot be treated as a predicate.’ Discuss.',
    'To what extent did Gaunilo successfully refute Anselm’s ontological argument?',
    'Evaluate the view that a priori arguments are more persuasive than a posteriori arguments for the existence of God.',
  ),
  ...q(
    'religious-experience',
    '‘Religious experiences are just the product of the mind.’ Discuss.',
    'To what extent does William James’ account of religious experience support belief in God?',
    'Evaluate the view that corporate religious experiences are more reliable than individual ones.',
  ),
  ...q(
    'problem-of-evil',
    'To what extent does Augustine’s theodicy succeed in defending God against the problem of evil?',
    '‘The evidential problem of evil is a greater challenge to belief than the logical problem.’ Discuss.',
    'Assess whether Hick’s idea of a vale of soul-making justifies the extent of suffering in the world.',
  ),
  /* Philosophy of religion, Year 13 */
  ...q(
    'nature-of-god',
    '‘Divine foreknowledge makes human free will impossible.’ Discuss.',
    'Critically compare Boethius’ and Swinburne’s understanding of God’s relationship with time.',
  ),
  ...q(
    'religious-language-1',
    'To what extent does Aquinas’ analogy allow meaningful talk about God?',
    '‘The via negativa is the only acceptable way of speaking about God.’ Discuss.',
  ),
  ...q(
    'religious-language-2',
    'Evaluate the view that the verification principle shows religious language to be meaningless.',
    '‘Mitchell gives the most convincing response in the falsification debate.’ Discuss.',
  ),

  /* Religion and ethics, Year 12 */
  ...q(
    'natural-law',
    'To what extent is natural law a helpful method of moral decision-making?',
    '‘The doctrine of double effect cannot justify any action.’ Discuss.',
    'Evaluate the view that human nature is orientated towards the good.',
  ),
  ...q(
    'situation-ethics',
    '‘Situation ethics makes moral decisions entirely subjective.’ Discuss.',
    'Assess whether Fletcher’s understanding of agape is really religious.',
    'To what extent is situation ethics a helpful method of moral decision-making?',
  ),
  ...q(
    'kantian-ethics',
    '‘Kantian ethics is too abstract to be useful in practical moral decisions.’ Discuss.',
    'Evaluate the view that Kant is right to ignore emotion in moral decision-making.',
    'To what extent is duty the best basis for deciding what is right?',
  ),
  ...q(
    'utilitarianism',
    '‘It is impossible to measure pleasure and then reach a moral decision.’ Discuss.',
    'To what extent is Mill’s utilitarianism an improvement on Bentham’s?',
    'Evaluate the view that utilitarianism is a helpful method of moral decision-making.',
  ),
  ...q(
    'euthanasia',
    '‘The religious idea of the sanctity of life has no meaning in 21st-century medical ethics.’ Discuss.',
    'Assess whether natural law or situation ethics provides the better approach to euthanasia.',
    'To what extent should a person have complete autonomy over their own life and death?',
  ),
  ...q(
    'business-ethics',
    '‘Corporate social responsibility is nothing more than hypocritical window-dressing.’ Discuss.',
    'Assess whether Kantian ethics provides a better approach to business ethics than utilitarianism.',
    'Evaluate the view that globalisation discourages good business ethics.',
  ),
  /* Religion and ethics, Year 13 */
  ...q(
    'meta-ethics',
    '‘Moral statements are simply expressions of emotion.’ Discuss.',
    'To what extent is intuitionism a convincing account of the meaning of “good”?',
  ),
  ...q(
    'conscience',
    'Critically compare Aquinas’ and Freud’s understanding of conscience.',
    '‘Conscience is just an umbrella term for culture, upbringing and education.’ Discuss.',
  ),
  ...q(
    'sexual-ethics',
    '‘Sexual behaviour is a private matter and should not be governed by religious teaching.’ Discuss.',
    'Assess whether any normative ethical theory is useful in deciding questions of sexual ethics.',
  ),

  /* Developments in Christian thought, Year 12 */
  ...q(
    'augustine-human-nature',
    '‘Augustine’s view of human nature is too pessimistic.’ Discuss.',
    'To what extent is Augustine right that sin means humans can never be morally good?',
    'Evaluate the view that Augustine’s teaching on the Fall is wrong.',
  ),
  ...q(
    'death-afterlife',
    '‘Heaven and hell are states of mind, not places.’ Discuss.',
    'To what extent is purgatory a helpful Christian idea?',
    'Evaluate the view that God’s judgement takes place immediately after death.',
  ),
  ...q(
    'knowledge-of-god',
    '‘God can be known through reason alone.’ Discuss.',
    'To what extent has the Fall removed all natural human knowledge of God?',
    'Evaluate the view that faith is a sufficient reason for belief in God.',
  ),
  ...q(
    'person-of-jesus',
    '‘Jesus was no more than a teacher of wisdom.’ Discuss.',
    'To what extent was Jesus a political liberator?',
    'Evaluate the view that Jesus’ relationship with God was truly unique.',
  ),
  ...q(
    'christian-moral-principles',
    '‘The Bible is a comprehensive moral guide.’ Discuss.',
    'To what extent are Christian ethics distinctive?',
    'Evaluate the view that the principle of love is sufficient to live a good life.',
  ),
  ...q(
    'christian-moral-action',
    '‘Christians should always obey the state.’ Discuss.',
    'To what extent is Bonhoeffer’s theology relevant today?',
    'Evaluate the view that Bonhoeffer puts too much emphasis on suffering.',
  ),
  /* Developments in Christian thought, Year 13 */
  ...q(
    'pluralism-theology',
    '‘If Christ is the truth, there can be no other means of salvation.’ Discuss.',
    'To what extent does theological pluralism undermine central Christian beliefs?',
  ),
  ...q(
    'pluralism-society',
    '‘Christian communities should not seek to convert people of other faiths.’ Discuss.',
    'To what extent has inter-faith dialogue contributed to social cohesion?',
  ),
  ...q(
    'gender-society',
    '‘Official Christian teaching should resist secular views of gender.’ Discuss.',
    'To what extent is the idea of family entirely culturally determined?',
  ),
  ...q(
    'gender-theology',
    'Critically compare Ruether’s and Daly’s feminist theologies.',
    '‘Christianity is essentially sexist.’ Discuss.',
  ),
  ...q(
    'secularism',
    '‘Spiritual values are just human values.’ Discuss.',
    'To what extent is Christianity a cause of personal and social problems?',
  ),
  ...q(
    'liberation-theology',
    '‘Liberation theology has not engaged with Marxism fully enough.’ Discuss.',
    'Evaluate the view that Christianity tackles social issues more effectively than Marxism.',
  ),
]

export function questionsFor(topic: string) {
  return EXAM_QUESTIONS.filter((x) => x.topic === topic)
}
