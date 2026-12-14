import type { Notes } from '../types'

type Sections = Notes['sections']

/**
 * Sections that cover what the OCR specification names but the main notes
 * did not yet: set passages, suggested scholars and texts, and debates.
 * Checked line by line against the H573 specification. Appended after each
 * topic's main and deeper sections.
 */
export const SPEC_SECTIONS: Record<string, Sections> = {
  /* ------------------------------ Philosophy ------------------------------ */
  'ancient-influences': [
    {
      heading: 'The sun and the divided line',
      body: [
        'The set passages from the Republic include two images that come just before the cave (Book VI, 506b–511e). In the analogy of the sun, Socrates compares the Form of the Good to the sun. Just as the sun gives light so that eyes can see, and makes living things grow, the Good gives truth to the Forms so that the mind can know them, and is the source of their being.',
        'In the analogy of the divided line, Plato divides a line into two unequal parts, the visible world and the intelligible world, and divides each again. The lowest level is imagination (eikasia: shadows and reflections); then belief (pistis: physical objects); then thought (dianoia: mathematical reasoning, which still uses images); and highest, understanding (noesis: grasping the Forms by pure reason).',
        'The three images fit together: the cave dramatises the journey up the divided line, ending in the vision of the sun, which is the Good.',
      ],
      evaluate: [
        'Using the sun and the line alongside the cave shows the examiner you know the set texts, not just the famous allegory.',
      ],
    },
  ],
  'religious-experience': [
    {
      heading: 'Otto and the numinous; three ways to understand experience',
      body: [
        'Rudolf Otto, in The Idea of the Holy (1917), described the core of religious experience as the numinous: an awareness of the holy as “wholly other”. He called it mysterium tremendum et fascinans: a mystery that is overwhelming and awe-inspiring (tremendum) yet also attractive and fascinating (fascinans). Otto held that the numinous is a unique category, not reducible to ordinary feelings.',
        'The specification asks you to consider three ways an individual experience can be understood. First, as union with a greater power: the experience is what it seems, a genuine encounter with God (the believer’s view, supported by James and Swinburne). Second, as a psychological effect such as illusion: the mind produces it, for example through wish fulfilment (Freud) or expectation. Third, as the product of a physiological effect: the brain produces it, through drugs, illness or brain activity.',
        'The set passages for Paul’s conversion are Acts 9:4–8, 22:6–10 and 26, which give three accounts of the Damascus road; small differences between them (who heard the voice) are sometimes used to question reliability.',
      ],
      evaluate: [
        'Otto strengthens the case that religious experience is distinctive, which makes reductive explanations seem incomplete.',
        'But calling the numinous a unique category also makes it impossible to test from outside.',
      ],
    },
  ],
  'problem-of-evil': [
    {
      heading: 'Can monotheism be defended?',
      body: [
        'The specification asks whether it is possible to successfully defend monotheism in the face of evil, and whether the logical or evidential problem poses the greater challenge.',
        'A strong answer distinguishes what a defence needs to do. To answer the logical problem, the theist only needs a possible reason God might allow evil (Plantinga’s free will defence). To answer the evidential problem, the theist must show that God’s existence is still reasonable given the actual amount and distribution of suffering, which is much harder.',
        'Many conclude that the evidential problem is the greater challenge, because it does not depend on proving a contradiction, only on the weight of the evidence.',
      ],
    },
  ],
  'nature-of-god': [
    {
      heading: 'Scripture and omnipotence',
      body: [
        'The specification suggests Matthew 19:23–26, where Jesus says it is easier for a camel to go through the eye of a needle than for a rich man to enter the kingdom of God. When the disciples ask who can be saved, Jesus replies: “With man this is impossible, but with God all things are possible.”',
        'Some read this as supporting the simple view of omnipotence (God can do anything). Others note that the context is salvation: God can do what humans cannot, which does not require the logically impossible.',
      ],
    },
  ],
  'religious-language-2': [
    {
      heading: 'Aquinas and Wittgenstein compared',
      body: [
        'The specification asks you to compare Aquinas and Wittgenstein: whether a cognitive approach (Aquinas’ analogy) or a non-cognitive approach (Wittgenstein’s language games) makes better sense of religious language.',
        'Aquinas treats “God is good” as a true statement about God, understood analogically. Wittgenstein (on the usual reading) treats it as meaningful through its role in the life of believers, not as a hypothesis to be tested.',
        'The influence of non-cognitive approaches on the interpretation of religious texts: if religious language is non-cognitive, texts such as the creation stories can be read as expressing attitudes of trust, gratitude and wonder, not as factual reports. This can free believers from conflicts with science, but many feel it empties the texts of their claim to truth.',
        'How far does Aquinas’ analogy remain valuable? It still offers believers a way to say true things about God without claiming full understanding, and it has been defended by modern thinkers. Critics argue it depends on a causal link between God and creation that unbelievers will not grant.',
      ],
    },
  ],

  /* -------------------------------- Ethics -------------------------------- */
  'natural-law': [
    {
      heading: 'Further debates from the specification',
      body: [
        'Is the universe designed with a telos, or does human nature have an orientation towards the good? Aquinas assumes both, following Aristotle and his belief in God the creator. Critics influenced by evolution argue that nature has no purposes, only causes; existentialists such as Sartre argue that humans have no fixed nature and must create their own values.',
        'Can double effect justify killing in self-defence? This was Aquinas’ own example: one may defend oneself with proportionate force, intending to save one’s life, even if the attacker dies as a foreseen but unintended result. Critics ask whether the distinction between intending and foreseeing can really carry this weight.',
        'The Catechism of the Catholic Church (paragraphs 1954–1960) restates natural law: it is universal, immutable and the foundation of human rights and civil law.',
      ],
    },
  ],
  'situation-ethics': [
    {
      heading: 'Is Fletcher’s agape really religious?',
      body: [
        'The specification asks whether Fletcher’s agape is truly religious, or means nothing more than wanting the best for the people involved. Fletcher grounded it in faith (positivism) and in the New Testament, but critics note that in practice his method could be used by anyone with no reference to God.',
        'C. S. Lewis, in The Four Loves (1960, chapter 6), distinguished affection, friendship, eros and charity (agape). For Lewis, charity is a gift from God, not merely a human feeling; this suggests a richer, more theological agape than Fletcher’s practical calculation.',
        'Does rejecting absolute rules make moral decisions individualistic and subjective? Fletcher would reply that agape is an objective standard, and that rules remain as illuminators. Critics answer that each individual still decides what love requires, with no check on bias.',
      ],
    },
  ],
  'kantian-ethics': [
    {
      heading: 'Kant applied: O’Neill on famine',
      body: [
        'Onora O’Neill, in “Kantian Approaches to Some Famine Problems”, applies the humanity formula to world hunger. To treat people as ends, we must not deceive or coerce them, and must support the conditions that let them act as rational agents. Policies that leave people so poor that they cannot refuse exploitative terms treat them merely as means.',
        'O’Neill’s work answers the charge that Kant is too abstract: it shows how the categorical imperative can guide real policy.',
        'Is Kant too reliant on reason? The specification asks whether Kant unduly rejects sympathy, empathy and love. Defenders reply that Kant valued good feelings but held that only duty is reliable, since feelings vary and can mislead.',
      ],
    },
  ],
  utilitarianism: [
    {
      heading: 'Singer and preference utilitarianism',
      body: [
        'Peter Singer, in Practical Ethics (1979, revised 1993), defends preference utilitarianism: the right action is the one that best satisfies the preferences of all those affected, not simply the one that maximises pleasure.',
        'Preference utilitarianism avoids some problems of hedonism, such as the “experience machine” objection (that we would not choose a life of artificial pleasure). It also applies to all beings with interests, which is why Singer extends moral concern to animals, criticising “speciesism”.',
        'Critics argue that preferences can be uninformed or harmful, and that weighing preferences is no easier than weighing pleasures.',
      ],
    },
  ],
  euthanasia: [
    {
      heading: 'Further scholars from the specification',
      body: [
        'The Declaration on Euthanasia (1980), from the Catholic Congregation for the Doctrine of the Faith, teaches that nothing can authorise the killing of an innocent human being, but that one may refuse “disproportionate” treatment, and that pain relief which may shorten life is allowed (double effect).',
        'Jonathan Glover, in Causing Death and Saving Life (1977), argues that what matters is not life as such but a “worthwhile life”, and that respect for a person’s autonomy is a strong reason to allow voluntary euthanasia.',
        'Peter Singer, in Rethinking Life and Death (1994), argues that the traditional sanctity of life ethic has collapsed in practice, since medicine already makes quality-of-life decisions, and should be replaced by an ethic focused on quality of life and personhood.',
      ],
    },
  ],
  'business-ethics': [
    {
      heading: 'Capitalism, consumerism and window-dressing',
      body: [
        'Can human beings flourish under capitalism and consumerism? Supporters argue that markets create wealth, choice and opportunity. Critics, including many religious thinkers, argue that consumerism defines people by what they buy, encourages greed, and treats workers as costs; Marx’s idea of alienation is often used here.',
        'Is CSR “hypocritical window-dressing”? The specification uses this phrase for the view that CSR is a public-relations cover for profit-seeking. Evidence for: some firms advertise responsibility while acting otherwise. Evidence against: indices such as FTSE4Good set measurable standards for inclusion, and some firms accept real costs.',
        'Crane and Matten’s Business Ethics (2003) is a standard text that discusses stakeholders, CSR and globalisation.',
      ],
    },
  ],
  'meta-ethics': [
    {
      heading: 'Mackie and error theory',
      body: [
        'J. L. Mackie, in Ethics: Inventing Right and Wrong (1977), argued that there are no objective moral values. Moral language does try to state objective facts (so Mackie is a cognitivist about meaning), but all such statements are false, because there is nothing for them to describe. This is error theory.',
        'Mackie gave two arguments. The argument from relativity: moral codes vary widely between societies, which is better explained by different ways of life than by different perceptions of objective values. The argument from queerness: objective values would be strange entities, unlike anything else, and known by a strange faculty.',
        'Is the meaning of “good” the defining question of ethics? Moore thought so. Others argue that what matters is how we should live, and that meta-ethics leaves normative ethics largely untouched.',
      ],
    },
  ],
  'sexual-ethics': [
    {
      heading: 'Church of England: Issues in Human Sexuality',
      body: [
        'Issues in Human Sexuality (1991), from the Church of England House of Bishops, held that heterosexual marriage is the ideal, and that clergy should not be in sexually active same-sex relationships, while accepting that lay Christians in faithful same-sex relationships could be welcomed in good conscience.',
        'It is a good example of how church teaching has changed over time: from this position, through decades of debate, to the 2023 Prayers of Love and Faith.',
        'Mill’s On Liberty (1859), chapter 1, sets out the harm principle: “the only purpose for which power can be rightfully exercised over any member of a civilised community, against his will, is to prevent harm to others.”',
      ],
    },
  ],

  /* ------------------------------ Christianity ------------------------------ */
  'augustine-human-nature': [
    {
      heading: 'Effects on society, and the specification’s debates',
      body: [
        'The specification stresses that, for Augustine, original sin causes human selfishness and a loss of true free will, and lack of stability and corruption in all human societies. Only God’s grace can overcome sin and lead to the summum bonum, the highest good, which is union with God.',
        'Is Augustine’s teaching on a historical Fall wrong? Most modern scholars read Genesis 3 as a myth expressing truths about human nature, not history; the Catechism of the Catholic Church (paragraphs 385–409) keeps original sin while calling the account “figurative language” describing a real event at the beginning of human history.',
        'Is there a distinctive human nature at all? Augustine thinks so. Some modern thinkers, such as existentialists, argue that humans create their own nature through their choices.',
      ],
    },
  ],
  'death-afterlife': [
    {
      heading: 'Three interpretations of heaven, hell and purgatory',
      body: [
        'The specification asks you to compare three interpretations. First, they are actual places where a person goes after death and experiences physical and emotional happiness, punishment or purification. Second, they are not places but spiritual states the person experiences after death, as part of a spiritual journey. Third, they are symbols of a person’s spiritual and moral life on Earth, not places or states after death at all: “heaven” and “hell” describe how we live now.',
        'The third, symbolic view is associated with liberal theologians who stress the present meaning of eternal life (John 17:3 calls eternal life knowing God). Critics argue it abandons the clear Christian hope in resurrection.',
        'Revelation 21:1–4 describes “a new heaven and a new earth”, where God “will wipe every tear from their eyes”: support for the view that heaven is the transformation and perfection of the whole of creation, not an escape from it. Revelation 20 describes the final judgement.',
        'John Hick, in Death and Eternal Life (1976), suggested that growth towards God continues after death, possibly through further lives in other worlds, which supports universalism and a non-literal purgatory.',
        'Is purgatory a state everyone goes through? Catholic teaching says only those who die in God’s grace but imperfectly purified; some modern theologians suggest every person needs purification before seeing God.',
      ],
    },
  ],
  'knowledge-of-god': [
    {
      heading: 'Set passages and the specification’s debates',
      body: [
        'The specification describes the innate sense of the divine in three ways: human openness to beauty and goodness as aspects of God; human intellectual ability to reflect on and recognise God’s existence; and the inbuilt desire to know God, because humans are made in God’s image.',
        'Romans 1:18–21 says that what may be known about God is plain, because God has shown it; people are without excuse, but “their thinking became futile and their foolish hearts were darkened”. This supports both natural knowledge and Calvin’s view that sin distorts it.',
        'Acts 17:16–34: in Athens, Paul sees an altar “to an unknown god” and tells the Athenians that the God they worship without knowing is the creator, in whom “we live and move and have our being”. This shows natural religion pointing towards God, but needing revelation to know him fully.',
        'Revealed knowledge comes, in the specification’s words, through faith, through grace as God’s gift of knowledge of himself by the Holy Spirit, and fully in the person of Jesus Christ, through the life of the Church and the Bible.',
        'Further debates: is natural knowledge of God the same as revealed knowledge? Is belief that God exists enough to put one’s trust in him? (Calvin: no; true knowledge of God includes trust and love, not just assent.)',
      ],
    },
  ],
  'person-of-jesus': [
    {
      heading: 'The set passages',
      body: [
        'Son of God: Mark 6:47–52, Jesus walks on the water to the disciples in a storm and says “Take courage! It is I. Don’t be afraid”; the disciples are amazed, “for they had not understood about the loaves; their hearts were hardened”. Power over nature recalls God’s power over the sea in the Old Testament.',
        'Son of God: John 9:1–41, Jesus heals a man born blind, saying “I am the light of the world”. The Pharisees investigate; the healed man is expelled from the synagogue; Jesus asks him “Do you believe in the Son of Man?” and he worships him. The story contrasts physical and spiritual sight.',
        'Teacher of wisdom: Matthew 5:17–48, part of the Sermon on the Mount. Jesus fulfils the law and intensifies it: not only murder but anger, not only adultery but lust; love your enemies. This is teaching on inner purity and moral motivation.',
        'Teacher of wisdom: Luke 15:11–32, the parable of the Prodigal Son: the father runs to welcome the returning son, showing repentance and forgiveness, while the resentful elder brother represents those who resent grace.',
        'Liberator: Mark 5:24–34, a woman who had bled for twelve years, ritually unclean and excluded, touches Jesus’ cloak and is healed; he calls her “Daughter” and restores her to the community, challenging religious purity rules.',
        'Liberator: Luke 10:25–37, the Good Samaritan, in which a despised Samaritan, not the priest or Levite, is the true neighbour: a challenge to religious authority and ethnic division.',
      ],
    },
    {
      heading: 'Further debates',
      body: [
        'Was Jesus more than a political liberator? Liberation theologians stress his political challenge; others argue his liberation was primarily spiritual (from sin), with social consequences.',
        'Was Jesus’ relationship with God very special or truly unique? A “very special” view sees Jesus as a uniquely inspired human (a view found in some liberal theology); a “unique” view holds that he is the incarnate Son, as the creeds affirm.',
        'Gerd Theissen’s The Shadow of the Galilean (1986) presents the historical Jesus through a fictional narrative, showing the political and religious tensions of first-century Palestine.',
      ],
    },
  ],
  'christian-moral-principles': [
    {
      heading: 'Set passages and debates',
      body: [
        'Exodus 20:1–17, the Ten Commandments: the central example of biblical moral law, often used by those who see the Bible as the only authority.',
        '1 Corinthians 13:1–7: “Love is patient, love is kind… It always protects, always trusts, always hopes, always perseveres.” Used to support love as the governing Christian principle.',
        'Are Christian ethics distinctive? Some argue they are distinctive in motive (love of God) and in some content (love of enemies, forgiveness); others argue that most Christian moral teaching overlaps with secular ethics.',
        'Is the principle of love sufficient to live a good life? Autonomous ethics says yes; critics say love needs guidance, wisdom and community.',
      ],
    },
  ],
  'christian-moral-action': [
    {
      heading: 'Set passages and debates',
      body: [
        'Romans 13:1–7: “Let everyone be subject to the governing authorities, for there is no authority except that which God has established.” Bonhoeffer accepted this but argued it assumes the state is acting as God’s servant for good.',
        'Luke 10:38–42, Martha and Mary: Martha is busy serving; Mary sits listening to Jesus, and Jesus says she “has chosen what is better”. Bonhoeffer’s community at Finkenwalde held together contemplation (prayer and scripture) and action.',
        'Is it possible always to know God’s will? Bonhoeffer held that God’s will must be discerned in each concrete situation through prayer, scripture and responsible action, without certainty; he accepted he might be wrong and bear guilt.',
        'The specification’s key ideas: obedience, leadership and doing God’s will; the justification of civil disobedience; the Church as community and source of spiritual discipline; ethics as action, including costly grace, sacrifice and suffering, and solidarity.',
      ],
    },
  ],
  'pluralism-theology': [
    {
      heading: 'Will all good people be saved?',
      body: [
        'The specification asks whether all good people will be saved. Exclusivists answer that salvation is by grace through faith in Christ, not by being good (Ephesians 2:8–9). Inclusivists answer that God’s grace may work through a good person’s conscience and sincerity, even without explicit faith. Pluralists answer that goodness itself is a sign of transformation towards the Real.',
        'Alister McGrath’s Christian Theology (chapter 17) and Gavin D’Costa’s Christianity and World Religions (chapter 5) are the suggested surveys of these positions.',
      ],
    },
  ],
  'pluralism-society': [
    {
      heading: 'The documents in more detail',
      body: [
        'Redemptoris Missio 55–57, the sections the specification names, describe inter-religious dialogue as “part of the Church’s evangelising mission”. Dialogue should be honest and respectful; it does not mean giving up one’s own beliefs; and other religions are a positive challenge to the Church. But dialogue does not replace proclamation.',
        'The Mystery of Salvation (1995), by the Church of England Doctrine Commission, chapter 7, holds that salvation is through Christ, but that God’s grace may be at work among people of other faiths, and that Christians should be open to learning from them.',
        'David Ford, in The Future of Christian Theology (2011), chapter 7, describes scriptural reasoning as a practice of reading together that builds “mutual hospitality”: participants host each other’s texts, engage with deep differences, and form friendships across them.',
        'How can studying each other’s scriptures help with conflicting truth claims? It lets people understand why others believe what they do, clarify where real disagreements lie, and disagree with respect, without pretending the differences do not exist.',
      ],
    },
  ],
  'gender-theology': [
    {
      heading: 'Further sources from the specification',
      body: [
        'Phyllis Trible’s Texts of Terror (1984) reads Old Testament stories of violence against women, such as Hagar and the unnamed concubine of Judges 19, “in memoriam”, giving voice to the victims; it shows how feminist readings recover overlooked women in scripture.',
        'Luke 24:9–12: the women who found the empty tomb were the first to announce the resurrection, but the apostles thought their words “nonsense”. Acts 16:13–15: Lydia, a businesswoman, becomes the first recorded convert in Europe and hosts the church in her home. Both show women’s central roles in early Christianity.',
        'The specification also asks you to compare Ruether and Daly on sexism and patriarchy as they have developed in the mainstream Churches, and on whether Christianity can be changed or should be abandoned.',
      ],
    },
  ],
  secularism: [
    {
      heading: 'Further detail from the specification',
      body: [
        'The specification summarises Freud and Dawkins as holding that society would be happier without Christianity because it is infantile (Freud: a childish longing for a father), repressive (restricting desire and freedom) and causes conflict (Dawkins: religious division and violence).',
        'Is there evidence that Christianity is a major cause of personal and social problems? Critics cite religious conflict, abuse scandals and guilt. Defenders cite research linking religious practice with wellbeing and charitable giving, and the huge contribution of Christian institutions.',
        'Christopher Dawson’s essay “The Challenge of Secularism” (1956) argued that secularism leaves a spiritual vacuum, and that Christians should respond by renewing Christian culture, especially through education. David Ford (The Future of Christian Theology, chapters 3 and 6) argues that Christianity can contribute wisdom to public life in a plural society.',
        'Humanists UK (formerly the British Humanist Association) campaigns for a secular state, including an end to new faith schools and compulsory collective worship.',
      ],
    },
  ],
  'liberation-theology': [
    {
      heading: 'Structural sin in more detail',
      body: [
        'The specification describes liberation theology’s use of Marxist analysis to find the deeper or structural causes of social sin that result in poverty, violence and injustice, including capitalism and institutions such as schools, churches and the state.',
        'This includes the Church itself: liberation theologians criticised churches that sided with wealthy elites and taught the poor to accept their lot, which is close to Marx’s criticism of religion as an opium.',
        'In A Theology of Liberation, Gutiérrez describes liberation at three levels: political and economic liberation, human liberation throughout history, and liberation from sin into communion with God.',
      ],
    },
  ],
}
