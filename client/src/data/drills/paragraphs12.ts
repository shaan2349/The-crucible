import type { ParagraphTask } from './types'

/** Paragraph drills for the Year 12 topics, each with a Level 4 and a Level 6 model. */
export const PARAGRAPHS12: ParagraphTask[] = [
  {
    id: 'p-ancient-influences',
    topic: 'ancient-influences',
    task: 'Evaluate whether Aristotle’s Prime Mover is a convincing explanation of change in the universe.',
    hint: 'Say what the Prime Mover explains, weigh its strongest problem, and decide whether the problem is fatal.',
    level4:
      'Aristotle argued that everything in the universe is moving from potentiality to actuality, so there must be something that causes this change without itself changing. This is the Prime Mover, which is pure actuality and causes motion by attraction, as a final cause. This is convincing because it explains why there is change at all and avoids an infinite regress. However, some people argue that the Prime Mover does not really explain anything because it does not know the universe exists. Overall, the Prime Mover is a fairly convincing explanation of change.',
    level6:
      'The Prime Mover’s strength is that it explains change without starting a regress: because it causes motion only as a final cause, by attraction, it never has to move itself, so the question “what moved the mover?” does not arise. Yet this same feature is its weakness. A cause that acts only by being desired presupposes things already existing and able to desire it; it explains why the universe moves towards perfection, not why there is a universe to move at all. Aristotle could reply that the universe is eternal and needs no beginning, but that only moves the problem: an eternal universe still needs a reason for its existence, which a final cause alone cannot give. The Prime Mover is therefore convincing as an account of the direction of change, but not as a complete explanation of the universe, which is precisely why Aquinas later had to add an efficient, creating cause.',
    difference: [
      'It argues from the start: the first sentence makes a claim and gives the reason for it.',
      'It turns the strength into the weakness, showing real analysis instead of a list of points.',
      'It gives Aristotle a reply, answers it, and reaches a precise judgement that answers the task.',
    ],
  },
  {
    id: 'p-soul-mind-body',
    topic: 'soul-mind-body',
    task: 'Evaluate Ryle’s claim that dualism is a category error.',
    hint: 'Explain the category error precisely, then test whether it really defeats Descartes.',
    level4:
      'Gilbert Ryle criticised Descartes’ dualism in The Concept of Mind, calling it “the ghost in the machine”. He argued that dualism makes a category error, like a visitor who sees all the colleges and libraries of a university and then asks where the university is. The mind is not a separate thing but the way the body behaves. This is a strong argument because it explains the mind without needing a soul. However, dualists would say that Ryle cannot explain consciousness. Therefore, Ryle makes a good point, but dualism is still possible.',
    level6:
      'Ryle’s charge is not that dualism is false but that it is confused: talking of the mind as a thing alongside the body is like the visitor who sees every college and library and then asks where the university is. If he is right, Descartes’ argument from doubt collapses, because being able to doubt my body while not doubting my mind shows only that “mind” and “body” are different kinds of concept, not different substances. This is Ryle’s real strength. However, the analogy assumes what it needs to prove. The university obviously is its colleges organised in a certain way; whether consciousness is just behaviour organised in a certain way is the very question at issue, and the felt quality of experience, the pain itself, does not look like a disposition to behave. Ryle therefore succeeds in exposing a weakness in Descartes’ reasoning, but not in showing that consciousness can be explained away, so dualism is weakened rather than refuted.',
    difference: [
      'It explains exactly why the category error matters: it undermines Descartes’ argument from doubt.',
      'It criticises Ryle’s analogy itself, instead of simply saying “dualists disagree”.',
      'Its judgement is precise (“weakened rather than refuted”), not a fence-sit.',
    ],
  },
  {
    id: 'p-arguments-observation',
    topic: 'arguments-observation',
    task: 'Evaluate whether Hume’s criticisms defeat the teleological argument.',
    hint: 'Pick Hume’s strongest criticism, test it against Paley, and judge how much damage it does.',
    level4:
      'Hume criticised the design argument in his Dialogues Concerning Natural Religion. He argued that the universe is not very similar to a machine, so the analogy is weak, and that even if it was designed it could be the work of many gods or a junior god. These criticisms are strong because they show the argument cannot prove the God of Christianity. However, Paley wrote after Hume and still found the argument convincing, and many people today still believe in design. Overall, Hume’s criticisms weaken the argument but do not completely defeat it.',
    level6:
      'Hume’s most damaging point is not that the universe is unlike a watch, since Paley could reply that his argument rests on parts working together for a purpose, not on resemblance. It is that, even granting design, the argument cannot reach the God it wants: an imperfect world could be the work of an apprentice god, or a committee of gods. This exposes the gap between “a designer” and “the God of classical theism”. Yet Hume’s criticism attacks what the argument proves, not whether it proves anything at all. A defender like Swinburne can accept that the argument only shows that a designer is probable, and use simplicity to favour one God over many. Hume therefore defeats the argument as a proof of the Christian God, but leaves it standing as a probabilistic case for a designer, which is a far more modest conclusion than Paley intended.',
    difference: [
      'It chooses Hume’s strongest criticism and says why the weaker one fails.',
      'It brings in a defender (Swinburne) to test the criticism, not just “people still believe”.',
      'It distinguishes what the argument can and cannot prove, giving a sharp judgement.',
    ],
  },
  {
    id: 'p-arguments-reason',
    topic: 'arguments-reason',
    task: 'Evaluate whether Kant’s objection that existence is not a predicate defeats the ontological argument.',
    hint: 'Explain the objection exactly, then ask whether it works against Anselm’s second form.',
    level4:
      'Kant argued in the Critique of Pure Reason that existence is not a predicate. This means that saying something exists does not add anything to our idea of it. For example, a hundred real thalers are no different in concept from a hundred imaginary ones. This defeats Descartes’ argument, because Descartes said existence is a perfection that God must have. However, some philosophers think that necessary existence might be different. Therefore, Kant’s objection is a very strong criticism of the ontological argument.',
    level6:
      'Kant’s objection is decisive against Descartes: if existence is not a property but the claim that a concept is instantiated, then listing it among God’s perfections is a mistake, just as a hundred real thalers contain not one coin more than a hundred imagined ones. But it is less clear that it touches Anselm’s second form, which turns not on existence but on necessary existence. A being that cannot fail to exist seems greater than one that can, and necessity does look like a genuine feature of a concept. Even so, Kant has a second line of defence: we may grant that the concept of God includes necessary existence and still deny that anything matches the concept, just as we can reject a triangle entirely without denying it would have three angles. So Kant defeats the argument in every form, though not with the thalers alone; it is his deeper point, that no concept can guarantee its own instantiation, that does the work.',
    difference: [
      'It separates Descartes’ version from Anselm’s second form instead of treating “the argument” as one thing.',
      'It identifies which part of Kant’s case actually does the work.',
      'Its judgement is confident and justified, not “a very strong criticism”.',
    ],
  },
  {
    id: 'p-religious-experience',
    topic: 'religious-experience',
    task: 'Evaluate whether Swinburne’s principle of credulity makes religious experience a reasonable basis for belief.',
    hint: 'Explain the principle, then test it with the best objection and decide whether it survives.',
    level4:
      'Swinburne argued that we should usually believe things are as they seem, which he called the principle of credulity. So if someone experiences God, they should believe God was present unless there is a reason not to. He also argued that we should believe what other people tell us, the principle of testimony. This is a strong argument because we trust our experiences in everyday life. However, some people argue that religious experiences can be caused by drugs or illness. Therefore, Swinburne’s argument is fairly convincing but not certain.',
    level6:
      'Swinburne’s principle of credulity puts the burden of proof on the sceptic: we trust ordinary perception unless we have reason to doubt it, so refusing to trust religious perception without a reason is special pleading. This is a powerful move, because it means critics must give positive grounds for doubt rather than just pointing out that God cannot be proved. The difficulty is that such grounds seem available. Unlike ordinary perceptions, religious experiences conflict across traditions, and their content tends to follow what the person was taught, which suggests expectation rather than perception is doing the work. Swinburne would reply that conflicting details do not cancel a shared core, an awareness of something transcendent, but this core is too thin to support belief in any particular God. Credulity therefore makes religious experience a reasonable basis for believing that something transcendent may exist, but not for the specific beliefs most believers draw from it.',
    difference: [
      'It explains why the principle matters: it shifts the burden of proof.',
      'It chooses a sharper objection (conflicting experiences shaped by tradition) than “drugs or illness”.',
      'It concludes with a qualified, precise judgement about what credulity can and cannot support.',
    ],
  },
  {
    id: 'p-problem-of-evil',
    topic: 'problem-of-evil',
    task: 'Evaluate whether Hick’s soul-making theodicy succeeds in justifying natural evil.',
    hint: 'Explain why Hick needs natural evil, then test that against the worst suffering.',
    level4:
      'John Hick developed Irenaeus’ theodicy in Evil and the God of Love. He argued that humans are made in God’s image but need to grow into his likeness, and this needs a world with challenges and suffering. Natural evil gives us the chance to develop virtues like courage and compassion. This is a strong theodicy because it fits with evolution. However, some suffering, such as children dying of cancer, seems too much to be justified. Overall, Hick’s theodicy is partly successful.',
    level6:
      'Hick’s answer to natural evil is that a world without real dangers could not make souls: if God removed every harm, courage, compassion and responsibility would have no point, and humans would remain morally childish. This gives natural evil a purpose instead of explaining it away, and fits an evolutionary world better than Augustine’s Fall. The problem is the distribution of suffering. Soul-making might justify hardship that challenges us, but it struggles with suffering that destroys people or falls on those too young to grow from it, such as children with terminal illness. Hick replies that suffering must sometimes be undeserved and excessive, or virtue would become calculation, and that everyone reaches God’s likeness eventually. But this second reply depends on universal salvation, which many Christians reject. Hick therefore justifies the existence of natural evil, but only explains its worst forms if we accept universalism, so his theodicy succeeds only at a theological price.',
    difference: [
      'It shows why natural evil is needed, not just that it builds virtue.',
      'It gives Hick’s actual reply (excessive suffering keeps virtue genuine) and tests it.',
      'Its judgement names the cost of accepting the theodicy: universalism.',
    ],
  },
  {
    id: 'p-natural-law',
    topic: 'natural-law',
    task: 'Evaluate whether natural law is too rigid to be useful in modern ethical decisions.',
    hint: 'Separate the primary from the secondary precepts, and test double effect as a source of flexibility.',
    level4:
      'Natural law was developed by Aquinas, who argued that God gave humans a purpose and we can discover it by reason. The primary precepts include preservation of life and reproduction, and secondary precepts are worked out from these. Many people think natural law is too rigid because it says some acts are always wrong, for example contraception. However, the doctrine of double effect allows some flexibility. Therefore, natural law is not completely rigid, but it can be difficult to apply to modern situations.',
    level6:
      'The charge of rigidity is fairest against the secondary precepts as the Catholic Church applies them, not against natural law itself. Aquinas held that the primary precepts are fixed, but that secondary precepts can vary with circumstances, so the theory has more room to adapt than its reputation suggests. The doctrine of double effect adds further flexibility, allowing, for instance, pain relief that may shorten life. Yet double effect also shows where the rigidity lies: it depends on a sharp line between intending and foreseeing a death, so a doctor who gives a lethal dose deliberately is condemned while one who foresees the same result is not, even when the patient’s suffering and wishes are identical. Many find this distinction too thin to bear such moral weight. Natural law is therefore not rigid in principle, but its absolute prohibitions make it least useful in exactly the hard modern cases where guidance is most needed.',
    difference: [
      'It locates the rigidity precisely (secondary precepts and double effect), rather than saying “some people think”.',
      'It uses an example that tests the theory, rather than one that only illustrates it.',
      'Its judgement distinguishes principle from practice.',
    ],
  },
  {
    id: 'p-situation-ethics',
    topic: 'situation-ethics',
    task: 'Evaluate whether agape is a practical basis for making moral decisions.',
    hint: 'Ask what agape actually tells you to do in a hard case, and whether that is enough.',
    level4:
      'Joseph Fletcher argued in Situation Ethics that agape, selfless love, is the only absolute, and we should do whatever is most loving in each situation. This is practical because it is simple and flexible, and it lets people decide each case on its own merits. It also fits Jesus’ teaching, such as healing on the Sabbath. However, it can be hard to know what the most loving action is, because we cannot predict the future. Overall, agape is a fairly practical basis for ethics.',
    level6:
      'Agape looks practical because it is a single, simple principle, but simplicity is not the same as guidance. Fletcher’s own principles show the difficulty: “love wills the neighbour’s good” and “only the end justifies the means” require the agent to calculate the outcomes of each option for everyone affected, which makes situation ethics as dependent on uncertain predictions as utilitarianism. Fletcher would answer that this is simply the burden of moral responsibility, and that rules give a false certainty that can harm people. That reply is fair in extreme cases, such as Mrs Bergmeier’s choice, where rules clearly fail. But in everyday decisions, where most of us lack the information and impartiality the method needs, rules exist precisely because they usually capture what love requires. Agape is therefore a practical guide for rare, extraordinary cases, but a poor one for ordinary moral life, which is where most decisions are made.',
    difference: [
      'It argues that simplicity is not guidance, which is a real analytical point.',
      'It uses Fletcher’s own principles and examples against and for him.',
      'It reaches a judgement that discriminates between kinds of case.',
    ],
  },
  {
    id: 'p-kantian-ethics',
    topic: 'kantian-ethics',
    task: 'Evaluate whether Kant’s ethics fails because it ignores consequences.',
    hint: 'Use the murderer at the door, then ask whether the humanity formula rescues Kant.',
    level4:
      'Kant believed that moral actions should be done out of duty and that consequences do not matter. In the Groundwork he set out the categorical imperative, which includes the formula of universal law. A famous problem is the murderer at the door: Kant said you must not lie even to save your friend. This shows that ignoring consequences can lead to terrible results. However, Kant’s ethics also has strengths, because it treats people with respect. Therefore, Kant’s ethics has some problems but is still useful.',
    level6:
      'Kant does not ignore consequences entirely: whether a maxim can be universalised often depends on what would happen if everyone acted on it. What he denies is that good outcomes make an act right. The murderer at the door shows the cost: refusing to lie, even to save a friend’s life, treats truthfulness as more important than a person, which seems to reverse the priorities of morality. A Kantian can reply using the humanity formula, since the murderer is trying to use me as a means to his crime, and many modern Kantians argue the maxim “lie to murderers to protect the innocent” could be universalised. This rescue is persuasive, but it is no longer Kant’s own position, and it works by building the situation into the maxim, which risks letting any act be justified by describing it narrowly enough. Kant’s ethics therefore does not fail, but it survives the objection only by becoming more flexible than Kant himself allowed.',
    difference: [
      'It corrects the task’s assumption precisely: consequences matter, but don’t make acts right.',
      'It gives the best Kantian reply and then evaluates that reply.',
      'The judgement is nuanced and earned by the argument.',
    ],
  },
  {
    id: 'p-utilitarianism',
    topic: 'utilitarianism',
    task: 'Evaluate whether Mill’s higher and lower pleasures improve on Bentham’s utilitarianism.',
    hint: 'Say what problem Mill was solving, and whether his solution creates a new one.',
    level4:
      'Bentham’s utilitarianism was based on the hedonic calculus, which measured pleasure by things like intensity and duration. Critics called it a “philosophy for swine”, because all pleasures counted the same. Mill improved it by saying that higher pleasures of the mind are better than lower pleasures of the body: “better to be Socrates dissatisfied than a fool satisfied”. This makes utilitarianism more respectable. However, it is elitist, because it says some people’s pleasures are worth more. Overall, Mill does improve on Bentham.',
    level6:
      'Mill’s distinction answers a real weakness in Bentham: if only quantity counts, a life of simple bodily pleasure could outscore a life of learning and friendship, which most people find absurd. By ranking pleasures by quality, Mill captures the intuition that “it is better to be Socrates dissatisfied than a fool satisfied”. But the price is that utilitarianism loses its greatest advantage, a single common measure. Bentham’s calculus was crude, but it allowed choices to be compared; once quality is added, we need a way to weigh a small higher pleasure against a large lower one, and Mill’s test of competent judges simply hands that decision to the educated, which invites the charge of elitism. Mill therefore improves utilitarianism as an account of what makes life valuable, but weakens it as a method of decision, so whether it is an improvement depends on which of those jobs we want the theory to do.',
    difference: [
      'It explains the problem Mill solves and the new problem he creates.',
      'It analyses why elitism arises (the competent judges test), rather than just asserting it.',
      'Its judgement is precise about the sense in which Mill improves on Bentham.',
    ],
  },
  {
    id: 'p-euthanasia',
    topic: 'euthanasia',
    task: 'Evaluate whether autonomy is a convincing basis for allowing voluntary euthanasia.',
    hint: 'Test autonomy against the strongest worry about vulnerable people.',
    level4:
      'Autonomy means a person’s right to make decisions about their own life. Supporters of voluntary euthanasia argue that if someone is suffering and wants to die, they should be allowed to choose. This is a convincing argument because we allow people to make other medical choices, such as refusing treatment. However, religious people argue that life is sacred and only God can take it. There is also the slippery slope argument. Overall, autonomy is a strong basis for euthanasia, but there need to be safeguards.',
    level6:
      'The autonomy argument is strongest where it exposes an inconsistency: we already let competent patients refuse life-saving treatment, so denying them help to die seems to protect a principle at the expense of the person it exists to serve. But autonomy only justifies euthanasia if the choice is genuinely free, and that is exactly what critics doubt. A terminally ill person may feel a burden on family or on stretched care services, so legalisation could turn a right to die into a quiet pressure to die, falling hardest on the vulnerable. Defenders reply that safeguards can test for coercion, yet pressure that comes from a person’s own sense of being a burden is almost impossible to detect from outside. Autonomy is therefore a convincing reason in principle, but a weaker basis for a law, since a law must protect those whose choices are least free as well as those whose choices are most clear.',
    difference: [
      'It argues from a precise inconsistency rather than general “right to choose”.',
      'It explains how the slippery slope actually works (internal pressure), not just names it.',
      'It distinguishes the moral case from the case for a law.',
    ],
  },
  {
    id: 'p-business-ethics',
    topic: 'business-ethics',
    task: 'Evaluate whether “good ethics is good business”.',
    hint: 'Ask whether ethics that pays is really ethics at all, using Kant.',
    level4:
      'Many people argue that good ethics is good business, because companies with a good reputation attract customers and loyal employees. Corporate social responsibility can make a business more profitable in the long run. However, some companies make large profits by acting unethically, for example by using cheap labour abroad. Utilitarians would support ethical business if it creates the most happiness. Overall, good ethics is often good business, but not always.',
    level6:
      'The claim is partly true as a matter of fact: trust, reputation and loyal staff are valuable, and scandals can destroy firms. But it is weakest exactly where ethics matters most. If ethical behaviour is justified because it pays, then it is only a strategy, and when wrongdoing is profitable and unlikely to be discovered, the argument gives no reason to resist. Kant makes the point sharply: a shopkeeper who gives correct change only to protect his reputation acts in accordance with duty, not from duty, and his honesty has no moral worth. A utilitarian might accept this and simply welcome the good outcomes, whatever the motive. Yet that response confirms the problem, since the outcomes are good only while ethics and profit happen to coincide. “Good ethics is good business” is therefore a useful encouragement but a poor foundation, because ethics that depends on paying will be abandoned when it does not.',
    difference: [
      'It tests the slogan’s logic, not just whether it is sometimes true.',
      'It uses Kant’s shopkeeper precisely to make the point.',
      'Its conclusion distinguishes encouragement from foundation.',
    ],
  },
  {
    id: 'p-augustine-human-nature',
    topic: 'augustine-human-nature',
    task: 'Evaluate whether Augustine is right that human nature is corrupted by original sin.',
    hint: 'Separate Augustine’s observation of human weakness from his explanation of it.',
    level4:
      'Augustine believed that because of Adam’s sin, all humans are born with original sin, which corrupts our will and causes concupiscence. He argued in the Confessions that he stole pears just for the pleasure of doing wrong. This shows that humans are naturally sinful. However, Pelagius disagreed and argued that humans can choose to do good. Also, modern science suggests that Adam and Eve were not real people. Overall, Augustine has a point, but his view is too negative.',
    level6:
      'Augustine’s strength lies in his observation, not his explanation. His account of the divided will, wanting the good and failing to do it, matches common experience and Paul’s complaint in Romans 7, and his theft of the pears captures something real: we sometimes do wrong for its own sake. But the claim that this weakness is inherited from Adam is far harder to defend. Evolution makes a single historical Fall difficult to maintain, and holding infants guilty for an ancestor’s choice seems to contradict the justice Augustine attributes to God. A modern Augustinian might reinterpret original sin as the selfishness built into us by nature and society, which keeps the observation while dropping the biology. Augustine is therefore right that human nature is deeply flawed, but wrong about why, and the reinterpreted version is more convincing precisely because it no longer depends on his account of inheritance.',
    difference: [
      'It separates the observation from the explanation, which gives the argument a clear structure.',
      'It uses evidence precisely (Romans 7, the pears) as steps in the argument.',
      'Its judgement is two-sided and justified, not “too negative”.',
    ],
  },
  {
    id: 'p-death-afterlife',
    topic: 'death-afterlife',
    task: 'Evaluate whether purgatory is a coherent Christian belief.',
    hint: 'Test the scriptural case and the theological case separately.',
    level4:
      'Purgatory is the Catholic belief in a state of cleansing after death for those who die in God’s grace but are not yet perfect. Catholics support it with 2 Maccabees, where Judas Maccabeus prays for the dead. However, Protestants reject purgatory because it is not clearly in the Bible, and they believe salvation is by faith alone. Some people also argue that purgatory makes sense because most people are not perfect when they die. Overall, purgatory is a reasonable belief but it is controversial.',
    level6:
      'The case for purgatory is stronger theologically than scripturally. Its biblical support is thin: 2 Maccabees is not accepted as scripture by Protestants, and other passages, such as 1 Corinthians 3, can be read without it. But the theological case is powerful. If heaven means seeing God face to face, and almost no one dies morally perfected, then some transformation after death seems necessary, and purgatory gives a name to it. Protestant reformers objected that it implies salvation can be earned, undermining justification by faith alone, but this reads purgatory as punishment rather than purification; on the modern Catholic view, it is God’s grace completing what it began. Purgatory is therefore coherent, and even answers a real problem; the dispute is less about whether purification is needed than about whether it requires a distinct state, which is a narrower question than either side usually admits.',
    difference: [
      'It divides the argument into scriptural and theological cases and weighs each.',
      'It corrects a misreading in the main objection rather than simply listing it.',
      'Its conclusion sharpens the debate rather than calling it “controversial”.',
    ],
  },
  {
    id: 'p-knowledge-of-god',
    topic: 'knowledge-of-god',
    task: 'Evaluate whether humans can know God through reason alone.',
    hint: 'Compare Calvin and Barth on what sin does to natural knowledge.',
    level4:
      'Natural theology argues that humans can know God through reason and the natural world. Calvin believed everyone has a sensus divinitatis, an innate sense of God, and Romans 1:20 says that God’s qualities can be seen from what has been made. However, Karl Barth rejected natural theology and argued that God can only be known through revelation in Jesus. Also, sin damages our ability to know God. Overall, reason can give some knowledge of God, but revelation is needed too.',
    level6:
      'The question turns on what sin does to reason. Calvin held that everyone has a sense of the divine, and that creation displays God’s glory (Romans 1:20), so natural knowledge of God is real; but he also held that sin so distorts it that people turn it into idolatry, which is why scripture is needed as “spectacles”. Barth went further, arguing that any knowledge reached by human reason produces a God made in our image, which is why he rejected natural theology entirely. Barth’s position has the advantage of consistency, yet it struggles with Romans 1:20, which seems to say that creation does reveal God, enough at least to leave humanity “without excuse”. Calvin’s middle position fits scripture better: reason can know that God exists, but only revelation shows who God is as redeemer. Humans therefore cannot know God through reason alone in any saving sense, but reason does give real, if damaged, knowledge of God’s existence.',
    difference: [
      'It identifies the key question (what sin does to reason) and builds the paragraph around it.',
      'It contrasts Calvin and Barth precisely, using Romans 1:20 as evidence against Barth.',
      'It distinguishes knowing that God exists from knowing God as redeemer.',
    ],
  },
  {
    id: 'p-person-of-jesus',
    topic: 'person-of-jesus',
    task: 'Evaluate whether Jesus was only a teacher of wisdom.',
    hint: 'Test the “only” in the task: what would have to be true for Jesus to be more?',
    level4:
      'Many people see Jesus as a great moral teacher. His teachings, such as the Sermon on the Mount and the parable of the Good Samaritan, are still followed today. However, Christians believe that Jesus was also the Son of God, because of his miracles and resurrection, and because he said “I and the Father are one”. C. S. Lewis argued that Jesus was either mad, bad or God. Therefore, Jesus was more than a teacher of wisdom.',
    level6:
      'The claim that Jesus was only a teacher of wisdom depends on separating his teaching from his claims about himself, and the Gospels resist that separation. Jesus does not simply teach forgiveness; he forgives sins in his own name, which his opponents call blasphemy (Mark 2:7). C. S. Lewis drew the conclusion that someone who claimed this was mad, bad or God, not merely wise. Lewis’ argument, however, assumes the Gospels report Jesus’ words accurately, and many scholars think the strongest claims, especially in John, reflect later Christian belief. Yet even the earliest Gospel, Mark, presents Jesus acting with an authority over the law and the Sabbath that a teacher of wisdom does not claim. Jesus was therefore at least more than a teacher of wisdom in how the earliest sources present him; whether he was the Son of God depends on trusting those sources, which is a historical judgement the argument cannot settle by itself.',
    difference: [
      'It focuses on the word “only” in the task and argues about it directly.',
      'It evaluates Lewis rather than just citing him, and answers the objection using Mark.',
      'It is honest about what the argument can and cannot settle.',
    ],
  },
  {
    id: 'p-christian-moral-principles',
    topic: 'christian-moral-principles',
    task: 'Evaluate whether the Bible alone is a sufficient guide for Christian moral decisions.',
    hint: 'Ask whether using the Bible alone is even possible, without interpretation.',
    level4:
      'Some Christians believe in theonomous ethics, meaning that the Bible alone is the authority for morality, known as sola scriptura. This gives clear guidance because the Bible is God’s word. However, the Bible was written a long time ago and does not mention modern issues like IVF. Also, some teachings, such as those on slavery, now seem wrong. Heteronomous ethics uses the Bible, Church and reason together. Overall, the Bible alone is not sufficient.',
    level6:
      'The deepest problem for “the Bible alone” is not that it is old but that it is never truly alone. Every Christian who uses it must decide which commands still apply, why the food laws of Leviticus lapsed but its sexual laws are often kept, and how its principles reach issues it never mentions, such as IVF. Those decisions are made with reason and tradition, so theonomous ethics quietly depends on the very sources it rejects. A defender would reply that scripture interprets scripture, and that its core, the love commandment and the Decalogue, is clear enough to guide. This is fair for the core, but it concedes that the Bible is sufficient for principles rather than for decisions. The Bible alone is therefore sufficient to tell Christians what to value, but not what to do in particular modern cases, which is why heteronomous ethics describes how Christians actually reason better than theonomy does.',
    difference: [
      'It makes a sharp analytical point: the Bible is “never truly alone”.',
      'It uses a precise example (Leviticus) to show interpretation at work.',
      'It distinguishes principles from decisions in the judgement.',
    ],
  },
  {
    id: 'p-christian-moral-action',
    topic: 'christian-moral-action',
    task: 'Evaluate whether Bonhoeffer was right that Christians may sometimes have to resist the state.',
    hint: 'Weigh Romans 13 against Bonhoeffer’s situation, and ask what principle limits resistance.',
    level4:
      'Bonhoeffer believed that Christians have a duty to obey God before the state. When the Nazis came to power, he joined the Confessing Church and later became involved in the plot to kill Hitler, for which he was executed in 1945. He argued that Christians must act responsibly even if it means getting their hands dirty. However, Romans 13 says that Christians should obey the governing authorities. Overall, Bonhoeffer was right because the Nazi state was evil.',
    level6:
      'Romans 13 tells Christians to submit to governing authorities, but it grounds that submission in the state’s role as God’s servant for good. Bonhoeffer’s case is that a state which persecutes the innocent has abandoned that role, so obedience to God may require resisting it; as he put it, the Church may have not only to bandage the victims under the wheel, but to jam a spoke in the wheel itself. In Nazi Germany this is hard to dispute. The real difficulty is the principle it creates: if each Christian may judge when a state has abandoned its role, resistance could be justified by anyone confident enough of their own righteousness. Bonhoeffer’s answer was not a rule but a willingness to accept guilt for acting, rather than claiming to be justified. Bonhoeffer was therefore right that resistance can be required, but his example offers no easy licence, since its moral force depends on the extremity of the evil and on accepting the cost, both of which he showed in his own death.',
    difference: [
      'It reads Romans 13 carefully rather than just setting it against Bonhoeffer.',
      'It identifies the real difficulty: the principle resistance creates.',
      'It uses Bonhoeffer’s own answer, accepting guilt, to reach the judgement.',
    ],
  },
]
