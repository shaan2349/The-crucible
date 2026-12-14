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

/**
 * Further questions so that every topic has six, written from the
 * specification's own debates in OCR's question styles. Ids continue each
 * topic's numbering, so saved essays keep pointing at the right question.
 */
const MORE: Record<string, string[]> = {
  'ancient-influences': [
    'To what extent was Aristotle’s understanding of the four causes more convincing than Plato’s Forms?',
    '‘The Prime Mover is a useful way of understanding God.’ Discuss.',
    'Evaluate the view that Plato’s theory of the Forms is a convincing account of reality.',
  ],
  'soul-mind-body': [
    'To what extent can materialism explain consciousness?',
    'Critically compare Plato’s and Aristotle’s views of the soul.',
    '‘Dualism has no good answer to the materialist critique.’ Discuss.',
  ],
  'arguments-observation': [
    '‘Teleological arguments can be defended against the challenge of chance.’ Discuss.',
    'Critically assess Aquinas’ cosmological argument.',
    'To what extent do arguments from observation contain logical fallacies that cannot be overcome?',
  ],
  'arguments-reason': [
    'To what extent does the ontological argument justify belief in God?',
    '‘Kant’s criticisms defeat the ontological argument.’ Discuss.',
    'Evaluate whether Anselm’s second form of the ontological argument succeeds.',
  ],
  'religious-experience': [
    '‘Personal testimony is enough to support the validity of religious experiences.’ Discuss.',
    'To what extent does religious experience provide a basis for belief in God?',
    'Evaluate the view that conversion experiences are better explained psychologically than religiously.',
  ],
  'problem-of-evil': [
    '‘It is not possible to successfully defend monotheism in the face of evil.’ Discuss.',
    'Critically compare Augustine’s and Hick’s theodicies.',
    'To what extent does the existence of natural evil challenge belief in God?',
  ],
  'nature-of-god': [
    'To what extent are the attributes of God compatible with each other?',
    '‘Boethius gives the most useful understanding of the relationship between God and time.’ Discuss.',
    'Evaluate the view that God’s attributes are limited by logical possibility.',
    'Assess whether God can justly judge human actions he knows in advance.',
  ],
  'religious-language-1': [
    'Critically compare the via negativa and the via positiva as ways of speaking about God.',
    '‘Religious language is only comprehensible if understood as symbolic.’ Discuss.',
    'Evaluate Tillich’s view that religious language is symbolic.',
    'To what extent does the apophatic way enable effective understanding of theological discussion?',
  ],
  'religious-language-2': [
    'Critically compare the views of Aquinas and Wittgenstein on religious language.',
    '‘Religious language is meaningful but not cognitive.’ Discuss.',
    'To what extent did any participant in the falsification symposium present a convincing approach?',
    'Evaluate the view that Hick’s eschatological verification answers the challenge of logical positivism.',
  ],
  'natural-law': [
    '‘Natural law is too rigid to be useful in modern society.’ Discuss.',
    'To what extent can a judgement about right and wrong be based on achieving a telos?',
    'Critically assess Aquinas’ four tiers of law.',
  ],
  'situation-ethics': [
    '‘Agape is the only principle Christians need.’ Discuss.',
    'Evaluate Fletcher’s four working principles.',
    'Critically compare situation ethics with natural law as Christian approaches to ethics.',
  ],
  'kantian-ethics': [
    'To what extent is Kantian ethics a helpful method of moral decision-making?',
    '‘Kant’s categorical imperative gives clear moral guidance.’ Discuss.',
    'Evaluate the view that Kant’s ethics fails because it ignores consequences.',
  ],
  utilitarianism: [
    '‘Rule utilitarianism is more convincing than act utilitarianism.’ Discuss.',
    'To what extent can a moral judgement be based on maximising utility?',
    'Critically assess Bentham’s hedonic calculus.',
  ],
  euthanasia: [
    '‘There is no moral difference between killing and letting die.’ Discuss.',
    'To what extent is quality of life a better guide than sanctity of life in end-of-life decisions?',
    'Evaluate the view that voluntary euthanasia should be legal.',
  ],
  'business-ethics': [
    '‘Good ethics is good business.’ Discuss.',
    'To what extent can human beings flourish in the context of capitalism and consumerism?',
    'Evaluate the view that whistle-blowing is always morally right.',
  ],
  'meta-ethics': [
    '‘What is meant by the word “good” is the defining question in the study of ethics.’ Discuss.',
    'To what extent do ethical terms such as good and bad have an objective factual basis?',
    'Critically compare naturalism and emotivism.',
    '‘People just know what is right and wrong.’ Discuss.',
  ],
  conscience: [
    'To what extent is conscience linked to reason?',
    '‘Freud’s account of guilt is more convincing than Aquinas’.’ Discuss.',
    'Evaluate the view that conscience is the voice of God.',
    'Assess whether Aquinas or Freud gives the better account of moral decision-making.',
  ],
  'sexual-ethics': [
    'To what extent do religious beliefs still have a role in sexual ethics?',
    '‘Natural law gives the most helpful approach to sexual ethics.’ Discuss.',
    'Evaluate the impact of secularism on attitudes to sexual ethics.',
    'Assess whether utilitarianism provides a better approach to sexual ethics than Kantian ethics.',
  ],
  'augustine-human-nature': [
    '‘There is no such thing as a distinctive human nature.’ Discuss.',
    'To what extent can only God’s grace overcome sin?',
    'Critically assess Augustine’s teaching that original sin affects all human societies.',
  ],
  'death-afterlife': [
    '‘Heaven and hell are symbols of our moral life on earth, not places or states after death.’ Discuss.',
    'To what extent is universalism a convincing Christian belief?',
    'Evaluate the view that heaven is the transformation of the whole of creation.',
  ],
  'knowledge-of-god': [
    '‘Natural knowledge of God is the same as revealed knowledge.’ Discuss.',
    'To what extent is belief in God’s existence sufficient to put one’s trust in him?',
    'Critically assess Calvin’s view of the sense of the divine.',
  ],
  'person-of-jesus': [
    '‘Jesus did not think he was divine.’ Discuss.',
    'To what extent was Jesus more than a political liberator?',
    'Evaluate the view that Jesus’ miracles show he was the Son of God.',
  ],
  'christian-moral-principles': [
    '‘Christian ethics should be based on love alone.’ Discuss.',
    'To what extent are Christian ethics personal rather than communal?',
    'Critically compare theonomous and heteronomous approaches to Christian ethics.',
  ],
  'christian-moral-action': [
    '‘Christians should practise civil disobedience.’ Discuss.',
    'To what extent is it possible always to know God’s will?',
    'Evaluate Bonhoeffer’s teaching on costly grace.',
  ],
  'pluralism-theology': [
    '‘A loving God would not deny any human being salvation.’ Discuss.',
    'To what extent will all good people be saved?',
    'Critically compare exclusivism and inclusivism.',
    'Evaluate Hick’s pluralist theology of religion.',
  ],
  'pluralism-society': [
    '‘Scriptural reasoning relativises religious beliefs.’ Discuss.',
    'To what extent should Christians have a mission to those of no faith?',
    'Evaluate Christian responses to living in a multi-faith society.',
    'Critically compare the Catholic and Church of England responses to other faiths.',
  ],
  'gender-society': [
    '‘Secular views of gender equality have undermined Christian gender roles.’ Discuss.',
    'To what extent is motherhood liberating rather than restricting?',
    'Evaluate Christian responses to changing views of the family.',
    'Assess whether Ephesians 5:22–33 still has authority for Christian families.',
  ],
  'gender-theology': [
    '‘A male saviour cannot save women.’ Discuss.',
    'To what extent can the Christian God be presented in female terms?',
    'Evaluate the view that Christianity should be abandoned rather than reformed.',
    '‘Only women can develop a genuine spirituality.’ Discuss.',
  ],
  secularism: [
    '‘God is an illusion and the result of wish fulfilment.’ Discuss.',
    'To what extent should Christianity play a part in public life?',
    'Evaluate the view that secularism is an opportunity for Christianity.',
    '‘Christianity should be a significant contributor to society’s culture and values.’ Discuss.',
  ],
  'liberation-theology': [
    '‘Christian theology should not engage with atheist secular ideologies.’ Discuss.',
    'To what extent is it right for Christians to give priority to the poor?',
    'Critically assess liberation theology’s use of Marx to analyse social sin.',
    'Evaluate the view that orthopraxis should come before orthodoxy.',
  ],
}

for (const [topic, texts] of Object.entries(MORE)) {
  const start = EXAM_QUESTIONS.filter((x) => x.topic === topic).length
  texts.forEach((text, i) => EXAM_QUESTIONS.push({ id: `${topic}-${start + i + 1}`, topic, text }))
}

export function questionsFor(topic: string) {
  return EXAM_QUESTIONS.filter((x) => x.topic === topic)
}
