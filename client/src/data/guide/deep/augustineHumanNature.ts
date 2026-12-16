import type { Upgrade } from './types'

export const AUGUSTINE_HUMAN_NATURE: Upgrade = {
  exam: [
    { p: 'Augustine’s teaching on human nature is a Year 12 topic on Paper 3 (Developments in Christian Thought). Each essay is worth 40 marks: 16 for knowledge (AO1) and 24 for evaluation (AO2). It covers Augustine’s life and conversion, the Fall and original sin, concupiscence, grace, and the two cities.' },
    {
      table: {
        head: ['The question asks…', 'What it is really testing'],
        rows: [
          ['‘Augustine’s teaching on the Fall and original sin is wrong.’ Discuss.', 'A historical Fall and inherited guilt against science, justice and human experience'],
          ['‘Humans cannot be morally good without God’s grace.’ Discuss.', 'Augustine against Pelagius and against secular accounts of goodness'],
          ['‘Augustine’s view of human nature is too pessimistic.’ Discuss.', 'Original sin and concupiscence against the hope of grace and the heavenly city'],
          ['To what extent is there a distinctive human nature?', 'Augustine’s view against existentialist and evolutionary views'],
        ],
      },
    },
    { tip: 'Use Augustine’s own life as evidence: the pear tree, “Grant me chastity…but not yet”, the garden in Milan. Paper 3 rewards knowing the sources, not just the doctrines.' },
  ],
  quotes: [
    ['Restless heart', '“You have made us for yourself, and our heart is restless until it rests in you.”', 'Augustine, Confessions, I.1'],
    ['The pear tree', 'He stole pears as a boy not to enjoy them but for the thrill of doing wrong: he loved the theft itself.', 'Augustine, Confessions, II'],
    ['Not yet', '“Grant me chastity and continence, but not yet.”', 'Augustine, Confessions, VIII'],
    ['Conversion', 'In a garden in Milan he heard a child’s voice, “Take up and read”, and read Romans 13:13–14.', 'Augustine, Confessions, VIII.12'],
    ['The divided will', '“I do not do the good I want to do, but the evil I do not want to do – this I keep on doing.”', 'Romans 7:19'],
    ['Sin entered through one man', '“Sin entered the world through one man, and death through sin.”', 'Romans 5:12'],
    ['The two cities', '“Two cities have been formed by two loves: the earthly by the love of self, even to the contempt of God; the heavenly by the love of God, even to the contempt of self.”', 'Augustine, City of God, XIV.28'],
    ['After the Fall', 'Before the Fall humans were able not to sin (posse non peccare); after it, not able not to sin (non posse non peccare).', 'Augustine'],
    ['Pelagius', 'Humans can choose good by their own free will; God would not command what we cannot do.', 'Pelagius (condemned at the Council of Carthage, 418)'],
    ['Chesterton on original sin', 'Original sin is “the only part of Christian theology which can really be proved”.', 'G.K. Chesterton, Orthodoxy (1908)'],
    ['Hobbes: life without order', 'Without government, human life would be “solitary, poor, nasty, brutish, and short”.', 'Thomas Hobbes, Leviathan (1651)'],
  ],
  deep: [
    {
      id: 'original-sin',
      deck: 'is original sin wrong?',
      question: 'Is Augustine’s teaching on a historical Fall and original sin wrong?',
      asked: ['‘Augustine’s teaching on the Fall and original sin is wrong.’ Discuss.', 'Evaluate Augustine’s teaching on original sin.'],
      line: 'Augustine is wrong about a historical Fall and about inherited guilt: evolution rules out the first, and justice rules out the second. But he is right about what the doctrine describes: a universal human tendency to put self before God and others, which experience confirms.',
      moves: [
        {
          point: 'Augustine: Adam and Eve were created in harmony with God; their disobedience corrupted human nature. All humanity was seminally present in Adam, so all inherit his guilt and concupiscence (disordered desire). Romans 5:12: “sin entered the world through one man”.',
          reply: 'Evolution shows humans emerged gradually from earlier species, with aggression and selfishness already present; there was no perfect first couple. And holding people guilty for someone else’s act is unjust.',
          counter: 'Many theologians read Genesis as a myth about every human being: we all turn from God. This keeps the doctrine’s truth without a historical Fall.',
        },
        {
          point: 'Experience confirms the doctrine’s core. Augustine’s pear tree shows people doing wrong for its own sake; Paul’s “I do not do the good I want to do” describes a divided will everyone recognises. Chesterton called original sin “the only part of Christian theology which can really be proved”.',
          reply: 'Universal selfishness may be explained by evolution (survival instincts), without any Fall or guilt.',
          counter: 'Evolution explains where the tendency came from, not whether it is a moral failing. Augustine’s point is moral and spiritual, and evolution does not touch it.',
        },
      ],
      judgement: 'Augustine’s teaching is wrong in two of its claims: there was no historical Fall from perfection, and inherited guilt is unjust. But it is right in its central insight: human beings have a universal tendency to put themselves first, which they cannot simply choose to escape. Read as a description of the human condition rather than a historical event, original sin remains persuasive.',
      traps: [
        'Treating “original sin” as only about sex. Concupiscence covers all disordered desire.',
        'Dismissing the doctrine with evolution without asking what it claims morally.',
      ],
      hint: 'Separate three claims: a historical Fall, inherited guilt, and a universal tendency to sin.',
      model:
        'Augustine’s doctrine of original sin combines three claims that need judging separately. The first is historical: Adam and Eve were created in harmony with God, and their disobedience corrupted human nature. Evolution makes this very hard to accept, since humans emerged gradually from earlier species in which aggression and selfishness were already present, so there was no perfect first couple to fall. The second claim is about guilt: because all humanity was seminally present in Adam, all share his guilt. This is morally troubling, since it holds people responsible for an act they did not commit, and it underlies Augustine’s harsh view that unbaptised infants are damned. On these two claims Augustine is wrong. The third claim is different: that human beings have a universal tendency to put themselves before God and others, which they cannot simply choose to escape. Here experience supports him. His own theft of pears, done not for the fruit but for the thrill of wrongdoing, and Paul’s confession that “I do not do the good I want to do”, describe a divided will that everyone recognises. Evolution may explain where this tendency came from, but not whether it is a moral failing. Augustine’s teaching is therefore wrong as history and unjust as an account of guilt, but right as a description of the human condition, which is why many theologians still read Genesis as a true myth about every human being.',
      why: [
        'It separates three claims and gives each its own verdict.',
        'It uses Augustine’s own life (the pears) as evidence.',
        'It shows why evolution does not settle the moral question.',
      ],
      cards: [
        ['term', 'Original sin', 'The inherited corruption of human nature (and, for Augustine, guilt) from Adam’s Fall.'],
        ['term', 'Concupiscence', 'Disordered desire, especially the will’s inability to control desire after the Fall.'],
        ['term', 'Seminal presence', 'All humans were present “in” Adam, so share his sin.'],
        ['quote', 'Romans 5:12: “Sin entered the world through one man…', '…and death through sin.”'],
        ['argument', 'The pear tree (Confessions II)', 'Augustine stole pears for the thrill of wrongdoing, not to eat them.'],
        ['argument', 'The evolutionary objection', 'Humans emerged gradually; there was no perfect first couple.'],
        ['argument', 'The justice objection', 'It is unjust to hold people guilty for another’s sin.'],
        ['debate', 'The judgement on original sin', 'Wrong as history and inherited guilt; right as a description of the human condition.'],
      ],
    },
    {
      id: 'grace',
      deck: 'good without grace?',
      question: 'Can humans ever be morally good without God’s grace?',
      asked: ['‘Humans cannot be morally good without God’s grace.’ Discuss.', 'Evaluate Augustine’s debate with Pelagius.'],
      line: 'Augustine is wrong if he means humans cannot do good acts without grace: many non-believers are plainly good. But he may be right that no one can be fully good, with a will wholly ordered towards God and others, by their own effort alone.',
      moves: [
        {
          point: 'Augustine: after the Fall, humans are “not able not to sin”. The will is divided and cannot choose the good consistently by itself. Only God’s grace, freely given, can restore it. His own conversion came not by effort but by grace, in the garden in Milan.',
          reply: 'Pelagius: God would not command what humans cannot do; we have free will to choose good. Many non-Christians live morally admirable lives, which seems to refute Augustine.',
          counter: 'Augustine distinguishes good acts from a good will. Non-believers do good acts, but he thinks their motive is often pride or self-love (the earthly city), not love of God.',
        },
        {
          point: 'If humans could become good by their own effort, grace and Christ’s death would be unnecessary. Pelagius was condemned (Council of Carthage, 418) because his view seemed to make salvation a human achievement.',
          reply: 'Saying the kindness of an atheist is really pride is insulting and unfalsifiable. Secular ethics (Kant, Aristotle) explains goodness without grace.',
          counter: 'Even secular thinkers recognise the problem: Kant spoke of “radical evil” in human nature, and Aristotle thought virtue was difficult and rare.',
        },
      ],
      judgement: 'Humans can do morally good acts without grace, as countless non-believers show, so Augustine is wrong if he denies this. But his deeper claim, that no one can achieve a wholly good will by their own effort, is more defensible, and fits common experience of moral struggle. The truth lies between Augustine and Pelagius: goodness is possible, but never complete or secure by human effort alone.',
      traps: [
        'Ignoring Pelagius, who is Augustine’s key opponent on this question.',
        'Confusing good acts with a good will. Augustine’s case depends on the distinction.',
      ],
      hint: 'Use the distinction between good acts and a good will to judge Augustine fairly.',
      model:
        'Augustine argued that after the Fall human beings are “not able not to sin”: the will is so divided that it cannot consistently choose the good, and only God’s freely given grace can restore it. His own experience shaped this view, since his conversion in the garden in Milan came not from his own effort, which had repeatedly failed, but from what he saw as God’s intervention. Pelagius objected that God would not command what humans cannot do, so they must be free to choose the good, and the lives of many admirable non-Christians seem to support him. Augustine’s reply turns on a distinction between good acts and a good will. Non-believers do good things, but he thought their motives were often pride or self-love, belonging to the earthly city rather than to love of God. This reply is hard to accept: calling an atheist’s compassion disguised pride is both insulting and impossible to test. Yet Augustine’s deeper claim, that no one can achieve a wholly good will by effort alone, finds support even outside Christianity: Kant spoke of a radical evil in human nature, and most people know the experience of failing to be the person they intend to be. Humans can therefore be morally good without grace in their acts, so Augustine overstates his case, but he may be right that a complete and secure goodness is beyond human effort alone.',
      why: [
        'It sets out Augustine and Pelagius fairly and uses Augustine’s own life.',
        'It judges Augustine’s reply on its merits (unfalsifiable, insulting).',
        'It finds support for the deeper claim outside Christianity (Kant).',
      ],
      cards: [
        ['term', 'Grace', 'God’s free, unearned help, which for Augustine restores the will.'],
        ['term', 'Non posse non peccare', 'After the Fall: not able not to sin.'],
        ['term', 'Posse non peccare', 'Before the Fall: able not to sin.'],
        ['who', 'Who argued humans can choose good by their own free will, against Augustine?', 'Pelagius (condemned 418).'],
        ['argument', 'Pelagius’ main argument', 'God would not command what humans cannot do.'],
        ['argument', 'Augustine’s reply about good non-believers', 'Their acts may be good, but their will is ordered by self-love, not love of God.'],
        ['debate', 'The judgement on grace', 'Good acts are possible without grace; a wholly good will may not be.'],
      ],
    },
    {
      id: 'outlook',
      deck: 'pessimistic or optimistic?',
      question: 'Is Augustine’s view of human nature pessimistic or optimistic?',
      asked: ['‘Augustine’s view of human nature is too pessimistic.’ Discuss.', 'To what extent is Augustine’s view of human nature optimistic?'],
      line: 'Augustine is pessimistic about what humans can do by themselves, but optimistic about what God can make of them. His view is realistic rather than simply pessimistic, though his teaching on predestination and the damnation of most people does tip it too far.',
      moves: [
        {
          point: 'Pessimism: after the Fall humans cannot avoid sin; concupiscence corrupts even sex in marriage; the earthly city is driven by love of self; and only those God predestines are saved, leaving a “mass of damnation”.',
          reply: 'Optimism: humans are made in God’s image, with a restless heart that seeks God (“our heart is restless until it rests in you”). Grace restores the will, and the heavenly city is built by the love of God.',
          counter: 'The optimism belongs to God, not to human nature: humans are hopeful only because of grace, which on Augustine’s view is not given to all.',
        },
        {
          point: 'Realism: history supports Augustine more than optimistic views. Hobbes described life without order as “nasty, brutish, and short”; the twentieth century’s genocides showed how easily ordinary people do terrible things.',
          reply: 'Pinker and others argue violence has declined over centuries, suggesting human beings can improve through reason, education and institutions.',
          counter: 'Augustine would agree institutions restrain sin: he thought the state was needed because of sin. Improvement through restraint fits his view.',
        },
      ],
      judgement: 'Augustine’s view is pessimistic about human nature left to itself, but optimistic about grace, so it is best described as realistic. The twentieth century gave it much support. But where he taught that most people are predestined to damnation, his pessimism goes too far, and many Christians have since rejected that part while keeping his realism.',
      traps: [
        'Calling Augustine simply pessimistic, ignoring grace and the restless heart.',
        'Forgetting predestination, which is the strongest evidence for “too pessimistic”.',
      ],
      hint: 'Distinguish human nature alone (pessimistic) from human nature with grace (optimistic).',
      model:
        'Whether Augustine’s view of human nature is pessimistic depends on whether we look at human nature by itself or as God can transform it. By itself, his picture is dark. After the Fall, humans cannot avoid sin; concupiscence disorders even sexual desire within marriage; the earthly city is formed by love of self to the contempt of God; and he came to believe that only those God predestines are saved, while the rest of humanity is a “mass of damnation”. Yet Augustine also believed human beings are made in God’s image, with hearts that are “restless until they rest in you”, and that grace can restore the will and build the heavenly city through love of God. A critic might reply that this optimism belongs to God, not to human nature, and that on Augustine’s view grace is not given to all. That is fair, but it suggests realism rather than despair. History offers support: the genocides of the twentieth century showed how readily ordinary people do terrible things. Pinker argues that violence has declined over time, but Augustine would agree that institutions restrain sin, since he thought the state exists precisely because of it. Augustine’s view is therefore realistic rather than simply pessimistic. Only in his teaching on predestination does it become too pessimistic, and many Christians have rejected that part while keeping his insight into the human condition.',
      why: [
        'It finds a criterion (human nature alone, or with grace) and applies it.',
        'It uses history as evidence and answers Pinker with Augustine’s own view of the state.',
        'The judgement identifies exactly which part is “too” pessimistic.',
      ],
      cards: [
        ['quote', 'Confessions I.1: “You have made us for yourself…', '…and our heart is restless until it rests in you.”'],
        ['quote', 'City of God XIV.28: “Two cities have been formed by two loves…', '…the earthly by the love of self…the heavenly by the love of God.”'],
        ['term', 'Predestination', 'God has chosen in advance who will be saved.'],
        ['term', 'Massa damnata', 'Augustine’s “mass of damnation”: humanity without grace.'],
        ['argument', 'Why Augustine thought the state was needed', 'To restrain sin in a fallen world.'],
        ['argument', 'Historical evidence for Augustine’s realism', 'Twentieth-century genocides showed ordinary people doing terrible things.'],
        ['debate', 'The judgement on Augustine’s outlook', 'Realistic: pessimistic about nature alone, optimistic about grace; too pessimistic only on predestination.'],
      ],
    },
  ],
  essayPlan: {
    question: '‘Augustine’s view of human nature is too pessimistic.’ Discuss.',
    thesis: 'Augustine is pessimistic about human nature alone but optimistic about grace; only his teaching on predestination is too pessimistic.',
    paragraphs: [
      'Augustine’s life: the pears, “not yet”, the garden in Milan.',
      'The Fall, original sin and concupiscence; non posse non peccare.',
      'Grace and the restless heart; the two cities.',
      'Pelagius and the evidence of good non-believers.',
      'History as evidence for realism; Pinker; predestination as the step too far.',
    ],
    conclusion: 'Augustine’s view is a realistic account of the human condition, made too pessimistic only by predestination.',
  },
}
