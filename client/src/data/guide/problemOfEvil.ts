import type { Guide } from './types'

/** The problem of evil. */
export const PROBLEM_OF_EVIL: Guide = {
  nutshell: [
    'The problem: if God is omnipotent and omnibenevolent, why is there evil and suffering? Moral evil is caused by humans; natural evil comes from nature (earthquakes, disease).',
    'The logical problem (Mackie’s inconsistent triad) says God and evil are logically incompatible. The evidential problem (Rowe) says the amount and kind of evil make God unlikely.',
    'Augustine’s theodicy: God made a perfect world; evil is a privation (absence) of good; it came from the free choice of angels and humans (the Fall); natural evil is a punishment for sin.',
    'Hick’s Irenaean theodicy: humans are created immature, in God’s image, to grow into God’s likeness. The world is a “vale of soul-making”, and evil is needed for moral growth. Everyone is eventually saved.',
    'Augustine looks back to a perfect beginning; Hick looks forward to a perfect end.',
    'The exam asks whether Augustine spares God from blame, whether soul-making justifies the amount of evil, which problem is harder, and whether monotheism can be defended.',
  ],
  checklist: [
    'The logical problem: inconsistency between the divine attributes and the presence of evil',
    'The evidential problem: the evidence of so much terrible evil',
    'Augustine’s theodicy: original perfection and the Fall (City of God)',
    'Hick’s reworking of the Irenaean theodicy, giving natural evil a purpose (Evil and the God of Love, Part IV)',
  ],
  sections: [
    {
      heading: '1. The problem and its two forms',
      blocks: [
        {
          table: {
            head: ['', 'Logical problem', 'Evidential problem'],
            rows: [
              ['Claim', 'God and evil cannot both exist', 'The evidence of evil makes God unlikely'],
              ['Type', 'Deductive', 'Inductive'],
              ['Scholars', 'Epicurus, Hume, J. L. Mackie', 'William Rowe, Paul Draper'],
              ['Answer needed', 'Show it is possible God has a reason (a defence)', 'Show God plausibly has reasons for this much evil (a theodicy)'],
            ],
          },
        },
        { p: 'Mackie’s inconsistent triad (1955): God is omnipotent; God is wholly good; evil exists. A good being eliminates evil as far as it can, and an omnipotent being can eliminate it completely. So the three cannot all be true.' },
        { p: 'Rowe’s fawn: a fawn is trapped in a forest fire and dies slowly in agony, unseen. No one learns from it and no free will is involved. Such pointless suffering is very likely to exist, so a good and all-powerful God probably does not.' },
        { tip: 'Distinguish a defence (Plantinga: showing it is logically possible God has a reason) from a theodicy (Augustine, Hick: giving the actual reason).' },
      ],
    },
    {
      heading: '2. Augustine: original perfection and the Fall',
      blocks: [
        { p: 'Augustine (354–430) argued in The City of God and the Confessions that God created a perfect world, “very good” (Genesis 1).' },
        {
          list: [
            'Evil is not a thing God created. It is a privation of good (privatio boni), as blindness is the lack of sight.',
            'Evil entered through free will: first the fall of angels led by Satan, then Adam and Eve’s disobedience (Genesis 3), turning from God to lesser goods.',
            'All humans were in some sense present in Adam, so all inherit original sin and deserve punishment (Romans 5:12).',
            'Natural evil is the just consequence of the Fall: the world became disordered (Genesis 3:17, the ground is cursed).',
            'God is just in allowing evil, and merciful in saving some through Christ. Evil also contributes to the beauty of the whole, as shadows do in a painting (the aesthetic principle).',
          ],
        },
        {
          strengths: [
            'Keeps God blameless: evil comes from creatures’ free choice.',
            'Privation explains how a good God could create a world in which evil arises.',
            'Fits the Bible and long Christian tradition.',
          ],
          weaknesses: [
            'Schleiermacher: a perfect creation could not go wrong; if it did, it was not perfect, and God is responsible.',
            'Evolution: suffering and death existed long before humans, so natural evil cannot be punishment for the Fall.',
            'Inherited guilt seems unjust: why punish people for Adam’s sin? And hell as eternal punishment is hard to square with love.',
          ],
        },
      ],
    },
    {
      heading: '3. Irenaeus and Hick: the vale of soul-making',
      blocks: [
        { p: 'Irenaeus (c. 130–202) distinguished between the image of God (our rational and moral potential, given at creation) and the likeness of God (moral and spiritual maturity, which we must grow into).' },
        { p: 'John Hick reworked this in Evil and the God of Love (1966, Part IV). He borrowed the phrase “vale of soul-making” from the poet John Keats.' },
        {
          list: [
            'Epistemic distance: God created humans at a distance from himself, so that we are free to choose him without being overwhelmed.',
            'Virtues such as courage, compassion and generosity can only be developed in a world with real dangers and suffering. A world with no pain would be a world with no moral growth.',
            'Counterfactual hedonism: a paradise where nothing could go wrong would make morality and science meaningless.',
            'Natural evil has a purpose: a world of regular natural laws, which can harm us, is the setting for soul-making.',
            'Universal salvation: soul-making continues after death, and all will eventually reach God’s likeness. This justifies the suffering along the way.',
          ],
        },
        {
          strengths: [
            'Fits evolution: humans develop rather than falling from perfection.',
            'Gives natural evil a purpose.',
            'Universal salvation avoids the problem of eternal hell.',
          ],
          weaknesses: [
            'D. Z. Phillips: love can never be expressed by permitting suffering as a means to an end; it treats people as instruments.',
            'Much suffering destroys rather than builds character: the Holocaust, child deaths, animal suffering (Rowe’s fawn).',
            'Universal salvation is unjust to victims and makes moral effort pointless; it is also not clearly biblical.',
          ],
        },
      ],
    },
    {
      heading: '4. Augustine and Hick compared',
      blocks: [
        {
          table: {
            head: ['', 'Augustine', 'Irenaeus / Hick'],
            rows: [
              ['Type', 'Soul-deciding', 'Soul-making'],
              ['Creation', 'Perfect, then fell', 'Imperfect, immature by design'],
              ['Origin of evil', 'Free will of angels and humans', 'Part of God’s plan for growth'],
              ['Natural evil', 'Punishment for the Fall', 'Necessary setting for moral development'],
              ['Direction', 'Looks back to a lost paradise', 'Looks forward to a future goal'],
              ['End', 'Some saved, others punished', 'All saved'],
              ['Who is responsible?', 'Humans', 'God, ultimately'],
            ],
          },
        },
      ],
    },
  ],
  debates: [
    {
      question: 'Does Augustine’s theodicy spare God from blame?',
      for: [
        'Evil is a privation, not something God made.',
        'Free will is a great good that requires the possibility of evil.',
      ],
      against: [
        'A perfect creation could not have gone wrong (Schleiermacher); an omniscient God foresaw the Fall.',
        'Evolution shows natural evil existed before humans.',
        'Inherited guilt makes God responsible for punishing the innocent.',
      ],
      judgement: 'Augustine’s theodicy keeps God free of direct blame only if we accept a literal Fall and inherited guilt; most modern readers do not, so it largely fails.',
    },
    {
      question: 'Can a vale of soul-making justify the extent of evil?',
      for: [
        'Moral virtues require real suffering and risk.',
        'Universal salvation means all suffering is ultimately redeemed.',
      ],
      against: [
        'The amount of evil (the Holocaust) goes far beyond what soul-making requires.',
        'Animal suffering and child deaths make no one’s soul.',
        'Phillips: a loving God would not use suffering as a tool.',
      ],
      judgement: 'Soul-making can justify some evil, but struggles with its extent; it is the stronger theodicy but not a complete answer.',
    },
    {
      question: 'Which poses the greater challenge: the logical or the evidential problem?',
      for: [
        'The logical problem would be decisive if it worked.',
      ],
      against: [
        'Plantinga’s free will defence shows it is logically possible for God and evil to coexist, so most philosophers think the logical problem fails.',
        'The evidential problem remains: the scale of suffering is real and hard to justify.',
      ],
      judgement: 'The evidential problem is the greater challenge today, because it cannot be answered simply by showing that God and evil are logically compatible.',
    },
  ],
  essayPlan: {
    question: '“Hick’s theodicy is more successful than Augustine’s.” Discuss.',
    thesis: 'Hick’s theodicy is more successful because it fits modern knowledge and gives natural evil a purpose, but it struggles with the extent of suffering.',
    paragraphs: [
      'Augustine: privation, the Fall, natural evil as punishment. Strong on God’s goodness, but undermined by evolution and Schleiermacher.',
      'Hick: image and likeness, epistemic distance, soul-making. Fits evolution and explains natural evil.',
      'Weakness of Hick: the extent of evil (the Holocaust, Rowe’s fawn) and Phillips’ objection.',
      'Universal salvation: a strength (no eternal hell) and a weakness (unjust and unbiblical).',
    ],
    conclusion: 'Hick’s theodicy is more successful than Augustine’s, because it does not depend on a literal Fall, but neither fully explains why there is so much suffering.',
  },
  terms: [
    ['Theodicy', 'A justification of God’s goodness in the face of evil.'],
    ['Moral evil', 'Evil caused by free human choice.'],
    ['Natural evil', 'Suffering caused by nature.'],
    ['Inconsistent triad', 'Mackie: omnipotence, goodness and evil cannot all be true.'],
    ['Privatio boni', 'Augustine: evil as a privation (lack) of good.'],
    ['Original sin', 'The sinful condition inherited from Adam.'],
    ['Epistemic distance', 'Hick: God hides his presence so we can freely choose him.'],
    ['Vale of soul-making', 'Hick (from Keats): the world as a place for moral growth.'],
    ['Image and likeness', 'Irenaeus: our potential, and the maturity we grow into.'],
    ['Universal salvation', 'Hick: all will eventually be saved.'],
  ],
}
