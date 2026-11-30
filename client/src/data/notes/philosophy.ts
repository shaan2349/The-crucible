import type { Notes } from './types'

/** Revision notes: Philosophy of Religion (H573/01), Year 12 topics. */
export const PHILOSOPHY_NOTES: Record<string, Notes> = {
  'ancient-influences': {
    overview:
      'Plato and Aristotle shaped how later thinkers, including Christian ones, understood reality, knowledge and God. Plato thought true reality is an unchanging world of Forms, known by reason. Aristotle thought reality is the physical world, understood through the senses and by asking what causes things.',
    sections: [
      {
        heading: 'Plato’s Forms',
        points: [
          'The physical world is always changing and imperfect, so it cannot be the object of true knowledge.',
          'True reality is the world of the Forms: perfect, eternal, unchanging ideas such as Justice, Beauty and Circle. Physical things are imperfect copies of them.',
          'We know the Forms through reason, not the senses. Plato thought the soul knew them before birth, so learning is remembering (anamnesis).',
          'The Forms are in a hierarchy, with the Form of the Good at the top. Like the sun, it lights up the other Forms and makes them knowable.',
        ],
      },
      {
        heading: 'The analogy of the cave (Republic, Book VII)',
        points: [
          'Prisoners chained since birth see only shadows on a wall, cast by objects carried in front of a fire. They take the shadows for reality.',
          'One prisoner is freed. He is dazzled by the fire, dragged out of the cave, and finally sees real things and the sun.',
          'Shadows stand for the world of the senses and mere opinion; the outside world for the Forms; the sun for the Form of the Good; the freed prisoner for the philosopher.',
          'When he returns to free the others, they mock him and would kill him, a reference to the death of Socrates. Plato says the philosopher has a duty to return and rule.',
        ],
      },
      {
        heading: 'Aristotle’s four causes',
        points: [
          'Material cause: what a thing is made of (the bronze of a statue).',
          'Formal cause: its form or structure, what makes it the kind of thing it is (the shape of the statue).',
          'Efficient cause: what brought it into being (the sculptor).',
          'Final cause: its purpose or end, its telos (to honour a god). For Aristotle the final cause matters most: to understand something is to know what it is for.',
        ],
      },
      {
        heading: 'Aristotle’s Prime Mover',
        points: [
          'Everything in the world changes and moves, moving from potentiality to actuality. This cannot go back forever, so there must be a first, unmoved mover.',
          'The Prime Mover is pure actuality: eternal, perfect and unchanging. It thinks only about the most perfect thing, itself (“thought thinking itself”).',
          'It does not push the universe into motion. It moves things as a final cause, by attraction, as the object everything is drawn towards, as a lover is drawn to the beloved.',
          'It is not a creator and has no knowledge of, or care for, the world.',
        ],
      },
    ],
    terms: [
      ['Forms', 'Plato’s perfect, eternal, unchanging ideas, of which physical things are copies'],
      ['Anamnesis', 'Plato’s idea that learning is the soul remembering the Forms'],
      ['Rationalism', 'the view that knowledge comes mainly through reason (Plato)'],
      ['Empiricism', 'the view that knowledge comes mainly through the senses (Aristotle)'],
      ['Telos', 'a thing’s purpose or end'],
      ['Actuality / potentiality', 'what a thing is, and what it could become'],
    ],
    evaluation: {
      forLabel: 'Strengths',
      againstLabel: 'Criticisms',
      for: [
        'Plato explains how we grasp ideas like justice and perfect circles even though nothing in the world is perfectly just or circular; maths suggests unchanging truths known by reason.',
        'Aristotle grounds knowledge in observation, which is the basis of science, and his teleology seems to fit the purpose we see in nature.',
        'The Prime Mover avoids an infinite regress of movers, and both thinkers influenced Christian ideas of God (Augustine drew on Plato, Aquinas on Aristotle).',
      ],
      against: [
        'Aristotle’s “Third Man” argument: if a man is like the Form of Man, a further Form is needed to explain that likeness, and so on forever.',
        'There is no evidence for a world of Forms, and it is unclear whether there are Forms of trivial or bad things, like mud or injustice.',
        'Aristotle’s Prime Mover is impersonal and unaware of the world, so it is very different from the loving God of Christianity.',
        'Evolution suggests nature need not have built-in purposes, which challenges final causes.',
      ],
    },
    examTips: [
      'Comparing the Form of the Good and the Prime Mover: both are eternal, perfect, unchanging and the ultimate explanation of things, but the Form is an idea while the Prime Mover is the cause of motion, and neither is a personal creator.',
      'Reason against the senses: show how each thinker’s view of knowledge follows from his view of reality, then judge which gives the better account.',
      'Use the cave analogy as evidence, not a story to retell: say what each part represents and why it matters to the question.',
    ],
  },

  'soul-mind-body': {
    overview:
      'Is a person just a body, or is there a soul or mind distinct from it? Plato and Descartes were dualists. Aristotle saw the soul as the form of the body. Materialists say the mind is entirely physical.',
    sections: [
      {
        heading: 'Plato: the soul is the real self',
        points: [
          'The soul is immaterial and immortal; the body is a temporary prison for it.',
          'The soul has three parts: reason, spirit and appetite. In the Phaedrus, reason is a charioteer steering two horses, spirit and appetite.',
          'Plato argues for the soul’s immortality from recollection (we know the Forms, so the soul existed before birth) and from opposites (life comes from death as death from life).',
        ],
      },
      {
        heading: 'Aristotle: the soul is the form of the body',
        points: [
          'The soul (psyche) is what makes a living body alive and what it does, its organising principle.',
          'If an eye were a living creature, sight would be its soul. The soul and body are like the impression in wax and the wax: they cannot be separated.',
          'So the soul cannot survive death, although scholars debate whether Aristotle allowed the “active intellect” to be separate.',
        ],
      },
      {
        heading: 'Descartes: substance dualism',
        points: [
          'The mind is a thinking, non-extended substance; the body is an extended, non-thinking substance. They are completely different kinds of thing.',
          'He can doubt that he has a body, but not that he is thinking (“I think, therefore I am”), so the mind is distinct from the body.',
          'He can clearly conceive the mind existing without the body, and the body is divisible while the mind is not. He thought mind and body interact through the pineal gland.',
        ],
      },
      {
        heading: 'Materialism',
        points: [
          'The mind and consciousness can be fully explained by physical processes in the brain. There is no soul as a spiritual substance.',
          'Dawkins rejects “soul one” (a spiritual thing that survives death) but accepts “soul two”, a metaphor for a person’s intellect and personality.',
          'Ryle argued that dualism is a category mistake, “the ghost in the machine”: like a visitor who sees every college and then asks where the university is. Mental words describe how we behave.',
        ],
      },
    ],
    terms: [
      ['Substance dualism', 'mind and body are two different substances'],
      ['Materialism', 'everything, including the mind, is physical'],
      ['Category mistake', 'treating something as belonging to the wrong kind of category (Ryle)'],
      ['Psyche', 'Aristotle’s word for the soul, the form of a living thing'],
      ['Consciousness', 'awareness and subjective experience'],
    ],
    evaluation: {
      forLabel: 'For dualism',
      againstLabel: 'Against dualism',
      for: [
        'It explains consciousness and subjective experience, which seem very different from brain chemistry (Mary’s room).',
        'It fits belief in life after death, and near-death experiences are sometimes cited in support.',
        'Our sense of being a single, continuing self is hard to explain in purely physical terms.',
      ],
      against: [
        'The interaction problem: how can a non-physical mind move a physical body? Princess Elisabeth of Bohemia pressed Descartes on this.',
        'Ryle’s category mistake: the mind is not a thing alongside the body.',
        'Brain damage can change personality and memory (as with Phineas Gage), which suggests the mind depends on the brain.',
        'Materialism is simpler (Ockham’s razor) and fits neuroscience, though it struggles to explain why brain activity feels like anything at all.',
      ],
    },
    examTips: [
      'For “category error” questions, explain Ryle’s university example, then ask whether Descartes really thinks the mind is a “thing” in the same category as the body.',
      'For “metaphor or reality”, use Dawkins’ soul one and soul two, and Aristotle’s view, which is neither a separate soul nor mere metaphor.',
      'Always connect back to religious belief: what each view means for life after death.',
    ],
  },

  'arguments-observation': {
    overview:
      'These are a posteriori arguments: they reason from features of the world we observe to God. The teleological argument starts from the order and purpose in the world; the cosmological argument from the fact that the world exists and changes.',
    sections: [
      {
        heading: 'The teleological argument',
        points: [
          'Aquinas’ Fifth Way: things without intelligence act towards an end, which they could only do if directed by an intelligent being, as an arrow is aimed by an archer. This being we call God.',
          'Paley, design qua purpose: if you found a watch on a heath, its parts fitted together to tell the time would show it had a maker. The eye is even more complex, so it needs a designer.',
          'Paley, design qua regularity: the planets move in regular orbits under laws such as gravity, which also suggests a designer.',
        ],
      },
      {
        heading: 'The cosmological argument (Aquinas’ first three Ways)',
        points: [
          'First Way, motion: things are moved (changed) by something else. This cannot go back to infinity, so there is an unmoved mover.',
          'Second Way, cause: nothing causes itself, and there cannot be an infinite chain of causes, so there is an uncaused first cause.',
          'Third Way, contingency: things in the world are contingent (they might not have existed). If everything were contingent, at some time nothing would have existed, and nothing would exist now. So there must be a necessary being.',
        ],
      },
      {
        heading: 'Hume’s criticisms (Dialogues Concerning Natural Religion)',
        points: [
          'The analogy is weak: we have seen watches made, but never universes. The universe may be more like an animal or a vegetable, which grows by itself.',
          'Even if there is a designer, we cannot tell what it is like: there might be many gods, or a limited, imperfect or careless one.',
          'Order could arise by chance over infinite time (the Epicurean hypothesis).',
          'Against the cosmological argument: we only know cause and effect from experience within the universe, so we cannot apply it to the universe as a whole, and an infinite regress may not be impossible.',
        ],
      },
      {
        heading: 'The challenge of evolution',
        points: [
          'Darwin’s natural selection explains how living things come to fit their environments, without a designer.',
          'Dawkins calls natural selection “the blind watchmaker”: it builds complexity gradually, with no foresight.',
        ],
      },
    ],
    terms: [
      ['A posteriori', 'based on experience and observation'],
      ['Inductive', 'reasoning to a likely, not certain, conclusion'],
      ['Teleological', 'about purpose or design (from telos)'],
      ['Contingent', 'something that might not have existed'],
      ['Necessary being', 'a being that cannot not exist'],
      ['Infinite regress', 'a chain of causes going back forever'],
    ],
    evaluation: {
      for: [
        'Inductive reasoning from evidence is how science works, so these arguments are reasonable in form.',
        'The existence and order of the universe do seem to need explaining (Leibniz’s principle of sufficient reason); Swinburne argues God is the simplest explanation.',
        'Design qua regularity escapes evolution: natural selection itself depends on an ordered universe with fine-tuned laws (Tennant’s anthropic argument).',
      ],
      against: [
        'Hume: the analogy is weak, and the most the argument shows is some designer, not the God of Christianity.',
        'Evolution explains apparent purpose without a designer.',
        'Russell: the universe may simply be a “brute fact”, and arguing that the universe needs a cause because its parts do is the fallacy of composition.',
        'The cosmological argument jumps from a first cause or necessary being to the God of classical theism without justifying it.',
      ],
    },
    examTips: [
      'Separate design qua purpose from design qua regularity: evolution damages purpose far more than regularity.',
      'For “jumps to a transcendent creator”, explain what the argument actually proves and what it adds without proof.',
      'Judge Hume against Paley’s defence: Paley says we would infer a designer even if we had never seen a watch made.',
    ],
  },

  'arguments-reason': {
    overview:
      'The ontological argument is a priori and deductive: it reasons from the definition of God alone to the conclusion that God exists, without any evidence from the world.',
    sections: [
      {
        heading: 'Anselm’s argument (Proslogion 2 and 3)',
        points: [
          'God is “that than which nothing greater can be conceived”. Even the fool who says there is no God (Psalm 14:1) understands this idea, so God exists in the mind.',
          'Something that exists in reality is greater than something that exists only in the mind. So if God existed only in the mind, we could conceive of something greater, which is a contradiction. Therefore God exists in reality.',
          'Proslogion 3: a being that cannot be conceived not to exist is greater than one that can. So God exists necessarily.',
        ],
      },
      {
        heading: 'Gaunilo’s criticism',
        points: [
          'In On Behalf of the Fool, Gaunilo imagines a lost island, the most excellent island there could be. By Anselm’s reasoning, it would have to exist, which is absurd.',
          'This is a reductio ad absurdum: if the logic proves absurd things, it must be faulty.',
          'Anselm replied that the argument only works for God, the one being whose non-existence cannot be conceived. Plantinga adds that an island has no greatest possible form: you could always add more palm trees.',
        ],
      },
      {
        heading: 'Kant’s criticism',
        points: [
          'Existence is not a real predicate: saying something exists adds nothing to the concept of it. A hundred real coins contain no more coins than a hundred imagined ones.',
          'So existence cannot be part of what makes God “greatest”, and the argument fails.',
          'Also, if we reject both God and his existence together, there is no contradiction.',
        ],
      },
    ],
    terms: [
      ['A priori', 'known independently of experience'],
      ['Deductive', 'if the premises are true, the conclusion must be true'],
      ['Predicate', 'a property said of a subject (in “the ball is red”, red)'],
      ['Necessary existence', 'existence that cannot fail'],
      ['Reductio ad absurdum', 'showing an argument fails because it leads to an absurd conclusion'],
    ],
    evaluation: {
      for: [
        'As a deductive argument, if its premises are true its conclusion is certain, which no a posteriori argument can offer.',
        'Necessary existence may be a genuine perfection, and modern versions (Malcolm, Plantinga) avoid treating ordinary existence as a predicate.',
        'For believers, it can deepen understanding of what God is (“faith seeking understanding”), even if it convinces few atheists.',
      ],
      against: [
        'Kant: existence is not a predicate, so it cannot be part of the definition of a greatest being.',
        'Gaunilo: the same reasoning would prove absurd things.',
        'Aquinas: we cannot know God’s essence, so we cannot argue from it to his existence.',
        'Definitions can only tell us what something would be like if it existed, not that it does exist.',
      ],
    },
    examTips: [
      '“Existence as a predicate” is a favourite question: explain Kant’s coins carefully, then weigh whether necessary existence escapes his point.',
      'Separate “proving God exists” from “justifying belief”: an argument can fail as proof yet support faith.',
      'The a priori against a posteriori debate appears in both arguments topics: be ready to compare them.',
    ],
  },

  'religious-experience': {
    overview:
      'Religious experiences are experiences people believe are encounters with God or ultimate reality. The course asks what kinds there are, what William James concluded about them, and whether they give good reason to believe in God.',
    sections: [
      {
        heading: 'Types of experience',
        points: [
          'Mystical: a direct sense of union with, or encounter with, God, often in prayer (Teresa of Ávila).',
          'Conversion: a change of belief and life, sudden (Paul on the road to Damascus, Acts 9) or gradual.',
          'Corporate: shared by a group, such as Pentecost or the “Toronto Blessing”.',
        ],
      },
      {
        heading: 'William James (The Varieties of Religious Experience, 1902)',
        points: [
          'An empirical, pragmatic approach: he studied first-hand accounts and judged experiences by their fruits, their effects on people’s lives.',
          'Four marks of mystical experience: ineffable (cannot be put into words), noetic (gives knowledge), transient (does not last) and passive (happens to the person).',
          'He concluded that religious experience is the root of religion, and that it may point to a real “more” beyond us, but that it has authority only for those who have it.',
        ],
      },
      {
        heading: 'Otto and Teresa',
        points: [
          'Rudolf Otto (The Idea of the Holy): the heart of religion is the numinous, a feeling of mysterium tremendum et fascinans, a mystery that is terrifying yet fascinating and “wholly other”.',
          'Teresa of Ávila (The Interior Castle) described the soul’s journey through seven mansions towards union with God, and tested experiences by whether they made a person humbler and more loving.',
        ],
      },
      {
        heading: 'How experiences can be understood',
        points: [
          'As union with a greater power: they are what they seem.',
          'As a psychological effect: for example, Freud saw religion as an illusion born of wish fulfilment.',
          'As a physiological effect: the product of the brain, illness, fasting or drugs. Persinger’s “God helmet” claimed to trigger such feelings by stimulating the brain.',
        ],
      },
    ],
    terms: [
      ['Ineffable', 'impossible to describe in words'],
      ['Noetic', 'giving knowledge or insight'],
      ['Numinous', 'Otto’s word for the awe-inspiring sense of the holy'],
      ['Corporate experience', 'a religious experience shared by a group'],
      ['Principle of credulity', 'Swinburne: believe experiences are as they seem unless there is reason not to'],
    ],
    evaluation: {
      for: [
        'Swinburne’s principles of credulity and testimony: we normally trust our experiences and other people’s reports, so we should do so here unless there is good reason not to.',
        'Experiences are found across cultures and history, and often transform lives for the better (James’ fruits).',
        'Corporate experiences have several witnesses, which may make them harder to dismiss.',
      ],
      against: [
        'They are private and cannot be checked, and experiences in different religions conflict.',
        'Psychological and physiological explanations can account for them without God.',
        'Ineffability makes them hard to assess or communicate, and corporate experiences could be mass suggestion.',
      ],
    },
    examTips: [
      'Use James carefully: he does not claim experiences prove God, only that they are real for those who have them and valuable by their fruits.',
      'Spec debates: is testimony enough? are corporate experiences more reliable? do experiences justify belief? Plan a judgement on each.',
      'Distinguish describing an experience from evaluating whether it was genuinely of God.',
    ],
  },

  'problem-of-evil': {
    overview:
      'If God is all-powerful and all-good, why does evil exist? The problem can be put logically (God and evil are inconsistent) or evidentially (the amount of suffering makes God unlikely). Theodicies try to justify God.',
    sections: [
      {
        heading: 'The problem',
        points: [
          'Moral evil is caused by human choices; natural evil comes from nature, such as earthquakes and disease.',
          'The logical problem: Mackie’s inconsistent triad. God is omnipotent, God is wholly good, and evil exists; all three cannot be true. The idea goes back to Epicurus.',
          'The evidential problem: the sheer amount and intensity of suffering, such as Rowe’s example of a fawn dying slowly in a forest fire, makes God’s existence unlikely.',
        ],
      },
      {
        heading: 'Augustine’s theodicy',
        points: [
          'God created a perfect world. Evil is not a thing God made but a privation, an absence or lack of good (privatio boni).',
          'Evil came from the misuse of free will: first by angels, then by Adam and Eve at the Fall. Natural evil followed as creation fell into disorder.',
          'All humans were “seminally present” in Adam, so all inherit original sin and deserve punishment. God is just to punish and merciful to save some by grace.',
        ],
      },
      {
        heading: 'Hick’s soul-making theodicy',
        points: [
          'Following Irenaeus, humans are made in the image of God but must grow into his likeness.',
          'The world is a “vale of soul-making”: real choices, struggle and suffering make it possible to develop courage, compassion and freely chosen goodness.',
          'God keeps an epistemic distance, staying hidden, so that faith and goodness are free. In the end, Hick believed, all will be saved, which justifies the suffering along the way.',
        ],
      },
    ],
    terms: [
      ['Theodicy', 'a justification of God in the face of evil'],
      ['Privation', 'an absence or lack of something that should be there'],
      ['Moral evil / natural evil', 'evil caused by people / evil caused by nature'],
      ['Epistemic distance', 'God hiding himself so humans can freely respond'],
      ['Inconsistent triad', 'Mackie’s three claims that cannot all be true'],
    ],
    evaluation: {
      forLabel: 'For the theodicies',
      againstLabel: 'Against the theodicies',
      for: [
        'Augustine keeps God good: God did not create evil, and humans are responsible for it through free will.',
        'Hick fits evolution and science, and gives suffering a purpose.',
        'Both value free will, which seems to require the real possibility of wrongdoing.',
      ],
      against: [
        'Schleiermacher: a perfectly created world going wrong is a contradiction; evolution also undermines a historical Fall and a perfect origin.',
        'Inheriting guilt from Adam seems unjust, and hell does not fit a loving God.',
        'The scale of suffering is too great for soul-making: D. Z. Phillips said love is never expressed through the gas ovens of Auschwitz. Suffering often destroys rather than builds people, and animals and children gain nothing from it.',
        'Universal salvation may seem unjust and remove the reason to be good.',
      ],
    },
    examTips: [
      'The spec asks whether Augustine’s account “spares God from blame”: judge this directly, separately for moral and natural evil.',
      'Weigh the logical against the evidential problem: free will may answer the logical problem but not the evidential one.',
      'Compare the theodicies point by point (origin of evil, role of free will, purpose of suffering) rather than describing each in turn.',
    ],
  },
}
