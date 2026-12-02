import type { Depth } from './types'

/** The A* layer: Developments in Christian Thought, Years 12 and 13. */
export const CHRISTIANITY_DEPTH: Record<string, Depth> = {
  'augustine-human-nature': {
    lines: [
      { thesis: 'Augustine is right about human weakness but wrong about its cause.', evidence: 'The divided will matches experience (Romans 7), but an inherited sin from Adam is hard to defend.', mustAnswer: 'Reinterpretations of original sin as social and evolutionary selfishness.' },
      { thesis: 'Augustine’s pessimism is justified by history.', evidence: 'Human cruelty and the failure of utopian projects support it.', mustAnswer: 'Humanist optimism and evidence of altruism.' },
      { thesis: 'Augustine’s teaching on grace undermines moral responsibility.', evidence: 'If only grace enables good, why blame those without it?', mustAnswer: 'Augustine’s view that the will is still free, though weakened.' },
    ],
    conversations: [
      { who: 'Pelagius', replyTo: 'Augustine', point: 'Humans can choose good without special grace; sin is learned, not inherited.' },
      { who: 'Hick', replyTo: 'Augustine', point: 'Humans were created immature, not fallen from perfection.' },
    ],
    texts: [
      { text: 'Augustine, Confessions', claim: 'His own life, including the stolen pears, shows a will divided and unable to do good without grace.' },
      { text: 'Augustine, The City of God, Book XIV', claim: 'Before the Fall, the will governed the body; after it, desire (concupiscence) rebels against the will.' },
    ],
    mistakes: [
      'Saying Augustine thought sex itself is evil: the problem is concupiscence, desire beyond the will’s control.',
      'Ignoring Augustine’s view that human relationships before the Fall were friendship and harmony.',
    ],
    links: [
      { topic: 'problem-of-evil', link: 'Augustine’s theodicy rests on the Fall.' },
      { topic: 'death-afterlife', link: 'Grace and election connect to who is saved.' },
    ],
  },
  'death-afterlife': {
    lines: [
      { thesis: 'Purgatory is theologically coherent even if its scriptural basis is thin.', evidence: 'If heaven is seeing God face to face, purification seems needed.', mustAnswer: 'Protestant objections that it undermines justification by faith.' },
      { thesis: 'Limited election is incompatible with a loving God.', evidence: 'God choosing some for damnation seems unjust.', mustAnswer: 'Calvin: salvation is mercy, which no one deserves.' },
      { thesis: 'Heaven and hell are best understood as states of relationship with God.', evidence: 'Modern theologians stress relationship over place.', mustAnswer: 'Bodily resurrection in the creeds.' },
    ],
    conversations: [
      { who: 'Calvin', replyTo: 'unlimited election', point: 'God elects some; human choice cannot earn salvation.' },
      { who: 'Universalists', replyTo: 'Calvin', point: 'A loving God will save all (1 Timothy 2:4).' },
    ],
    mistakes: [
      'Confusing the particular judgement with the general judgement.',
      'Presenting one denomination’s view as “the Christian view”.',
    ],
    links: [
      { topic: 'soul-mind-body', link: 'Whether a soul can survive death.' },
      { topic: 'pluralism-theology', link: 'Who can be saved, and how.' },
    ],
  },
  'knowledge-of-god': {
    lines: [
      { thesis: 'Natural knowledge of God is real but insufficient.', evidence: 'Calvin: creation shows God, but sin distorts it, so scripture is needed.', mustAnswer: 'Barth: natural theology produces a false god.' },
      { thesis: 'Barth is right that God can only be known through revelation.', evidence: 'Reason alone produces a god made in our image.', mustAnswer: 'Romans 1:20: creation leaves people without excuse.' },
      { thesis: 'The sense of the divine is better explained by psychology than by God.', evidence: 'Upbringing and culture shape belief.', mustAnswer: 'That a natural origin does not disprove the experience.' },
    ],
    conversations: [
      { who: 'Barth', replyTo: 'Brunner', point: '“Nein!”: there is no point of contact for natural theology.' },
      { who: 'Calvin', replyTo: 'pure natural theology', point: 'Scripture works like spectacles, correcting our blurred vision of God.' },
    ],
    texts: [{ text: 'Calvin, Institutes of the Christian Religion, Book I', claim: 'All have a sense of the divine, but sin corrupts it; scripture and the Spirit reveal God as creator and redeemer.' }],
    mistakes: ['Treating Calvin as rejecting natural knowledge entirely.', 'Not distinguishing knowing that God exists from knowing God as redeemer.'],
    links: [
      { topic: 'arguments-observation', link: 'Natural theology includes the arguments for God’s existence.' },
      { topic: 'religious-experience', link: 'Experience as a route to revealed knowledge.' },
    ],
  },
  'person-of-jesus': {
    lines: [
      { thesis: 'Jesus was more than a teacher of wisdom in the earliest sources.', evidence: 'Mark shows him forgiving sins and acting with authority over the law.', mustAnswer: 'Historical scholarship that sees divine claims as later additions.' },
      { thesis: 'Jesus as liberator is the most relevant understanding today.', evidence: 'Luke 4:18; his stand with the poor and outcast.', mustAnswer: 'That his kingdom was “not of this world” (John 18:36).' },
      { thesis: 'Jesus’ authority as Son of God depends on the resurrection.', evidence: 'Without it, his claims would be those of a failed prophet (1 Corinthians 15:14).', mustAnswer: 'That his moral authority stands whether or not he rose.' },
    ],
    conversations: [
      { who: 'C. S. Lewis', replyTo: '“only a moral teacher”', point: 'Jesus was mad, bad or God, not merely a teacher.' },
      { who: 'Liberation theologians', replyTo: 'spiritualised readings', point: 'Jesus’ mission included political and social liberation.' },
    ],
    mistakes: ['Using John’s Gospel as if all scholars read it as straightforward history.', 'Listing miracles without evaluating what they show.'],
    links: [
      { topic: 'liberation-theology', link: 'Jesus as liberator underpins the option for the poor.' },
      { topic: 'gender-theology', link: 'The maleness of Christ and salvation (Ruether).' },
    ],
  },
  'christian-moral-principles': {
    lines: [
      { thesis: 'The Bible alone is not sufficient, because it always needs interpreting.', evidence: 'Deciding which commands apply uses reason and tradition.', mustAnswer: 'That scripture interprets scripture.' },
      { thesis: 'Heteronomous ethics best describes how Christians actually reason.', evidence: 'Bible, Church and reason work together.', mustAnswer: 'That Church tradition can entrench injustice.' },
      { thesis: 'Love alone is too vague a basis for Christian ethics.', evidence: 'Agape can justify almost anything without rules.', mustAnswer: 'Fletcher: rules serve love, not the reverse.' },
    ],
    conversations: [
      { who: 'Reformers (sola scriptura)', replyTo: 'Catholic tradition', point: 'Scripture alone is the final authority.' },
      { who: 'Fletcher', replyTo: 'theonomous ethics', point: 'Love, not law, is the only absolute.' },
    ],
    mistakes: ['Confusing theonomous, heteronomous and autonomous ethics.', 'Ignoring how Christians interpret difficult biblical commands.'],
    links: [
      { topic: 'situation-ethics', link: 'Autonomous ethics in practice.' },
      { topic: 'christian-moral-action', link: 'Bonhoeffer’s ethics of obedience and responsibility.' },
    ],
  },
  'christian-moral-action': {
    lines: [
      { thesis: 'Bonhoeffer was right that Christians must sometimes resist the state.', evidence: 'Romans 13 grounds obedience in the state serving good.', mustAnswer: 'That his principle could justify anyone confident of their own righteousness.' },
      { thesis: 'Costly grace is Bonhoeffer’s most lasting idea.', evidence: 'It challenges comfortable faith in every age.', mustAnswer: 'That it was shaped by an extreme situation.' },
      { thesis: 'Bonhoeffer’s involvement in violence contradicts his own teaching on discipleship.', evidence: 'He was earlier drawn to pacifism and the Sermon on the Mount.', mustAnswer: 'His acceptance of guilt for acting responsibly.' },
    ],
    conversations: [
      { who: 'Bonhoeffer', replyTo: 'the German Christians', point: 'A church that bows to the state is no longer the Church; Christ alone is Lord (Barmen).' },
    ],
    texts: [
      { text: 'Bonhoeffer, The Cost of Discipleship (1937)', claim: 'Cheap grace is the enemy of the Church; costly grace calls us to follow Christ.' },
      { text: 'Bonhoeffer, Life Together (1939)', claim: 'Christian community is a gift, lived out in shared prayer, scripture and service.' },
    ],
    mistakes: ['Telling his life story without connecting it to his theology.', 'Overstating his role in the plot against Hitler.'],
    links: [
      { topic: 'conscience', link: 'Acting on conscience against authority.' },
      { topic: 'secularism', link: 'Religionless Christianity as a response to a secular world.' },
    ],
  },
  'pluralism-theology': {
    lines: [
      { thesis: 'Inclusivism best balances God’s universal love and Christ’s uniqueness.', evidence: 'Rahner keeps both John 14:6 and 1 Timothy 2:4.', mustAnswer: 'That “anonymous Christian” is patronising.' },
      { thesis: 'Hick’s pluralism is incompatible with traditional Christian belief.', evidence: 'It requires treating the incarnation as myth.', mustAnswer: 'That a loving God would not favour one culture.' },
      { thesis: 'Exclusivism is the most faithful to scripture.', evidence: 'John 14:6; Acts 4:12.', mustAnswer: 'The fate of those who never hear the gospel.' },
    ],
    conversations: [
      { who: 'Rahner', replyTo: 'exclusivism', point: 'Grace is at work in other religions; their followers may be anonymous Christians.' },
      { who: 'Hick', replyTo: 'inclusivism', point: 'Still puts Christianity at the centre; a Copernican revolution is needed.' },
    ],
    texts: [{ text: 'Hick, God and the Universe of Faiths (1973)', claim: 'The great religions are different responses to the one divine reality.' }],
    mistakes: ['Confusing inclusivism with pluralism.', 'Quoting John 14:6 without evaluating how inclusivists read it.'],
    links: [
      { topic: 'pluralism-society', link: 'Theology shapes how churches respond to other faiths in practice.' },
      { topic: 'death-afterlife', link: 'Who is saved, and election.' },
    ],
  },
  'pluralism-society': {
    lines: [
      { thesis: 'Mission and dialogue are compatible: dialogue is how mission is best done.', evidence: 'Redemptoris Missio treats dialogue as part of mission.', mustAnswer: 'That dialogue without proclamation abandons the Great Commission.' },
      { thesis: 'Scriptural reasoning strengthens rather than relativises belief.', evidence: 'Participants keep their own commitments while learning to disagree well.', mustAnswer: 'That it may blur important differences.' },
      { thesis: 'Inter-faith dialogue has had limited effect on social cohesion.', evidence: 'It reaches few people beyond religious leaders.', mustAnswer: 'Local projects that build real trust.' },
    ],
    conversations: [
      { who: 'Catholic Church (Nostra Aetate)', replyTo: 'earlier exclusivism', point: 'Rejects nothing true and holy in other religions.' },
      { who: 'Church of England (Sharing the Gospel of Salvation)', replyTo: 'pure dialogue', point: 'Christians should still share their faith, respectfully.' },
    ],
    mistakes: ['Not naming the documents precisely.', 'Describing scriptural reasoning without its aims.'],
    links: [
      { topic: 'pluralism-theology', link: 'Practice follows from theology of other religions.' },
      { topic: 'secularism', link: 'A plural and secular society as the context for mission.' },
    ],
  },
  'gender-society': {
    lines: [
      { thesis: 'Change in teaching on gender can be faithful to scripture, not just culture.', evidence: 'Galatians 3:28; mutual submission in Ephesians 5:21.', mustAnswer: 'That the Church should not follow secular fashion.' },
      { thesis: 'Complementarity protects values that secular culture neglects.', evidence: 'Mulieris Dignitatem honours motherhood.', mustAnswer: 'That it has been used to restrict women.' },
      { thesis: 'The idea of family is largely culturally determined.', evidence: 'Family forms vary across history and the Bible itself.', mustAnswer: 'That marriage reflects God’s design (Genesis 2:24).' },
    ],
    conversations: [
      { who: 'John Paul II', replyTo: 'secular feminism', point: 'Equal dignity, complementary roles.' },
      { who: 'Egalitarian Christians', replyTo: 'complementarians', point: 'In Christ, gender does not determine role.' },
    ],
    texts: [
      { text: 'Ephesians 5:22–33', claim: 'Wives submit, husbands love as Christ loved the Church; set within mutual submission (5:21).' },
      { text: 'Mulieris Dignitatem 18–19 (1988)', claim: 'Motherhood and virginity as two dimensions of women’s vocation.' },
    ],
    mistakes: ['Quoting Ephesians 5:22 without 5:21 or 5:25.', 'Treating all churches as holding the same view.'],
    links: [
      { topic: 'gender-theology', link: 'Feminist theology challenges teaching on roles.' },
      { topic: 'sexual-ethics', link: 'Family, marriage and secular change.' },
    ],
  },
  'gender-theology': {
    lines: [
      { thesis: 'Ruether is more convincing because the resources for reform are within Christianity.', evidence: 'Jesus rejected the warrior-messiah; Sophia christology.', mustAnswer: 'Daly: the core symbols are irreducibly male.' },
      { thesis: 'Daly is right that male language for God reinforces male power.', evidence: '“If God is male, then the male is God.”', mustAnswer: 'That Christian theology never taught God is literally male.' },
      { thesis: 'A male saviour can save women, because it is his humanity that saves.', evidence: 'Ruether; Gregory of Nazianzus: “what is not assumed is not healed”.', mustAnswer: 'That maleness was still chosen, and shapes the Church.' },
    ],
    conversations: [
      { who: 'Ruether', replyTo: 'Daly', point: 'Christianity contains its own critique of patriarchy and can be reformed.' },
      { who: 'Daly', replyTo: 'reformers', point: 'Reform repaints a patriarchal house; women must leave.' },
    ],
    texts: [
      { text: 'Ruether, Sexism and God-Talk (1983), chapter 9', claim: 'Christ’s maleness has no ultimate significance; Jesus as incarnation of Wisdom challenges patriarchy.' },
      { text: 'Daly, Beyond God the Father (1973), chapter 4', claim: 'The male God legitimates patriarchy; women should seek a spirituality beyond it.' },
    ],
    mistakes: ['Describing Ruether and Daly separately instead of comparing them.', 'Misquoting Daly’s key line.'],
    links: [
      { topic: 'gender-society', link: 'Roles in Church and family.' },
      { topic: 'religious-language-1', link: 'How we speak of God: symbol and analogy.' },
    ],
  },
  secularism: {
    lines: [
      { thesis: 'Freud shows why people believe, not whether belief is true.', evidence: 'The genetic fallacy: origin does not decide truth.', mustAnswer: 'That a full explanation removes a reason to believe.' },
      { thesis: 'Christianity should contribute to public life as one voice among many.', evidence: 'Its record in education, welfare and reform.', mustAnswer: 'Secular humanists: state neutrality requires separation.' },
      { thesis: 'Secularism is an opportunity for Christianity.', evidence: 'Bonhoeffer’s religionless Christianity; a purer faith without privilege.', mustAnswer: 'Declining numbers and influence.' },
    ],
    conversations: [
      { who: 'Freud', replyTo: 'believers', point: 'Religion is an illusion born of wish fulfilment.' },
      { who: 'Dawkins', replyTo: 'faith schools', point: 'Children should not be labelled with their parents’ religion.' },
    ],
    texts: [
      { text: 'Freud, The Future of an Illusion (1927)', claim: 'Religion is a wish-fulfilling illusion humanity should outgrow.' },
      { text: 'Dawkins, The God Delusion (2006), chapter 9', claim: 'Religious upbringing can harm children; they should not be labelled by their parents’ faith.' },
    ],
    mistakes: ['Confusing secularism with secularisation.', 'Saying Freud called religion a delusion: he called it an illusion.'],
    links: [
      { topic: 'conscience', link: 'Freud’s account of the super-ego.' },
      { topic: 'religious-experience', link: 'Psychological challenges to experience.' },
    ],
  },
  'liberation-theology': {
    lines: [
      { thesis: 'Liberation theology was right to use Marx’s analysis but not his worldview.', evidence: 'Structural sin explains persistent poverty.', mustAnswer: 'The 1984 Vatican Instruction: analysis and worldview cannot be separated.' },
      { thesis: 'Christianity tackles social injustice better than Marxism.', evidence: 'It grounds dignity in God, not class.', mustAnswer: 'The Church’s historic alliance with the powerful.' },
      { thesis: 'The preferential option for the poor is faithful to the Gospel.', evidence: 'Luke 4:18; Matthew 25.', mustAnswer: 'That God’s love is universal, not partial.' },
    ],
    conversations: [
      { who: 'Gutiérrez', replyTo: 'traditional theology', point: 'Theology is critical reflection on practice, starting with the poor.' },
      { who: 'Ratzinger (CDF, 1984)', replyTo: 'liberation theologians', point: 'Uncritical Marxism reduces salvation to politics and promotes class struggle.' },
    ],
    texts: [
      { text: 'Gutiérrez, A Theology of Liberation (1971)', claim: 'Salvation includes liberation from social, economic and political oppression.' },
      { text: 'Boff and Boff, Introducing Liberation Theology (1987)', claim: 'Sets out the method: see, judge, act.' },
    ],
    mistakes: ['Saying liberation theology is simply Marxism.', 'Forgetting Marx’s own concepts: alienation and exploitation.'],
    links: [
      { topic: 'person-of-jesus', link: 'Jesus as liberator.' },
      { topic: 'pluralism-society', link: 'The Church’s mission in society.' },
    ],
  },
}
