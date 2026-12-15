import type { Guide } from './types'

/** The challenge of secularism. */
export const SECULARISM: Guide = {
  nutshell: [
    'Secularisation is the process by which religion loses influence in society: fewer people believe, attend church or follow religious authority. Secularism is the view that religion should be kept separate from public life.',
    'Freud: God is an illusion produced by wish-fulfilment, the wish for a protecting father. Religion is infantile and repressive, and society would be happier without it.',
    'Dawkins: belief in God is a delusion; religion causes conflict and harms children, who should not be labelled with their parents’ religion (The God Delusion, chapter 9).',
    'Secular humanists argue that Christian belief is personal and should play no part in public life, including education and schools, and government and the state.',
    'Christians reply that Christianity has shaped Western values, contributes to society, and that secularism can be an opportunity for renewal.',
    'The exam asks whether spiritual values are just human values, whether Christianity causes personal and social problems, whether secularisation is an opportunity, and whether Christianity should contribute to society’s values.',
  ],
  checklist: [
    'The rise of secularism and secularisation',
    'Freud: God as an illusion and the result of wish-fulfilment; society happier without Christianity (The Future of an Illusion)',
    'Dawkins: Christianity as infantile, repressive and causing conflict (The God Delusion, chapter 9)',
    'Secular humanists: Christian belief is personal and should play no part in education and schools',
    'Secular humanists: no part in government and the state',
  ],
  sections: [
    {
      heading: '1. Secularism and secularisation',
      blocks: [
        {
          table: {
            head: ['Term', 'Meaning'],
            rows: [
              ['Secularisation', 'A process: religion declining in influence on individuals and society'],
              ['Secularism', 'An ideology: religion should be separate from the state and public life'],
              ['Secular humanism', 'A non-religious worldview: humans can live good, meaningful lives by reason and compassion without God'],
            ],
          },
        },
        { p: 'Evidence of secularisation in Britain: in the 2021 Census, fewer than half of people in England and Wales (about 46%) called themselves Christian, and about 37% said “no religion”. Church attendance has fallen sharply since the 1950s.' },
        { p: 'Causes: science and the Enlightenment, the welfare state taking over roles once held by churches, consumerism, individualism and religious diversity.' },
        { p: 'Counter-evidence: religion is growing worldwide; churches still run schools, food banks and chaplaincies; many people “believe without belonging” (Grace Davie).' },
      ],
    },
    {
      heading: '2. Freud: religion as illusion',
      blocks: [
        { p: 'In The Future of an Illusion (1927), Sigmund Freud argued that religious beliefs are illusions: beliefs driven by wish-fulfilment, not evidence.' },
        {
          list: [
            'Humans feel helpless before nature, death and fate, as children feel helpless.',
            'We project a powerful father figure, God, to protect us, give our suffering meaning and promise justice after death.',
            'Religion is infantile: a “universal obsessional neurosis”, like a childhood stage humanity should grow out of.',
            'Religion is repressive: it controls sexual and aggressive instincts through guilt.',
            'Society would be happier if people faced reality and relied on reason and science.',
          ],
        },
        {
          strengths: ['Explains why religious belief is so widespread and comforting.', 'Fits evidence that belief is shaped by upbringing.'],
          weaknesses: ['A belief caused by a wish could still be true (the genetic fallacy).', 'Many religious beliefs are uncomfortable (judgement, self-sacrifice).', 'Freud’s theories are hard to test.'],
        },
      ],
    },
    {
      heading: '3. Dawkins: The God Delusion',
      blocks: [
        { p: 'Richard Dawkins’ The God Delusion (2006) argues that belief in God is a delusion: a persistent false belief held despite strong evidence against it.' },
        {
          list: [
            'Religion causes conflict: wars, terrorism and division (Northern Ireland, 9/11).',
            'Religion is repressive, especially of sexuality and free thought.',
            'Chapter 9 (“Childhood, abuse and the escape from religion”): children should not be labelled “Christian” or “Muslim” children, any more than “Labour” or “Conservative” children. Teaching children about hell is a form of mental abuse.',
            'Faith discourages critical thinking: believing without evidence is a vice.',
          ],
        },
        {
          strengths: ['Raises real concerns about indoctrination and religious violence.'],
          weaknesses: [
            'Most religious believers are peaceful; secular regimes (Stalin’s USSR) also caused mass violence.',
            'Critics such as Alister McGrath say he caricatures religion and theology.',
            'Religious people often score well on measures of well-being and community involvement.',
          ],
        },
      ],
    },
    {
      heading: '4. Christianity in public life',
      blocks: [
        { p: 'Secular humanists (Humanists UK, formerly the British Humanist Association) argue that belief is personal and should play no part in public life.' },
        {
          table: {
            head: ['Area', 'Current role of Christianity', 'Secular humanist view'],
            rows: [
              ['Education and schools', 'About a third of state schools are faith schools; daily collective worship is required by law (mainly Christian)', 'Faith schools divide children; collective worship should end; RE should include non-religious worldviews'],
              ['Government and the state', 'The Church of England is established; the monarch is its Supreme Governor; 26 bishops sit in the House of Lords', 'Disestablish the Church; remove bishops from the Lords; the state should be neutral'],
            ],
          },
        },
        { p: 'Christian responses: Christianity shaped Western values (human dignity, rights, care for the poor); churches provide social services; a “neutral” state is itself a worldview. Christopher Dawson (“The Challenge of Secularism”, 1956) argued that a culture cut off from its spiritual roots loses its moral foundations. David Ford (The Future of Christian Theology) argues for Christians to engage wisely in public debate alongside others.' },
        { tip: 'Separate the two claims: Freud and Dawkins say religion is false and harmful; secular humanists say, more modestly, that it should be private. A Christian can accept a fair, plural public square without accepting either.' },
      ],
    },
  ],
  debates: [
    {
      question: 'Are spiritual values just human values?',
      for: [
        'Humanists share values such as compassion and justice without God.',
        'Values can be explained by evolution and culture.',
      ],
      against: [
        'Christian values (love of enemies, grace) go beyond ordinary human values.',
        'Values need a foundation; God provides it.',
      ],
      judgement: 'Many spiritual values are shared human values, but Christianity grounds them in God and adds distinctive ones, such as grace and forgiveness of enemies.',
    },
    {
      question: 'Is Christianity a major cause of personal and social problems?',
      for: [
        'Historical violence, guilt and repression; abuse scandals.',
      ],
      against: [
        'Christianity has inspired hospitals, schools, abolition of slavery and civil rights.',
        'Studies link religious practice with well-being and volunteering.',
        'Secular ideologies have caused great harm too.',
      ],
      judgement: 'Christianity has caused some problems, but the evidence does not show it is a major cause; it has also been a major source of social good.',
    },
    {
      question: 'Is secularisation an opportunity for Christianity?',
      for: [
        'Frees the Church from privilege to be a prophetic voice (Bonhoeffer’s “religionless Christianity”).',
        'New forms of church and mission.',
      ],
      against: [
        'Falling numbers threaten churches’ survival.',
      ],
      judgement: 'Secularisation is a serious threat to institutions but an opportunity to rediscover a more authentic, less privileged faith.',
    },
    {
      question: 'Should Christianity contribute significantly to society’s culture and values?',
      for: [
        'It has shaped British law, art, values and institutions.',
        'In a democracy, religious voices have as much right to be heard as secular ones.',
      ],
      against: [
        'A plural society should not privilege one religion.',
      ],
      judgement: 'Christianity should contribute as one voice among many, without special privileges.',
    },
  ],
  essayPlan: {
    question: '“Society would be better without Christianity.” Discuss.',
    thesis: 'Society would not be better without Christianity: Freud and Dawkins identify real harms, but they ignore Christianity’s large contribution to social good.',
    paragraphs: [
      'Secularisation and its evidence.',
      'Freud: illusion, wish-fulfilment, infantile and repressive. Strengths and the genetic fallacy.',
      'Dawkins: conflict and children (chapter 9). Strengths and counter-evidence.',
      'Public life: secular humanists on schools and the state; Christian contributions.',
    ],
    conclusion: 'Christianity has caused some harm, but removing it would also remove a major source of moral vision and social care; it should continue to contribute, without privilege.',
  },
  terms: [
    ['Secularisation', 'The decline of religion’s influence.'],
    ['Secularism', 'The view that religion should be separate from public life.'],
    ['Secular humanism', 'A worldview of reason and ethics without God.'],
    ['Wish-fulfilment', 'Freud: beliefs produced by desire, not evidence.'],
    ['Illusion', 'Freud: a belief driven by a wish.'],
    ['Delusion', 'Dawkins: a false belief held despite evidence.'],
    ['Establishment', 'The Church of England’s official link with the state.'],
    ['Faith school', 'A school with a religious character.'],
  ],
}
