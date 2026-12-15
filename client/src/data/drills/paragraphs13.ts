import type { ParagraphTask } from './types'

/** Paragraph drills for the Year 13 topics, each with a Level 4 and a Level 6 model. */
export const PARAGRAPHS13: ParagraphTask[] = [
  {
    id: 'p-nature-of-god',
    topic: 'nature-of-god',
    task: 'Evaluate whether Boethius succeeds in reconciling God’s omniscience with human free will.',
    hint: 'Explain the eternal present precisely, then test it with Swinburne’s objection.',
    level4:
      'Boethius argued in The Consolation of Philosophy that God is eternal, meaning he sees all of time at once. This means God does not foresee our actions but sees them in an eternal present, so his knowledge does not cause them, just as seeing someone walking does not make them walk. This is a strong solution because it keeps both omniscience and free will. However, Swinburne argued that a timeless God could not act in the world or answer prayers. Overall, Boethius is fairly successful.',
    level6:
      'Boethius’ solution works by removing the “fore” from foreknowledge: if God possesses all of his life “all at once”, he does not predict my choice tomorrow but sees it as I make it, and seeing an action, like watching someone walk, does not cause it. His distinction between simple and conditional necessity sharpens the point, since my choice is necessary only in the harmless sense that, if God sees it, it is happening. This answers the logical problem well. But it creates a theological one: a God for whom nothing is past or future cannot respond to prayer, change his mind, or enter into the relationships the Bible describes, which is Swinburne’s objection. Boethius could reply that God’s timeless response is present to every moment of time, yet a response that was always already given is hard to distinguish from no response at all. Boethius therefore reconciles omniscience with freedom, but only at the cost of the personal God most Christians worship, which makes his success logical rather than religious.',
    difference: [
      'It explains exactly how the eternal present solves the problem, including conditional necessity.',
      'It shows the cost of the solution, not just an unrelated objection.',
      'It gives Boethius a reply and evaluates it before judging.',
    ],
  },
  {
    id: 'p-religious-language-1',
    topic: 'religious-language-1',
    task: 'Evaluate whether Aquinas’ analogy allows meaningful talk about God.',
    hint: 'Ask what “God is good” actually tells us on Aquinas’ account.',
    level4:
      'Aquinas argued that religious language is analogical, meaning it is neither univocal nor equivocal. Through the analogy of attribution, we call God good because he is the cause of goodness in creatures. Through the analogy of proportion, God is good in a way that is proportionate to his nature. This is successful because it allows us to say something about God without making him too human. However, critics argue that analogy is too vague. Overall, analogy allows some meaningful talk about God.',
    level6:
      'Analogy is meant to steer between two failures: univocal language makes God a bigger version of us, while equivocal language says nothing at all. The analogy of attribution gives “God is good” real content, since it tells us God is the source of the goodness we see in creatures, as healthy urine shows health in the animal. But this only tells us what God causes, not what God is; a cause need not resemble its effect. The analogy of proportion tries to say more, that God is good in the way proper to God, yet since we do not know God’s nature, we cannot know what that proportion is, so the statement risks becoming empty. A Thomist would reply that analogy was never meant to give full knowledge, only true knowledge within limits. That is fair, but it means analogy secures meaningful language only for those who already accept a causal link between God and creation. Analogy therefore allows meaningful talk about God, but meaning of a thin kind, which is why many believers combine it with symbol and the via negativa.',
    difference: [
      'It explains what problem analogy solves before testing it.',
      'It evaluates each form of analogy separately, with a precise problem for each.',
      'Its judgement specifies how much meaning analogy secures.',
    ],
  },
  {
    id: 'p-religious-language-2',
    topic: 'religious-language-2',
    task: 'Evaluate whether Ayer’s verification principle shows religious language to be meaningless.',
    hint: 'Use the self-refutation objection, and Hick, but ask what survives of Ayer’s challenge.',
    level4:
      'Ayer argued in Language, Truth and Logic that a statement is only meaningful if it is analytic or can be verified by experience. Statements like “God exists” cannot be verified, so they are meaningless. However, the verification principle cannot itself be verified, so it is meaningless by its own standard. Also, Hick argued that religious statements could be verified after death. Therefore, Ayer does not show that religious language is meaningless.',
    level6:
      'Ayer’s principle fails as a criterion of meaning, because it cannot meet its own test: it is neither true by definition nor verifiable by experience. Hick’s eschatological verification adds that “God exists” may be verifiable after all, at least in principle, after death. These replies show that religious language is not meaningless in Ayer’s sense. But they do not dispose of his challenge entirely. Ayer’s deeper point is that a statement should make some difference to what we could expect to experience, and many religious claims are framed so that nothing in this life could count for or against them. Hick’s reply concedes this, since it moves verification beyond death. The verification principle therefore fails to show that religious language is meaningless, but it succeeds in exposing that religious claims are unlike ordinary factual claims, which is why later thinkers such as Wittgenstein looked for meaning in use rather than in verification.',
    difference: [
      'It explains why the self-refutation objection works.',
      'It argues that something of Ayer’s challenge survives, rather than declaring total victory.',
      'It links the conclusion forward to Wittgenstein, showing understanding of the debate.',
    ],
  },
  {
    id: 'p-meta-ethics',
    topic: 'meta-ethics',
    task: 'Evaluate whether emotivism gives a convincing account of moral language.',
    hint: 'Test emotivism against the fact that we argue about morality.',
    level4:
      'Ayer argued that moral statements are not facts but expressions of feelings, so “stealing is wrong” means something like “boo to stealing”. This is convincing because moral arguments often involve strong emotions and are hard to settle. However, emotivism suggests that morality is just personal opinion, so we cannot say that the Holocaust was really wrong. Moore’s intuitionism offers an alternative. Overall, emotivism is partly convincing but has serious problems.',
    level6:
      'Emotivism explains something its rivals struggle with: why moral disagreements are so emotional and so hard to settle. If “stealing is wrong” expresses disapproval rather than stating a fact, it is no surprise that no observation decides the matter, and Ayer can avoid the mysterious moral properties Moore’s intuitionism needs. Its weakness is that we treat moral claims as things we can argue about and be mistaken about, not just as attitudes. If I say “stealing is wrong” and you say “stealing is not wrong”, we seem to contradict each other, yet two expressions of feeling cannot contradict. Ayer replies that moral argument is really about the facts of a case, and once those are agreed, only attitudes remain. But that seems false: two people can agree on every fact about capital punishment and still disagree morally, and still feel they are disagreeing about something. Emotivism therefore convincingly describes the emotional side of moral language, but not its logic, which suggests it captures what moral statements do while missing what they claim.',
    difference: [
      'It gives emotivism genuine credit, explaining what it gets right.',
      'It uses a precise objection (contradiction) rather than “morality is opinion”.',
      'It answers Ayer’s reply with a counter-example and reaches a nuanced judgement.',
    ],
  },
  {
    id: 'p-conscience',
    topic: 'conscience',
    deck: 'guilt',
    task: 'Evaluate whether Freud’s account of conscience is more convincing than Aquinas’.',
    hint: 'Compare them on one thing both must explain: guilt.',
    level4:
      'Aquinas believed that conscience is reason making moral decisions, made up of synderesis, the instinct to do good, and conscientia, applying reason to situations. Freud believed that conscience comes from the super-ego, which is formed in childhood from the values of our parents and society, and makes us feel guilt. Freud’s view is convincing because it explains why people feel guilt about things that are not wrong. However, Aquinas’ view explains how we can reason about right and wrong. Overall, both have strengths.',
    level6:
      'Guilt is the clearest test between them. Freud explains what Aquinas cannot: guilt that does not track wrongdoing, such as shame about harmless desires or about breaking a parent’s arbitrary rule. If conscience were simply reason, as Aquinas’ conscientia suggests, such irrational guilt would be hard to account for, whereas a super-ego formed from internalised parental and social demands predicts it. But Aquinas explains what Freud cannot: guilt that runs against upbringing, as when someone raised to accept injustice comes to see that it is wrong. A super-ego that only echoes society cannot easily criticise society, yet conscience often does, and Aquinas’ distinction between vincible and invincible ignorance even explains how a well-meaning conscience can be mistaken. Freud is therefore more convincing about the feeling of conscience, but Aquinas about its authority; the strongest view may be that guilt is psychological in origin but can be educated by reason, which keeps the best of each.',
    difference: [
      'It compares the two on a single test (guilt), point by point.',
      'Each side explains what the other cannot, with precise examples.',
      'Its judgement combines the two in a justified way, not just “both have strengths”.',
    ],
  },
  {
    id: 'p-conscience-god',
    topic: 'conscience',
    deck: 'god',
    task: 'Evaluate the view that conscience is the voice of God.',
    hint: 'Separate Newman’s “voice” view from Aquinas’ “God-given reason” view, and test Freud’s projection theory for the genetic fallacy.',
    level4:
      'Some people believe conscience is the voice of God, such as Newman, who said it was the “aboriginal Vicar of Christ”. Aquinas also believed conscience came from God, because God gave us reason. However, Freud argued that conscience is the super-ego and that God is a projection of the father figure, so conscience is not from God. Freud’s view is more convincing because it is based on psychology rather than faith. Therefore conscience is probably not the voice of God.',
    level6:
      'The claim needs splitting, because “voice of God” can mean two different things. In Newman’s strong sense, conscience is God speaking directly, “the aboriginal Vicar of Christ”; but then it should not err, and it plainly does: Eichmann claimed his conscience would have troubled him only had he disobeyed. Aquinas never held this view. For him conscience is “not a power, but an act” of reason, so God is present only as the giver of synderesis, which expects error in its application and survives the Eichmann case. Freud’s objection is that the felt authority of conscience is the internalised father, with God the same father projected outward. That explains the experience well, but it does not show God is absent: to argue that a belief is false because of how it arose is the genetic fallacy. So conscience is not God’s voice in Newman’s sense, but Freud has not refuted Aquinas’ weaker claim that God is its ultimate source; that claim stands or falls with natural law itself.',
    difference: [
      'It distinguishes two versions of the claim and evaluates each, instead of treating “religious views” as one.',
      'It uses evidence (Eichmann) to defeat a specific version, not religion in general.',
      'It names the flaw in Freud’s argument (the genetic fallacy) rather than preferring “psychology” to “faith”.',
    ],
  },
  {
    id: 'p-conscience-decisions',
    topic: 'conscience',
    deck: 'decisions',
    task: 'Assess whether Aquinas or Freud gives the better account of moral decision-making.',
    hint: 'Ask what each account is for: describing how people decide, or showing how they should.',
    level4:
      'Aquinas thought that we make moral decisions using reason, applying synderesis to situations through conscientia. Freud thought decisions are made by the ego, which balances the id and the super-ego. Freud’s view is more realistic because people often make decisions based on emotions and upbringing. However, Aquinas’ view is better for ethics because it tells us how to make good decisions. Overall Aquinas is slightly better.',
    level6:
      'The two accounts answer different questions, and the better account depends on which one ethics needs answered. As a description, Freud is stronger: most decisions are fast, emotional and shaped by upbringing, and the ego’s compromise between id and super-ego fits evidence such as Haidt’s finding that intuitions come first and reasons are found afterwards. Milgram’s subjects, obeying authority against their own distress, are what an authoritarian super-ego predicts. Yet Freud cannot say which compromise is right, only which is healthy, whereas Aquinas can: conscientia applying “do good and avoid evil” to the facts gives a standard against which a decision can be judged, and the idea of vincible ignorance explains why we can be blamed for not reasoning harder. Even Milgram supports this, since about a third of his subjects refused, which reason resisting pressure explains better than any balance of id and super-ego. Freud describes how we usually decide; Aquinas explains how we can decide well, and since moral decision-making is about deciding well, Aquinas gives the better account.',
    difference: [
      'It identifies what each account is trying to do before judging them.',
      'It uses the same evidence (Milgram) for both sides, showing control of the material.',
      'Its judgement follows from a stated criterion, not a vague “slightly better”.',
    ],
  },
  {
    id: 'p-conscience-reason',
    topic: 'conscience',
    deck: 'reason',
    task: 'To what extent is conscience linked to reason?',
    hint: 'Bring in evidence about how people actually judge (Hume, Haidt, Damasio, Piaget), then decide which part leads.',
    level4:
      'Aquinas believed conscience is linked to reason because conscientia is reason applying moral principles. Freud believed conscience is linked to the unconscious mind because the super-ego develops in childhood and we are not aware of it. There is evidence for both views. Some psychologists say that people make moral decisions based on feelings. However, people can also think about moral problems and change their minds. Therefore conscience is linked to both reason and the unconscious.',
    level6:
      'Conscience is linked to both, but the evidence shows reason and the unconscious doing different jobs. Its starting point is not rational: Haidt found that people judge by intuition and reason afterwards, and Piaget found that young children obey rules simply because adults impose them, much as Freud’s account of an internalised parent predicts. Nor can reason work alone, since Damasio’s patient Elliot kept his reasoning after frontal-lobe damage yet could no longer decide anything, because he had lost the feelings that give choices weight. But none of this shows conscience is unconscious through and through. The same research shows reflection and argument do change intuitions, and Kohlberg found mature adults reasoning to principles that overrule the laws of their own society, which a super-ego built from society cannot do. So conscience is linked to the unconscious for its raw material and to reason for its authority: emotion supplies the urgency and reason the direction, which makes Aquinas’ view closer to the truth than Freud’s, provided reason is understood as working on feelings rather than replacing them.',
    difference: [
      'It uses modern evidence on both sides, rather than repeating Aquinas and Freud.',
      'It gives a precise both/and judgement, stating which part leads and why.',
      'It turns Freud’s strongest evidence into a limited concession, not a defeat.',
    ],
  },
  {
    id: 'p-conscience-exists',
    topic: 'conscience',
    deck: 'exists',
    task: 'Evaluate whether conscience is just an umbrella term for culture, environment, genetics and education.',
    hint: 'Use Aquinas’ “not a power, but an act”, then test the umbrella view against someone who defied every factor on the list.',
    level4:
      'Some people argue that conscience does not really exist and is just an umbrella term for things like culture, upbringing, genetics and education. This is supported by Freud, who said conscience comes from our parents. Evolution also explains why we have moral feelings. However, religious people like Aquinas believe conscience exists because God gave us reason. I think conscience is probably a mixture of these factors, so it is mostly an umbrella term.',
    level6:
      'The umbrella view is right that there is no separate “conscience” in the mind, but wrong to conclude that the word names nothing real. Every factor on the list plainly shapes conscience: culture and education its content, upbringing its strength, as Freud showed, genetic temperament its sensitivity, and evolution, as Darwin argued, the existence of moral feelings at all. Yet this does not refute Aquinas, who never claimed conscience was a separate organ; he says “conscience is not a power, but an act”, the act of reason judging our conduct. The real test is whether that act adds anything to the factors feeding it. Franz Jägerstätter suggests it does: he refused to fight for Hitler against the expectations of his society, his upbringing and even his bishop, and was executed for it in 1943. One can trace the influences he drew on, but not the weighing of them against each other, which is exactly what “conscience” names. So conscience is an umbrella term for its sources, but not for the activity of judging between them, and that activity is real.',
    difference: [
      'It concedes the umbrella view’s strongest point before showing where it fails.',
      'It uses Aquinas precisely (“an act”) to dissolve a false opposition.',
      'A concrete case (Jägerstätter) does the evaluative work, not a bare assertion.',
    ],
  },
  {
    id: 'p-sexual-ethics',
    topic: 'sexual-ethics',
    task: 'Evaluate whether natural law gives useful guidance on sexual ethics today.',
    hint: 'Test the move from the purpose of sex to rules about relationships.',
    level4:
      'Natural law argues that the purpose of sex is reproduction, which is one of Aquinas’ primary precepts. Therefore, sex should only take place within marriage and should be open to new life, which is why the Catholic Church opposes contraception and homosexual acts. This gives clear and consistent guidance. However, many people today think this is out of date, because society is more accepting and sex can also be about love. Overall, natural law is not very useful today.',
    level6:
      'Natural law’s guidance is clear and consistent, which is a genuine strength in an area where secular ethics often reduces to consent alone. But its conclusions depend on a single step: from the claim that sex is naturally ordered to reproduction, to the claim that every sexual act must remain open to it. The first claim is biologically true; the second does not follow, since humans use many faculties for more than one purpose, and Catholic teaching itself recognises a unitive purpose of sex alongside the procreative one. If sex also exists to unite a couple, then a faithful same-sex or infertile relationship fulfils at least one of its natural purposes, which suggests that natural law’s own premises could support more than the Church concludes. A defender would answer that the two purposes cannot be separated, but that claim needs an argument natural law does not obviously supply. Natural law is therefore useful in asking what sex is for, but its traditional answers rest on a weaker inference than its clarity suggests.',
    difference: [
      'It credits the theory’s clarity before criticising it.',
      'It locates the exact weak step in the argument, rather than calling it out of date.',
      'It uses the theory’s own unitive purpose against its conclusions.',
    ],
  },
  {
    id: 'p-pluralism-theology',
    topic: 'pluralism-theology',
    task: 'Evaluate whether Hick’s pluralism is compatible with Christian belief.',
    hint: 'Ask what Hick has to change in Christianity, and whether that change is acceptable.',
    level4:
      'John Hick argued that all major religions are different responses to the same ultimate reality, the Real. He called for a “Copernican revolution” where God, not Christianity, is at the centre. This is attractive because it means a loving God would not condemn people of other religions. However, it goes against John 14:6, “No one comes to the Father except through me”. Also, it suggests that Jesus was not uniquely God. Overall, Hick’s pluralism is difficult to reconcile with Christianity.',
    level6:
      'Hick’s pluralism begins from a Christian premise, that God is loving and wills everyone’s salvation (1 Timothy 2:4), and asks how such a God could make salvation depend on the accident of where one is born. That question is powerful because it uses Christianity’s own logic. But Hick’s answer requires changing what Christianity says about Christ. If all faiths are equally valid responses to the Real, then the incarnation cannot be literally unique, and Hick indeed came to treat it as a myth, a way of expressing devotion rather than a fact. Rahner’s inclusivism shows that the original question can be answered without this cost: God may save people through Christ without their knowing him. Hick would object that “anonymous Christian” is patronising, but that is a matter of tone, not truth. Hick’s pluralism is therefore incompatible with traditional Christian belief, and unnecessary for answering the question that motivates it, since inclusivism keeps both God’s universal love and Christ’s uniqueness.',
    difference: [
      'It shows Hick’s strength comes from a Christian premise.',
      'It identifies the exact cost (the incarnation as myth) rather than quoting John 14:6.',
      'It uses Rahner as an alternative to reach a decisive judgement.',
    ],
  },
  {
    id: 'p-pluralism-society',
    topic: 'pluralism-society',
    task: 'Evaluate whether Christians should seek to convert people of other faiths.',
    hint: 'Compare Redemptoris Missio with scriptural reasoning, and ask if mission and dialogue conflict.',
    level4:
      'Some Christians believe they should convert others because of the Great Commission in Matthew 28, “go and make disciples of all nations”. Redemptoris Missio says that mission is still urgent. However, in a multi-faith society, trying to convert people may cause tension, and many Christians prefer inter-faith dialogue, such as scriptural reasoning, which aims at understanding rather than conversion. Overall, Christians should share their faith but respect other people’s beliefs.',
    level6:
      'The question assumes that mission and dialogue pull in opposite directions, but the major church documents deny this. Redemptoris Missio holds that dialogue is part of the Church’s mission, while insisting that proclaiming Christ remains essential; the Church of England’s Sharing the Gospel of Salvation likewise encourages Christians to share their faith with people of other faiths, sensitively and respectfully. If Christianity is true, refusing ever to share it would be strange, even uncharitable. The real issue is method. Scriptural reasoning shows that people can hold their convictions firmly while reading each other’s scriptures without trying to convert, and such encounters often build the trust that honest witness requires. Critics worry this drifts into relativism, but participants explicitly keep their own commitments. Christians should therefore seek to share their faith, but conversion is the hope of witness, not its method, so dialogue is the way mission is best carried out in a plural society rather than an alternative to it.',
    difference: [
      'It challenges the assumption in the question using the documents themselves.',
      'It reframes the issue as one of method, which drives the argument.',
      'Its judgement resolves the apparent conflict rather than splitting the difference.',
    ],
  },
  {
    id: 'p-gender-society',
    topic: 'gender-society',
    task: 'Evaluate whether Christian teaching on gender roles should change in response to secular views.',
    hint: 'Ask whether change would be following culture or recovering scripture.',
    level4:
      'Traditional Christian teaching, such as Ephesians 5, says that wives should submit to their husbands, and Mulieris Dignitatem says that men and women are equal but have different roles. Secular society believes in equality between men and women, including in work and the family. Some churches have changed, for example by ordaining women. However, other Christians believe the Church should not follow society. Overall, Christian teaching should change to some extent.',
    level6:
      'The objection that change would mean following culture assumes that traditional teaching is itself free of culture, and that is doubtful. Ephesians 5 does tell wives to submit, but it opens with mutual submission (5:21) and asks husbands to love as Christ loved the Church, which in its first-century setting was radical; Galatians 3:28 goes further, saying there is “neither male nor female” in Christ. So a church that moves towards equality may be recovering a strand of its own scripture rather than copying secular society. Mulieris Dignitatem offers a middle way, equal dignity with complementary roles, and rightly resists treating motherhood as lesser. But complementarity becomes harder to defend when it is used to exclude women from roles they are clearly able to fill. Christian teaching should therefore change where it has confused cultural roles with gospel principles, but the test for change should be scripture’s own logic, not secular approval, which gives the Church a reason to change that is its own.',
    difference: [
      'It challenges the assumption that tradition is culture-free.',
      'It uses scripture precisely (5:21, Galatians 3:28) as evidence in the argument.',
      'Its judgement supplies a principled test for when teaching should change.',
    ],
  },
  {
    id: 'p-gender-theology',
    topic: 'gender-theology',
    task: 'Evaluate whether Ruether is more convincing than Daly about the future of Christianity.',
    hint: 'Compare them directly: can Christianity be reformed, or must it be abandoned?',
    level4:
      'Ruether argued in Sexism and God-Talk that Christianity can be reformed, because Jesus challenged the male warrior-messiah and can be seen as the incarnation of Sophia, female wisdom. Daly argued in Beyond God the Father that “if God is male, then the male is God”, and that Christianity is so patriarchal that women should leave it. Ruether is more convincing because she keeps what is good in Christianity. However, Daly is right that Christianity has been very patriarchal. Overall, Ruether is more convincing.',
    level6:
      'Ruether and Daly agree on the diagnosis, that Christianity has used male images of God to justify male power, and differ only on whether the disease is curable. Daly’s case is that it is not: “if God is male, then the male is God”, and since the tradition’s core symbols are male, reform only repaints a patriarchal house. Ruether replies that the tradition contains its own critique of patriarchy. Jesus rejected the role of warrior-messiah, sided with the outcast, and can be seen as the incarnation of Sophia, so Christianity’s centre is not male power but its renunciation. This reply is strong because it is drawn from the Gospels, not imposed on them. Daly would answer that Ruether still needs a male saviour, but Ruether’s point is that it is Christ’s humanity, not his maleness, that saves. Ruether is therefore more convincing, not because reform is more comfortable, but because she shows that the resources for reform lie within Christianity itself, which is precisely what Daly’s argument needs to deny and cannot.',
    difference: [
      'It frames the comparison clearly: same diagnosis, different prognosis.',
      'It compares them point by point, letting each answer the other.',
      'Its judgement explains why Ruether wins, in terms of Daly’s own argument.',
    ],
  },
  {
    id: 'p-secularism',
    topic: 'secularism',
    task: 'Evaluate whether Freud is right that belief in God is wish fulfilment.',
    hint: 'Separate the origin of a belief from its truth.',
    level4:
      'Freud argued in The Future of an Illusion that religion is wish fulfilment: humans are afraid of the world and want a protective father figure, so they invent God. Dawkins also argues that belief in God is a delusion. This is convincing because religion does offer comfort in difficult times. However, Freud cannot prove that God does not exist, and many religious beliefs are not comforting, such as hell. Overall, Freud makes a good point but does not disprove God.',
    level6:
      'Freud is careful to call religion an illusion rather than a delusion: a belief driven by wishes, which may in principle be true. That care exposes the limit of his argument. Showing why people want a belief does not show that the belief is false, since the origin of a belief and its truth are separate questions; otherwise we would have to reject any comforting belief, including the belief that our friends love us. Freud’s account is still damaging in another way, because if belief in God can be fully explained by wishes, the believer loses one reason for thinking it true. But this explanation fits some features of religion poorly: a God who judges, demands sacrifice and threatens hell is hardly what wishful thinking would invent. A Christian might even turn the argument round, since atheism can fulfil the wish to be free of judgement. Freud is therefore right that wishes shape religious belief, but wrong to think this settles whether God exists, which makes his argument a challenge to believers’ motives rather than to their beliefs.',
    difference: [
      'It uses Freud’s own precise term, “illusion”, to set up the argument.',
      'It names the logical point (origin versus truth) and illustrates it.',
      'It fairly credits what Freud’s argument still achieves before judging.',
    ],
  },
  {
    id: 'p-liberation-theology',
    topic: 'liberation-theology',
    task: 'Evaluate whether liberation theology was right to use Marxist analysis.',
    hint: 'Separate Marx’s analysis of society from his atheism and theory of class struggle.',
    level4:
      'Liberation theology began in Latin America, where many people lived in poverty. Theologians like Gutiérrez used Marx’s ideas of alienation and exploitation to understand the structural causes of poverty. This helped the Church focus on the preferential option for the poor. However, Marx was an atheist and believed in class struggle, which could lead to violence, and the Vatican criticised liberation theology in 1984. Overall, liberation theology was partly right to use Marx.',
    level6:
      'Liberation theologians claimed to use Marx as a tool of analysis, not as a worldview: his account of exploitation and alienation helped show that poverty in Latin America was not bad luck but the product of economic structures, which they called social sin. On that narrow use, they were right, since a Church committed to the poor needs to understand why they are poor, and Marx offered the sharpest available analysis. The 1984 Vatican Instruction questioned whether the separation is possible. Marx’s analysis is bound up with class struggle, which divides humanity into enemies and can justify violence, and with a materialism that reduces salvation to politics. This criticism has force, but it targets an uncritical use of Marx, which the best liberation theologians, such as Gutiérrez, explicitly rejected, insisting that liberation includes freedom from sin. Liberation theology was therefore right to use Marxist analysis, but only because it subordinated that analysis to the gospel; where the analysis began to set the agenda, the Vatican’s warning was justified.',
    difference: [
      'It separates analysis from worldview, which structures the argument.',
      'It presents the Vatican’s criticism accurately and then tests it.',
      'Its judgement draws a precise line between legitimate and illegitimate use.',
    ],
  },
]
