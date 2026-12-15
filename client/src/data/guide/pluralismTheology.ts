import type { Guide } from './types'

/** Religious pluralism and theology. */
export const PLURALISM_THEOLOGY: Guide = {
  nutshell: [
    'The question: can people of other religions be saved? Christian theology of religions gives three main answers.',
    'Exclusivism: only Christianity fully offers the means of salvation. Salvation comes only through explicit faith in Christ (John 14:6; Acts 4:12).',
    'Inclusivism: Christianity is the normative means of salvation, but “anonymous Christians” in other religions may also be saved through Christ, without knowing it (Karl Rahner; the Second Vatican Council).',
    'Pluralism: there are many ways to salvation, and Christianity is one path among them. John Hick’s “Copernican revolution” puts God, not Christianity, at the centre.',
    'Hick later said all religions are culturally shaped responses to “the Real”, which is beyond all human concepts.',
    'The exam asks whether, if Christ is “the truth”, there can be other ways; whether a loving God would deny anyone salvation; whether all good people are saved; and whether pluralism undermines central Christian beliefs.',
  ],
  checklist: [
    'Exclusivism: only Christianity fully offers the means of salvation',
    'Inclusivism: Christianity is normative, but “anonymous” Christians may be saved',
    'Pluralism: many ways to salvation, Christianity one path',
  ],
  sections: [
    {
      heading: '1. Exclusivism',
      blocks: [
        { p: 'Exclusivism holds that salvation comes only through Christ, and only those who explicitly believe in him are saved.' },
        { quote: 'I am the way, and the truth, and the life. No one comes to the Father except through me.', source: 'John 14:6' },
        { p: 'Acts 4:12: “there is salvation in no one else, for there is no other name under heaven … by which we must be saved.”' },
        {
          list: [
            'Restrictive exclusivism: those who never hear the gospel cannot be saved. Traditional Catholic teaching expressed a version of this as extra ecclesiam nulla salus: “outside the Church there is no salvation”.',
            'Karl Barth: all religions, including Christianity as a human religion, are “unbelief”, attempts to reach God by human effort. Only God’s revelation in Christ saves.',
            'Hendrik Kraemer: there is a radical discontinuity between Christian revelation and other religions.',
          ],
        },
        {
          strengths: [
            'Faithful to key biblical texts.',
            'Takes truth claims seriously: religions contradict each other.',
            'Gives an urgent motive for mission.',
          ],
          weaknesses: [
            'Seems unjust: billions condemned for where they were born.',
            'Hard to square with a loving God who “desires everyone to be saved” (1 Timothy 2:4).',
            'Can encourage intolerance.',
          ],
        },
      ],
    },
    {
      heading: '2. Inclusivism: Rahner',
      blocks: [
        { p: 'Karl Rahner (1904–1984), a Catholic theologian, argued that Christ is the only saviour, but that his grace can work through other religions. A sincere follower of another faith, who responds to God’s grace as best they can, may be an “anonymous Christian”: saved by Christ without knowing it.' },
        { p: 'Rahner’s reasoning: God wills the salvation of all (1 Timothy 2:4); salvation must be possible for everyone; so grace must be present outside the visible Church, including in other religions.' },
        { p: 'The Second Vatican Council taught that those who, through no fault of their own, do not know the gospel but seek God sincerely may achieve salvation (Lumen Gentium 16). Nostra Aetate (1965) said the Church “rejects nothing that is true and holy” in other religions.' },
        {
          strengths: [
            'Holds together Christ’s uniqueness and God’s universal love.',
            'Respects other religions.',
            'Fits official Catholic teaching.',
          ],
          weaknesses: [
            'Patronising: Keiji Nishitani is said to have replied that he would regard Rahner as an “anonymous Zen Buddhist”.',
            'Reduces the motive for mission.',
            'Exclusivists say it goes beyond scripture; pluralists say it still ranks Christianity above others.',
          ],
        },
      ],
    },
    {
      heading: '3. Pluralism: Hick',
      blocks: [
        { p: 'John Hick (1922–2012), in God and the Universe of Faiths (1973), called for a “Copernican revolution” in theology. Just as Copernicus put the sun, not the earth, at the centre of the solar system, theology should put God, not Christianity, at the centre of the universe of faiths. All religions revolve around God.' },
        { p: 'Hick’s argument from a loving God: a God of universal love would not make salvation depend on being born in a Christian culture.' },
        { p: 'Later, Hick used Kant’s distinction between things as they are in themselves and as they appear to us. The Real an sich (in itself) is beyond all human concepts. The great religions are different culturally shaped responses to it, and all can transform people from self-centredness to Reality-centredness.' },
        { p: 'The parable of the blind men and the elephant illustrates this: each man touches a different part and describes it differently, but all are touching the same elephant.' },
        { p: 'Hick read the incarnation as a metaphor (The Myth of God Incarnate, 1977), not a literal truth.' },
        {
          strengths: [
            'Fits God’s universal love.',
            'Encourages tolerance and respect.',
            'Explains why religions produce similar saints and moral fruits.',
          ],
          weaknesses: [
            'Gavin D’Costa: pluralism is a disguised exclusivism, since it excludes religions that make exclusive claims.',
            'Undermines central beliefs: the incarnation and the Trinity become metaphors.',
            'Religions describe very different goals (heaven, nirvana) and contradict each other.',
            'The elephant parable assumes a viewpoint above all religions, which nobody has.',
          ],
        },
      ],
    },
    {
      heading: '4. The three compared',
      blocks: [
        {
          table: {
            head: ['', 'Exclusivism', 'Inclusivism', 'Pluralism'],
            rows: [
              ['Who is saved?', 'Explicit Christians', 'Christians and sincere others, through Christ', 'People of many faiths'],
              ['Christ’s role', 'Only way, by explicit faith', 'Only saviour, known or unknown', 'One revelation of the Real'],
              ['Key thinkers', 'Barth, Kraemer', 'Rahner, Vatican II', 'Hick'],
              ['Key text', 'John 14:6', '1 Timothy 2:4', 'Hick’s Copernican revolution'],
            ],
          },
        },
        { tip: 'McGrath (Christian Theology, ch. 17) and D’Costa (Christianity and World Religions, ch. 5) are the suggested sources; D’Costa’s critique of pluralism is the most useful evaluation point.' },
      ],
    },
  ],
  debates: [
    {
      question: 'If Christ is “the truth”, can there be any other means of salvation?',
      for: [
        'No: John 14:6 and Acts 4:12 are clear (exclusivism).',
      ],
      against: [
        'Christ may save people through other means (inclusivism).',
        'The texts express devotion, not a rule about other religions (Hick).',
      ],
      judgement: 'If Christ is the truth, salvation is through him, but inclusivism shows this need not require explicit faith.',
    },
    {
      question: 'Would a loving God deny anyone salvation?',
      for: [
        'Freedom: God respects people who reject him.',
      ],
      against: [
        'A loving God would not condemn people for where they were born (Hick).',
      ],
      judgement: 'A loving God would not deny salvation to those who never had a chance to hear, which supports inclusivism or pluralism over strict exclusivism.',
    },
    {
      question: 'Will all good people be saved?',
      for: [
        'Inclusivism: grace works through conscience and sincerity.',
        'Pluralism: goodness is a sign of transformation towards the Real.',
      ],
      against: [
        'Exclusivism: salvation is by grace through faith, not by being good (Ephesians 2:8–9).',
      ],
      judgement: 'Christian theology says salvation is by grace, not goodness, but inclusivism allows that God’s grace may be at work in good people.',
    },
    {
      question: 'Does pluralism undermine central Christian beliefs?',
      for: [
        'Turns the incarnation and resurrection into metaphors.',
        'Makes Christ one saviour among many.',
      ],
      against: [
        'Pluralists say they recover the core of Christianity: God’s universal love.',
      ],
      judgement: 'Pluralism does undermine traditional Christian beliefs about Christ’s uniqueness, which is why most churches favour inclusivism.',
    },
  ],
  essayPlan: {
    question: '“Inclusivism is the most convincing Christian response to other religions.” Discuss.',
    thesis: 'Inclusivism is the most convincing because it holds together Christ’s uniqueness and God’s universal love, though it can seem patronising.',
    paragraphs: [
      'Exclusivism: biblical basis, Barth; problem of injustice.',
      'Inclusivism: Rahner and Vatican II; strengths and the anonymous Christian criticism.',
      'Pluralism: Hick’s Copernican revolution and the Real; D’Costa’s critique.',
      'Comparison: which best fits both scripture and God’s love?',
    ],
    conclusion: 'Inclusivism is the most convincing: exclusivism struggles with God’s love, and pluralism gives up too much of Christianity; inclusivism keeps both, at the cost of some condescension.',
  },
  terms: [
    ['Exclusivism', 'Only explicit Christians are saved.'],
    ['Inclusivism', 'Christ saves, including some outside the Church.'],
    ['Pluralism', 'Many religions are valid paths to salvation.'],
    ['Anonymous Christian', 'Rahner: someone saved by Christ without knowing it.'],
    ['Extra ecclesiam nulla salus', 'Outside the Church there is no salvation.'],
    ['Copernican revolution', 'Hick: God, not Christianity, at the centre.'],
    ['The Real', 'Hick: ultimate reality beyond all concepts.'],
    ['Theology of religions', 'Christian thinking about other religions.'],
  ],
}
