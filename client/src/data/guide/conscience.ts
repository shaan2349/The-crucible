import type { Guide } from './types'

/**
 * Conscience: Aquinas and Freud. The pilot of the debate-first format: the
 * knowledge is set out first, but most of the page is the five debates the
 * exam asks about, each argued through to a judgement, because evaluation
 * (AO2) is worth 24 of the 40 marks.
 */
export const CONSCIENCE: Guide = {
  nutshell: [
    'Aquinas: conscience is reason judging right and wrong. Synderesis (a God-given habit) knows the first principle, “do good and avoid evil”; conscientia applies it to cases and can err.',
    'Freud: conscience is the super-ego, the internalised voice of parents and society, formed in early childhood. Guilt is the super-ego punishing the ego.',
    'The exam compares them on three things: guilt, whether God is present in conscience, and how moral decisions are made.',
    'It also asks whether conscience belongs to reason or to the unconscious, and whether conscience exists at all or is just a name for upbringing, culture, genes and education.',
    'The winning move in most essays: Freud explains where the feeling of conscience comes from; Aquinas explains why conscience can have authority. Decide which matters more for the question asked.',
  ],
  checklist: [
    'Aquinas: ratio, synderesis, conscientia',
    'Aquinas: vincible and invincible ignorance, and why we must follow even a mistaken conscience',
    'Freud: psychosexual development and the libido',
    'Freud: id, ego and super-ego, and their role in moral decision-making',
    'Compare Aquinas and Freud on guilt, on God, and on moral decision-making',
    'Whether conscience belongs to reason or the unconscious',
    'Whether conscience exists, or is an umbrella term (culture, environment, genetic predisposition, education)',
    'Set texts: Aquinas, Summa Theologica I q.79 a.12–13; Freud, The Ego and the Id (1923)',
  ],
  sections: [
    {
      heading: 'How this topic is examined',
      blocks: [
        { p: 'Conscience is a Year 13 topic on Paper 2 (Religion and Ethics). Each essay is worth 40 marks: 16 for knowledge and understanding (AO1) and 24 for analysis and evaluation (AO2). So more than half the marks come from arguing, not describing.' },
        {
          table: {
            head: ['The question asks…', 'What it is really testing'],
            rows: [
              ['“Critically compare Aquinas and Freud on…”', 'Point-by-point comparison on guilt, God or decision-making, with a judgement about which is better and why'],
              ['“To what extent is conscience linked to reason?”', 'Aquinas (reason) against Freud (the unconscious), using modern evidence on how people actually decide'],
              ['“Evaluate the view that conscience is the voice of God.”', 'Aquinas (reason given by God, not a voice), Newman (God’s voice) and Freud (a projected father) weighed against each other'],
              ['“Conscience is just a product of upbringing.” Discuss.', 'Freud and the “umbrella term” view against Aquinas, and against people whose conscience defied their upbringing'],
            ],
          },
        },
        { tip: 'Description of Aquinas then description of Freud, with a verdict tacked on at the end, caps you in the middle bands. Organise your essay by the debate, not by the thinker.' },
      ],
    },
    {
      heading: '1. Aquinas: conscience as reason',
      blocks: [
        { p: 'For Thomas Aquinas (1225–1274), conscience is not a separate voice, feeling or organ. It is reason doing moral work. He says plainly that “conscience is not a power, but an act” (Summa Theologica I q.79 a.13): the act of applying what we know to what we do.' },
        {
          table: {
            head: ['Term', 'What it means', 'Can it go wrong?'],
            rows: [
              ['Ratio', 'Reason, which every human has because we are made in the image of God (imago Dei).', 'It is the tool; it can be used well or badly.'],
              ['Synderesis', 'A natural habit of the mind that grasps the first principle of morality: good is to be done and pursued, and evil avoided.', 'No. Everyone has it, and it does not err.'],
              ['Conscientia', 'Reason applying moral principles to a particular situation and reaching a judgement.', 'Yes. We can reason badly, or lack facts.'],
            ],
          },
        },
        { quote: 'Synderesis is said to incite to good, and to murmur at evil, inasmuch as through first principles we proceed to discover, and judge of what we have discovered.', source: 'Aquinas, Summa Theologica I q.79 a.12' },
        { p: 'Conscientia works before and after we act. Before, it binds or urges us to act. Afterwards, it bears witness: Aquinas says conscience can “accuse, torment, or rebuke” us. This is where guilt fits in his account. Guilt is reason recognising that we did wrong.' },
        { p: 'Why do consciences disagree if everyone has synderesis? Because synderesis gives only the most general principle. Disagreement comes in applying it. Aquinas notes, citing Julius Caesar, that theft was once not thought wrong among the Germanic tribes: their reasoning about particular cases had been corrupted by bad custom, not their basic grasp of good and evil (Summa Theologica I-II q.94 a.4).' },
        {
          table: {
            head: ['Ignorance', 'Meaning', 'Blameworthy?', 'Aquinas’ own example (I-II q.19 a.6)'],
            rows: [
              ['Vincible', 'Ignorance you could and should have overcome', 'Yes', 'A man whose reason tells him he may sleep with another man’s wife. He is bound to know God’s law, so his error does not excuse him.'],
              ['Invincible', 'Ignorance you could not have overcome', 'No', 'A man who sleeps with a woman he honestly and reasonably believes is his wife. He could not have known.'],
            ],
          },
        },
        { p: 'Must you follow a mistaken conscience? Yes. Aquinas argues that to act against your conscience is always wrong, because you are choosing what you believe to be evil. His striking example: believing in Christ is good, but if someone’s reason sincerely judged it evil, it would be wrong for them to believe (I-II q.19 a.5). The conclusion is not that anything goes. You have a duty to inform your conscience, and vincible ignorance does not excuse.' },
        { scholar: 'Aquinas in one line', view: 'Conscience is God-given reason applying “do good, avoid evil” to cases: reliable at its root, fallible in its application, and improvable by education.' },
      ],
    },
    {
      heading: '2. Freud: conscience as the super-ego',
      blocks: [
        { p: 'Sigmund Freud (1856–1939), the founder of psychoanalysis, explained conscience without God or reason. For him, it is a structure in the mind built in early childhood, largely unconscious, and set out in The Ego and the Id (1923).' },
        {
          table: {
            head: ['Part of the mind', 'What it does', 'Principle'],
            rows: [
              ['Id', 'Present from birth: instinctive drives, including the libido (sexual energy) and aggression, demanding satisfaction.', 'Pleasure principle'],
              ['Ego', 'The conscious, organising self, which finds realistic ways to meet the id’s demands.', 'Reality principle'],
              ['Super-ego', 'The internalised rules and ideals of parents and society. It watches the ego, holds up an ideal (the ego-ideal) and punishes failures with guilt.', 'Morality, often harsh'],
            ],
          },
        },
        { p: 'Psychosexual development: Freud held that children are aware of the libido early on, and pass through oral, anal and phallic stages. In the phallic stage (about ages 3–6), the Oedipus complex arises: a boy desires his mother and sees his father as a rival, but fears his father’s punishment. He resolves the conflict by identifying with his father and taking in his father’s rules. That internalised father is the super-ego, which Freud calls “the heir of the Oedipus complex”.' },
        { quote: 'The tension between the harsh super-ego and the ego that is subjected to it, is called by us the sense of guilt; it expresses itself as a need for punishment.', source: 'Freud, Civilization and Its Discontents (1930), ch. VII' },
        { p: 'Moral decision-making, for Freud, is the ego negotiating between the id’s desires, the super-ego’s demands and reality. A healthy person reaches a workable balance. Too weak a super-ego gives impulsive, antisocial behaviour; too strong a super-ego gives crippling guilt, anxiety and neurosis.' },
        { p: 'Freud noticed something that a reason-based account struggles with: the super-ego is often most severe with the most virtuous. “The more virtuous a man is, the more severe and distrustful is its behaviour,” so that saints reproach themselves with the worst sinfulness (Civilization and Its Discontents). Guilt, then, does not neatly track actual wrongdoing.' },
        { p: 'Freud also explained religion this way. God is an exalted father figure, projected out of the child’s need for protection (The Future of an Illusion, 1927). So when believers hear conscience as God’s voice, Freud says they are hearing their internalised father.' },
        { scholar: 'Erich Fromm (Man for Himself, 1947)', view: 'Developed Freud. The authoritarian conscience is the internalised voice of an outside authority we fear: Freud’s super-ego. The humanistic conscience is our own voice, calling us back to our own growth and well-being. Fromm thought obedience to authoritarian conscience helped explain mass obedience under Nazism.' },
        { scholar: 'Freud in one line', view: 'Conscience is the internalised parent: unconscious, learned in childhood, and as likely to be cruel or wrong as right.' },
      ],
    },
    {
      heading: '3. Side by side',
      blocks: [
        {
          table: {
            head: ['', 'Aquinas', 'Freud'],
            rows: [
              ['What conscience is', 'An act of reason', 'A part of the mind (the super-ego)'],
              ['Where it comes from', 'God, who gives us reason and synderesis', 'Parents and society, internalised in childhood'],
              ['Conscious or unconscious?', 'Conscious, rational', 'Largely unconscious'],
              ['Guilt', 'Reason recognising real wrongdoing; leads to repentance and change', 'The super-ego punishing the ego; can be irrational and harmful'],
              ['God', 'Present: conscience participates in God’s eternal law', 'Absent: “God” is a projected father figure'],
              ['Making a decision', 'Reason applies first principles to the case', 'The ego balances id, super-ego and reality'],
              ['Can it be wrong?', 'Yes, in conscientia (through ignorance or bad reasoning)', 'Yes, it is only as good as the upbringing that formed it'],
              ['Can it be improved?', 'Yes: inform it and reason well', 'Yes: therapy can make unconscious conflicts conscious'],
            ],
          },
        },
        { tip: 'They agree on more than people think: both say conscience develops, both say it can be wrong, and both say it can be improved. Saying so early in an essay shows control and sets up the real differences: source, authority and God.' },
      ],
    },
    {
      heading: 'Quotations and evidence worth learning',
      blocks: [
        {
          table: {
            head: ['Use it for', 'Quotation or evidence', 'Source'],
            rows: [
              ['Aquinas: what conscience is', '“Conscience is not a power, but an act.”', 'Summa Theologica I q.79 a.13'],
              ['Aquinas: synderesis', '“Synderesis is said to incite to good, and to murmur at evil.”', 'Summa Theologica I q.79 a.12'],
              ['Aquinas: the first principle', '“Good is to be done and pursued, and evil is to be avoided.”', 'Summa Theologica I-II q.94 a.2'],
              ['Freud: guilt', '“The tension between the harsh super-ego and the ego … is called by us the sense of guilt.”', 'Civilization and Its Discontents (1930)'],
              ['Freud: origin', 'The super-ego is “the heir of the Oedipus complex”.', 'The Ego and the Id (1923)'],
              ['Conscience as God’s voice', '“Conscience is the aboriginal Vicar of Christ.”', 'Newman, Letter to the Duke of Norfolk (1875)'],
              ['Conscience’s authority', '“Had it strength, as it has right; had it power, as it has manifest authority, it would absolutely govern the world.”', 'Butler, Sermon II (1726)'],
              ['Reason or emotion?', '“Reason is, and ought only to be the slave of the passions.”', 'Hume, A Treatise of Human Nature (1739)'],
              ['Reason or emotion?', 'The “emotional dog and its rational tail”: we judge by intuition, then reason to justify it.', 'Haidt (2001); The Righteous Mind (2012)'],
              ['Conscience against upbringing', 'Huck Finn’s “conscience” (his upbringing) tells him to turn in the escaped slave Jim; his sympathy wins: “All right, then, I’ll go to hell.”', 'Twain (1884); discussed by Bennett, “The Conscience of Huckleberry Finn” (1974)'],
              ['Conscience corrupted', 'Eichmann claimed he would have had a bad conscience only if he had not obeyed orders.', 'Arendt, Eichmann in Jerusalem (1963)'],
              ['Authority over conscience', 'In Milgram’s experiment, 26 of 40 people gave what they believed was a 450-volt shock when told to.', 'Milgram (1963)'],
              ['Conscience from evolution', 'Any animal with strong social instincts would acquire “a moral sense or conscience” once its intellect was developed enough.', 'Darwin, The Descent of Man (1871)'],
            ],
          },
        },
        { tip: 'One precise quotation, used to make a point, is worth more than three dropped in. Learn the five you find most useful, not all of them.' },
      ],
    },
  ],
  debates: [],
  deep: [
    {
      id: 'guilt',
      question: 'Guilt: does Aquinas or Freud explain it better?',
      asked: ['‘Freud’s account of guilt is more convincing than Aquinas’.’ Discuss.', 'Critically compare Aquinas and Freud on the concept of guilt.'],
      line: 'Freud better explains the feeling of guilt, including irrational guilt; Aquinas better explains when guilt is deserved. Since ethics needs guilt to track real wrongdoing, Aquinas gives the more useful account, but only once Freud’s insight is absorbed.',
      moves: [
        {
          point: 'Freud explains what Aquinas cannot: guilt that does not track wrongdoing. People feel guilty about harmless desires, about breaking a parent’s arbitrary rule, or (Freud’s own observation) most of all when they are most virtuous. A harsh super-ego predicts this; reason recognising real wrongs does not.',
          reply: 'Aquinas can account for some of this through erring conscientia: a person can sincerely but wrongly judge something to be evil, and then feel guilty about it. Irrational guilt is mistaken reasoning, not a counter-example.',
          counter: 'But much irrational guilt survives even when the person knows the act was not wrong. It persists after the reasoning has been corrected, which suggests it was never coming from reason in the first place.',
        },
        {
          point: 'Aquinas explains what Freud cannot: guilt that runs against upbringing. Huck Finn feels his trained “conscience” telling him to hand over Jim, yet comes to see that helping Jim is right. Reformers and conscientious objectors judge their own society and feel it is society that is guilty.',
          reply: 'Freud can say that a person’s super-ego may have absorbed ideals (fairness, kindness) that then clash with other social rules, so “rebellion” is still internalised parental values at work.',
          counter: 'That makes Freud’s theory fit any outcome, which is exactly Popper’s objection: a theory that explains both obedience and rebellion explains neither. Aquinas’ account predicts something specific: reflection can correct the rules we were taught.',
        },
        {
          point: 'Freud shows guilt can be harmful: excessive guilt leads to anxiety and neurosis, and the remedy is to understand it, not to obey it.',
          reply: 'Aquinas agrees guilt should lead somewhere: to repentance, correction and moral growth, not endless self-punishment. Healthy guilt in his account is forward-looking.',
          counter: 'This is less a defeat for either than a division of labour: Freud diagnoses unhealthy guilt; Aquinas describes what healthy guilt is for.',
        },
      ],
      judgement: 'Freud gives the better psychology of guilt, Aquinas the better ethics of it. If the question is “why do we feel guilty?”, Freud is more convincing; if it is “when should we feel guilty?”, only Aquinas can answer, because only he has a standard (reason and synderesis) against which guilt can be judged deserved or not.',
      traps: [
        'Saying “Freud thinks guilt is bad”: he thinks it is necessary for civilisation, but can become excessive.',
        'Forgetting that Aquinas has a place for guilt at all (conscience “accuses, torments, rebukes”).',
        'Ending with “both have strengths” without saying which matters more, and why.',
      ],
      drill: 'p-conscience',
    },
    {
      id: 'god',
      question: 'Is God present in conscience, or is “God” just the super-ego?',
      asked: ['Evaluate the view that conscience is the voice of God.', 'Critically compare Aquinas and Freud on the presence or absence of God in conscience.'],
      line: 'Conscience is not literally the voice of God, and Aquinas himself denies that it is. But Freud’s claim that God is merely the projected super-ego does not follow from his theory. The best view is Aquinas’: God is present in conscience indirectly, as the giver of reason.',
      moves: [
        {
          point: 'Many believers experience conscience as God speaking. Newman called conscience “the aboriginal Vicar of Christ”, and Butler said it carries “manifest authority”. That authority, felt as unconditional, is best explained by a divine source.',
          reply: 'Freud explains the same experience without God: the super-ego is the internalised father, and God is the father projected onto the universe. Conscience feels authoritative because, to a small child, the parent was all-powerful.',
          counter: 'Explaining how a belief arose does not show it is false (the genetic fallacy). Even if belief in God grew from childhood needs, God might still exist. Freud shows that conscience could exist without God, not that it does.',
        },
        {
          point: 'Aquinas offers a more careful theism: conscience is not a voice at all but reason applying synderesis. God is present because he made us rational, and natural law is our share in his eternal law.',
          reply: 'If conscience were God’s voice, it should not err; but consciences contradict one another, and Eichmann had a “conscience” too.',
          counter: 'This objection defeats Newman’s “voice” model, but not Aquinas’, which expects error in conscientia while keeping synderesis reliable. Aquinas avoids the problem of contradictory consciences.',
        },
        {
          point: 'Freud says the content of conscience matches each person’s upbringing, which is what we would expect if it were social, not divine.',
          reply: 'Aquinas agrees that the details of conscience vary with custom (his Germanic tribes example), while the basic principle, do good and avoid evil, is universal, as moral psychology also suggests.',
          counter: 'A universal principle could also be explained by evolution (Darwin) rather than God, so the universality point supports Aquinas’ structure more than his theology.',
        },
      ],
      judgement: 'The “voice of God” claim fails in Newman’s strong form because conscience errs and contradicts itself. Freud’s naturalism fails to prove God’s absence, because a psychological origin does not disprove a divine one. Aquinas’ middle position survives best: God need not speak through conscience to be its ultimate source, but the argument now depends on whether you already accept God and natural law.',
      traps: [
        'Saying Aquinas thought conscience is God’s voice. He did not: it is reason.',
        'Treating “Freud explains religious belief” as “Freud disproves God” (the genetic fallacy).',
        'Leaving out the believer’s side altogether: Newman or Butler give you a real opponent for Freud.',
      ],
      drill: 'p-conscience-god',
    },
    {
      id: 'decisions',
      question: 'Moral decision-making: whose account fits how we actually decide?',
      asked: ['Assess whether Aquinas or Freud gives the better account of moral decision-making.', 'Critically compare Aquinas and Freud on the process of moral decision-making.'],
      line: 'Freud describes how most decisions are actually made (fast, emotional, shaped by upbringing); Aquinas describes how a good decision ought to be made (by reasoning from principles to cases). A complete account needs Freud’s realism and Aquinas’ standard.',
      moves: [
        {
          point: 'Aquinas: a good decision is reason applying first principles to the situation, after gathering the facts. This explains moral responsibility: we can be blamed for vincible ignorance because we could have reasoned better.',
          reply: 'Freud: real decisions are compromises worked out by the ego between the id’s desires and the super-ego’s demands, mostly below awareness. People rarely reason their way to choices; they rationalise afterwards.',
          counter: 'Modern psychology partly backs Freud (Haidt: intuition first, reasoning second), but also shows that reflection can change intuitions over time, which is what Aquinas’ call to “inform your conscience” requires.',
        },
        {
          point: 'Freud explains why good people make bad decisions under pressure: Milgram’s subjects obeyed authority against their own distress, as an authoritarian super-ego would predict.',
          reply: 'Aquinas can classify this as failing to follow conscience, or as conscientia corrupted by fear and habit, without giving up the idea that reason should rule.',
          counter: 'But a third of Milgram’s subjects refused, which Freud’s account struggles to explain and Aquinas’ (reason resisting pressure) explains well.',
        },
      ],
      judgement: 'As description, Freud is more realistic; as guidance, only Aquinas helps, because Freud gives no reason to prefer one balance of id and super-ego over another except mental health. Since an ethics exam asks how we should decide, Aquinas’ account is more useful, provided it admits Freud’s warning that our “reasoning” is often rationalisation.',
      traps: [
        'Describing the id, ego and super-ego without saying how a decision actually gets made.',
        'Treating Aquinas as purely abstract: use his examples (the mistaken-wife case) to show how conscientia works.',
      ],
      drill: 'p-conscience-decisions',
    },
    {
      id: 'reason',
      question: 'Is conscience linked to reason or to the unconscious mind?',
      asked: ['To what extent is conscience linked to reason?', '‘Conscience is an unconscious process.’ Discuss.'],
      line: 'Conscience begins in the unconscious (Freud) but matures in reason (Aquinas). The real question is not which one it is, but which one should have the final word, and that has to be reason.',
      moves: [
        {
          point: 'Aquinas: conscience is reason. We deliberate, weigh reasons and change our minds when shown we are wrong, which only a rational process can do.',
          reply: 'Freud and Hume: reason serves desire. Hume said reason is “the slave of the passions”; Haidt’s research shows we usually judge first by intuition and then reason to defend the judgement.',
          counter: 'Haidt also finds that reasons given by other people, and time to reflect, do change judgements. Reason is slower than intuition, not powerless.',
        },
        {
          point: 'Evidence from brain damage: Damasio’s patient “Elliot” kept his reasoning ability after frontal-lobe damage but could no longer make decisions, because he had lost emotional response. Conscience needs feeling, not just reason.',
          reply: 'This shows reason needs emotion as an input, not that conscience is unconscious. Aquinas never denied that passions play a part; he said they should be governed by reason.',
          counter: 'So the evidence points to a partnership: emotion supplies the urgency, reason the direction.',
        },
        {
          point: 'Development: Piaget found young children follow rules because adults impose them (heteronomous morality) and only later judge by principles (autonomous morality). Kohlberg found that some adults go further, reasoning to principles that oppose their society’s laws.',
          reply: 'This fits Freud for early childhood: the first conscience really is an internalised parent.',
          counter: 'But it fits Aquinas for maturity: the developed conscience reasons, and can overrule what was internalised. Conscience is linked to both, at different stages.',
        },
      ],
      judgement: 'Conscience is linked to both, but not equally. Its raw material is unconscious and emotional, as Freud and the psychology show; its authority comes from reason, because only reason can tell a good intuition from a bad one. So conscience is best understood as reason working on what the unconscious supplies, which is closer to Aquinas than to Freud.',
      traps: [
        'Making this a straight Aquinas-versus-Freud essay with no modern evidence. Hume, Haidt, Damasio or Piaget will lift it.',
        'Forgetting that “linked to” allows a both/and answer. A precise both/and is a strong judgement, if you say which part leads.',
      ],
      drill: 'p-conscience-reason',
    },
    {
      id: 'exists',
      question: 'Does conscience exist, or is it an umbrella term?',
      asked: ['‘Conscience is just a product of upbringing.’ Discuss.', 'To what extent is conscience simply a term for culture, environment, genetics and education?'],
      line: 'Conscience is not a separate thing in the mind, and Aquinas agrees: it is an act, not a faculty. But “umbrella term” does not mean “unreal”: the word names a real activity, judging our own conduct, that the listed factors feed into but do not replace.',
      moves: [
        {
          point: 'Umbrella view: everything we call conscience can be explained by other factors. Culture and education shape its content; environment and upbringing shape its strength (Freud); genetic predisposition shapes temperament, since twin studies suggest traits like empathy are partly heritable; and evolution explains why we have moral feelings at all (Darwin).',
          reply: 'Aquinas already agrees conscience is not a special organ: “conscience is not a power, but an act.” So showing there is no separate faculty does not refute him. It only refutes the popular picture of an inner voice.',
          counter: 'Then the debate shifts: is there anything in the act of conscience beyond the factors that feed it? If not, “conscience” is a convenient label, nothing more.',
        },
        {
          point: 'Against the umbrella view: people judge their own culture, upbringing and instincts. Huck Finn, Franz Jägerstätter (the Austrian farmer executed in 1943 for refusing to fight for Hitler, against his bishop’s advice) and slavery abolitionists all went against every factor on the list.',
          reply: 'Their dissent can still be traced to other influences: a book, a friend, a minority tradition.',
          counter: 'Influences explain what they had to work with, not the act of judging between them. Something must weigh one influence against another, and that weighing is what “conscience” names.',
        },
      ],
      judgement: 'Conscience is an umbrella term in one sense: it has no single source, and its content is shaped by culture, upbringing, genes and education. But it is not merely a label, because people can stand back from all of those and judge them. That capacity, which Aquinas calls reason, is real; so conscience exists, as an activity rather than a thing.',
      traps: [
        'Listing the four factors without evaluating them. Say which one does most work, and why.',
        'Assuming Aquinas believed in a separate “conscience organ”. Using his “not a power, but an act” line is a strong, often-missed move.',
      ],
      drill: 'p-conscience-exists',
    },
  ],
  essayPlan: {
    question: '‘Freud’s account of conscience is more convincing than Aquinas’.’ Discuss.',
    thesis: 'Freud is more convincing about where conscience comes from, but Aquinas about what gives conscience authority; since a convincing account of conscience must explain why we should listen to it, Aquinas is more convincing overall.',
    paragraphs: [
      'Set-up: both agree conscience develops and can err. The disagreement is about its source and its authority.',
      'Guilt: Freud explains irrational guilt (the virtuous who feel guiltiest); Aquinas explains deserved guilt and guilt that defies upbringing (Huck Finn). Freud wins on psychology, Aquinas on ethics.',
      'God: Freud’s projection theory explains the feeling of a divine voice but commits the genetic fallacy; Aquinas never claimed a voice, only God-given reason.',
      'Reason or the unconscious: Haidt and Damasio support Freud on how judgements start; Piaget and Kohlberg support Aquinas on how a mature conscience works.',
      'Objection: Aquinas depends on God and natural law, which a non-believer will reject. Reply: his account of conscience as reason correcting itself survives without the theology.',
    ],
    conclusion: 'Freud is the better guide to the origins of conscience, Aquinas to its authority. A conscience worth following is one that reason has examined, so Aquinas’ account is more convincing as an account of conscience, though Freud explains why that examination is so hard.',
  },
  terms: [
    ['Ratio', 'Reason, given to every person as made in the image of God.'],
    ['Synderesis', 'The natural habit of grasping the first moral principle: do good, avoid evil. It does not err.'],
    ['Conscientia', 'Reason applying moral principles to a particular case. It can err.'],
    ['Vincible ignorance', 'Ignorance you could and should have overcome. It does not excuse.'],
    ['Invincible ignorance', 'Ignorance you could not have overcome. It excuses.'],
    ['Id', 'Instinctive drives present from birth, following the pleasure principle.'],
    ['Ego', 'The organising self, following the reality principle.'],
    ['Super-ego', 'The internalised rules and ideals of parents and society; it punishes with guilt.'],
    ['Ego-ideal', 'The super-ego’s picture of what we should be.'],
    ['Libido', 'Freud’s term for sexual or life energy.'],
    ['Oedipus complex', 'The phallic-stage conflict, resolved by identifying with the same-sex parent and internalising their rules.'],
    ['Authoritarian conscience', 'Fromm: the internalised voice of an outside authority.'],
    ['Humanistic conscience', 'Fromm: our own voice, calling us to our own growth.'],
    ['Heteronomous morality', 'Piaget: rules obeyed because authority imposes them (young children).'],
    ['Autonomous morality', 'Piaget: rules understood and judged by principle (older children).'],
    ['Genetic fallacy', 'Judging a belief true or false by where it came from rather than by its merits.'],
  ],
}
