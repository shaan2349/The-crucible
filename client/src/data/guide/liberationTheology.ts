import type { Guide } from './types'

/** Liberation theology and Marx. */
export const LIBERATION_THEOLOGY: Guide = {
  nutshell: [
    'Liberation theology began in Latin America in the late 1960s. Christians faced mass poverty and oppression and asked what the gospel means for the poor.',
    'Karl Marx taught that under capitalism workers suffer alienation (dehumanised, unable to live fulfilling lives) and exploitation (treated as objects, used as means to an end). He called religion “the opium of the people”.',
    'Liberation theologians use Marxist analysis as a tool to uncover the structural causes of social sin: capitalism and institutions such as schools, churches and the state.',
    'The gospel demands a preferential option for the poor: Christians must give priority to the poor and act in solidarity with them.',
    'This puts orthopraxis (right action) before orthodoxy (right teaching). The Vatican criticised liberation theology’s use of Marxism in 1984.',
    'The exam asks whether theology should engage with atheist ideologies, whether Christianity tackles social issues better than Marxism, whether liberation theology engaged with Marx enough, and whether it is right to prioritise one group.',
  ],
  checklist: [
    'Marx on alienation: humans dehumanised and unable to live fulfilling lives',
    'Marx on exploitation: humans treated as objects and means to an end',
    'Marxist analysis of structural social sin: capitalism',
    'Marxist analysis of structural social sin: institutions (schools, churches, the state)',
    'The preferential option for the poor and solidarity',
    'Orthopraxis before orthodoxy',
  ],
  sections: [
    {
      heading: '1. Marx',
      blocks: [
        { p: 'Karl Marx (1818–1883) was a philosopher and economist. He argued that history is driven by class struggle and economic conditions (historical materialism).' },
        {
          table: {
            head: ['Idea', 'Meaning'],
            rows: [
              ['Alienation', 'Under capitalism, workers are dehumanised and cannot live fulfilling lives. They are alienated from what they produce, from their work, from other people and from their own human nature (species-being).'],
              ['Exploitation', 'Workers are treated as objects, as a means to an end. Capitalists keep the surplus value: the difference between what workers produce and what they are paid.'],
              ['Class struggle', 'The bourgeoisie (owners) oppress the proletariat (workers); revolution will bring a classless, communist society.'],
              ['Religion', 'A product of oppression that comforts people and keeps them passive.'],
            ],
          },
        },
        { quote: 'Religion is the sigh of the oppressed creature, the heart of a heartless world… It is the opium of the people.', source: 'Marx, Contribution to the Critique of Hegel’s Philosophy of Right (1844)' },
        { p: '“The philosophers have only interpreted the world in various ways; the point is to change it” (Theses on Feuerbach). Liberation theology shares this focus on action.' },
      ],
    },
    {
      heading: '2. Liberation theology',
      blocks: [
        { p: 'Context: Latin America in the 1960s–70s had extreme inequality, military dictatorships and a Church historically allied with the rich. The Latin American bishops at Medellín (1968) spoke of “institutionalised violence” and called for the Church to side with the poor.' },
        { scholar: 'Gustavo Gutiérrez, A Theology of Liberation (1971)', view: 'A Peruvian priest. Theology is “critical reflection on Christian praxis in the light of the Word”: it begins with action among the poor, not with abstract doctrine. Salvation includes liberation from economic and political oppression, not only from personal sin.' },
        { scholar: 'Leonardo and Clodovis Boff, Introducing Liberation Theology (1987)', view: 'Liberation theology has three steps (mediations): see (analyse the situation of the poor, using social sciences including Marxism), judge (interpret it in the light of scripture), act (practical action for liberation).' },
        { p: 'Base ecclesial communities: small groups of poor Christians who read the Bible together, often focusing on the Exodus and Jesus’ teaching on the poor, and act on their reading. Archbishop Óscar Romero of El Salvador, who spoke out against the military, was murdered while celebrating Mass in 1980.' },
      ],
    },
    {
      heading: '3. Structural sin',
      blocks: [
        { p: 'Social or structural sin is sin built into the systems of society, not just individual acts. Poverty, violence and injustice result from structures, not only from bad people.' },
        {
          list: [
            'Capitalism: global markets and debt keep poor countries dependent (dependency theory); workers are exploited for profit.',
            'Institutions: schools that train the poor to accept their place; churches that preach patience and heaven while supporting the rich; the state and the military protecting elites.',
          ],
        },
        { p: 'Pope John Paul II later used the phrase “structures of sin” (Sollicitudo Rei Socialis, 1987), though he rooted them in personal sins.' },
      ],
    },
    {
      heading: '4. The preferential option for the poor',
      blocks: [
        { p: 'The gospel demands that Christians give priority to the poor and act in solidarity with them. The phrase was adopted by the Latin American bishops at Puebla (1979).' },
        {
          list: [
            'God sides with the oppressed: the Exodus; the prophets (Amos 5:24: “let justice roll down like waters”).',
            'Jesus’ mission: “good news to the poor … to let the oppressed go free” (Luke 4:18).',
            'Judgement by care for the poor: the Sheep and the Goats (Matthew 25).',
          ],
        },
        { p: 'Orthopraxis before orthodoxy: right action comes before right doctrine. Theology must be done from the experience of the poor; doctrines are tested by whether they liberate.' },
      ],
    },
    {
      heading: '5. The Vatican’s criticism',
      blocks: [
        { p: 'In 1984, the Congregation for the Doctrine of the Faith, led by Cardinal Joseph Ratzinger (later Pope Benedict XVI), issued an Instruction on Certain Aspects of the “Theology of Liberation”. It supported concern for the poor but criticised:' },
        {
          list: [
            'Uncritical borrowing from Marxism, an atheist ideology whose parts cannot be separated.',
            'Reducing salvation to political liberation and sin to social structures.',
            'Class struggle and the risk of violence.',
            'Putting praxis above the teaching of the Church.',
          ],
        },
        { p: 'Leonardo Boff was silenced for a year in 1985. Later, Pope Francis, from Argentina, spoke of wanting “a Church which is poor and for the poor”, and Gutiérrez was received warmly in the Vatican.' },
        {
          strengths: [
            'Rooted in the Bible’s concern for the poor.',
            'Takes structural injustice seriously.',
            'Made the Church a voice for the oppressed.',
          ],
          weaknesses: [
            'Risk of reducing Christianity to politics.',
            'Marxism is atheist and has failed in practice.',
            'Prioritising the poor may seem to exclude others.',
          ],
        },
      ],
    },
  ],
  debates: [
    {
      question: 'Should Christian theology engage with atheist secular ideologies?',
      for: [
        'Marxist analysis reveals real injustice; truth can be found anywhere (Aquinas used Aristotle).',
      ],
      against: [
        'The Vatican: Marxism’s atheism and class struggle cannot be separated from its analysis.',
      ],
      judgement: 'Theology can use the tools of secular ideologies, as long as it does not adopt their worldview; liberation theology mostly did this.',
    },
    {
      question: 'Does Christianity tackle social issues more effectively than Marxism?',
      for: [
        'Christianity addresses the whole person, including spiritual needs.',
        'Marxist regimes produced oppression.',
      ],
      against: [
        'Marx’s analysis of economic injustice is sharper than much Christian teaching.',
        'The Church has often supported the powerful.',
      ],
      judgement: 'Marxism diagnoses structural injustice well but its cure failed; Christianity, at its best, combines structural change with care for persons.',
    },
    {
      question: 'Has liberation theology engaged with Marxism fully enough?',
      for: [
        'Too little: it used Marx selectively, without his materialism.',
      ],
      against: [
        'Too much: the Vatican thought it went too far.',
      ],
      judgement: 'Liberation theology used Marx as a tool, not a creed, which was the right level of engagement for a Christian theology.',
    },
    {
      question: 'Is it right for Christians to prioritise one group over another?',
      for: [
        'God’s preference for the poor runs through scripture.',
        'Treating unequal situations equally maintains injustice.',
      ],
      against: [
        'God loves all equally; Christianity is for everyone.',
        'Risks dividing society into classes.',
      ],
      judgement: 'The option for the poor is not exclusive: it means beginning with the most vulnerable, which is a way of loving all.',
    },
  ],
  essayPlan: {
    question: '“Liberation theology is more Marxist than Christian.” Discuss.',
    thesis: 'Liberation theology uses Marxist analysis, but its foundations, the preferential option for the poor, are biblical, so it is fundamentally Christian.',
    paragraphs: [
      'Marx: alienation, exploitation and religion as opium.',
      'Liberation theology’s use of Marx: structural sin, capitalism, institutions.',
      'Biblical roots: Exodus, Luke 4, Matthew 25; Gutiérrez and the Boffs.',
      'The Vatican’s criticism and the response; orthopraxis and orthodoxy.',
    ],
    conclusion: 'Liberation theology is more Christian than Marxist: it borrows Marx’s analysis but rejects his atheism, and its core demand comes from the gospel.',
  },
  terms: [
    ['Alienation', 'Marx: being dehumanised and unable to live a fulfilling life.'],
    ['Exploitation', 'Marx: treating people as means to an end for profit.'],
    ['Structural sin', 'Injustice built into social systems.'],
    ['Preferential option for the poor', 'Priority to the poor and solidarity with them.'],
    ['Orthopraxis', 'Right action.'],
    ['Orthodoxy', 'Right belief and official teaching.'],
    ['Base ecclesial communities', 'Small groups of poor Christians reading the Bible and acting together.'],
    ['Praxis', 'Action informed by reflection.'],
    ['Bourgeoisie / proletariat', 'Owners / workers.'],
  ],
}
