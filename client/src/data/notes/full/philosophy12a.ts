import type { Notes } from '../types'

/** Full notes: Ancient philosophical influences; Soul, mind and body. */
export const PHILOSOPHY12A: Record<string, Notes> = {
  'ancient-influences': {
    overview:
      'Two Greek philosophers shaped the way Western religion thinks about God, reality and knowledge. Plato (c. 427–347 BCE) argued that true reality is a world of perfect, unchanging Forms known by reason; Aristotle (384–322 BCE), his student, argued that reality is the world we observe, explained by four causes and ultimately by an unmoved Prime Mover. The exam asks you to explain both, compare them, and judge which offers the better account of reality and of God.',
    sections: [
      {
        heading: 'Plato: the world of Forms',
        body: [
          'Plato was a rationalist: he believed the most important knowledge comes through reason, not the senses. The world we experience is always changing: people age, beautiful things fade, and two people can perceive the same thing differently. Plato concluded that something always changing cannot be the object of true knowledge. Knowledge must be of something permanent.',
          'He therefore argued for a second realm, the world of Forms (sometimes called Ideas). A Form is the perfect, eternal, unchanging essence of a thing or quality. Every beautiful thing we see is beautiful only because it “participates in” or imperfectly copies the Form of Beauty; every just act is just because it reflects the Form of Justice. The physical world is a world of appearances, shadows of the real.',
          'Plato’s evidence was partly our grasp of perfect concepts. We have never seen a perfect circle or perfect equality, yet we recognise that drawn circles fall short of them. In the Phaedo, he argues that this knowledge must have been acquired before birth, when the soul knew the Forms directly; learning is really recollection (anamnesis).',
          'The Forms are arranged in a hierarchy. At the top is the Form of the Good, which gives all the other Forms their reality and makes them knowable, as the sun gives light and life to the visible world. Knowing the Good is the goal of philosophy, and only philosophers who know it are fit to rule (the Republic).',
        ],
        evaluate: [
          'Strength: the theory explains how we can have shared, universal concepts (justice, equality) that are never perfectly instanced in experience, and why mathematics seems to give certain knowledge.',
          'Weakness: there is no evidence for a separate world of Forms; the theory multiplies entities beyond need. It also struggles to say whether there are Forms of trivial or negative things, such as mud or injustice.',
          'Aristotle’s “third man” style objection: if a man and the Form of Man share something in common, we would need a further Form to explain what they share, and so on without end.',
        ],
      },
      {
        heading: 'The analogy of the cave',
        body: [
          'In Republic Book VII, Plato illustrates his theory with an allegory. Prisoners are chained in a cave from birth, facing the back wall. Behind them is a fire, and between the fire and the prisoners people carry objects whose shadows are cast on the wall. The prisoners take the shadows for reality and even compete to predict which shadow will appear next.',
          'One prisoner is freed. He turns and sees the fire and objects, and is confused and pained by the light. He is dragged up a steep path out of the cave, where he is at first dazzled. Gradually he sees shadows and reflections, then real things, then the stars and the moon, and finally the sun itself, which he realises is the cause of the seasons and of all that is seen.',
          'He returns to free the others. Back in the dark his eyes fail him, the prisoners mock him, and they say they would kill anyone who tried to lead them out. Many read this as a reference to the execution of Plato’s teacher Socrates.',
          'The meaning: the cave is the world of the senses; the shadows are appearances; the prisoners are ordinary people who take appearances for reality; the journey upward is education in philosophy; the world outside is the world of Forms; the sun is the Form of the Good. The return shows the philosopher’s duty to help others, and the resistance he will face.',
        ],
        evaluate: [
          'The analogy is a powerful picture of education as transformation, not just the transfer of information.',
          'But it is an allegory, not an argument: it illustrates the theory of Forms without proving it.',
          'It can seem elitist: only a few philosophers reach the truth, and others are prisoners. Some find this dangerous when applied to politics.',
        ],
      },
      {
        heading: 'Aristotle: the four causes',
        body: [
          'Aristotle was an empiricist: knowledge begins with the senses and observation of the world. He rejected a separate world of Forms. For Aristotle, the form of a thing (its structure and characteristics) exists in the thing itself, not in another realm.',
          'To understand anything fully, Aristotle said, we must know four causes (aitia, better translated as “explanations”). The material cause is what a thing is made of: the marble of a statue. The formal cause is its shape, structure or defining characteristics: the design that makes it a statue of a particular person. The efficient cause is what brings it into being: the sculptor. The final cause is its purpose or end (telos): what the statue is for, such as honouring a god.',
          'For Aristotle, the final cause is the most important, because it explains why a thing is the way it is. Everything in nature has a telos: an acorn’s is to become an oak, an eye’s is to see. This teleological view of nature deeply influenced later thinkers, especially Aquinas’ natural law and his Fifth Way.',
          'Change, for Aristotle, is the movement from potentiality to actuality: an acorn is potentially an oak and becomes actually an oak. Nothing can move itself from potentiality to actuality; it needs something already actual to cause it.',
        ],
        evaluate: [
          'Strength: the four causes are grounded in observation and give a rich, testable way of explaining the world, close to how science still asks questions.',
          'Weakness: modern science generally rejects final causes in nature. Evolution explains apparent purpose without any real telos (Darwin), and physics explains events by efficient causes alone.',
          'A defender might say that final causes remain useful in describing living things and human actions, even if not in physics.',
        ],
      },
      {
        heading: 'Aristotle: the Prime Mover',
        body: [
          'Aristotle observed that the universe is full of motion and change. Since every change needs a cause, and an infinite series of causes would never explain why there is motion at all, there must be a first cause of motion that is not itself moved: the Prime Mover (Metaphysics, Book XII).',
          'The Prime Mover must be pure actuality, with no potentiality, because anything with potential could change and would need a cause. It is therefore eternal, unchanging, immaterial and perfect. It does not depend on anything.',
          'Crucially, the Prime Mover does not cause motion by acting, pushing or creating. That would involve change in itself. It causes motion as a final cause, by attraction: everything is drawn towards its perfection, as a lover is drawn to the beloved. The heavenly spheres move in imitation of its perfection.',
          'What does the Prime Mover do? Aristotle says it thinks, because thinking is the highest activity. But it can only think about what is perfect, and thinking about anything changeable would change it. So it thinks only about itself: “thought thinking about thought”. It does not know the universe exists.',
        ],
        quotes: [['It is of itself that the divine thought thinks, and its thinking is a thinking on thinking.', 'Aristotle, Metaphysics XII (paraphrased translation)']],
        evaluate: [
          'Strength: it gives a logical reason why there is motion at all, avoiding infinite regress, and influenced Aquinas’ First Way.',
          'Weakness: an unmoved mover that knows nothing of the world is very different from the personal, loving, creating God of Christianity.',
          'It is not clear why the chain of causes must stop, or why the stopping point must be one being rather than several (Aquinas later added that God is the efficient, creating cause).',
        ],
      },
      {
        heading: 'Comparing Plato and Aristotle',
        body: [
          'On knowledge, Plato trusts reason and distrusts the senses; Aristotle starts from the senses and builds understanding by observation and reasoning about what is observed.',
          'On reality, Plato places true reality in the eternal Forms; Aristotle places it in particular things in this world, each a combination of form and matter.',
          'On the ultimate principle, Plato’s Form of the Good and Aristotle’s Prime Mover have much in common: both are eternal, perfect, unchanging and the ultimate source of order. But the Good is a principle of reality and knowledge, while the Prime Mover is the final cause of motion. Neither is a personal God who creates, loves or acts in history.',
          'Both influenced Christianity. Augustine drew on Platonism, treating the Forms as ideas in the mind of God. Aquinas built his theology on Aristotle, while adding that God is also the efficient cause who creates the universe from nothing.',
        ],
        evaluate: [
          'A judgement might be that Aristotle is more convincing about the natural world, because his account can be tested, while Plato is more convincing about knowledge of abstract concepts, which experience alone struggles to explain.',
          'Another is that neither the Good nor the Prime Mover can serve as the Christian God without major change, which is why Christian thinkers adapted rather than adopted them.',
        ],
      },
    ],
    terms: [
      ['Rationalism', 'the view that knowledge comes mainly through reason (Plato)'],
      ['Empiricism', 'the view that knowledge comes through the senses (Aristotle)'],
      ['Form', 'for Plato, the perfect, eternal essence of a thing or quality'],
      ['Form of the Good', 'the highest Form, source of the reality and knowability of the others'],
      ['Anamnesis', 'recollection: Plato’s view that learning is remembering what the soul knew before birth'],
      ['Material, formal, efficient, final cause', 'what a thing is made of, its form, what makes it, and its purpose'],
      ['Telos', 'purpose or end'],
      ['Potentiality and actuality', 'what a thing could become, and what it is'],
      ['Prime Mover', 'Aristotle’s unmoved, eternal first cause of motion, pure actuality'],
    ],
    evaluation: {
      forLabel: 'Aristotle is more convincing',
      againstLabel: 'Plato is more convincing',
      for: [
        'His account starts from evidence everyone can observe and check.',
        'The four causes explain change, which the Forms do not.',
        'There is no need to posit a second, invisible world.',
      ],
      against: [
        'Our knowledge of perfect concepts (justice, equality, mathematics) goes beyond anything experience provides.',
        'The senses can deceive; reason gives more certain knowledge.',
        'Final causes, central to Aristotle, are rejected by modern science.',
      ],
    },
    examTips: [
      'Specification debates: Plato’s Form of the Good compared with Aristotle’s Prime Mover; Plato’s reliance on reason against Aristotle’s use of the senses.',
      'Do not retell the cave at length: explain what each element means, then evaluate.',
      'Remember the Prime Mover is a final cause, moving things by attraction, not an efficient cause.',
    ],
  },

  'soul-mind-body': {
    overview:
      'Are humans just physical bodies, or do we also have a non-physical soul or mind? The course compares Plato’s and Aristotle’s views of the soul, Descartes’ substance dualism, and materialist views (including Gilbert Ryle’s criticism of dualism and Richard Dawkins’ two senses of “soul”). Essays usually ask whether dualism or materialism is more convincing, or whether consciousness can be explained physically.',
    sections: [
      {
        heading: 'Plato: the soul as distinct and immortal',
        body: [
          'Plato was a dualist: the soul (psyche) is a separate, non-physical thing from the body, and is immortal. The body belongs to the changing world of the senses; the soul belongs with the eternal Forms. In the Phaedo, the soul is described as imprisoned in the body, and philosophy as a preparation for death, when the soul is freed.',
          'Plato offered several arguments. The argument from recollection: we know perfect concepts, such as perfect equality, that we never experienced, so the soul must have known them before birth. The argument from opposites: things come from their opposites (sleeping from waking), so life comes from death, and souls must exist before and after life.',
          'In the Republic, Plato describes the soul as having three parts. Reason seeks truth and should rule; spirit (thumos) is the source of courage and anger; appetite is desire for food, drink and pleasure. In the Phaedrus, he pictures this as a charioteer (reason) steering two horses, one noble (spirit) and one unruly (appetite). A just person is one in whom reason rules the other parts.',
        ],
        evaluate: [
          'Strength: the tripartite soul captures real inner conflict, such as knowing what is right but being pulled by desire.',
          'Weakness: the arguments for immortality are weak; the argument from opposites, for example, does not show that life must follow death.',
          'Modern psychology and neuroscience can explain reasoning, emotion and desire as functions of the brain, without a separate soul.',
        ],
      },
      {
        heading: 'Aristotle: the soul as the form of the body',
        body: [
          'Aristotle rejected Plato’s dualism. In De Anima (On the Soul), he argues that the soul is the form of a living body: not a separate thing, but what makes the body alive and the kind of living thing it is. Soul and body are related as the shape of a wax seal is to the wax.',
          'He illustrates this with an eye: if the eye were an animal, sight would be its soul. The soul is the body’s capacities in action. There are levels of soul: plants have a nutritive soul (growth and reproduction), animals also a sensitive soul (perception and movement), and humans also a rational soul (thought).',
          'It follows that the soul cannot exist without the body, just as sight cannot exist without the eye. So, for Aristotle, the soul generally does not survive death. He does hint, unclearly, that the active intellect (reason) might be separable and eternal, but this is impersonal and is not personal survival.',
        ],
        evaluate: [
          'Strength: it fits our experience of the close unity of mind and body, and fits scientific views that mental life depends on the body.',
          'Weakness: it seems to leave no room for life after death, a problem for religious believers (though Aquinas adapted it).',
          'It is unclear whether it is really dualist or materialist, and the hint about reason surviving is obscure.',
        ],
      },
      {
        heading: 'Descartes: substance dualism',
        body: [
          'René Descartes (1596–1650) argued that the mind and the body are two different substances. The mind is res cogitans, a thinking thing, non-physical and not located in space. The body is res extensa, an extended thing, physical and existing in space.',
          'His argument from doubt: in the Meditations, Descartes doubts everything he can. He can doubt that his body exists (he might be dreaming or deceived), but he cannot doubt that he exists as a thinking thing, since doubting is itself thinking: “I think, therefore I am”. Since he can doubt the body but not the mind, they cannot be the same thing.',
          'His argument from divisibility (Meditation VI): the body can be divided into parts, but the mind cannot be divided; I cannot have half a thought or half a self. Since one is divisible and the other is not, they are different substances.',
          'Descartes believed mind and body interact, and suggested this happens at the pineal gland in the brain. This leads to the interaction problem: how can something non-physical, with no location or mass, cause physical changes in the body?',
        ],
        quotes: [['I think, therefore I am.', 'Descartes, Discourse on the Method (1637)']],
        evaluate: [
          'Strength: it explains the distinctive nature of consciousness and thought, and allows for life after death.',
          'Weakness: the argument from doubt confuses what I can conceive with what is true. I might be able to doubt that water is H₂O, but it still is (the “masked man” fallacy).',
          'The interaction problem remains unsolved; physics treats the physical world as causally closed.',
        ],
      },
      {
        heading: 'Materialism and Ryle',
        body: [
          'Materialism (physicalism) holds that only physical things exist, so the mind is either identical with the brain or a product of its activity. Evidence includes the effects of brain damage, drugs and illness on thinking and personality.',
          'Gilbert Ryle, in The Concept of Mind (1949), mocked Descartes’ view as “the dogma of the ghost in the machine”. He argued that dualism rests on a category error: treating the mind as if it belonged to the same category as physical things, but as a hidden, non-physical one.',
          'His example: a visitor to Oxford is shown the colleges, libraries and laboratories and then asks, “But where is the university?” The university is not another building; it is the way all of these are organised. Similarly, the mind is not an extra thing inside the body. Mental words describe how people behave and are disposed to behave. To say someone is intelligent is to say how they act, not that they have a hidden intelligent ghost.',
          'Ryle is often described as a logical or analytical behaviourist, though he did not like the label.',
        ],
        evaluate: [
          'Strength: Ryle exposes a real weakness in how dualists talk, and avoids the interaction problem altogether.',
          'Weakness: behaviourism struggles with private inner experience. Someone can be in pain and not show it, or pretend pain they do not feel. The experience seems more than behaviour.',
          'The analogy may assume what it needs to prove: whether the mind is just “organisation” is exactly the question.',
        ],
      },
      {
        heading: 'Dawkins: soul one and soul two',
        body: [
          'Richard Dawkins, a materialist and evolutionary biologist, distinguishes two senses of “soul”. Soul one is the traditional idea of an immaterial, immortal part of a person that survives death. Dawkins rejects it entirely: there is no evidence for it, and humans are the product of genes and evolution.',
          'Soul two is a metaphorical sense: intellectual or spiritual power, depth of feeling and understanding, as when we say someone has a great soul. Dawkins accepts this, as a description of capacities produced by the brain.',
          'This connects with Aristotle and Ryle: “soul” can be a useful word for what a living human does, without referring to a separate thing.',
        ],
        evaluate: [
          'Strength: it allows us to keep meaningful language about the soul without unsupported metaphysics.',
          'Weakness: critics say science cannot rule out the non-physical simply because it cannot measure it, and that the hard problem of consciousness remains.',
        ],
      },
      {
        heading: 'Consciousness: the hard problem',
        body: [
          'Consciousness is subjective experience: what it is like to taste coffee or feel pain. Even if science maps every brain process involved, it seems possible to ask why those processes are accompanied by experience at all. This is often called the hard problem of consciousness (David Chalmers).',
          'Dualists see this as strong evidence for a non-physical mind. Materialists reply that consciousness is what certain brain processes are, or that science will explain it in time, just as life was once thought to need a special “vital force” but was later explained chemically.',
        ],
        evaluate: [
          'This is the most effective ground for dualists, because it is the one area where materialism has no complete answer.',
          'But a gap in current scientific explanation does not prove that the gap will never be closed; arguing from it risks a “dualism of the gaps”.',
        ],
      },
    ],
    terms: [
      ['Substance dualism', 'mind and body are two different kinds of substance'],
      ['Materialism', 'only physical things exist; the mind depends on the brain'],
      ['Res cogitans / res extensa', 'Descartes: thinking substance / extended substance'],
      ['Tripartite soul', 'Plato: reason, spirit and appetite'],
      ['Category error', 'Ryle: putting something in the wrong logical category'],
      ['Ghost in the machine', 'Ryle’s mocking name for Cartesian dualism'],
      ['Soul one / soul two', 'Dawkins: an immortal immaterial soul / intellectual and spiritual capacities'],
      ['Interaction problem', 'how a non-physical mind could affect a physical body'],
      ['Hard problem of consciousness', 'why physical processes give rise to subjective experience'],
    ],
    evaluation: {
      forLabel: 'For dualism',
      againstLabel: 'For materialism',
      for: [
        'Consciousness and subjective experience are hard to explain physically.',
        'Descartes’ arguments from doubt and divisibility suggest the mind differs from the body.',
        'It allows for life after death, central to many religions.',
      ],
      against: [
        'Brain damage, drugs and illness change thought and personality, showing the mind depends on the brain.',
        'The interaction problem has no good dualist answer.',
        'Ryle: talk of a separate mind is a category error.',
      ],
    },
    examTips: [
      'Specification debates: whether consciousness can be explained by mental and physical substances; whether the mind is distinct from the body; whether the soul is best understood metaphorically or as real.',
      'Compare thinkers directly (Aristotle and Ryle both treat the soul as what the body does).',
      'Do not say Aristotle believed in an immortal personal soul.',
    ],
  },
}
