import type { Notes } from '../types'

/** Full notes: religious experience; the problem of evil. */
export const PHILOSOPHY12C: Record<string, Notes> = {
  'religious-experience': {
    overview:
      'A religious experience is an experience a person understands as an encounter with God or the transcendent. The course covers types of experience (mystical, conversion and corporate), William James’ influential study, and whether such experiences can justify belief in God or are better explained by psychology and physiology.',
    sections: [
      {
        heading: 'Mystical experience and William James',
        body: [
          'Mystical experiences are direct experiences of union with, or awareness of, the divine, beyond ordinary sense perception. Examples include Teresa of Avila’s visions and states of prayer described in Interior Castle, and Julian of Norwich’s “showings”.',
          'William James, an American psychologist and philosopher, studied hundreds of accounts in The Varieties of Religious Experience (1902). He treated religion as primarily a matter of personal experience, rather than doctrine or institutions.',
          'James identified four marks of mystical experience. Ineffable: it cannot be adequately put into words. Noetic: it gives knowledge or insight, not just feeling. Transient: it is short-lived, though its effects last. Passive: the person feels taken over by something beyond them.',
          'James was a pragmatist: he judged experiences by their fruits. If an experience leads to a transformed, better life, that counts in its favour. He concluded that mystical experiences are authoritative for those who have them, but cannot oblige others to accept them; they do, however, show that ordinary consciousness may not be the only kind.',
        ],
        evaluate: [
          'Strength: James collected a wide range of evidence and took experiences seriously on their own terms.',
          'Weakness: the fruits of an experience do not prove its source; a false belief could also improve someone’s life.',
          'James himself was cautious: he did not claim experiences prove the God of any particular religion.',
        ],
      },
      {
        heading: 'Conversion experiences',
        body: [
          'A conversion experience changes a person’s beliefs, identity or way of life. It may be sudden, like Paul on the road to Damascus (Acts 9), where a light and a voice turned a persecutor of Christians into an apostle; or gradual, like John Wesley’s heart being “strangely warmed” in 1738.',
          'James described conversion as the process by which a divided self, conscious of being wrong and unhappy, becomes unified and happy through a firmer hold on religious realities.',
        ],
        evaluate: [
          'The lasting change in a convert’s life is evidence that something significant happened.',
          'But it does not show what caused it: psychological crisis, social influence or longing could produce similar changes.',
        ],
      },
      {
        heading: 'Corporate religious experience',
        body: [
          'A corporate experience is shared by a group. The biblical model is Pentecost (Acts 2), where the disciples were filled with the Holy Spirit and spoke in other languages. A modern example is the Toronto Blessing (from 1994), where worshippers at a church near Toronto airport reported laughing, shaking and falling, which they attributed to the Holy Spirit.',
          'Corporate experiences may seem more credible because many witnesses report the same thing. But critics point to group suggestion, expectation and emotional atmosphere, which can produce similar behaviour without any supernatural cause.',
        ],
        evaluate: [
          'Multiple witnesses normally strengthen a claim, but only if they are independent; members of an excited group are not.',
          'Some participants in the Toronto Blessing reported lasting change, which James’ pragmatism would count in its favour.',
        ],
      },
      {
        heading: 'Can experience justify belief? Swinburne',
        body: [
          'Richard Swinburne argues in The Existence of God that religious experience gives good grounds for belief. His principle of credulity: if it seems to me that something is present, then probably it is, unless there are special reasons to doubt it. We rely on this principle for ordinary perception; refusing it for religious perception without a reason would be special pleading.',
          'His principle of testimony: in the absence of reasons to doubt them, we should believe that others’ experiences are as they report. Most of our knowledge depends on trusting testimony.',
          'Swinburne accepts that there can be reasons to doubt: if the person was drugged or unreliable, or if there is strong evidence that God does not exist. But he argues that in normal cases, the burden of proof lies with the sceptic.',
        ],
        evaluate: [
          'Strength: it puts religious and ordinary experience on the same footing, which seems fair.',
          'Weakness: religious experiences conflict across traditions (Christians see Christ, Hindus see Krishna), giving a reason for doubt that ordinary perception lacks.',
          'They are also unlike ordinary perception in being private and uncheckable by others.',
        ],
      },
      {
        heading: 'Challenges: physiological and psychological explanations',
        body: [
          'Physiological challenges: experiences similar to religious ones can be produced by drugs (such as psilocybin), fasting, sleep deprivation, illness, or stimulation of parts of the brain. Michael Persinger claimed that his “God helmet”, applying weak magnetic fields to the temporal lobes, produced a sense of a presence (though later studies failed to reproduce this).',
          'Psychological challenges: Freud argued that religion arises from wish fulfilment, a longing for a protective father figure. Expectation also shapes experience: people tend to have experiences matching their own tradition.',
          'A believer can reply that a natural cause does not rule out God, who could work through the brain; every experience, including ordinary perception, has a physical basis. A critic replies, using Ockham’s razor, that if natural causes fully explain the experience, God is an unnecessary addition.',
        ],
        evaluate: [
          'The strongest challenge is not physiology but the way content follows culture, which suggests interpretation rather than perception.',
          'The believer’s reply shows that natural explanations do not disprove God, but it also concedes that the experience cannot prove God to someone who doubts.',
        ],
      },
    ],
    terms: [
      ['Mystical experience', 'direct experience of union with or awareness of the divine'],
      ['Ineffable', 'cannot be put into words'],
      ['Noetic', 'giving knowledge or insight'],
      ['Transient', 'short-lived'],
      ['Passive', 'happening to the person, not controlled by them'],
      ['Pragmatism', 'judging beliefs by their practical effects'],
      ['Principle of credulity', 'Swinburne: things are probably as they seem'],
      ['Principle of testimony', 'Swinburne: believe others’ reports unless there is reason not to'],
      ['Corporate experience', 'a religious experience shared by a group'],
    ],
    evaluation: {
      forLabel: 'Experience supports belief',
      againstLabel: 'Experience does not support belief',
      for: [
        'Swinburne: credulity and testimony are principles we rely on everywhere.',
        'The transformation of lives is strong practical evidence.',
        'Experiences are widespread across cultures and history.',
      ],
      against: [
        'Experiences conflict between religions.',
        'Natural causes can produce similar experiences.',
        'Experiences are private and cannot be checked.',
      ],
    },
    examTips: [
      'Specification debates: whether personal testimony is sufficient to support belief in God; whether corporate experiences are more credible than individual ones; whether religious experience is a basis for belief or a psychological phenomenon.',
      'Use James’ four marks as tools for evaluation, not as a list.',
      'Avoid assuming that a natural cause means an experience is not real; evaluate that inference.',
    ],
  },

  'problem-of-evil': {
    overview:
      'If God is omnipotent and wholly good, why is there evil? The course distinguishes the logical problem (God and evil are contradictory) from the evidential problem (the amount of suffering makes God unlikely), and compares two theodicies: Augustine’s and Hick’s soul-making theodicy, developed from Irenaeus.',
    sections: [
      {
        heading: 'Types of evil and the logical problem',
        body: [
          'Moral evil is suffering caused by human choices, such as murder, war or cruelty. Natural evil is suffering not caused by humans, such as earthquakes, disease and famine.',
          'The logical problem goes back to Epicurus and was set out by J. L. Mackie in “Evil and Omnipotence” (1955) as an inconsistent triad: God is omnipotent; God is wholly good; evil exists. A good being eliminates evil as far as it can, and an omnipotent being can do anything, so a good omnipotent God would eliminate evil completely. Since evil exists, the three claims cannot all be true.',
          'Mackie also anticipated the free will defence: an omnipotent God could have created people who always freely choose the good, since there is no contradiction in someone freely choosing well every time.',
        ],
        evaluate: [
          'The free will defence (developed by Alvin Plantinga) argues it is possible that God could not create free beings who never do wrong, so the triad is not strictly inconsistent. Many philosophers accept that this answers the logical problem.',
          'But it does not explain natural evil without further claims.',
        ],
      },
      {
        heading: 'The evidential problem',
        body: [
          'The evidential problem does not claim God and evil are logically incompatible. It claims the amount, kind and distribution of suffering make God’s existence unlikely.',
          'William Rowe imagined a fawn trapped in a forest fire, badly burned and dying slowly over several days, with no one aware of it. This suffering seems pointless: it builds no one’s character and serves no free choice. If even one such case is pointless, an all-good, all-powerful God is unlikely.',
        ],
        evaluate: [
          'Theists reply that we cannot know that any suffering is truly pointless, given our limited knowledge (sceptical theism).',
          'Critics answer that this makes God’s goodness so unlike ours that it becomes empty.',
        ],
      },
      {
        heading: 'Augustine’s theodicy',
        body: [
          'Augustine of Hippo (354–430) argued that God created a perfect world. Evil is not a thing God created; it is a privation, privatio boni, an absence or lack of good, as blindness is a lack of sight.',
          'Evil came from the misuse of free will. First some angels, then Adam and Eve, freely turned away from God towards lesser goods. This Fall brought moral evil into the world and disordered nature itself, which is the source of natural evil.',
          'All humans were “seminally present” in Adam, so all share in his sin and its punishment. Suffering is therefore just. God’s mercy is shown in saving some through grace, which no one deserves.',
          'Augustine also uses the principle of plenitude and an aesthetic view: a world with a full range of beings, like a painting with shadows, is better than one with only the highest beings.',
        ],
        evaluate: [
          'Strength: it protects God’s goodness by placing responsibility on creatures, and fits the biblical account of the Fall.',
          'Weakness: Friedrich Schleiermacher argued that a perfectly created world going wrong is a logical contradiction: if it were perfect, why would it fall?',
          'Science shows that suffering, disease and death existed long before humans; natural evil cannot have come from the Fall.',
          'Holding all humans guilty for Adam’s sin seems unjust.',
        ],
      },
      {
        heading: 'Irenaeus and Hick: the soul-making theodicy',
        body: [
          'Irenaeus (2nd century) distinguished being made in God’s image from growing into God’s likeness (Genesis 1:26). Humans were created immature, with the potential to grow towards moral and spiritual perfection.',
          'John Hick developed this in Evil and the God of Love (1966). The world is a “vale of soul-making”. Goodness that is achieved through struggle is more valuable than goodness simply created ready-made. Virtues such as courage, compassion and generosity can only develop where there are real dangers and real needs.',
          'For this growth to be free, God keeps an epistemic distance: the world is ambiguous, so humans are not overwhelmed by God’s presence and can freely choose to love him.',
          'A world without suffering, a hedonistic paradise, would produce no moral growth. Hick also argues that suffering must sometimes appear excessive or undeserved; otherwise people would do good merely to avoid pain, and virtue would become calculation.',
          'Because many die without reaching God’s likeness, Hick argues for universal salvation: the process continues after death until everyone is perfected.',
        ],
        evaluate: [
          'Strength: it fits an evolutionary picture of the world better than Augustine’s Fall, and gives suffering a purpose.',
          'Weakness: the amount and intensity of suffering, such as the Holocaust, seems far beyond what soul-making requires, and often destroys rather than builds character.',
          'D. Z. Phillips argued that using suffering as a means to growth is morally unacceptable: love would not treat people’s agony as an instrument.',
          'Universalism makes the theodicy work but conflicts with many Christians’ beliefs about judgement, and may seem unfair to those who chose good in this life.',
        ],
      },
    ],
    terms: [
      ['Theodicy', 'a justification of God’s goodness and power in the face of evil'],
      ['Moral evil / natural evil', 'suffering caused by human choice / not caused by humans'],
      ['Logical problem of evil', 'God and evil are logically incompatible'],
      ['Evidential problem of evil', 'the extent of suffering makes God improbable'],
      ['Privatio boni', 'evil as the absence of good'],
      ['Original sin', 'the inherited state of sin from Adam'],
      ['Soul-making', 'Hick: the world exists to develop moral and spiritual maturity'],
      ['Epistemic distance', 'the distance in knowledge between God and humans that allows free choice'],
      ['Universalism', 'the belief that all will be saved'],
    ],
    evaluation: {
      forLabel: 'Theodicies succeed',
      againstLabel: 'Theodicies fail',
      for: [
        'The free will defence answers the logical problem.',
        'Soul-making explains why a good God might allow suffering.',
        'Our limited view may not see the purpose of suffering.',
      ],
      against: [
        'The amount of suffering seems far more than any purpose needs.',
        'Natural evil and animal suffering are hard to justify.',
        'Augustine conflicts with science; Hick needs universalism.',
      ],
    },
    examTips: [
      'Specification debates: whether Augustine or Hick successfully defends God against the challenge of evil; whether the problem of evil is better understood as logical or evidential.',
      'Hick developed the theodicy from Irenaeus; do not say Irenaeus wrote about soul-making in Hick’s terms.',
      'Always address natural evil, not just moral evil.',
    ],
  },
}
