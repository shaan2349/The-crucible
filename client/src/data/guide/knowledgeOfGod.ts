import type { Guide } from './types'

/** Knowledge of God’s existence. */
export const KNOWLEDGE_OF_GOD: Guide = {
  nutshell: [
    'Natural knowledge of God is available to everyone through reason and experience, without special revelation. Revealed knowledge comes from God revealing himself, through faith, grace, Jesus Christ, the Church and the Bible.',
    'Natural knowledge comes in two ways: an innate sense of the divine (humans are made in God’s image, open to beauty and goodness and able to reflect on God), and the order of creation (design and purpose in nature).',
    'Calvin: every human has a sensus divinitatis (sense of the divine), and God is seen in creation. But sin has corrupted this, so it only leaves us without excuse; we need revelation in scripture to know God as redeemer.',
    'Because humans are sinful and finite, natural knowledge is not enough. Full knowledge of God comes through faith and grace (the Holy Spirit), and perfectly in Jesus Christ.',
    'Karl Barth rejected natural theology completely: God can only be known where God reveals himself, in Christ. Emil Brunner argued that a “point of contact” remains.',
    'The exam asks whether God can be known by reason alone, whether faith is enough, whether the Fall destroyed natural knowledge, whether natural and revealed knowledge are the same, and whether belief that God exists is enough to trust him.',
  ],
  checklist: [
    'Natural knowledge as an innate sense of the divine: openness to beauty and goodness; intellectual ability to recognise God',
    'Natural knowledge as seen in the order of creation',
    'Revealed knowledge through faith and through grace (the Holy Spirit)',
    'Revealed knowledge in Jesus Christ, the life of the Church and the Bible',
    'Why natural knowledge is not sufficient: sin and finite minds',
  ],
  sections: [
    {
      heading: '1. Natural knowledge of God',
      blocks: [
        { p: 'Natural theology is knowledge of God gained by human reason and experience of the world, without special revelation.' },
        {
          table: {
            head: ['Source', 'Idea', 'Support'],
            rows: [
              ['Innate sense of the divine', 'Humans are made in God’s image, so have an inbuilt capacity and desire to know God: openness to beauty and goodness as aspects of God, and the intellectual ability to recognise God’s existence', 'Calvin’s sensus divinitatis; Augustine’s restless heart'],
              ['Order of creation', 'What can be known of God is seen in the apparent design and purpose of nature', 'Romans 1:20; Psalm 19:1 (“the heavens are telling the glory of God”); Aquinas’ Five Ways'],
            ],
          },
        },
        { quote: 'There is within the human mind, and indeed by natural instinct, an awareness of divinity.', source: 'Calvin, Institutes I.3.1' },
        { p: 'Romans 1:18–21: since the creation of the world, God’s “eternal power and divine nature” have been understood through what he has made, so people are “without excuse”. Yet they did not honour God, and “their senseless minds were darkened”.' },
        { p: 'Acts 17:16–34: Paul in Athens points to an altar “to an unknown god” and says this God, who made the world, is “not far from each one of us”; he quotes Greek poets: “in him we live and move and have our being”. Paul uses natural knowledge as a starting point for preaching Christ.' },
      ],
    },
    {
      heading: '2. The limits of natural knowledge',
      blocks: [
        { p: 'Because humans are sinful and have finite minds, natural knowledge is not sufficient to give full knowledge of God.' },
        {
          list: [
            'Sin: the Fall has corrupted human reason and will (Augustine, Calvin). The sense of the divine is suppressed or turned to idols.',
            'Finitude: the infinite God cannot be grasped by finite minds.',
            'Natural knowledge shows at most that there is a creator; it cannot show the Trinity, the incarnation or salvation.',
          ],
        },
        { p: 'Calvin’s duplex cognitio Domini (twofold knowledge of God): knowledge of God as creator (partly available naturally) and as redeemer (only through scripture and Christ). Natural knowledge makes us “without excuse” but cannot save us.' },
        { p: 'Calvin’s image: scripture is like spectacles that correct our blurred vision and let us see God clearly in creation.' },
      ],
    },
    {
      heading: '3. Revealed knowledge of God',
      blocks: [
        { p: 'Revealed knowledge is knowledge God gives of himself.' },
        {
          table: {
            head: ['Means', 'Explanation'],
            rows: [
              ['Faith', 'Trust and commitment that go beyond what reason can prove (Hebrews 11:1).'],
              ['Grace', 'God’s gift of knowledge of himself through the Holy Spirit, who opens minds to understand.'],
              ['Jesus Christ', 'Full and perfect knowledge of God: “whoever has seen me has seen the Father” (John 14:9).'],
              ['The life of the Church', 'Worship, sacraments, tradition and the community of believers.'],
              ['The Bible', 'The written witness to God’s revelation.'],
            ],
          },
        },
        { p: 'Propositional revelation: God reveals truths (doctrines) about himself. Non-propositional revelation: God reveals himself through events and encounters, which people then interpret.' },
      ],
    },
    {
      heading: '4. Barth and Brunner',
      blocks: [
        { scholar: 'Karl Barth', view: 'Rejected natural theology completely. God is “wholly other”; humans cannot reach God by reason, and sin has destroyed any natural capacity. God can only be known where God chooses to reveal himself: in Jesus Christ, witnessed in scripture. Natural theology leads to idolatry, making God in our image (he saw this in the German Christians who supported Hitler).' },
        { scholar: 'Emil Brunner', view: 'Argued that a “point of contact” remains: the image of God is damaged but not destroyed, so humans can still recognise their need for God and respond to revelation.' },
        { p: 'In 1934, Barth replied to Brunner with a pamphlet titled simply “No!” (Nein!).' },
        { p: 'Aquinas, by contrast, thought reason could show that God exists (the Five Ways), while revelation is needed for truths such as the Trinity. Grace perfects nature; it does not destroy it.' },
      ],
    },
  ],
  debates: [
    {
      question: 'Can God be known through reason alone?',
      for: [
        'Aquinas: the Five Ways show God exists.',
        'Romans 1:20: God is seen in creation.',
      ],
      against: [
        'Barth: sin and finitude make it impossible; natural theology creates idols.',
        'Reason gives only a creator, not the Christian God.',
      ],
      judgement: 'Reason can point towards a creator, but cannot give knowledge of the God of Christianity without revelation.',
    },
    {
      question: 'Is faith sufficient reason for belief in God?',
      for: [
        'Faith is a gift of grace, giving certainty beyond proof.',
        'Barth: revelation needs no outside justification.',
      ],
      against: [
        'Without reason, faith may be arbitrary (fideism).',
        'Aquinas: faith and reason work together.',
      ],
      judgement: 'Faith may be sufficient for the believer, but reason helps show that faith is not irrational.',
    },
    {
      question: 'Has the Fall completely removed natural knowledge of God?',
      for: [
        'Barth: yes; humans have no point of contact.',
      ],
      against: [
        'Brunner, Calvin and Aquinas: it is damaged, not destroyed (Romans 1).',
        'Religion is found in every culture.',
      ],
      judgement: 'The Fall has distorted but not removed natural knowledge; otherwise Paul’s claim that people are “without excuse” makes no sense.',
    },
    {
      question: 'Are natural and revealed knowledge the same? Is belief enough to trust God?',
      for: [
        'Both are knowledge of the same God, from the same source.',
      ],
      against: [
        'Natural knowledge is of God’s existence; revealed knowledge is personal, of God as saviour.',
        'Believing that God exists is not the same as trusting him (James 2:19: even demons believe).',
      ],
      judgement: 'Natural knowledge is “knowing that”; revealed knowledge is “knowing” God, which involves trust. Belief alone is not enough to trust.',
    },
  ],
  essayPlan: {
    question: '“Natural knowledge of God is more important than revealed knowledge.” Discuss.',
    thesis: 'Revealed knowledge is more important, because only it gives knowledge of God as redeemer, though natural knowledge prepares for it.',
    paragraphs: [
      'Natural knowledge: the innate sense (Calvin) and the order of creation (Romans 1, Acts 17).',
      'Limits: sin and finitude; Calvin’s twofold knowledge.',
      'Revealed knowledge: faith, grace, Christ, Church, Bible.',
      'Barth versus Brunner: whether natural knowledge has any value.',
    ],
    conclusion: 'Revealed knowledge is more important, since only it gives the personal knowledge of God that saves; but natural knowledge has real value, as Paul’s speech in Athens shows, as a point of contact.',
  },
  terms: [
    ['Natural theology', 'Knowledge of God through reason and the natural world.'],
    ['Revealed theology', 'Knowledge of God through God’s self-revelation.'],
    ['Sensus divinitatis', 'Calvin: an innate sense of the divine.'],
    ['Duplex cognitio Domini', 'Calvin: twofold knowledge of God as creator and redeemer.'],
    ['Imago Dei', 'The image of God in humans.'],
    ['Grace', 'God’s free gift, including knowledge of himself.'],
    ['Point of contact', 'Brunner: the remaining human capacity to receive revelation.'],
    ['Fideism', 'Faith that rejects the need for reason.'],
  ],
}
