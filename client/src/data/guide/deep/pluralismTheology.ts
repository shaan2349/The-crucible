import type { Upgrade } from './types'

export const PLURALISM_THEOLOGY: Upgrade = {
  exam: [
    { p: 'Religious pluralism and theology is a Year 13 topic on Paper 3 (Developments in Christian Thought). Each essay is worth 40 marks: 16 for knowledge (AO1) and 24 for evaluation (AO2). It covers exclusivism, inclusivism (Rahner’s anonymous Christians) and pluralism (Hick), and whether people of other faiths can be saved.' },
    {
      table: {
        head: ['The question asks…', 'What it is really testing'],
        rows: [
          ['‘If Christ is the truth, there can be no other means of salvation.’ Discuss.', 'Exclusivism and the key texts against inclusivist readings'],
          ['‘A loving God would not deny anyone salvation.’ Discuss.', 'The problem of the unevangelised, and universalism'],
          ['‘Pluralism undermines central Christian beliefs.’ Discuss.', 'Hick’s Real against the incarnation and the uniqueness of Christ'],
          ['Evaluate Rahner’s concept of “anonymous Christians”.', 'Whether inclusivism is generous or patronising'],
        ],
      },
    },
    { tip: 'Set out the three positions as answers to one question: can people be saved outside explicit faith in Christ? Then judge them by two criteria: faithfulness to the New Testament, and God’s love.' },
  ],
  quotes: [
    ['The way, the truth, the life', '“I am the way and the truth and the life. No one comes to the Father except through me.”', 'John 14:6'],
    ['No other name', '“Salvation is found in no one else, for there is no other name under heaven given to mankind by which we must be saved.”', 'Acts 4:12'],
    ['God wants all saved', 'God “wants all people to be saved and to come to a knowledge of the truth”.', '1 Timothy 2:4'],
    ['Outside the Church', '“Outside the Church there is no salvation” (extra ecclesiam nulla salus).', 'Cyprian of Carthage (3rd century)'],
    ['Exclusivism', 'God has revealed himself uniquely in Christ; other religions are human attempts to reach God.', 'Hendrik Kraemer, The Christian Message in a Non-Christian World (1938)'],
    ['Lumen Gentium', 'Those who, through no fault of their own, do not know the Gospel but seek God sincerely and try to do his will may achieve salvation.', 'Second Vatican Council, Lumen Gentium, 16 (1964)'],
    ['Nostra Aetate', '“The Catholic Church rejects nothing that is true and holy in these religions.”', 'Second Vatican Council, Nostra Aetate, 2 (1965)'],
    ['Rahner: anonymous Christians', 'People of other faiths who respond to God’s grace in their lives may be “anonymous Christians”, saved by Christ without knowing it.', 'Karl Rahner, Theological Investigations'],
    ['Dominus Iesus', 'Followers of other religions are, objectively speaking, in a gravely deficient situation compared with those in the Church.', 'Congregation for the Doctrine of the Faith, Dominus Iesus (2000)'],
    ['Hick: the Real', 'The great religions are different human responses to one ultimate Reality, “the Real”, which no tradition fully grasps.', 'John Hick, An Interpretation of Religion (1989)'],
    ['Hick: Copernican revolution', 'Theology must move from a Christ-centred to a God-centred view of the religions.', 'John Hick, God and the Universe of Faiths (1973)'],
    ['D’Costa: pluralism is exclusive', 'Pluralism is itself a form of exclusivism: it excludes every religion’s own claims in favour of its own.', 'Gavin D’Costa, “The Impossibility of a Pluralist View of Religions” (1996)'],
  ],
  deep: [
    {
      id: 'only-way',
      deck: 'Christ the only way?',
      question: 'If Christ is “the truth”, can there be any other means of salvation?',
      asked: ['‘If Christ is the truth, there can be no other means of salvation.’ Discuss.', 'Evaluate exclusivism.'],
      line: 'If Christ is the truth, salvation comes through Christ alone, which rules out pluralism. But it does not follow that only those who explicitly believe in Christ are saved: inclusivism keeps Christ as the only means while allowing that people may be saved by him without knowing it.',
      moves: [
        {
          point: 'Exclusivism: John 14:6 (“No one comes to the Father except through me”) and Acts 4:12 (“no other name”) are clear. Kraemer: other religions are human attempts to reach God; only in Christ does God reach humanity.',
          reply: 'Many have never heard of Christ through no fault of their own. A God who condemns them for this seems unjust, and 1 Timothy 2:4 says God wants all to be saved.',
          counter: 'Some exclusivists answer that God will judge the unevangelised fairly, or reach them by other means. But then explicit faith is not strictly necessary after all.',
        },
        {
          point: 'Inclusivism: Christ is the only means of salvation, but his grace works beyond the visible Church. Rahner: sincere people of other faiths may be “anonymous Christians”. Lumen Gentium 16 says those who seek God sincerely may be saved.',
          reply: 'Calling a devout Muslim an “anonymous Christian” is patronising: it redefines their faith in Christian terms without their consent.',
          counter: 'Rahner intended it as a Christian account of how God works, not a description Muslims must accept. It is patronising only if presented as their self-understanding.',
        },
      ],
      judgement: 'If Christ is the truth, there is no other means of salvation, so pluralism is ruled out. But exclusivism draws a further conclusion, that only explicit believers are saved, which the texts do not require and God’s universal love counts against. Inclusivism keeps both John 14:6 and 1 Timothy 2:4, and is the most faithful position, though it risks seeming patronising.',
      traps: [
        'Treating John 14:6 as automatically meaning exclusivism. Inclusivists accept it too.',
        'Leaving out the unevangelised, the strongest objection to exclusivism.',
      ],
      hint: 'Separate “Christ is the only means” from “only explicit believers are saved”.',
      model:
        'Exclusivists rest their case on texts such as John 14:6, “No one comes to the Father except through me”, and Acts 4:12, “there is no other name under heaven…by which we must be saved”. Kraemer argued that other religions are human attempts to reach God, whereas only in Christ does God reach humanity. If Christ is the truth, these texts seem to rule out other means of salvation. But exclusivism draws a further conclusion: that only those who explicitly believe in Christ are saved. This faces a serious objection. Many people have never heard of Christ through no fault of their own, and condemning them seems unjust in a God who, according to 1 Timothy, “wants all people to be saved”. Inclusivism separates the two claims. Christ is the only means of salvation, but his grace works beyond the visible Church, so that, as Lumen Gentium teaches, those who sincerely seek God without knowing the Gospel may be saved. Rahner called such people “anonymous Christians”. Critics find this patronising, since it redefines a devout Muslim’s faith in Christian terms. But Rahner offered it as a Christian account of how God works, not as a description others must accept. If Christ is the truth, there is therefore no other means of salvation, but that does not mean only explicit believers are saved, and inclusivism is the most faithful way of holding Christ’s uniqueness together with God’s universal love.',
      why: [
        'It separates the two claims exclusivism runs together.',
        'It uses texts on both sides (John 14:6, 1 Timothy 2:4).',
        'It answers the “patronising” objection precisely.',
      ],
      cards: [
        ['quote', 'John 14:6: “I am the way and the truth and the life…', '…No one comes to the Father except through me.”'],
        ['quote', 'Acts 4:12: “Salvation is found in no one else…', '…for there is no other name under heaven given to mankind by which we must be saved.”'],
        ['term', 'Exclusivism', 'Only those with explicit faith in Christ are saved.'],
        ['term', 'Inclusivism', 'Christ is the only means of salvation, but his grace works beyond the Church.'],
        ['who', 'Who described sincere followers of other faiths as “anonymous Christians”?', 'Karl Rahner.'],
        ['argument', 'Lumen Gentium 16 (1964)', 'Those who seek God sincerely without knowing the Gospel may be saved.'],
        ['argument', 'The objection to “anonymous Christians”', 'It is patronising: it redefines others’ faith in Christian terms.'],
        ['debate', 'The judgement on “no other means”', 'Christ is the only means, but not only explicit believers are saved.'],
      ],
    },
    {
      id: 'loving-god',
      deck: 'would a loving God exclude?',
      question: 'Would a loving God deny anyone salvation?',
      asked: ['‘A loving God would not deny anyone salvation.’ Discuss.', 'Evaluate whether all good people will be saved.'],
      line: 'A loving God would not deny salvation to anyone for not hearing of Christ, or for belonging to the wrong religion. But love also respects freedom, so God may not force salvation on those who reject it. The problem is not God denying salvation, but whether people can refuse it.',
      moves: [
        {
          point: 'God “wants all people to be saved” (1 Timothy 2:4). A loving God would not condemn billions for being born in the wrong place. Hick: exclusivism makes God like a tyrant who saves only a favoured few.',
          reply: 'Love is not the only divine attribute: God is also just and holy, and salvation requires turning from sin. Matthew 7:14 speaks of a narrow gate.',
          counter: 'Justice is not served by condemning people for what they could not know; the unevangelised are a problem of justice as much as love.',
        },
        {
          point: '“All good people will be saved”: the sheep and goats (Matthew 25) are judged by how they treated “the least of these”, not by what they believed.',
          reply: 'This turns salvation into a reward for goodness, which contradicts grace: Ephesians 2:8–9, saved “by grace…not by works”.',
          counter: 'Inclusivism avoids this: good people are saved by Christ’s grace, which their goodness shows they have received, not by their goodness alone.',
        },
      ],
      judgement: 'A loving God would not deny salvation to people for not hearing of Christ or for following another faith sincerely; that would be neither loving nor just. But salvation is by grace, not simply a reward for goodness, and love respects the freedom to refuse it. So a loving God denies salvation to no one, though some may refuse it.',
      traps: [
        'Turning the essay into universalism without considering freedom.',
        'Confusing “good people are saved” with “saved by being good”.',
      ],
      hint: 'Distinguish God denying salvation from people refusing it.',
      model:
        'The claim that a loving God would deny no one salvation has strong biblical support: 1 Timothy says God “wants all people to be saved”, and it seems neither loving nor just to condemn billions for being born where the Gospel was never preached. Hick argued that exclusivism makes God like a tyrant who saves a favoured few. The exclusivist replies that love is not God’s only attribute: he is also just and holy, and Jesus spoke of a narrow gate. But justice is not served by condemning people for what they could not know, so the problem of the unevangelised counts against exclusivism on grounds of justice as well as love. A more difficult question is whether all good people will be saved. The parable of the sheep and the goats judges people by how they treated “the least of these”, not by what they believed, which suggests goodness matters more than doctrine. Yet if salvation is a reward for goodness, it contradicts the teaching that people are saved “by grace…not by works”. Inclusivism answers this: good people of other faiths are saved by Christ’s grace, which their goodness shows they have received. Finally, love respects freedom, so God may not force salvation on those who reject it. A loving God would therefore deny salvation to no one, but some may still refuse it, so the question is not whether God excludes, but whether people can turn away.',
      why: [
        'It addresses justice as well as love.',
        'It catches the grace/works problem in “all good people will be saved”.',
        'The judgement reframes the question around freedom.',
      ],
      cards: [
        ['quote', '1 Timothy 2:4: God…', '…“wants all people to be saved and to come to a knowledge of the truth”.'],
        ['argument', 'The problem of the unevangelised', 'Condemning those who never heard of Christ seems unloving and unjust.'],
        ['argument', 'The sheep and the goats (Matthew 25)', 'People are judged by how they treated “the least of these”.'],
        ['argument', 'The grace objection to “all good people are saved”', 'Salvation is “by grace…not by works” (Ephesians 2:8–9).'],
        ['argument', 'How inclusivism handles good people of other faiths', 'Their goodness shows they have received Christ’s grace.'],
        ['argument', 'Why freedom matters here', 'Love does not force salvation on those who reject it.'],
        ['debate', 'The judgement on a loving God', 'God denies salvation to no one, but some may refuse it.'],
      ],
    },
    {
      id: 'undermine',
      deck: 'does pluralism undermine Christianity?',
      question: 'Does pluralism undermine central Christian beliefs?',
      asked: ['‘Pluralism undermines central Christian beliefs.’ Discuss.', 'Evaluate Hick’s pluralist hypothesis.'],
      line: 'Hick’s pluralism does undermine central Christian beliefs: it makes the incarnation a metaphor and Christ one way among many. Its motive (respect for other faiths) is admirable, but D’Costa shows it is not neutral: it replaces every religion’s claims with its own.',
      moves: [
        {
          point: 'Hick: the great religions are different responses to one ultimate Reality, “the Real”, which no tradition fully grasps, as in the parable of the blind men and the elephant. Theology needs a “Copernican revolution”, putting God, not Christ, at the centre.',
          reply: 'This requires treating the incarnation as a metaphor (The Myth of God Incarnate, 1977). But the incarnation, Trinity and resurrection are central Christian beliefs, defined at Nicaea and Chalcedon; without them, Christianity becomes a different religion.',
          counter: 'Hick argued these doctrines were later developments, not Jesus’ own teaching. But they are now central to almost all Christian traditions.',
        },
        {
          point: 'Pluralism seems humble and tolerant, avoiding the arrogance of claiming one religion is uniquely true.',
          reply: 'D’Costa: pluralism is itself exclusive. It claims to know the truth (the Real) better than any religion does, and rejects every religion’s own self-understanding. The blind men parable needs a sighted narrator.',
          counter: 'Hick replies that his hypothesis is offered humbly as the best explanation of religious diversity. But it still requires each religion to give up its central claims.',
        },
      ],
      judgement: 'Pluralism does undermine central Christian beliefs: the incarnation, the Trinity and the uniqueness of Christ cannot survive Hick’s Copernican revolution. And D’Costa shows its humility is only apparent, since it replaces every religion’s claims with its own. Inclusivism allows respect for other faiths without giving up what makes Christianity Christian.',
      traps: [
        'Telling the elephant parable without its key weakness (it needs a sighted narrator).',
        'Presenting pluralism as simply tolerant, without asking what it requires religions to give up.',
      ],
      hint: 'Identify which central beliefs pluralism requires Christians to give up, then use D’Costa.',
      model:
        'Hick argued that the great religions are different human responses to one ultimate Reality, which he called the Real, and that none grasps it fully, like blind men each touching part of an elephant. He called for a “Copernican revolution” in theology, putting God rather than Christ at the centre of the religious universe. The motive is admirable: it respects the faith of billions and avoids the arrogance of claiming one religion alone is true. But it comes at a price for Christianity. If Christ is one response to the Real among many, the incarnation cannot be literally true, and Hick accepted this, treating it as a metaphor in The Myth of God Incarnate. Yet the incarnation, the Trinity and the resurrection are central beliefs defined at Nicaea and Chalcedon and held by almost every Christian tradition; without them Christianity becomes a different religion. Hick replied that these doctrines were later developments, but they are now Christianity’s core. D’Costa adds a deeper objection: pluralism is itself exclusive, since it claims to know the truth about the Real better than any religion does, and rejects every religion’s own self-understanding. The parable of the elephant needs a sighted narrator who sees the whole, and that is the pluralist. Pluralism therefore does undermine central Christian beliefs, and its apparent humility conceals a claim to superior knowledge, so inclusivism offers a better way to respect other faiths.',
      why: [
        'It credits pluralism’s motive before evaluating it.',
        'It names the specific beliefs at stake (incarnation, Trinity, resurrection).',
        'It uses D’Costa and the narrator point to expose the hidden exclusivism.',
      ],
      cards: [
        ['term', 'Pluralism (Hick)', 'All great religions are valid responses to one ultimate Reality.'],
        ['term', 'The Real (Hick)', 'The ultimate Reality behind all religions, which no tradition fully grasps.'],
        ['term', 'Copernican revolution (Hick)', 'Moving from a Christ-centred to a God-centred view of religions.'],
        ['argument', 'The blind men and the elephant', 'Each religion touches part of the truth; none sees the whole.'],
        ['argument', 'What pluralism requires of Christianity', 'Treating the incarnation as a metaphor (The Myth of God Incarnate, 1977).'],
        ['argument', 'D’Costa’s objection', 'Pluralism is itself exclusive: it rejects every religion’s own claims.'],
        ['debate', 'The judgement on pluralism', 'It undermines central Christian beliefs; inclusivism respects others without that cost.'],
      ],
    },
  ],
  essayPlan: {
    question: '‘Pluralism undermines central Christian beliefs.’ Discuss.',
    thesis: 'Pluralism undermines the incarnation and Christ’s uniqueness, and is less humble than it seems.',
    paragraphs: [
      'Exclusivism: John 14:6, Acts 4:12, Kraemer; the problem of the unevangelised.',
      'Inclusivism: Rahner, Lumen Gentium 16; the patronising objection.',
      'Pluralism: Hick’s Real and Copernican revolution; the elephant parable.',
      'What pluralism costs: the incarnation as metaphor; Nicaea and Chalcedon.',
      'D’Costa: pluralism is itself exclusive.',
    ],
    conclusion: 'Inclusivism allows Christians to respect other faiths without abandoning the beliefs that make Christianity what it is.',
  },
}
