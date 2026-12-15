import type { Guide } from './types'

/** Soul, mind and body. */
export const SOUL_MIND_BODY: Guide = {
  nutshell: [
    'Plato was a dualist: the soul is the real, immaterial, immortal self, temporarily trapped in the body.',
    'Aristotle said the soul is the form of the body: what makes it alive and the kind of thing it is. It cannot be separated from the body, any more than sight from the eye.',
    'Descartes’ substance dualism: the mind (a thinking, non-extended thing) and the body (an extended, non-thinking thing) are two different substances that interact.',
    'Materialism says the mind can be fully explained by physical processes in the brain, and rejects the soul as a spiritual substance.',
    'Ryle called dualism “the ghost in the machine” and argued it is a category error. Dawkins keeps “soul” only as a metaphor for human intellectual and emotional depth.',
    'The exam debates: materialism against dualism, whether “soul” is a metaphor or a reality, and whether the mind-body question is itself a category error.',
  ],
  checklist: [
    'Plato’s view of the soul as the essential, immaterial part of a human, temporarily united with the body',
    'Aristotle’s view of the soul as the form of the body, which cannot be separated from it',
    'Substance dualism: mind and body as distinct substances',
    'Descartes’ material and spiritual substances as a solution to the mind-body problem',
    'Materialism: mind and consciousness fully explained by physical interactions',
    'The rejection of the soul as a spiritual substance',
  ],
  sections: [
    {
      heading: '1. The key words',
      blocks: [
        {
          table: {
            head: ['Term', 'Meaning'],
            rows: [
              ['Soul', 'In religion and Plato, the immaterial, often immortal, self. In Aristotle, the principle of life of a body.'],
              ['Mind', 'The part of us that thinks, feels and is conscious.'],
              ['Dualism', 'There are two kinds of thing: physical and non-physical (mind or soul).'],
              ['Monism / materialism', 'There is only one kind of thing: the physical. The mind is the brain, or what it does.'],
              ['Consciousness', 'Subjective experience: what it is like to be you, to see red or feel pain.'],
            ],
          },
        },
        { tip: 'Define “soul” and “mind” at the start of an essay, and say which sense each thinker uses. Plato’s soul and Aristotle’s soul are very different things.' },
      ],
    },
    {
      heading: '2. Plato: the soul as the real self',
      blocks: [
        { p: 'Plato (c. 427–347 BCE) was a dualist. The soul (psyche) is immaterial and immortal; the body is physical and perishes. The soul belongs with the eternal Forms, the body with the changing world of the senses.' },
        { p: 'The soul is the essential you. It is only temporarily united with the body, which Plato in the Phaedo calls something like a prison. Philosophy is a “preparation for death”, when the soul is freed to know the Forms.' },
        { p: 'Why believe the soul is immortal?' },
        {
          list: [
            'The argument from recollection: we know perfect ideas, such as perfect equality, that we have never seen. So the soul must have known the Forms before birth.',
            'The argument from opposites: everything comes from its opposite (waking from sleeping), so life comes from death, and the soul must exist before and after life.',
            'The argument from affinity: the soul is like the Forms (invisible, unchanging), and things like the Forms do not decay.',
          ],
        },
        { p: 'In the Republic the soul has three parts: reason (seeks truth and should rule), spirit (courage, honour, anger) and appetite (food, drink, pleasure). The Phaedrus pictures reason as a charioteer driving two horses, one noble (spirit) and one wild (appetite). A good person is one in whom reason is in charge.' },
        {
          strengths: [
            'The three parts capture real inner conflict: knowing what is right but wanting something else.',
            'Explains how we grasp concepts we never meet in experience.',
            'Fits the religious hope of life after death.',
          ],
          weaknesses: [
            'The arguments are weak: the argument from opposites does not show life must follow death.',
            'No evidence that we existed before birth; “recollection” can be explained by reason and learning.',
            'Neuroscience links reason, emotion and desire to the brain, not a separate soul.',
          ],
        },
      ],
    },
    {
      heading: '3. Aristotle: the soul as the form of the body',
      blocks: [
        { p: 'In De Anima (On the Soul), Aristotle rejects Plato’s dualism. The soul is the form of a living body: not a separate thing inside it, but what makes it alive and the kind of thing it is.' },
        { p: 'Two analogies:' },
        {
          list: [
            'The wax and the seal: asking whether soul and body are one is like asking whether the wax and the shape stamped on it are one. You cannot separate them.',
            'The eye: if the eye were a whole animal, sight would be its soul. The soul is what the body does when it is working properly.',
          ],
        },
        {
          table: {
            head: ['Level of soul', 'Found in', 'Abilities'],
            rows: [
              ['Nutritive (vegetative)', 'Plants, animals, humans', 'Growth, nourishment, reproduction'],
              ['Sensitive', 'Animals, humans', 'Perception, movement, desire'],
              ['Rational', 'Humans only', 'Thought and reason'],
            ],
          },
        },
        { p: 'So the soul cannot survive the body’s death, just as sight cannot survive the destruction of the eye. Aristotle does hint that the “active intellect” may be eternal, but if so it is impersonal: it is not you that survives.' },
        {
          strengths: [
            'Fits the close unity of mind and body we experience, and what science shows.',
            'Avoids the interaction problem: there are not two things that need to interact.',
            'Explains why “soul” language makes sense of all living things.',
          ],
          weaknesses: [
            'Leaves no room for personal life after death, a problem for religious believers (though Aquinas adapted it).',
            'It is unclear whether Aristotle is a materialist or a kind of dualist.',
            'The active intellect remark is obscure and hard to reconcile with the rest.',
          ],
        },
        {
          table: {
            head: ['', 'Plato', 'Aristotle'],
            rows: [
              ['What is the soul?', 'An immaterial substance, the true self', 'The form of the body'],
              ['Separable?', 'Yes, and it pre-exists the body', 'No'],
              ['After death?', 'Immortal', 'Perishes (except perhaps impersonal reason)'],
              ['Knowledge from', 'Reason and recollection', 'Experience'],
            ],
          },
        },
      ],
    },
    {
      heading: '4. Descartes: substance dualism',
      blocks: [
        { p: 'René Descartes (1596–1650) argued that there are two kinds of substance. The mind is res cogitans, a thinking thing, not in space. The body is res extensa, an extended thing, physical and in space. His proposal, in Principles of Philosophy I.60–65, is that this solves the mind-body problem: mind and body are really distinct substances.' },
        { quote: 'I think, therefore I am.', source: 'Descartes, Discourse on the Method (1637)' },
        {
          list: [
            'The argument from doubt: I can doubt my body exists (I might be dreaming or deceived by an evil demon), but I cannot doubt that I exist while I am thinking. What can be doubted and what cannot are not the same thing, so mind and body are different.',
            'The argument from divisibility (Meditation VI): the body can be divided into parts, but the mind cannot. There is no half a thought or half a self. Things with different properties cannot be identical.',
            'Clear and distinct perception: I can clearly conceive of my mind existing without my body, and God could make whatever I clearly conceive, so they can exist apart.',
          ],
        },
        { p: 'Descartes believed mind and body interact, and suggested the pineal gland in the brain as the meeting point. This creates the interaction problem.' },
        {
          strengths: [
            'Takes seriously how different thought and consciousness feel from physical things.',
            'Allows for personal survival after death.',
            'The certainty of “I think” is a strong starting point.',
          ],
          weaknesses: [
            'The interaction problem: how can something with no mass or location move the body? Princess Elisabeth of Bohemia pressed Descartes on this.',
            'The masked man fallacy: being able to doubt something about X does not show X is different. Someone may not know the masked man is their father, but he still is.',
            'Brain damage, drugs and illness change thinking and personality, which suggests the mind depends on the brain.',
          ],
        },
      ],
    },
    {
      heading: '5. Materialism, Ryle and Dawkins',
      blocks: [
        { p: 'Materialism (physicalism) holds that only physical things exist. Mind and consciousness can be fully explained by physical interactions in the brain. There is no soul as a spiritual substance.' },
        { p: 'Evidence: brain scans show thoughts and feelings matching brain activity; damage to particular areas removes particular abilities; anaesthetic switches consciousness off.' },
        { scholar: 'Gilbert Ryle (The Concept of Mind, 1949)', view: 'Called Descartes’ view “the dogma of the ghost in the machine”. Dualism makes a category error: it treats the mind as an extra thing, of the same kind as the body but invisible.' },
        { p: 'Ryle’s example: a visitor to Oxford is shown the colleges, libraries and laboratories and then asks, “But where is the University?” The university is not one more building; it is how they are organised. In the same way, the mind is not an extra thing; mental words describe how people behave and are disposed to behave. This view is often called logical behaviourism.' },
        { scholar: 'Richard Dawkins', view: 'Distinguishes “soul one” (an immaterial, immortal self, which he rejects as having no evidence) from “soul two” (intellectual and spiritual power, depth of feeling: a metaphor he accepts). Humans are the products of genes and evolution.' },
        { scholar: 'Susan Blackmore (Consciousness: An Introduction)', view: 'Argues that our sense of a unified, continuing self watching the world is a kind of illusion constructed by the brain. There is no inner observer; this challenges both the soul and Descartes’ “I”.' },
        {
          strengths: [
            'Simplest explanation (Ockham’s razor): one kind of thing, not two.',
            'Supported by neuroscience.',
            'No interaction problem.',
          ],
          weaknesses: [
            'The hard problem (David Chalmers): explaining brain processes does not explain why there is subjective experience at all.',
            'Behaviourism struggles with private experience: someone can be in pain and hide it.',
            'If thoughts are just brain chemistry, it is hard to see why we should trust them as reasoning (an argument used by C. S. Lewis).',
          ],
        },
        { tip: 'Ryle’s category error is a debate in its own right: argue whether asking “how does the mind relate to the body?” is a confused question, or a real one that Ryle dodges.' },
      ],
    },
  ],
  debates: [
    {
      question: 'Do materialist critiques defeat dualism?',
      for: [
        'Neuroscience ties every mental event to a brain event.',
        'Dualism cannot explain interaction, while materialism has no need to.',
        'Ockham’s razor favours one substance over two.',
      ],
      against: [
        'The hard problem: consciousness and qualia (what red looks like) are not explained by physical facts.',
        'Correlation is not identity: the brain may be the instrument the mind uses, like a radio receiving a signal.',
        'Near-death experiences and religious experience are claimed as evidence of a non-physical self.',
      ],
      judgement: 'Materialism wins on evidence and simplicity, but has not explained consciousness. A strong essay concludes that the hard problem keeps dualism alive, without proving it.',
    },
    {
      question: 'Is the soul better understood as a metaphor than a reality?',
      for: [
        'Dawkins’ soul two keeps everything meaningful in soul language without unsupported claims.',
        'Aristotle’s soul is already close to a description of what a body does.',
        'Blackmore: even the self may be a construction of the brain.',
      ],
      against: [
        'Christian belief in resurrection and judgement needs a real, continuing person.',
        'Metaphors must be metaphors of something: if nothing real is meant, the language is empty.',
        'Consciousness is real, and the soul may be the best name for the subject of it.',
      ],
      judgement: 'A reasonable judgement is that “soul” works best as a description of the whole living person (Aristotle and Dawkins), but that this leaves open whether consciousness itself is more than physical.',
    },
    {
      question: 'Is the mind-body distinction a category error?',
      for: [
        'Ryle’s university example shows how words for organisation get mistaken for things.',
        'Removes the interaction problem completely.',
      ],
      against: [
        'Behaviourism cannot account for private inner experience.',
        'Ryle assumes what he needs to prove: that the mind is just behaviour and dispositions.',
      ],
      judgement: 'Ryle shows that some dualist talk is confused, but the hard problem suggests there is a real question about consciousness that cannot be dismissed as a category error.',
    },
  ],
  essayPlan: {
    question: '“The soul is best understood as a metaphor.” Discuss.',
    thesis: 'The soul is best understood not as a separate substance but as a way of describing the whole living person; however, consciousness keeps open the question of whether it is more than metaphor.',
    paragraphs: [
      'Plato and Descartes: the soul as a real, separate substance. Their arguments (recollection, doubt, divisibility) and why they fail (masked man fallacy, interaction problem).',
      'Aristotle: the soul as the form of the body. Already close to a description rather than a thing, and fits the evidence.',
      'Dawkins’ soul one and soul two, with Ryle’s category error: soul language survives as metaphor.',
      'Counter: the hard problem of consciousness and religious belief in resurrection suggest there is a real subject, not just a metaphor.',
    ],
    conclusion: 'The soul as an immortal substance is poorly supported, so “soul” is best read as a metaphor for the depth of human life, though the unsolved problem of consciousness means it cannot be reduced to “mere” metaphor.',
  },
  terms: [
    ['Substance dualism', 'Mind and body are two distinct kinds of substance.'],
    ['Res cogitans', 'Descartes: the mind, a thinking, non-extended thing.'],
    ['Res extensa', 'Descartes: the body, an extended, non-thinking thing.'],
    ['Materialism', 'Only physical things exist; the mind is the brain or its activity.'],
    ['Category error', 'Ryle: putting something in the wrong logical category, as in looking for “the university” as another building.'],
    ['Ghost in the machine', 'Ryle’s mocking name for Descartes’ dualism.'],
    ['Soul one / soul two', 'Dawkins: a real immortal soul (rejected) and a metaphor for intellectual and emotional depth (accepted).'],
    ['Hard problem', 'Chalmers: why physical processes are accompanied by subjective experience.'],
    ['Interaction problem', 'How a non-physical mind can cause physical effects.'],
    ['Anamnesis', 'Plato: learning as recollection of what the soul knew before birth.'],
  ],
}
