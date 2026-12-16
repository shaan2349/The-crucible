import type { Upgrade } from './types'

export const GENDER_THEOLOGY: Upgrade = {
  exam: [
    { p: 'Gender and theology is a Year 13 topic on Paper 3 (Developments in Christian Thought). Each essay is worth 40 marks: 16 for knowledge (AO1) and 24 for evaluation (AO2). It covers Rosemary Radford Ruether’s reforming feminist theology and Mary Daly’s radical post-Christian feminism, including God-language, Christ and the Church.' },
    {
      table: {
        head: ['The question asks…', 'What it is really testing'],
        rows: [
          ['‘Christianity is essentially sexist.’ Discuss.', 'Daly’s rejection against Ruether’s reform: is sexism the core or a distortion?'],
          ['‘A male saviour cannot save women.’ Discuss.', 'Ruether’s question, and whether Christ’s maleness matters theologically'],
          ['‘The Christian God can be presented in female terms.’ Discuss.', 'Female imagery in scripture and tradition against the Father language'],
          ['Evaluate Daly’s view that only women can develop a genuine spirituality.', 'Radical separatism and its critics'],
        ],
      },
    },
    { tip: 'Ruether wants to reform Christianity from within; Daly thinks it cannot be reformed and leaves it. Almost every question asks you, in effect, which of them is right.' },
  ],
  quotes: [
    ['Daly: God the Father', '“If God is male, then the male is God.”', 'Mary Daly, Beyond God the Father (1973)'],
    ['Ruether: the critical principle', '“Whatever denies, diminishes, or distorts the full humanity of women is, therefore, appraised as not redemptive.”', 'Rosemary Radford Ruether, Sexism and God-Talk (1983)'],
    ['Ruether: the question', '“Can a male saviour save women?”', 'Ruether, Sexism and God-Talk (1983)'],
    ['Ruether: Christ and patriarchy', 'Jesus’ life and teaching are a “kenosis of patriarchy”: he empties patriarchal power of its authority.', 'Ruether, Sexism and God-Talk (1983)'],
    ['What is not assumed', '“That which he has not assumed he has not healed.”', 'Gregory of Nazianzus, Letter 101'],
    ['God as mother', '“As a mother comforts her child, so will I comfort you.”', 'Isaiah 66:13'],
    ['Jesus as mother hen', '“How often I have longed to gather your children together, as a hen gathers her chicks under her wings.”', 'Matthew 23:37'],
    ['Julian of Norwich', '“As truly as God is our Father, so truly is God our Mother.”', 'Julian of Norwich, Revelations of Divine Love (c.1395)'],
    ['God beyond sex', 'God “is neither man nor woman: he is God”.', 'Catechism of the Catholic Church, 239'],
    ['A restrictive text', '“I do not permit a woman to teach or to assume authority over a man; she must be quiet.”', '1 Timothy 2:12'],
    ['First witness', 'Mary Magdalene is the first witness of the risen Christ, sent to tell the disciples.', 'John 20:11–18'],
  ],
  deep: [
    {
      id: 'sexist',
      deck: 'essentially sexist?',
      question: 'Is Christianity essentially sexist?',
      asked: ['‘Christianity is essentially sexist.’ Discuss.', 'Evaluate whether Christianity can be reformed to remove sexism.'],
      line: 'Christianity has been deeply sexist in its history and some texts, as Daly shows. But it is not essentially sexist: its central claims (all made in God’s image, all one in Christ, Jesus’ treatment of women) provide the resources Ruether uses to criticise sexism from within.',
      moves: [
        {
          point: 'Daly: Christianity is built on a male God (“if God is male, then the male is God”), a male saviour and a male priesthood. Patriarchy is not an accident but its core; women must leave, in an “exodus”, to find genuine spirituality.',
          reply: 'Ruether: Christianity contains a prophetic, liberating tradition that criticises oppression, including its own. Genesis 1:27 makes women equally in God’s image; Galatians 3:28 makes all one in Christ.',
          counter: 'Daly replies that the liberating texts sit alongside texts like 1 Timothy 2:12 and have been overwhelmed by patriarchy for two thousand years.',
        },
        {
          point: 'Jesus’ treatment of women was radical for his time: he taught women (Mary of Bethany), spoke with the Samaritan woman, and Mary Magdalene was the first witness of the resurrection.',
          reply: 'Yet he chose twelve male apostles, and the Church has used this to exclude women from leadership.',
          counter: 'Ruether’s critical principle applies: whatever denies women’s full humanity is not redemptive, so traditions that exclude women can be judged by Christianity’s own centre.',
        },
      ],
      judgement: 'Christianity has been, and in places still is, deeply sexist, and Daly shows how much its language and structures have served men. But it is not essentially sexist, because its own core (equal creation, unity in Christ, Jesus’ treatment of women) gives the grounds for criticising that sexism. Ruether is right that it can be reformed from within, though the reform is far from complete.',
      traps: [
        'Treating Daly and Ruether as holding the same view. Daly leaves; Ruether reforms.',
        'Ignoring the texts that support Daly (1 Timothy 2:12).',
      ],
      hint: 'Separate Christianity’s history (often sexist) from its core (resources against sexism).',
      model:
        'Daly argued that Christianity is essentially sexist. Its God is imagined as male, which she summed up as “if God is male, then the male is God”; its saviour is male; and its priesthood has been male. Patriarchy, for Daly, is not an accident of Christianity but its core, so women seeking genuine spirituality must leave in an “exodus” from the Church. The historical evidence gives her a strong case: texts such as 1 Timothy 2:12, forbidding women to teach men, have shaped Christian practice for centuries. Ruether accepts much of this history but denies that sexism is essential. Christianity contains a prophetic tradition that criticises oppression, including its own: Genesis 1:27 makes women equally in God’s image, Galatians 3:28 makes all one in Christ, and Jesus’ treatment of women was radical for his time, since he taught them, spoke with the Samaritan woman and made Mary Magdalene the first witness of the resurrection. Daly replies that such texts have been overwhelmed by patriarchy for two thousand years, and Jesus still chose male apostles. But Ruether’s critical principle answers this: whatever denies the full humanity of women is not redemptive, so traditions that exclude women can be judged by Christianity’s own centre. Christianity has therefore been deeply sexist, but it is not essentially so, since its core provides the means to criticise its history.',
      why: [
        'It gives Daly’s case its full strength with evidence before answering it.',
        'It uses Ruether’s critical principle as the decisive move.',
        'It distinguishes history from essence, matching the word “essentially”.',
      ],
      cards: [
        ['quote', 'Daly (1973): “If God is male…', '…then the male is God.”'],
        ['argument', 'Daly’s response to Christianity', 'An “exodus”: women must leave the Church to find genuine spirituality.'],
        ['quote', 'Ruether’s critical principle: “Whatever denies, diminishes, or distorts the full humanity of women…', '…is, therefore, appraised as not redemptive.”'],
        ['argument', 'Evidence from Jesus against essential sexism', 'He taught women, spoke with the Samaritan woman; Mary Magdalene first witnessed the resurrection.'],
        ['quote', '1 Timothy 2:12: “I do not permit a woman to teach or to assume authority over a man…', '…she must be quiet.”'],
        ['argument', 'Reforming versus radical feminist theology', 'Ruether reforms Christianity from within; Daly rejects it.'],
        ['debate', 'The judgement: is Christianity essentially sexist?', 'Historically sexist, but not essentially: its core criticises its history.'],
      ],
    },
    {
      id: 'male-saviour',
      deck: 'can a male saviour save women?',
      question: 'Can a male saviour save women?',
      asked: ['‘A male saviour cannot save women.’ Discuss.', 'Evaluate Ruether’s Christology.'],
      line: 'A male saviour can save women, because what Christ assumed was humanity, not maleness: Gregory of Nazianzus’ principle “what is not assumed is not healed” requires that he share our human nature, which women share. Ruether’s question exposes how Christ’s maleness has been misused, not a limit on salvation.',
      moves: [
        {
          point: 'Ruether asks: “Can a male saviour save women?” If Christ’s maleness is essential to his saving role, as some arguments for a male priesthood imply, women seem to be second-class in salvation.',
          reply: 'Gregory of Nazianzus: “That which he has not assumed he has not healed.” Christ assumed human nature, which women and men share. His maleness was historical, like his being Jewish and first-century, not saving.',
          counter: 'Then arguments for a male priesthood based on Christ’s maleness are weakened: if maleness does not matter for salvation, why should it matter for representing him?',
        },
        {
          point: 'Ruether’s answer: Jesus’ ministry was a “kenosis of patriarchy”, emptying male power of its authority by siding with the marginalised, including women. A male saviour who renounces patriarchy can save women.',
          reply: 'Daly: no male symbol can save women; the idea of a male saviour reinforces male dominance, whatever Jesus did.',
          counter: 'Daly’s view makes biology decisive, which is exactly what feminism challenges; Ruether’s focus on what Jesus did is more consistent.',
        },
      ],
      judgement: 'A male saviour can save women. Christ saves by sharing human nature, which women share, not by being male; Gregory’s principle shows his maleness is historical rather than saving. Ruether shows Jesus’ ministry undermined patriarchy. The question exposes how Christ’s maleness has been used to exclude women, which is a real criticism, but not a limit on salvation.',
      traps: [
        'Answering only with Ruether. Gregory of Nazianzus gives the classical Christian answer.',
        'Missing the link to the priesthood, which is where Christ’s maleness matters in practice.',
      ],
      hint: 'Use Gregory of Nazianzus to show what Christ “assumed”, then apply Ruether.',
      model:
        'Ruether’s question, “Can a male saviour save women?”, exposes a problem in some Christian thinking. If Christ’s maleness were essential to his saving role, as some arguments for an all-male priesthood seem to imply, women would appear second-class in the story of salvation. But classical Christian theology already contains an answer. Gregory of Nazianzus argued that “that which he has not assumed he has not healed”: Christ must share our nature to save it. What he assumed was human nature, which women and men share, so his maleness was a historical particular, like his being Jewish and living in the first century, rather than the means of salvation. This answer has a sharp consequence: if maleness does not matter for salvation, it becomes harder to argue that it matters for representing Christ as a priest. Ruether adds a further answer from Jesus’ life. His ministry was a “kenosis of patriarchy”, emptying male power of its authority by siding with the marginalised, including women, so that a male saviour who renounces patriarchy can save women. Daly rejects this, arguing that no male symbol can liberate women. But this makes biology decisive, which is exactly what feminism otherwise challenges, so Ruether’s focus on what Jesus did is more consistent. A male saviour can therefore save women, though the question rightly exposes how Christ’s maleness has been used to exclude them.',
      why: [
        'It answers Ruether’s question with a classical source, not only modern ones.',
        'It draws out the consequence for the priesthood.',
        'It turns Daly’s argument against itself (biology decisive).',
      ],
      cards: [
        ['quote', 'Ruether asks…', '…“Can a male saviour save women?”'],
        ['quote', 'Gregory of Nazianzus: “That which he has not assumed…', '…he has not healed.”'],
        ['argument', 'What Christ assumed, on the classical view', 'Human nature, shared by women and men, not maleness.'],
        ['term', 'Kenosis of patriarchy (Ruether)', 'Jesus’ ministry emptied male power of its authority.'],
        ['argument', 'The consequence for the priesthood', 'If maleness does not matter for salvation, it is harder to require it for priests.'],
        ['argument', 'The weakness of Daly’s answer', 'It makes biology decisive, which feminism otherwise challenges.'],
        ['debate', 'The judgement: can a male saviour save women?', 'Yes: Christ saves by sharing human nature, not by being male.'],
      ],
    },
    {
      id: 'female-god',
      deck: 'God in female terms?',
      question: 'Can the Christian God be presented in female terms?',
      asked: ['‘The Christian God can be presented in female terms.’ Discuss.', 'Evaluate Ruether’s use of the term God/ess.'],
      line: 'Yes: scripture and tradition already use female images for God (Isaiah 66:13, Matthew 23:37, Julian of Norwich), and the Catechism says God is neither male nor female. But “Father”, used by Jesus himself, has a privileged place in Christian prayer, so female terms can complement, not replace, the traditional language.',
      moves: [
        {
          point: 'Scripture uses female images: God comforts “as a mother” (Isaiah 66:13); Jesus longs to gather Jerusalem “as a hen gathers her chicks” (Matthew 23:37); Wisdom (Sophia) is personified as female. Julian of Norwich: “As truly as God is our Father, so truly is God our Mother.”',
          reply: 'Jesus taught his followers to pray “Our Father” and called God “Abba”. This is not just one image among many but the name Jesus gave.',
          counter: 'The Catechism itself says God “is neither man nor woman: he is God”, and that “Father” does not mean God is male. Female images express what the Father language does not.',
        },
        {
          point: 'Ruether uses “God/ess” to show that God transcends gender, and argues exclusively male language supports male dominance, as Daly says.',
          reply: 'Changing God’s name risks changing the God worshipped: Daly’s move from God to a female divine principle shows where this can lead, away from Christianity.',
          counter: 'Using female images alongside “Father” is different from replacing it. The first is traditional; the second changes the faith.',
        },
      ],
      judgement: 'The Christian God can be presented in female terms, since scripture, mystics such as Julian of Norwich and the Catechism all support it, and doing so corrects the false impression that God is male. But “Father”, given by Jesus himself, has a privileged place, so female language works best alongside it, not instead of it. Ruether’s “God/ess” stays within Christianity; Daly’s replacement of God does not.',
      traps: [
        'Thinking female imagery for God is a modern invention. It is biblical and medieval.',
        'Ignoring Jesus’ own use of “Father”, the strongest point on the other side.',
      ],
      hint: 'Show female language is traditional, then judge whether it can replace or only complement “Father”.',
      model:
        'Presenting God in female terms is often thought to be a modern feminist innovation, but it has deep roots in scripture and tradition. Isaiah has God say, “As a mother comforts her child, so will I comfort you”; Jesus longs to gather Jerusalem “as a hen gathers her chicks under her wings”; Wisdom is personified as a woman in Proverbs; and the medieval mystic Julian of Norwich wrote that “as truly as God is our Father, so truly is God our Mother”. The Catechism itself teaches that God “is neither man nor woman: he is God”. Ruether’s term “God/ess” expresses this, and she argues, with Daly, that exclusively male language for God supports male dominance. The strongest objection is that Jesus taught his followers to pray “Our Father” and addressed God as “Abba”, so “Father” is not one image among many but the name Jesus himself gave. This is a real point, but it does not mean God is male, as the Catechism makes clear; it means that “Father” has a privileged place in Christian prayer. The question is therefore whether female language complements or replaces it. Daly shows where replacement leads: away from the Christian God to a female divine principle. The Christian God can therefore be presented in female terms, as scripture and tradition already do, but this works best alongside “Father”, correcting the impression that God is male without changing the God Christians worship.',
      why: [
        'It shows female language is traditional, which undermines a key objection.',
        'It treats Jesus’ “Father” as the strongest counter-argument and answers it.',
        'The complement/replace distinction separates Ruether from Daly.',
      ],
      cards: [
        ['quote', 'Isaiah 66:13: “As a mother comforts her child…', '…so will I comfort you.”'],
        ['quote', 'Matthew 23:37: Jesus longs to gather Jerusalem…', '…“as a hen gathers her chicks under her wings”.'],
        ['quote', 'Julian of Norwich: “As truly as God is our Father…', '…so truly is God our Mother.”'],
        ['quote', 'Catechism 239: God…', '…“is neither man nor woman: he is God”.'],
        ['term', 'God/ess (Ruether)', 'A term to show God transcends gender.'],
        ['argument', 'The strongest objection to female language', 'Jesus himself called God “Father” and “Abba”.'],
        ['debate', 'The judgement on female language for God', 'Yes, alongside “Father”, not replacing it.'],
      ],
    },
  ],
  essayPlan: {
    question: '‘Christianity is essentially sexist.’ Discuss.',
    thesis: 'Christianity has been deeply sexist, but not essentially so: its core gives the grounds to criticise its history.',
    paragraphs: [
      'Daly: male God, male saviour, male priesthood; the exodus.',
      'Evidence for Daly: 1 Timothy 2:12 and Church history.',
      'Ruether’s critical principle; Genesis 1:27, Galatians 3:28.',
      'Christ: “Can a male saviour save women?”; Gregory of Nazianzus; kenosis of patriarchy.',
      'God-language: female images in scripture and Julian of Norwich; God/ess.',
    ],
    conclusion: 'Ruether is right that Christianity can be reformed from within, because its own centre condemns the sexism of its history.',
  },
}
