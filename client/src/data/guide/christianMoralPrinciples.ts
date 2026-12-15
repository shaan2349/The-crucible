import type { Guide } from './types'

/** Christian moral principles. */
export const CHRISTIAN_MORAL_PRINCIPLES: Guide = {
  nutshell: [
    'Christians disagree about where moral guidance comes from. The specification gives three views.',
    'The Bible alone (theonomous ethics): the Bible reveals God’s will, so only biblical commands must be followed. Associated with some Protestant traditions (sola scriptura).',
    'Bible, Church and reason (heteronomous ethics): Christian ethics combines biblical teaching, Church teaching and human reason. Associated with Catholic and Anglican traditions.',
    'Love alone (autonomous ethics): Jesus’ only command was to love, and human reason must decide how best to apply it. Associated with liberal Protestants and Fletcher.',
    'Interpreting the Bible matters: literal, conservative and liberal readings give different answers.',
    'The exam asks whether Christian ethics are distinctive, personal or communal, whether love is enough to live a good life, and whether the Bible is a comprehensive moral guide.',
  ],
  checklist: [
    'The Bible as the only authority for Christian ethical practice',
    'Bible, Church and reason as the sources of Christian ethics',
    'Love (agape) as the only Christian ethical principle, applied by reason',
  ],
  sections: [
    {
      heading: '1. The Bible alone (theonomous ethics)',
      blocks: [
        { p: 'Theonomous means “God’s law”. Since the Bible reveals God’s will, Christians must follow its ethical commands and nothing else is needed. The Reformation principle sola scriptura (“scripture alone”) supports this. 2 Timothy 3:16: “All scripture is inspired by God and is useful for teaching … and for training in righteousness.”' },
        { p: 'Key teachings: the Ten Commandments (Exodus 20:1–17), the Sermon on the Mount, Paul’s moral instructions.' },
        {
          strengths: [
            'Clear authority that does not change with fashion.',
            'Takes God’s word seriously.',
            'Shared by all Christians as a foundation.',
          ],
          weaknesses: [
            'The Bible does not address modern issues (IVF, the internet).',
            'Some commands seem unjust today (slavery, stoning, treatment of women).',
            'Interpretation is unavoidable: Christians disagree about what the Bible means.',
            'Biblical writers were shaped by their cultures.',
          ],
        },
      ],
    },
    {
      heading: '2. Bible, Church and reason (heteronomous ethics)',
      blocks: [
        { p: 'Heteronomous means “law from more than one source”. Christian ethics must combine:' },
        {
          table: {
            head: ['Source', 'Role'],
            rows: [
              ['The Bible', 'The primary revelation of God’s will'],
              ['Church teaching', 'Tradition and authoritative interpretation (the Catholic Magisterium; creeds and councils)'],
              ['Human reason', 'Natural law, conscience and applying principles to new situations'],
            ],
          },
        },
        { p: 'Catholic ethics uses all three: the Bible, tradition interpreted by the Magisterium, and natural law. The Anglican tradition speaks of scripture, tradition and reason (Richard Hooker). Methodists add experience (the Wesleyan quadrilateral).' },
        {
          strengths: [
            'Can address new issues through reason and Church teaching.',
            'Draws on centuries of reflection; avoids individual misreading.',
            'Reason is a God-given gift (Aquinas).',
          ],
          weaknesses: [
            'Church teaching can be wrong (past support for slavery and crusades).',
            'Gives power to institutions, which can be abused.',
            'Protestants argue tradition can obscure scripture.',
          ],
        },
      ],
    },
    {
      heading: '3. Love alone (autonomous ethics)',
      blocks: [
        { p: 'Autonomous means “self-law”: individuals decide using reason. Jesus’ only real command was to love (Mark 12:30–31; John 13:34: “love one another”), and reason must decide how to apply it in each case.' },
        { quote: 'Love is patient; love is kind; love is not envious or boastful or arrogant or rude.', source: '1 Corinthians 13:4–5' },
        { p: 'Supporters point to Jesus breaking rules for love (healing on the Sabbath) and Augustine’s “love, and do what you will”. Fletcher’s situation ethics is one version.' },
        {
          strengths: [
            'Close to the heart of Jesus’ teaching.',
            'Flexible enough for any situation.',
          ],
          weaknesses: [
            'Love is vague without rules to guide it.',
            'Individuals can mistake self-interest for love.',
            'Ignores much of the Bible’s moral content.',
          ],
        },
      ],
    },
    {
      heading: '4. The three compared',
      blocks: [
        {
          table: {
            head: ['', 'Bible alone', 'Bible, Church, reason', 'Love alone'],
            rows: [
              ['Authority', 'Scripture', 'Scripture, tradition, reason', 'Agape and individual reason'],
              ['Associated with', 'Some evangelical Protestants', 'Catholic, Anglican', 'Liberal Protestants; Fletcher'],
              ['Strength', 'Clear, stable', 'Balanced, adaptable', 'Flexible, person-centred'],
              ['Weakness', 'Outdated, needs interpretation', 'Institutions can err', 'Vague, subjective'],
            ],
          },
        },
        { tip: 'Neil Messer’s SCM Study Guide to Christian Ethics is the suggested source: use it to show that in practice most Christians combine sources.' },
      ],
    },
  ],
  debates: [
    {
      question: 'Are Christian ethics distinctive?',
      for: [
        'Love of enemies, forgiveness and self-sacrifice go beyond ordinary morality.',
        'Motivated by grace and the example of Christ.',
      ],
      against: [
        'Most Christian moral rules (do not kill, steal, lie) are shared by other religions and secular ethics.',
        'Natural law says moral truths are available to everyone by reason.',
      ],
      judgement: 'The content of Christian ethics overlaps with other ethics, but its motivation (grace) and its radical demands (love enemies) are distinctive.',
    },
    {
      question: 'Are Christian ethics personal or communal?',
      for: [
        'Personal: each person responds to God in conscience.',
      ],
      against: [
        'Communal: the Church interprets scripture and supports moral life; Bonhoeffer’s community at Finkenwalde.',
      ],
      judgement: 'Christian ethics is both: personal response within a community that shapes and corrects it.',
    },
    {
      question: 'Is the principle of love sufficient to live a good life?',
      for: [
        'Jesus summarises the Law in love; Paul says love fulfils the law (Romans 13:10).',
      ],
      against: [
        'Love needs rules to guide it and protect against self-deception.',
        'Justice and truth also matter.',
      ],
      judgement: 'Love is necessary but not sufficient on its own; it needs wisdom and rules to guide it.',
    },
    {
      question: 'Is the Bible a comprehensive moral guide?',
      for: [
        'It contains principles (love, justice) that apply to all situations.',
      ],
      against: [
        'It does not address many modern issues; some teachings reflect ancient cultures.',
      ],
      judgement: 'The Bible gives comprehensive principles but not comprehensive rules; reason and the Church are needed to apply them.',
    },
  ],
  essayPlan: {
    question: '“The Bible is a sufficient guide for Christian moral decision-making.” Discuss.',
    thesis: 'The Bible is necessary but not sufficient: it needs Church teaching and reason to apply it to modern issues.',
    paragraphs: [
      'The Bible alone: sola scriptura, the Ten Commandments; strengths.',
      'Problems: interpretation, outdated commands, silence on modern issues.',
      'Bible, Church and reason: the balanced approach.',
      'Love alone as an alternative; its vagueness.',
    ],
    conclusion: 'The Bible is not a sufficient guide on its own; in practice almost all Christians read it with the help of tradition and reason.',
  },
  terms: [
    ['Theonomous', 'Ethics based on God’s law alone.'],
    ['Heteronomous', 'Ethics based on several sources.'],
    ['Autonomous', 'Ethics based on individual reason.'],
    ['Sola scriptura', 'Scripture alone.'],
    ['Magisterium', 'The teaching authority of the Catholic Church.'],
    ['Agape', 'Selfless, unconditional love.'],
    ['Decalogue', 'The Ten Commandments.'],
  ],
}
