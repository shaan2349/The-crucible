import type { Upgrade } from './types'

export const LIBERATION_THEOLOGY: Upgrade = {
  exam: [
    { p: 'Liberation theology and Marx is a Year 13 topic on Paper 3 (Developments in Christian Thought). Each essay is worth 40 marks: 16 for knowledge (AO1) and 24 for evaluation (AO2). It covers Marx’s critique of capitalism and religion, and how liberation theology (Gutiérrez, the Boffs) used Marxist analysis, including the preferential option for the poor, structural sin and the Vatican’s response.' },
    {
      table: {
        head: ['The question asks…', 'What it is really testing'],
        rows: [
          ['‘Christian theology should not engage with atheist secular ideologies.’ Discuss.', 'Whether using Marx corrupts theology or sharpens it'],
          ['‘Christianity tackles social issues more effectively than Marxism.’ Discuss.', 'The records and resources of each, and what “effective” means'],
          ['‘It is wrong for Christians to prioritise one group over another.’ Discuss.', 'The preferential option for the poor against universal love'],
          ['Evaluate whether liberation theology engaged with Marxism fully enough.', 'Using Marx as a tool of analysis without accepting his atheism'],
        ],
      },
    },
    { tip: 'Liberation theologians used Marx mainly as a tool of social analysis, not as a worldview. Knowing exactly what they took and what they rejected (atheism, violent class struggle) is the key to most questions.' },
  ],
  quotes: [
    ['Marx: change the world', '“The philosophers have only interpreted the world, in various ways; the point is to change it.”', 'Karl Marx, Theses on Feuerbach (1845)'],
    ['Marx: the opium of the people', 'Religion is “the sigh of the oppressed creature, the heart of a heartless world…the opium of the people”.', 'Marx, Critique of Hegel’s Philosophy of Right (1844)'],
    ['Gutiérrez: theology', 'Theology is “critical reflection on Christian praxis in the light of the Word”.', 'Gustavo Gutiérrez, A Theology of Liberation (1971)'],
    ['The option for the poor', 'The Church makes a “preferential option for the poor”.', 'Latin American bishops, Puebla (1979), following Medellín (1968)'],
    ['God hears the oppressed', '“I have indeed seen the misery of my people in Egypt. I have heard them crying out because of their slave drivers.”', 'Exodus 3:7'],
    ['The Magnificat', '“He has brought down rulers from their thrones but has lifted up the humble. He has filled the hungry with good things but has sent the rich away empty.”', 'Luke 1:52–53'],
    ['Good news to the poor', '“He has anointed me to proclaim good news to the poor…to set the oppressed free.”', 'Luke 4:18'],
    ['Câmara', '“When I give food to the poor, they call me a saint. When I ask why the poor have no food, they call me a communist.”', 'Hélder Câmara, Archbishop of Olinda and Recife'],
    ['Structures of sin', 'Sin can be built into social and economic structures that oppress people.', 'Pope John Paul II, Sollicitudo Rei Socialis (1987)'],
    ['The Vatican’s warning', 'Borrowing Marxist analysis uncritically risks importing its atheism and its idea of class struggle.', 'Congregation for the Doctrine of the Faith (Ratzinger), Libertatis Nuntius (1984)'],
    ['A poor Church', '“How I would like a Church which is poor and for the poor!”', 'Pope Francis (2013)'],
    ['Romero', 'Archbishop Óscar Romero of El Salvador, who spoke for the poor, was murdered while celebrating Mass in 1980 and canonised in 2018.', 'Óscar Romero'],
  ],
  deep: [
    {
      id: 'engage-marx',
      deck: 'should theology use Marx?',
      question: 'Should Christian theology engage with atheist secular ideologies such as Marxism?',
      asked: ['‘Christian theology should not engage with atheist secular ideologies.’ Discuss.', 'Evaluate whether liberation theology engaged with Marxism fully enough.'],
      line: 'Christian theology should engage with secular ideologies, as it always has (Aquinas used Aristotle). Liberation theology was right to use Marx as a tool for seeing structural injustice. But it must be critical: Marx’s atheism and his view of violent class struggle conflict with Christianity, as the Vatican warned.',
      moves: [
        {
          point: 'Liberation theologians used Marx as a tool of social analysis: poverty in Latin America is not an accident but the result of economic structures that benefit the few. This helped the Church see “structures of sin” (later used by John Paul II).',
          reply: 'Libertatis Nuntius (1984): Marxist analysis cannot be separated from Marxist ideology. Its atheism and its idea of class struggle as the engine of history bring hatred and violence into the Church.',
          counter: 'Christianity has always used non-Christian thinkers selectively: Aquinas used the pagan Aristotle without accepting his view of an eternal universe. Selective engagement is possible.',
        },
        {
          point: 'Marx’s demand that we change the world, not just interpret it, matches the biblical call to justice: Exodus, the prophets, the Magnificat. Gutiérrez: theology is reflection on praxis, action for the poor.',
          reply: 'Theology must start from revelation, not from a political programme; otherwise it becomes politics in religious language.',
          counter: 'Gutiérrez insists that the starting point is faith in the God who hears the cry of the oppressed (Exodus 3:7); Marx gives tools, not the starting point.',
        },
      ],
      judgement: 'Christian theology should engage with secular ideologies, as it always has, and liberation theology gained real insight from Marx, especially into structural injustice. But engagement must be critical: Marx’s atheism and his view of class struggle conflict with Christianity. The Vatican was right to warn of the risk, but wrong if it implied no engagement was possible; the best liberation theology used Marx as a tool, not a creed.',
      traps: [
        'Calling liberation theologians Marxists. They used Marxist analysis, not Marxist atheism.',
        'Ignoring the Vatican’s response, which is the main counter-argument.',
      ],
      hint: 'Distinguish using Marx as a tool from accepting Marx as a worldview.',
      model:
        'Liberation theology used Marx mainly as a tool of social analysis. Its central insight, that poverty in Latin America was not an accident or a personal failing but the result of economic structures benefiting a few, drew on Marx’s account of how economic systems shape societies. This helped the Church see what John Paul II later called “structures of sin”. Marx’s demand that we change the world, not merely interpret it, also echoes the Bible: the God of Exodus hears the cry of the oppressed, and the Magnificat celebrates the humble raised and the rich sent away empty. The Vatican’s 1984 instruction warned that Marxist analysis cannot be separated from Marxist ideology, with its atheism and its view of class struggle as the engine of history, which would bring hatred and division into the Church. This warning has force: some liberation theologians did come close to treating class struggle as a Christian duty. But Christianity has always engaged selectively with non-Christian thinkers. Aquinas used the pagan Aristotle without accepting his eternal universe, and liberation theologians such as Gutiérrez insisted that the starting point was faith, with Marx providing tools rather than a creed. Christian theology should therefore engage with secular ideologies, and liberation theology was right to use Marx, but only critically, taking his analysis of injustice while rejecting his atheism and his doctrine of class struggle.',
      why: [
        'It explains precisely what liberation theology took from Marx.',
        'It treats the Vatican’s objection seriously and grants where it is right.',
        'It uses Aquinas and Aristotle as a precedent for selective engagement.',
      ],
      cards: [
        ['quote', 'Marx: “The philosophers have only interpreted the world, in various ways…', '…the point is to change it.” (Theses on Feuerbach, 1845)'],
        ['quote', 'Marx: religion is “the sigh of the oppressed creature…', '…the heart of a heartless world…the opium of the people”.'],
        ['argument', 'What liberation theology took from Marx', 'A tool of social analysis: poverty comes from economic structures.'],
        ['argument', 'The Vatican’s objection (Libertatis Nuntius, 1984)', 'Marxist analysis cannot be separated from its atheism and class struggle.'],
        ['quote', 'Gutiérrez: theology is…', '…“critical reflection on Christian praxis in the light of the Word”.'],
        ['argument', 'A precedent for selective engagement', 'Aquinas used Aristotle without accepting his eternal universe.'],
        ['debate', 'The judgement on engaging with Marx', 'Engage critically: use Marx as a tool, not a creed.'],
      ],
    },
    {
      id: 'effective',
      deck: 'Christianity or Marxism?',
      question: 'Does Christianity tackle social issues more effectively than Marxism?',
      asked: ['‘Christianity tackles social issues more effectively than Marxism.’ Discuss.', 'Evaluate the effectiveness of liberation theology.'],
      line: 'Marxism has a sharper analysis of economic injustice, but its record in power (the Soviet Union, Maoist China) was oppressive. Christianity has been slower to challenge structures, but has a lasting record of grassroots service and resources (dignity, forgiveness, hope) that Marxism lacks. On balance Christianity is more effective, especially when it learns from Marx’s analysis.',
      moves: [
        {
          point: 'Marxism identifies the causes of poverty in economic structures, not personal failings, and demands structural change. Christianity has often offered charity without challenging injustice: Câmara’s “they call me a communist”.',
          reply: 'Marxism in power produced authoritarian states (the Soviet Union, Maoist China) with famines and repression; its theory of history has not been borne out.',
          counter: 'Marxists reply that these were betrayals of Marx. But a theory that repeatedly produces tyranny when applied invites the question whether the fault lies in the theory.',
        },
        {
          point: 'Christianity has grassroots effectiveness: liberation theology’s base communities in Latin America taught literacy, organised communities and gave the poor a voice. Christian charities work worldwide; leaders like Romero spoke for the poor at the cost of their lives.',
          reply: 'Liberation theology’s political impact was limited; the Vatican restrained it, and poverty in Latin America remains severe.',
          counter: 'Christianity also offers what Marxism lacks: a belief in the dignity of every person, including oppressors, and in forgiveness, which prevents liberation from becoming revenge.',
        },
      ],
      judgement: 'Christianity tackles social issues more effectively than Marxism, though not because it has always done better. Marxism’s analysis is sharper, but its record in power was oppressive. Christianity’s grassroots service and its belief in the dignity of all, including oppressors, make it more humane and lasting. It is most effective when, like liberation theology, it learns from Marx’s analysis while keeping its own values.',
      traps: [
        'Comparing an ideal Christianity with actual Marxist states, or the reverse. Compare like with like.',
        'Not defining “effective”: short-term change, or lasting and humane change?',
      ],
      hint: 'Define “effective”, then compare analysis, record and resources.',
      model:
        'Whether Christianity tackles social issues more effectively than Marxism depends on what counts as effectiveness: the accuracy of analysis, the record of action, or the humanity of the change achieved. On analysis, Marxism has the advantage. It locates the causes of poverty in economic structures rather than personal failings, whereas Christianity has often offered charity without questioning injustice, as Hélder Câmara observed: when he gave food to the poor he was called a saint, but when he asked why they had no food he was called a communist. On record, however, Marxism fares badly. In power it produced authoritarian states, from the Soviet Union to Maoist China, with famines and repression. Marxists call these betrayals of Marx, but a theory that repeatedly produces tyranny invites the suspicion that the fault lies in the theory. Christianity’s record is mixed, but its grassroots effectiveness is real: liberation theology’s base communities taught literacy and gave the poor a voice, and leaders like Óscar Romero spoke for them at the cost of their lives. Christianity also offers resources Marxism lacks: belief in the dignity of every person, including oppressors, and in forgiveness, which keeps liberation from becoming revenge. Christianity therefore tackles social issues more effectively, not because its history is better, but because its values produce more humane and lasting change, especially when it learns from Marx’s analysis.',
      why: [
        'It defines “effective” in three ways and judges each.',
        'It gives Marxism the advantage in analysis honestly.',
        'It identifies what Christianity offers that Marxism lacks (dignity of oppressors, forgiveness).',
      ],
      cards: [
        ['quote', 'Câmara: “When I give food to the poor, they call me a saint…', '…When I ask why the poor have no food, they call me a communist.”'],
        ['argument', 'Marxism’s strength in tackling social issues', 'Sharper analysis: poverty comes from economic structures.'],
        ['argument', 'Marxism’s weakness in tackling social issues', 'Its record in power: authoritarian states, famines and repression.'],
        ['term', 'Base communities', 'Small grassroots Christian groups in Latin America for Bible study, literacy and action.'],
        ['who', 'Which Salvadoran archbishop was murdered in 1980 and canonised in 2018?', 'Óscar Romero.'],
        ['argument', 'What Christianity offers that Marxism lacks', 'The dignity of every person, including oppressors, and forgiveness.'],
        ['debate', 'The judgement: Christianity or Marxism?', 'Christianity, more humane and lasting, especially when it learns from Marx’s analysis.'],
      ],
    },
    {
      id: 'option-poor',
      deck: 'prioritising the poor?',
      question: 'Is it right for Christians to prioritise one group over another?',
      asked: ['‘It is wrong for Christians to prioritise one group over another.’ Discuss.', 'Evaluate the preferential option for the poor.'],
      line: 'It is right, in the sense the preferential option intends: God loves everyone, but those who suffer most have the greatest claim on attention, as a parent attends first to the child who is ill. The option is not exclusive; it becomes wrong only if it turns into hostility towards the rich.',
      moves: [
        {
          point: 'The preferential option for the poor (Medellín 1968, Puebla 1979): the Church must side with the poor. Scripture shows God hearing the oppressed (Exodus 3:7), the Magnificat, Jesus’ mission to the poor (Luke 4:18) and the judgement of the nations by how they treated “the least of these” (Matthew 25).',
          reply: 'God loves everyone equally; prioritising one group contradicts universal love and can divide the Church along class lines, as Libertatis Nuntius warned.',
          counter: 'Preferential does not mean exclusive. A parent who loves all their children equally still attends first to the one who is ill; equal love requires unequal attention to unequal need.',
        },
        {
          point: 'The option has been accepted by the wider Church: John Paul II spoke of structures of sin, and Pope Francis called for “a Church which is poor and for the poor”.',
          reply: 'If the option is understood through class struggle, it can make the rich into enemies, which contradicts the command to love enemies and the dignity of all.',
          counter: 'This is the real danger, which is why the Church distinguishes the option for the poor (love) from class struggle (hostility).',
        },
      ],
      judgement: 'It is right for Christians to prioritise the poor, because scripture consistently shows God siding with the oppressed, and equal love requires attention to unequal need. The preferential option has become mainstream Catholic teaching. It becomes wrong only if it turns into hostility towards the rich or excludes them from love, which is why it must be distinguished from Marxist class struggle.',
      traps: [
        'Reading “preferential” as “exclusive”.',
        'Treating the option as only a liberation theology idea. Popes have adopted it.',
      ],
      hint: 'Use the parent and sick child analogy to show “preferential” is not “exclusive”.',
      model:
        'The preferential option for the poor, set out by the Latin American bishops at Medellín in 1968 and Puebla in 1979, holds that the Church must side with the poor. Its scriptural basis is wide: God tells Moses “I have heard them crying out”, Mary’s Magnificat celebrates the humble lifted up and the hungry filled, Jesus announces good news to the poor, and in Matthew 25 the nations are judged by how they treated “the least of these”. The objection is that God loves everyone equally, so prioritising one group seems to contradict universal love and to divide the Church along class lines, as the Vatican warned in 1984. But “preferential” does not mean “exclusive”. A parent who loves all their children equally still attends first to the child who is ill; equal love requires unequal attention when needs are unequal. On this reading the option expresses universal love rather than contradicting it, which is why it has entered mainstream Catholic teaching: John Paul II spoke of “structures of sin”, and Pope Francis called for “a Church which is poor and for the poor”. The real danger is when the option is understood through Marxist class struggle, making the rich into enemies, which contradicts the command to love enemies. It is therefore right for Christians to prioritise the poor, as long as the option remains an expression of love for all rather than hostility towards some.',
      why: [
        'It grounds the option in a range of scripture.',
        'The parent analogy answers the main objection precisely.',
        'It shows mainstream acceptance and identifies the real danger.',
      ],
      cards: [
        ['term', 'Preferential option for the poor', 'The Church must side with the poor and oppressed (Medellín 1968, Puebla 1979).'],
        ['quote', 'Exodus 3:7: “I have indeed seen the misery of my people in Egypt…', '…I have heard them crying out because of their slave drivers.”'],
        ['quote', 'The Magnificat (Luke 1:52): “He has brought down rulers from their thrones…', '…but has lifted up the humble.”'],
        ['argument', 'Why “preferential” is not “exclusive”', 'Equal love requires unequal attention to unequal need, like a parent with a sick child.'],
        ['term', 'Structures of sin', 'Sin built into social and economic systems (John Paul II, 1987).'],
        ['quote', 'Pope Francis (2013): “How I would like a Church…', '…which is poor and for the poor!”'],
        ['debate', 'The judgement on prioritising the poor', 'Right, if it expresses love for all, not hostility to the rich.'],
      ],
    },
  ],
  essayPlan: {
    question: '‘Christian theology should not engage with atheist secular ideologies.’ Discuss.',
    thesis: 'Theology should engage with secular ideologies critically, using Marx as a tool, not a creed.',
    paragraphs: [
      'Marx: alienation, class, religion as opium; “the point is to change it”.',
      'Liberation theology: Gutiérrez, praxis, base communities; what it took from Marx.',
      'The preferential option for the poor and structures of sin.',
      'The Vatican’s warning (1984): atheism and class struggle.',
      'Precedent and judgement: Aquinas and Aristotle; Romero; Francis.',
    ],
    conclusion: 'Engagement with Marx gave theology sharper eyes for injustice; rejecting his atheism and class struggle keeps it Christian.',
  },
}
