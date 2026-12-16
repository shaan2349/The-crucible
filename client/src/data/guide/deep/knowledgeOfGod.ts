import type { Upgrade } from './types'

export const KNOWLEDGE_OF_GOD: Upgrade = {
  exam: [
    { p: 'Knowledge of God’s existence is a Year 12 topic on Paper 3 (Developments in Christian Thought). Each essay is worth 40 marks: 16 for knowledge (AO1) and 24 for evaluation (AO2). It covers natural knowledge (the sense of the divine, the order of creation, reason) and revealed knowledge (faith, grace, scripture and Jesus Christ), with Calvin, Aquinas and Barth.' },
    {
      table: {
        head: ['The question asks…', 'What it is really testing'],
        rows: [
          ['‘God can be known through reason alone.’ Discuss.', 'Natural theology (Aquinas) against the need for revelation'],
          ['‘The Fall has completely removed natural knowledge of God.’ Discuss.', 'Barth against Brunner and Calvin on what sin has done to human knowing'],
          ['‘Faith is sufficient reason for belief in God.’ Discuss.', 'Faith, grace and revelation against the demand for evidence'],
          ['To what extent are natural and revealed knowledge of God the same?', 'Calvin’s twofold knowledge and whether nature and revelation show the same God'],
        ],
      },
    },
    { tip: 'Calvin is the centre of this topic: he holds both that everyone has a sense of the divine and that sin distorts it, so that scripture is needed as “spectacles”. Use him to connect the two sides.' },
  ],
  quotes: [
    ['Creation reveals God', '“Since the creation of the world God’s invisible qualities…have been clearly seen, being understood from what has been made, so that people are without excuse.”', 'Romans 1:20'],
    ['The heavens', '“The heavens declare the glory of God; the skies proclaim the work of his hands.”', 'Psalm 19:1'],
    ['Calvin: the sense of the divine', '“There is within the human mind, and indeed by natural instinct, an awareness of divinity” (sensus divinitatis).', 'Calvin, Institutes of the Christian Religion, I.3 (1559)'],
    ['Calvin: scripture as spectacles', 'As spectacles help weak eyes read, scripture gathers our confused knowledge of God and shows him clearly.', 'Calvin, Institutes, I.6.1'],
    ['Calvin: twofold knowledge', 'God is known as Creator and as Redeemer (duplex cognitio Dei); only the second comes through Christ.', 'Calvin, Institutes, I.2'],
    ['Aquinas: reason and revelation', 'Reason can show that God exists, but truths such as the Trinity are known only by revelation.', 'Aquinas, Summa Theologica, I, q.1, a.1'],
    ['Brunner: point of contact', 'Despite sin, humans keep a “point of contact” with God: the capacity to receive revelation.', 'Emil Brunner, Nature and Grace (1934)'],
    ['Barth: No!', 'Barth replied to Brunner with a pamphlet titled simply “Nein!” (No!): there is no natural knowledge of God.', 'Karl Barth (1934)'],
    ['Only through Christ', '“No one has ever seen God, but the one and only Son…has made him known.”', 'John 1:18'],
    ['What faith is', '“Faith is confidence in what we hope for and assurance about what we do not see.”', 'Hebrews 11:1'],
    ['Properly basic belief', 'Belief in God can be rational without being based on argument, like belief in other minds.', 'Alvin Plantinga, Warranted Christian Belief (2000)'],
  ],
  deep: [
    {
      id: 'reason-alone',
      deck: 'by reason alone?',
      question: 'Can God be known through reason alone?',
      asked: ['‘God can be known through reason alone.’ Discuss.', 'Evaluate the claim that natural theology gives adequate knowledge of God.'],
      line: 'Reason can show that God exists, or at least make it reasonable, as Aquinas and Romans 1:20 claim. But reason alone cannot know the God of Christianity: the Trinity, the incarnation and God’s love in Christ come only by revelation. Reason gives knowledge that God is, not who God is.',
      moves: [
        {
          point: 'Aquinas: reason can show that God exists (the Five Ways), and Romans 1:20 says God’s power and nature are “clearly seen” in creation, so people are “without excuse”. Psalm 19: the heavens declare God’s glory.',
          reply: 'The arguments of natural theology are disputed (Hume, Kant), and at best show a first cause or designer, not the Christian God.',
          counter: 'Aquinas agrees: reason gives only part of the truth. The Trinity and incarnation are beyond reason and known by revelation, which is why both are needed.',
        },
        {
          point: 'Calvin: everyone has a sensus divinitatis, a natural awareness of God, shown by the universality of religion. This is a kind of natural knowledge that does not need argument.',
          reply: 'Calvin also says sin distorts this sense, so people turn it into idolatry. Natural knowledge leaves them “without excuse”, but cannot save.',
          counter: 'So for Calvin, natural knowledge is real but insufficient: it shows God as Creator, but only scripture and Christ show him as Redeemer.',
        },
      ],
      judgement: 'Reason alone can give some knowledge of God, that he exists and is powerful, as Romans 1:20 and Aquinas claim. But it cannot give knowledge of God as Christians understand him, the Trinity revealed in Christ, which comes only by revelation. Reason gives knowledge that God is; revelation gives knowledge of who God is.',
      traps: [
        'Writing a Year 12 philosophy essay on the cosmological argument. This is about theology and knowledge.',
        'Forgetting that Aquinas himself limits reason.',
      ],
      hint: 'Distinguish knowing that God exists from knowing who God is.',
      model:
        'Christian thought has long held that something of God can be known by reason. Paul writes that God’s eternal power and divine nature have been “clearly seen, being understood from what has been made, so that people are without excuse”, and Aquinas argued that reason can show God exists through the Five Ways. Calvin adds that everyone has a sensus divinitatis, a natural awareness of God evident in the universality of religion. Critics reply that the arguments of natural theology are disputed, and that at best they show a first cause or designer rather than the Christian God. But this objection does not trouble Aquinas as much as it seems, since he never claimed reason could reach the whole truth: the Trinity and the incarnation, he held, are beyond reason and known only by revelation. Calvin goes further, arguing that sin distorts our natural awareness of God, so that people turn it into idolatry, and that scripture is needed as spectacles to see him clearly. For Calvin, natural knowledge shows God as Creator, but only Christ shows him as Redeemer. Reason alone can therefore give some knowledge of God, that he exists and is powerful, but not knowledge of the God Christians worship, who is known in Christ. Reason gives knowledge that God is; revelation gives knowledge of who God is.',
      why: [
        'It uses scripture, Aquinas and Calvin as evidence, not just names.',
        'It shows the objection does not trouble Aquinas, because he limits reason himself.',
        'The judgement turns on a clear distinction (that God is / who God is).',
      ],
      cards: [
        ['term', 'Natural theology', 'Knowledge of God through reason and the natural world.'],
        ['term', 'Revealed theology', 'Knowledge of God through revelation: scripture, Christ, faith.'],
        ['quote', 'Romans 1:20: God’s invisible qualities have been clearly seen…', '…“being understood from what has been made, so that people are without excuse.”'],
        ['term', 'Sensus divinitatis (Calvin)', 'A natural awareness of God in every human mind.'],
        ['argument', 'What Aquinas thinks reason cannot know', 'The Trinity and the incarnation: known only by revelation.'],
        ['term', 'Duplex cognitio Dei (Calvin)', 'Twofold knowledge: God as Creator and God as Redeemer.'],
        ['debate', 'The judgement on reason alone', 'Reason shows that God is; revelation shows who God is.'],
      ],
    },
    {
      id: 'after-fall',
      deck: 'has the Fall removed it?',
      question: 'Has the Fall completely removed natural knowledge of God?',
      asked: ['‘The Fall has completely removed natural knowledge of God.’ Discuss.', 'Evaluate Barth’s rejection of natural theology.'],
      line: 'Barth is right that natural knowledge cannot reach the God revealed in Christ, and that “natural theology” can be used to justify idolatry. But he goes too far in denying any natural knowledge: scripture itself (Romans 1, Psalm 19) affirms it, and Brunner’s “point of contact” is needed for revelation to be received.',
      moves: [
        {
          point: 'Barth: sin has so corrupted human reason that it cannot know God at all. God is known only through his self-revelation in Christ. When Brunner suggested a natural “point of contact”, Barth replied “Nein!”.',
          reply: 'Romans 1:20 says God’s nature is “clearly seen” in creation, and Calvin’s sensus divinitatis is universal. Scripture itself affirms natural knowledge.',
          counter: 'Barth reads Romans 1 as describing knowledge that is immediately distorted, so that it leaves people without excuse but gives them no real knowledge of God.',
        },
        {
          point: 'Barth’s context matters: in 1934, “German Christians” used natural theology (God revealed in nation and race) to support Hitler. Barth saw that knowledge of God apart from Christ can be turned into idolatry. The Barmen Declaration (1934) rejected it.',
          reply: 'Brunner: if humans had no capacity at all to know God, they could not receive revelation either. There must be a point of contact, even if it saves no one.',
          counter: 'Barth answers that God creates the capacity to receive revelation in the act of revealing. But this makes it hard to explain why anyone was ever responsible for rejecting him.',
        },
      ],
      judgement: 'The Fall has not completely removed natural knowledge of God: scripture affirms it, and Brunner is right that revelation needs a point of contact. But Barth is right that sin distorts natural knowledge so that it cannot reach the God of Christ, and that natural theology can be turned to idolatry, as 1930s Germany showed. Natural knowledge survives, but cannot be trusted on its own.',
      traps: [
        'Ignoring Barth’s historical context, which explains his urgency.',
        'Confusing Calvin with Barth. Calvin accepts a distorted natural knowledge.',
      ],
      hint: 'Use Barth’s context (Nazi Germany) to explain his view, then test it against scripture and Brunner.',
      model:
        'Barth argued that sin has so corrupted human reason that it cannot know God at all, so that God is known only through his self-revelation in Jesus Christ. When Brunner suggested that humans keep a natural “point of contact” with God, Barth replied with a pamphlet titled simply “Nein!”. His context explains his vehemence: in 1934 the “German Christians” claimed that God was revealed in nation, race and Hitler, a natural theology that justified idolatry, and the Barmen Declaration, which Barth largely wrote, rejected any source of revelation besides Christ. This shows the danger Barth saw. But his view faces two objections. Scripture itself affirms natural knowledge: Romans 1:20 says God’s power and nature are “clearly seen” in creation, and Psalm 19 that the heavens declare his glory. Barth reads these as describing knowledge immediately distorted by sin, but that seems to strain the texts. Brunner’s objection is also strong: if humans had no capacity to know God, they could not receive revelation either. Barth replies that God creates that capacity in revealing himself, but then it is hard to see how anyone is responsible for rejecting him. The Fall has therefore not completely removed natural knowledge of God, but Barth is right that it distorts it, so that natural knowledge cannot be trusted on its own and must be judged by the revelation in Christ.',
      why: [
        'It explains Barth’s context, which makes his position understandable.',
        'It uses scripture and Brunner as two separate objections.',
        'The judgement accepts Barth’s warning while rejecting his overstatement.',
      ],
      cards: [
        ['who', 'Who argued for a natural “point of contact” with God in Nature and Grace (1934)?', 'Emil Brunner.'],
        ['argument', 'Barth’s reply to Brunner', 'A pamphlet titled “Nein!”: there is no natural knowledge of God.'],
        ['argument', 'Barth’s view of knowledge of God', 'God is known only through his self-revelation in Christ.'],
        ['argument', 'The context of Barth’s view', 'The “German Christians” used natural theology to support Hitler.'],
        ['term', 'Barmen Declaration (1934)', 'Rejected any source of revelation besides Christ; largely written by Barth.'],
        ['argument', 'Brunner’s objection to Barth', 'Without some capacity to know God, revelation could not be received.'],
        ['debate', 'The judgement on the Fall and natural knowledge', 'Distorted, not removed; it cannot be trusted alone.'],
      ],
    },
    {
      id: 'faith-enough',
      deck: 'is faith enough?',
      question: 'Is faith sufficient reason for belief in God?',
      asked: ['‘Faith is sufficient reason for belief in God.’ Discuss.', 'Evaluate the role of faith in knowledge of God.'],
      line: 'Faith can be a rational basis for belief, not a leap in the dark: Plantinga shows some beliefs are properly basic, and Calvin and Barth see faith as God’s gift of knowledge. But faith alone cannot answer someone who lacks it, so it is sufficient for the believer, not as a public reason.',
      moves: [
        {
          point: 'For Calvin and Barth, faith is not guesswork but knowledge given by God through the Holy Spirit. Hebrews 11:1: faith is “assurance about what we do not see”. Plantinga: belief in God can be properly basic, rational without argument, like belief in other minds.',
          reply: 'If faith needs no evidence, anything can be believed by faith. Clifford: it is wrong always, everywhere and for anyone, to believe anything upon insufficient evidence.',
          counter: 'Plantinga replies that we accept many beliefs without evidence (memory, other minds, the external world); demanding evidence for all beliefs is itself unsupported.',
        },
        {
          point: 'Faith is not opposed to reason: Anselm’s “faith seeking understanding” and Aquinas’ use of reason within faith show the two working together.',
          reply: 'But then faith is not sufficient on its own: it needs reason to test it, or it cannot be distinguished from wishful thinking.',
          counter: 'This is the strongest answer: faith is a legitimate starting point, but reason helps to test and understand it.',
        },
      ],
      judgement: 'Faith can be a sufficient reason for belief for the believer, since, as Plantinga argues, some beliefs are rationally held without argument, and Calvin and Barth see faith as a gift of knowledge. But it is not sufficient as a public reason that could persuade others, and faith that refuses all reasoning becomes indistinguishable from wishful thinking. Faith is a legitimate foundation, which reason must then explore.',
      traps: [
        'Defining faith as “belief without evidence”. Calvin and Barth see it as knowledge.',
        'Leaving out reformed epistemology (Plantinga), the strongest modern defence.',
      ],
      hint: 'Ask “sufficient for whom?”: for the believer, or as a public reason?',
      model:
        'Whether faith is a sufficient reason for belief depends on what faith is. If it means believing without any grounds, it seems irrational, and Clifford famously argued that it is wrong always and everywhere to believe on insufficient evidence. But Calvin and Barth do not understand faith that way. For them, faith is knowledge given by God through the Holy Spirit, and Hebrews calls it “assurance about what we do not see”. Plantinga gives this a philosophical defence: some beliefs are properly basic, rationally held without argument, such as our belief in other minds or in the reality of the past. Since we cannot prove these either, demanding evidence for every belief is a standard no one actually meets, and Clifford’s principle is not itself supported by evidence. Belief in God may be basic in the same way. The difficulty is that this works only for those who already have faith. It cannot be offered as a reason to someone who lacks it, and faith that refuses all reasoning becomes impossible to distinguish from wishful thinking. This is why Anselm described his project as faith seeking understanding: faith is the starting point, but reason helps to test it. Faith is therefore a sufficient reason for belief for the believer, but not a public reason, and it is strongest when it seeks understanding rather than avoiding it.',
      why: [
        'It defines faith precisely, which changes the question.',
        'It uses Plantinga to answer Clifford directly.',
        'The judgement asks “sufficient for whom?” and answers both ways.',
      ],
      cards: [
        ['quote', 'Hebrews 11:1: “Faith is confidence in what we hope for…', '…and assurance about what we do not see.”'],
        ['argument', 'Calvin and Barth on faith', 'Faith is knowledge given by God through the Holy Spirit.'],
        ['term', 'Properly basic belief (Plantinga)', 'A belief rationally held without being based on argument.'],
        ['argument', 'Plantinga’s examples of basic beliefs', 'Belief in other minds, the past, the external world.'],
        ['argument', 'Clifford’s principle', 'It is wrong always, everywhere and for anyone to believe on insufficient evidence.'],
        ['argument', 'The limit of faith as a reason', 'It cannot be offered to someone who lacks it.'],
        ['debate', 'The judgement on faith', 'Sufficient for the believer, not as a public reason.'],
      ],
    },
  ],
  essayPlan: {
    question: '‘The Fall has completely removed natural knowledge of God.’ Discuss.',
    thesis: 'The Fall has distorted, but not removed, natural knowledge of God.',
    paragraphs: [
      'Natural knowledge: Romans 1:20, Psalm 19, Aquinas, Calvin’s sensus divinitatis.',
      'Calvin: sin distorts natural knowledge; scripture as spectacles; twofold knowledge.',
      'Barth’s “Nein!”: knowledge only through Christ; his context in 1934.',
      'Brunner’s point of contact; the problem of responsibility.',
      'Faith and revelation: what natural knowledge cannot reach.',
    ],
    conclusion: 'Natural knowledge of God survives the Fall, but must be judged by the revelation in Christ.',
  },
}
