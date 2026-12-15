import type { Guide } from './types'

/** Ancient philosophical influences: Plato and Aristotle. */
export const ANCIENT_INFLUENCES: Guide = {
  nutshell: [
    'Plato was a rationalist: true knowledge comes from reason, and the real world is a world of perfect, unchanging Forms. The physical world is a world of changing copies.',
    'The highest Form is the Form of the Good. Plato illustrates the journey from ignorance to knowledge of it with the analogies of the sun, the divided line and the cave.',
    'Aristotle was an empiricist: knowledge starts with the senses, and form exists in things, not in a separate world.',
    'To explain anything, Aristotle says we need four causes: material, formal, efficient and final. The final cause (purpose, telos) matters most.',
    'Aristotle argued for a Prime Mover: an eternal, unchanging being of pure actuality that causes all motion by attraction, as a final cause, not by acting.',
    'The exam asks you to compare the Form of the Good with the Prime Mover, and Plato’s reason with Aristotle’s senses.',
  ],
  checklist: [
    'Plato’s reliance on reason rather than the senses',
    'The nature of the Forms and the hierarchy of the Forms',
    'The analogy of the cave: details, purpose, and how it relates to the Forms',
    'Aristotle’s use of teleology',
    'The four causes: material, formal, efficient and final',
    'The Prime Mover, and its link with the final cause',
  ],
  sections: [
    {
      heading: '1. Plato: reason, not the senses',
      blocks: [
        { p: 'Plato (c. 427–347 BCE) was a student of Socrates and founded the Academy in Athens. He was a rationalist: he believed the most reliable knowledge comes from reason, not from the senses.' },
        { p: 'His reason was that the physical world is always changing. People age, flowers wilt, and two people can see the same thing differently. Something that is always changing cannot give us certain knowledge, so true knowledge must be of something that does not change.' },
        { p: 'Mathematics shows what he meant. No drawn triangle is perfect, yet we know with certainty that a triangle’s angles add up to 180°. That knowledge comes from reason, not from looking at triangles.' },
        { tip: 'Use the word “rationalism” and contrast it straight away with Aristotle’s “empiricism”. The comparison is one of the specification’s debates.' },
      ],
    },
    {
      heading: '2. The world of the Forms',
      blocks: [
        { p: 'Plato argued that behind the changing physical world there is a world of Forms: perfect, eternal, unchanging ideas of which physical things are imperfect copies. There is a Form of Beauty, a Form of Justice, a Form of Equality, and so on.' },
        { p: 'Physical things share in, or “participate in”, the Forms. A beautiful painting is beautiful because it participates in the Form of Beauty; a just act is just because it copies the Form of Justice. We know the Forms by reason, not by the senses.' },
        {
          table: {
            head: ['The world of appearances', 'The world of the Forms'],
            rows: [
              ['Physical, known by the senses', 'Non-physical, known by reason'],
              ['Always changing', 'Eternal and unchanging'],
              ['Imperfect copies', 'Perfect originals'],
              ['Gives opinion (doxa)', 'Gives knowledge (episteme)'],
            ],
          },
        },
        { p: 'How do we know the Forms? Plato argued that the soul knew them before birth and that learning is really remembering them (anamnesis). This is why we can recognise perfect equality or perfect beauty, though we have never seen them.' },
        { p: 'The hierarchy of the Forms: the Forms are not all equal. At the top is the Form of the Good, which gives all the other Forms their reality and makes them knowable. Below it are Forms of qualities such as justice and beauty, and below those, Forms of particular kinds of thing.' },
        {
          strengths: [
            'Explains how we understand perfect concepts (justice, equality) we never meet in experience.',
            'Explains why mathematics gives certain, universal knowledge.',
            'Explains how different people can recognise the same quality in very different things.',
          ],
          weaknesses: [
            'There is no evidence for a separate world of Forms; it cannot be tested.',
            'Are there Forms of mud, hair or evil? Plato gives no clear answer.',
            'The “third man” problem (raised by Aristotle): if a man and the Form of Man are alike, we need a third Form to explain their likeness, and so on forever.',
          ],
        },
      ],
    },
    {
      heading: '3. The sun, the divided line and the cave',
      blocks: [
        { p: 'In the Republic, Plato gives three linked images to explain the Forms and the Form of the Good. The specification focuses on the cave, but the sun and the divided line (Republic 506b–511e, both set by OCR) make it far clearer.' },
        { p: 'The analogy of the sun: just as the sun gives light so that our eyes can see, and makes living things grow, the Form of the Good gives truth to the Forms so that the mind can know them, and is the source of their existence.' },
        {
          table: {
            head: ['The divided line', 'What we know', 'How'],
            rows: [
              ['Imagination (eikasia)', 'Shadows and reflections', 'The senses, at their weakest'],
              ['Belief (pistis)', 'Physical objects', 'The senses'],
              ['Thought (dianoia)', 'Mathematical truths', 'Reason, still using images'],
              ['Understanding (noesis)', 'The Forms and the Good', 'Pure reason'],
            ],
          },
        },
        { p: 'The analogy of the cave (Republic Book VII) dramatises the climb up the divided line.' },
        {
          table: {
            head: ['In the cave', 'What it represents'],
            rows: [
              ['Prisoners chained facing the wall', 'Ordinary people, trapped by their senses'],
              ['Shadows on the wall', 'The world of appearances, taken for reality'],
              ['Objects carried behind them', 'Physical things, themselves copies of Forms'],
              ['The fire', 'The sun of our world, giving partial light'],
              ['The painful climb out', 'Education in philosophy'],
              ['The world outside', 'The world of the Forms'],
              ['The sun', 'The Form of the Good'],
              ['The prisoner returning', 'The philosopher’s duty to teach others'],
              ['The prisoners’ threat to kill him', 'The fate of Socrates, executed in 399 BCE'],
            ],
          },
        },
        { p: 'Its purpose: to show that most people mistake appearances for reality, that education is a painful turning of the whole person towards the truth, and that those who reach the truth have a duty to help others, even at great cost.' },
        {
          strengths: [
            'A powerful picture of education as transformation, not just learning facts.',
            'Explains why people resist new ideas: the light hurts the prisoner’s eyes.',
          ],
          weaknesses: [
            'It is an illustration, not an argument: it assumes the Forms rather than proving them.',
            'It can seem elitist: only philosophers escape, and everyone else is a prisoner.',
          ],
        },
      ],
    },
    {
      heading: '4. Aristotle: the senses and teleology',
      blocks: [
        { p: 'Aristotle (384–322 BCE) studied at Plato’s Academy for twenty years but rejected the Forms. He was an empiricist: knowledge begins with the senses and observation, then reason makes sense of what we observe.' },
        { p: 'For Aristotle, the form of a thing is not in another world: it is in the thing itself. A horse’s form (what makes it a horse) exists in actual horses. Every physical thing is a combination of matter and form.' },
        { p: 'Aristotle’s view of nature is teleological: everything has a telos, a purpose or end it naturally aims at. An acorn’s telos is to become an oak; an eye’s telos is to see. Things change by moving from potentiality (what they could be) to actuality (what they are).' },
        { tip: 'The specification names “Aristotle’s use of teleology”. Show how teleology runs through his four causes and the Prime Mover.' },
      ],
    },
    {
      heading: '5. The four causes',
      blocks: [
        { p: 'In Physics II.3, Aristotle says that to understand anything fully we need to know four causes (aitia, better translated as “explanations”).' },
        {
          table: {
            head: ['Cause', 'Question it answers', 'A statue', 'A table'],
            rows: [
              ['Material', 'What is it made of?', 'Marble', 'Wood'],
              ['Formal', 'What makes it this kind of thing?', 'Its shape and design', 'Its design: a flat top on legs'],
              ['Efficient', 'What brought it into being?', 'The sculptor', 'The carpenter'],
              ['Final', 'What is it for?', 'To honour a god', 'To put things on'],
            ],
          },
        },
        { p: 'The final cause is the most important, because it explains the other three: the sculptor chooses marble and a design because of what the statue is for.' },
        {
          strengths: [
            'Grounded in observation and testable, unlike the Forms.',
            'A full, rich way of explaining things that still fits how we explain human-made objects.',
            'Influenced Aquinas’ natural law and his Fifth Way.',
          ],
          weaknesses: [
            'Modern science explains nature with efficient causes alone; it does not look for purposes.',
            'Evolution (Darwin) explains apparent purpose in nature without any real telos.',
            'Final causes may be read into nature by us rather than found in it.',
          ],
        },
      ],
    },
    {
      heading: '6. The Prime Mover',
      blocks: [
        { p: 'Aristotle observed that everything in the universe is in motion and change. Every change is caused by something else, but an infinite chain of causes would never explain why there is change at all. So there must be a first cause of motion that is not itself moved: the Prime Mover (Metaphysics, Book XII).' },
        {
          list: [
            'Pure actuality: it has no potential to change, or it would need a cause itself.',
            'Eternal, immaterial and perfect.',
            'It causes motion as a final cause, by attraction: everything is drawn towards its perfection, as a lover is drawn to the beloved.',
            'It does not push, create or act, because acting would mean changing.',
            'It thinks, because thinking is the highest activity, but only about itself: “thought thinking about thought”.',
            'It does not know the universe exists.',
          ],
        },
        { p: 'Link with the final cause (named in the specification): the Prime Mover is the ultimate final cause, the purpose towards which everything in the universe moves. Aristotle’s whole universe is teleological, and the Prime Mover is its goal.' },
        {
          strengths: [
            'Explains why there is motion at all without an infinite regress.',
            'Its properties (eternal, unchanging, perfect) fit later ideas of God.',
            'Influenced Aquinas’ First Way.',
          ],
          weaknesses: [
            'A God who does not know or care about the world is far from the Christian God, who creates, loves and acts.',
            'Why must the chain of causes stop? An infinite universe may need no first mover.',
            'Why one Prime Mover rather than several?',
          ],
        },
      ],
    },
    {
      heading: '7. Comparing Plato and Aristotle',
      blocks: [
        {
          table: {
            head: ['', 'Plato', 'Aristotle'],
            rows: [
              ['How we know', 'Reason (rationalism)', 'The senses first (empiricism)'],
              ['Where reality is', 'The world of the Forms', 'Particular things in this world'],
              ['Where form is', 'In a separate world', 'In things themselves'],
              ['Ultimate principle', 'The Form of the Good', 'The Prime Mover'],
              ['What it does', 'Source of truth and reality', 'Final cause of all motion'],
              ['Influence on Christianity', 'Augustine: the Forms as ideas in God’s mind', 'Aquinas: the Prime Mover as God'],
            ],
          },
        },
        { p: 'Similarities between the Form of the Good and the Prime Mover: both are eternal, unchanging, perfect and the ultimate source of order. Neither is a personal God who creates the world, loves people or acts in history.' },
      ],
    },
  ],
  debates: [
    {
      question: 'Is Plato’s reliance on reason more convincing than Aristotle’s use of the senses?',
      for: [
        'The senses can deceive us (optical illusions), while reason gives certainty, as in mathematics.',
        'We understand perfect concepts, such as justice and equality, that no experience could give us.',
      ],
      against: [
        'Aristotle’s approach can be tested; the Forms cannot.',
        'Modern science, built on observation, has been hugely successful.',
        'Even mathematics may start from experience of counting and measuring.',
      ],
      judgement: 'Aristotle is more convincing about the physical world, because his claims can be tested; Plato is more convincing about abstract concepts, which experience alone cannot explain. A strong essay can argue they answer different questions, then decide which question matters more for the essay set.',
    },
    {
      question: 'Is the Form of the Good or the Prime Mover a better account of the ultimate source of reality?',
      for: [
        'The Form of the Good explains both what is real and what is knowable.',
        'The Prime Mover explains motion and change, which we can observe.',
      ],
      against: [
        'Both are impersonal: neither knows or loves the world.',
        'Neither can be proved; both depend on their author’s wider theory.',
      ],
      judgement: 'The Prime Mover is more convincing as an explanation of change because it starts from observation; but neither is the God of Christianity without major changes, which is why Augustine and Aquinas adapted them rather than adopting them.',
    },
  ],
  essayPlan: {
    question: 'Critically compare Plato’s Form of the Good with Aristotle’s Prime Mover.',
    thesis: 'The Prime Mover is the more convincing explanation, because it starts from observable change rather than an unprovable world of Forms; but both share the same weakness as accounts of God: neither is personal.',
    paragraphs: [
      'The Form of the Good: what it is (the source of the reality and knowability of the Forms), illustrated by the sun and the cave; evaluate its basis in rationalism.',
      'The Prime Mover: the argument from motion, pure actuality, final cause by attraction; evaluate the infinite regress step.',
      'Compare their basis: reason versus observation. Argue that Aristotle’s starting point is easier to defend.',
      'Compare them as ideas of God: both perfect, eternal and unchanging, but impersonal. Use Augustine and Aquinas to show how Christians adapted each.',
    ],
    conclusion: 'Judge that the Prime Mover is more convincing as an explanation, but that neither is adequate as an account of the God of classical theism without the changes Aquinas made.',
  },
  terms: [
    ['Rationalism', 'Knowledge comes mainly from reason (Plato).'],
    ['Empiricism', 'Knowledge comes from the senses (Aristotle).'],
    ['Form', 'A perfect, eternal, unchanging idea of which physical things are copies.'],
    ['Form of the Good', 'The highest Form, source of the reality and knowability of all others.'],
    ['Anamnesis', 'Recollection: learning as remembering what the soul knew before birth.'],
    ['Teleology', 'Explaining things by their purpose or end.'],
    ['Telos', 'The purpose or end a thing naturally aims at.'],
    ['Potentiality / actuality', 'What a thing could become / what it is now.'],
    ['Four causes', 'Material, formal, efficient and final explanations of a thing.'],
    ['Prime Mover', 'Aristotle’s eternal, unmoved first cause of motion, pure actuality.'],
  ],
}
