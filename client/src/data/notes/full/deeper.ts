import type { Notes } from '../types'

type Sections = Notes['sections']

/**
 * Extra sections for topics whose notes needed more depth: scholarly debate,
 * worked judgements on the specification's debates, and further evaluation.
 * Appended after each topic's main sections.
 */
export const DEEPER: Record<string, Sections> = {
  'situation-ethics': [
    {
      heading: 'Working through the debates',
      body: [
        'Is agape the central principle of Christian ethics? For: Jesus summed up the law in love of God and neighbour (Matthew 22:37–40), and Paul calls love the fulfilment of the law (Romans 13:10). Against: Jesus also said he came to fulfil, not abolish, the law (Matthew 5:17), and gave specific commands, such as on divorce. A strong answer might argue that love is central but not sufficient: it needs rules to shape what love means in practice.',
        'Does situation ethics give a helpful method? It is simple and person-centred. But it requires calculating consequences for everyone affected, which is as hard as in utilitarianism; and individuals are biased judges in their own case. William Barclay, in Ethics in a Permissive Society (1971), argued that situation ethics may suit extreme cases but that ordinary life needs the guidance and protection of rules, which embody the accumulated wisdom of experience.',
        'Is it really Christian? Fletcher grounds agape in faith (positivism), so it is explicitly theological. Yet critics note that its method looks very like utilitarianism with “love” replacing “happiness”, and question whether anything distinctively Christian remains.',
      ],
      evaluate: [
        'Fletcher’s defenders reply that rules can be applied lovelessly, and that Jesus repeatedly put people before rules.',
        'A balanced conclusion: situation ethics is strongest as a corrective to legalism, weakest as a complete method for everyday life.',
      ],
    },
  ],
  'business-ethics': [
    {
      heading: 'Working through the debates',
      body: [
        'Is CSR only “good ethics is good business”? If firms adopt CSR only because it pays, it is a strategy, not ethics, and will be dropped when it stops paying. Evidence is mixed: some studies link responsibility with long-term success; scandals (such as the 2015 Volkswagen emissions case) show how unethical behaviour can be very costly; but some firms also profit from questionable practices for long periods.',
        'Does globalisation promote ethical business? Supporters point to falling global extreme poverty and the spread of jobs and technology. Critics point to disasters such as the Rana Plaza factory collapse in Bangladesh (2013), which killed over 1,100 garment workers producing clothes for Western brands, as evidence that supply chains can hide exploitation.',
        'Kant or utilitarianism? Kant protects workers’ and customers’ dignity absolutely: a firm may not deceive or exploit even for overall gain. Utilitarianism weighs costs and benefits across all stakeholders, which fits business decisions, but risks justifying harm to a vulnerable minority for wider benefit.',
      ],
      evaluate: [
        'A strong essay might argue that Kant gives better guidance on how to treat people, while utilitarianism better captures the wider effects of business decisions, so each corrects the other.',
        'Friedman’s view is not anti-ethical: he insisted on staying within the law and “without deception or fraud”.',
      ],
    },
  ],
  'death-afterlife': [
    {
      heading: 'Working through the debates',
      body: [
        'Is heaven a physical place or a spiritual state? The creeds affirm the “resurrection of the body”, and Paul speaks of a “spiritual body” (1 Corinthians 15:44), suggesting a transformed, real existence rather than a disembodied one. Many modern theologians describe heaven as complete relationship with God rather than a location, while keeping bodily resurrection as a sign that the whole person is saved.',
        'Is purgatory a valid idea? Its theological logic is strong: if heaven means seeing God face to face, and few die morally perfected, some transformation seems needed. Protestant objections focus on scriptural support and on medieval abuses such as indulgences. Some Protestants (C. S. Lewis among them) accepted a form of purification after death while rejecting the medieval system.',
        'Is everyone saved? Universalism appeals to God’s will that all be saved (1 Timothy 2:4) and to Christ reconciling all things (Colossians 1:20). Opponents cite the sheep and goats and other warnings of judgement, and argue that if salvation is guaranteed, human choices seem not to matter.',
      ],
      evaluate: [
        'The parable of the sheep and the goats can support either a judgement based on deeds or the view that faith shows itself in love; how you read it shapes your answer.',
      ],
    },
  ],
  'knowledge-of-god': [
    {
      heading: 'Working through the debates',
      body: [
        'Is natural knowledge of God innate? Calvin’s sensus divinitatis claims every human has an awareness of God, which would explain why religion appears in every culture. Critics reply that cultural spread, upbringing and psychology (Freud) explain religion just as well, and that many people report no such sense.',
        'Has the Fall removed natural knowledge entirely? Calvin says no: it is distorted, not destroyed, enough to leave people “without excuse” (Romans 1:20) but not enough to save them. Barth says natural theology produces only idols. The Catholic tradition, following Aquinas, is more optimistic: reason can know that God exists, though revelation is needed for truths like the Trinity.',
        'Is faith needed to know God? For Calvin, faith is itself knowledge, given by the Spirit. This raises the question of whether such knowledge can be shared or tested, or whether it is available only to those who already believe.',
      ],
      evaluate: [
        'A strong line: natural knowledge can show that God exists, but only revelation shows who God is; this keeps both Romans 1:20 and the need for revelation.',
      ],
    },
  ],
  'person-of-jesus': [
    {
      heading: 'Working through the debates',
      body: [
        'Was Jesus more than a teacher of wisdom? Even the earliest Gospel, Mark, presents Jesus forgiving sins and claiming authority over the Sabbath (Mark 2:28), which goes beyond a teacher’s role. The historical question is whether such claims go back to Jesus or reflect early Christian belief; scholars disagree.',
        'Did Jesus know he was divine? John’s Gospel presents strong claims (“before Abraham was, I am”). In the Synoptic Gospels, Jesus speaks of himself as “the Son of Man” and is reluctant to be called Messiah (the “messianic secret” in Mark). Some argue his self-understanding grew; others that he knew his identity but revealed it gradually.',
        'Is Jesus’ teaching relevant today? His teaching on love, forgiveness and concern for the poor remains influential well beyond Christianity. Some specific teachings (such as on divorce) are applied very differently by different churches, showing the need for interpretation.',
      ],
      evaluate: [
        'Liberation readings stress Jesus’ social mission; traditional readings stress salvation from sin. A strong essay can argue these are complementary, not rival, understandings.',
      ],
    },
  ],
  'christian-moral-principles': [
    {
      heading: 'Interpreting the Bible for ethics',
      body: [
        'Every use of the Bible in ethics involves interpretation. Christians must decide, for example, why the food laws of Leviticus no longer apply while other commands are kept. Common approaches distinguish moral law (lasting), ceremonial law (fulfilled in Christ) and civil law (for ancient Israel).',
        'Some Christians read the Bible as giving direct commands; others look for underlying principles (justice, love, faithfulness) to apply to new situations, such as IVF, which the Bible does not mention.',
        'The question of authority runs through all three approaches. Theonomous ethics locates it in scripture; heteronomous ethics in scripture, tradition and reason together; autonomous ethics in the individual guided by love.',
      ],
    },
    {
      heading: 'Working through the debates',
      body: [
        'Is the Bible a sufficient guide? It gives core principles (the Ten Commandments, the love commandment, the Sermon on the Mount) but cannot apply itself to modern issues without interpretation, which uses reason and tradition. This suggests that even theonomous ethics depends on other sources in practice.',
        'Should Christian ethics be based on love alone? Love captures the heart of Jesus’ teaching, but without rules it can become vague or self-serving. Most churches hold that love works through commands and wisdom, not instead of them.',
        'Is Christian ethics personal or communal? Autonomous ethics stresses individual conscience; Catholic and Anglican traditions stress the community’s shared discernment through the Church.',
      ],
      evaluate: [
        'A strong line: heteronomous ethics describes how Christians actually reason, even those who claim to follow scripture alone.',
      ],
    },
  ],
  'christian-moral-action': [
    {
      heading: 'Working through the debates',
      body: [
        'Does Bonhoeffer’s teaching on costly grace have value today? It challenges any faith that is comfortable and costs nothing, and many Christians facing persecution or injustice have drawn on it. Critics suggest it reflects an extreme situation and may encourage an unhealthy focus on suffering.',
        'Should Christians ever disobey the state? Romans 13 calls for obedience, but Acts 5:29 (“We must obey God rather than human beings”) shows limits. Bonhoeffer’s case rests on the state abandoning its God-given role. The danger is that the principle could be used by anyone convinced of their own righteousness; Bonhoeffer answered not with a rule but by accepting the guilt of acting.',
        'Was his involvement in the plot consistent with his teaching? He was drawn to pacifism and the Sermon on the Mount, yet joined a conspiracy to kill. Some see this as a betrayal of his principles; others as responsible action in an extreme case, which he never claimed was sinless.',
      ],
      evaluate: [
        'His life gives his theology credibility: he paid the cost he wrote about.',
      ],
    },
  ],
  conscience: [
    {
      heading: 'Working through the debates',
      body: [
        'Is guilt better explained by Aquinas or Freud? Freud explains irrational guilt, such as guilt over harmless acts or over breaking arbitrary family rules, which a purely rational conscience cannot. Aquinas explains guilt that runs against upbringing, as when someone comes to see that a practice their society accepts is wrong.',
        'Is conscience linked to God? For Aquinas, conscience is God-given reason; for Freud, God himself is a projection of the father figure that also forms the super-ego. Some modern psychologists, such as Erich Fromm, distinguish an authoritarian conscience (internalised authority, close to Freud) from a humanistic conscience (our own voice calling us to fulfil our potential).',
        'Does conscience exist at all? Some argue that “conscience” is simply a name for the influence of upbringing, culture, genes and reasoning, not a single faculty. Defenders reply that the experience of being bound by conscience, even against self-interest, is real and needs explaining.',
      ],
      evaluate: [
        'A strong line: Freud explains the feeling of conscience, Aquinas its authority, so the best view may combine them.',
      ],
    },
  ],
  'pluralism-theology': [
    {
      heading: 'Working through the debates',
      body: [
        'Would a loving God condemn people for not being Christian? This is the strongest argument against restrictive exclusivism. Inclusivists answer that God’s grace reaches people through their sincere search for truth and goodness, even within other religions; pluralists answer that other religions are themselves valid paths.',
        'Do all religions lead to the same goal? Hick says the great faiths transform people from self-centredness to Reality-centredness. But religions describe their goals very differently (heaven, nirvana, union with Brahman), and most claim to be uniquely true, so it is hard to say they agree.',
        'Does pluralism undermine Christian belief? Hick’s reading of the incarnation as metaphor departs from the creeds. Critics argue that pluralism is not neutral but a new theory that every religion would have to change to accept.',
      ],
      evaluate: [
        'A strong line: inclusivism best balances the uniqueness of Christ and God’s universal love, while pluralism pays too high a price in core beliefs.',
      ],
    },
  ],
  'pluralism-society': [
    {
      heading: 'Mission, dialogue and the multi-faith context',
      body: [
        'Christians in a multi-faith society face a tension between two biblical calls: to make disciples of all nations (Matthew 28:19) and to love their neighbour, respecting others’ freedom. Church documents generally hold these together rather than choosing one.',
        'Dialogue takes several forms, often described as the dialogue of life (living as neighbours), of action (working together for justice), of theological exchange, and of religious experience (sharing spiritual practices). Most dialogue happens in everyday life, not formal meetings.',
        'Mission to people of no faith is also part of the debate: as Britain becomes more secular, some argue the main missionary challenge is not other religions but indifference to religion altogether.',
      ],
    },
    {
      heading: 'Working through the debates',
      body: [
        'Has inter-faith dialogue contributed to social cohesion? Local projects (food banks, shared community work, responses to tragedies) build real trust. But formal dialogue reaches relatively few people, and tensions persist.',
        'Should Christians seek to convert people of other faiths? Redemptoris Missio and Sharing the Gospel of Salvation both say yes, respectfully. Others worry that seeking conversion undermines trust and dialogue.',
        'Does scriptural reasoning lead to relativism? Its practitioners say the opposite: it requires each person to stay rooted in their own tradition, and it values honest disagreement.',
      ],
      evaluate: [
        'A strong line: mission and dialogue need not conflict; dialogue may be the best way to bear witness in a plural society.',
      ],
    },
  ],
  'gender-society': [
    {
      heading: 'Working through the debates',
      body: [
        'Should Christian teaching resist secular views of gender? Some argue the Church must not follow cultural fashion. Others argue that the move towards equality recovers biblical principles (Genesis 1:27, Galatians 3:28) that the Church had obscured, so it is not simply following culture.',
        'Has secular equality undermined Christian views of gender roles? Complementarians say it has eroded distinct, God-given roles. Egalitarians say it has removed restrictions that never had real biblical warrant, citing women leaders such as Deborah (Judges 4), Phoebe and Junia (Romans 16).',
        'Is motherhood liberating or restricting? Mulieris Dignitatem honours motherhood as a vocation of great dignity. Critics argue that presenting it as women’s central calling has been used to limit women’s choices.',
        'Is family culturally determined? Family forms have varied greatly across history, including within the Bible itself (polygamy among the patriarchs). Traditionalists still see lifelong marriage between a man and a woman as God’s design (Genesis 2:24).',
      ],
    },
  ],
  'gender-theology': [
    {
      heading: 'Language about God',
      body: [
        'Christian theology has always held that God is beyond gender: God is spirit (John 4:24). Yet scripture and liturgy overwhelmingly use male language: Father, King, Lord. Feminist theologians argue that this language shapes how believers imagine God and justify male power.',
        'Scripture also contains female images of God: a mother who comforts her child (Isaiah 66:13), a woman searching for a lost coin (Luke 15:8–10), a mother hen gathering her chicks (Matthew 23:37), and Wisdom (Sophia). Some churches now use inclusive language in worship.',
        'Traditionalists reply that “Father” is how God has been revealed by Jesus himself, and that changing it alters the faith.',
      ],
    },
    {
      heading: 'Working through the debates',
      body: [
        'Is Christianity essentially sexist? Daly says yes, because its core symbols are male. Ruether says no: its central message, especially Jesus’ treatment of women and outcasts, is liberating, and patriarchy is a distortion that can be removed.',
        'Can a male saviour save women? Gregory of Nazianzus’ principle, “what is not assumed is not healed”, suggests that what matters is that Christ took on human nature. Ruether agrees: it is Christ’s humanity, not his maleness, that saves.',
        'Can only women develop a genuine spirituality? Daly suggests women must develop their own spirituality free from patriarchy. Critics argue that this replaces one exclusion with another.',
      ],
    },
  ],
  secularism: [
    {
      heading: 'Working through the debates',
      body: [
        'Is God an illusion? Freud explains why people might want to believe, but the origin of a belief does not settle its truth (the genetic fallacy). Freud himself admitted that an illusion need not be false. Dawkins makes the stronger claim that belief is a delusion, contrary to the evidence; theists dispute that the evidence is against them.',
        'Should Christianity play a role in public life? Arguments for: its historic role in shaping law, education and welfare; the large contribution of faith-based charities and schools; and the right of religious citizens to bring their values into public debate. Arguments against: in a diverse society, privileging one religion is unfair, and public institutions should be neutral.',
        'Are spiritual values just human values? Humanists hold that compassion, honesty and justice need no religious basis. Christians may agree that these values are shared, but argue that they are grounded in God, who gives them their ultimate meaning.',
        'Is secularism an opportunity? Bonhoeffer’s idea of religionless Christianity, and the experience of churches that grew under pressure, suggest that losing privilege can make faith more authentic.',
      ],
    },
  ],
  'liberation-theology': [
    {
      heading: 'Working through the debates',
      body: [
        'Should Christian theology engage with atheist ideologies? Aquinas engaged deeply with Aristotle, a pagan philosopher, and Christianity has always used the intellectual tools of its age. The question is whether a tool can be borrowed without its worldview.',
        'Has liberation theology engaged with Marxism fully or effectively? Critics on one side say it adopted too much (class struggle, materialism); critics on the other say it adopted too little, using Marx selectively without his full analysis. Gutiérrez increasingly emphasised spirituality and the Bible over Marxist theory.',
        'Is it right to prioritise one group? Supporters say God’s preference for the poor runs through scripture, from the Exodus to Luke 4:18 and Matthew 25. Critics say Christian love is universal. Supporters reply that a preferential option is not exclusive: it means that, in a world of injustice, love must take sides with those who suffer.',
        'Does Christianity tackle social issues better than Marxism? Christianity grounds human dignity in God rather than economic class, and seeks reconciliation rather than class war; but Marxists argue it has often sided with the powerful.',
      ],
    },
  ],
}
