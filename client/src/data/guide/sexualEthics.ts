import type { Guide } from './types'

/** Sexual ethics. */
export const SEXUAL_ETHICS: Guide = {
  nutshell: [
    'The specification covers three areas: premarital sex (before marriage), extramarital sex (adultery) and homosexuality.',
    'Traditional Christian teaching: sex belongs only within marriage between a man and a woman, and should be open to new life. Adultery and homosexual acts are forbidden.',
    'Attitudes have changed greatly, through secularism, contraception and changes in law. Some churches now accept same-sex relationships; others keep traditional teaching.',
    'Natural law forbids sex outside marriage and homosexual acts. Situation ethics judges by love. Kant asks whether people are treated as ends. Utilitarianism asks about harm and happiness.',
    'Mill’s harm principle supports the view that private sexual choices between consenting adults are not the state’s business.',
    'The exam asks whether religion still has a role, whether sexual behaviour should be private or regulated, and whether the normative theories are useful here.',
  ],
  checklist: [
    'Premarital and extramarital sex; homosexuality',
    'Traditional religious beliefs and practices on these areas',
    'How beliefs have changed: key teachings, religious figures and institutions',
    'The impact of secularism on sexual ethics',
    'Applying natural law, situation ethics, Kantian ethics and utilitarianism',
  ],
  sections: [
    {
      heading: '1. Traditional Christian teaching',
      blocks: [
        {
          list: [
            'Sex is a gift from God for marriage: “a man leaves his father and mother and clings to his wife, and they become one flesh” (Genesis 2:24).',
            'Adultery is forbidden: “You shall not commit adultery” (Exodus 20:14). Jesus extends this to lustful thoughts (Matthew 5:27–28).',
            'Paul: sexual immorality is a sin against your own body, which is a temple of the Holy Spirit (1 Corinthians 6:18–19). It is better to marry than to burn with passion (1 Corinthians 7:9).',
            'Homosexual acts are condemned in Leviticus 18:22 and Romans 1:26–27.',
            'Augustine saw sex as tainted by concupiscence (disordered desire), acceptable only for procreation within marriage.',
          ],
        },
        { p: 'Catholic teaching: Humanae Vitae (Pope Paul VI, 1968) teaches that every sexual act must be both unitive (bringing husband and wife together) and procreative (open to life), so artificial contraception is wrong. The Catechism teaches that homosexual acts are “intrinsically disordered”, but that homosexual people must be treated with respect, compassion and sensitivity.' },
        { tip: 'Avoid treating “Christianity” as one view: contrast Catholic teaching, the Church of England and liberal Protestant churches.' },
      ],
    },
    {
      heading: '2. Changing attitudes and secularism',
      blocks: [
        {
          table: {
            head: ['Date', 'Change in the UK'],
            rows: [
              ['1960s', 'The contraceptive pill separates sex from reproduction'],
              ['1967', 'Sexual Offences Act decriminalises private homosexual acts between men over 21 (England and Wales)'],
              ['1969', 'Divorce Reform Act makes divorce easier'],
              ['2004', 'Civil Partnership Act'],
              ['2013', 'Marriage (Same Sex Couples) Act legalises same-sex marriage (England and Wales)'],
            ],
          },
        },
        { p: 'Secularism has moved authority on sexual ethics from churches to individuals. Premarital sex and cohabitation are now widely accepted.' },
        { p: 'Church of England, Issues in Human Sexuality (House of Bishops, 1991): homosexual lay people in faithful relationships could be accepted, but clergy should not be in sexually active same-sex relationships. More recently, the Church has approved prayers of blessing for same-sex couples (2023) but still does not conduct same-sex marriages.' },
        { p: 'Some churches (such as the Scottish Episcopal Church and the Methodist Church) now allow same-sex marriage. Pope Francis allowed priests to bless people in same-sex relationships in some circumstances (Fiducia Supplicans, 2023), without changing teaching on marriage.' },
      ],
    },
    {
      heading: '3. Applying the normative theories',
      blocks: [
        {
          table: {
            head: ['Theory', 'Premarital and extramarital sex', 'Homosexuality'],
            rows: [
              ['Natural law', 'Wrong: reproduction and the education of children require a stable marriage; adultery harms the ordering of society.', 'Wrong: homosexual acts cannot be procreative, so they go against the primary precept of reproduction.'],
              ['Situation ethics', 'Depends on love: a loving, committed relationship may be right; using someone is not. Adultery is usually unloving.', 'A loving, committed same-sex relationship can be the most loving thing.'],
              ['Kantian ethics', 'Sex must not treat people merely as means. Kant thought only marriage made sex morally acceptable. Adultery breaks a promise, which cannot be universalised.', 'Kant condemned it as “unnatural”, but his formula of humanity is now often used to support equal respect.'],
              ['Utilitarianism', 'Permissible if it maximises happiness and causes no harm (consent, no risk to others). Adultery usually causes great harm.', 'No harm to others, so permissible; denying it causes suffering.'],
            ],
          },
        },
        { p: 'Mill’s harm principle (On Liberty, 1859, chapter 1): the only reason for exercising power over someone against their will is to prevent harm to others. Private, consensual sexual choices are therefore not the business of society or the law.' },
        {
          strengths: [
            'Natural law and Kant give clear principles about commitment and respect.',
            'Situation ethics and utilitarianism respond to real relationships and consent.',
          ],
          weaknesses: [
            'Natural law’s view of “natural” is disputed; sex has unitive as well as procreative purposes.',
            'Kant’s own views reflect his time, not his principles.',
            'Utilitarian calculations about relationships are hard to make.',
          ],
        },
      ],
    },
  ],
  debates: [
    {
      question: 'Do religious beliefs still have a role in sexual ethics?',
      for: [
        'They offer a vision of commitment, faithfulness and the dignity of sex.',
        'Millions of believers still follow them.',
        'Concerns about the effects of casual sex and family breakdown.',
      ],
      against: [
        'Secular society does not accept religious authority for law.',
        'Traditional teaching on homosexuality causes harm and exclusion.',
        'Churches themselves are changing.',
      ],
      judgement: 'Religious beliefs continue to shape believers’ choices and contribute values such as faithfulness, but they no longer set the norms of society as a whole.',
    },
    {
      question: 'Should sexual behaviour be private, or subject to social norms and law?',
      for: [
        'Private: Mill’s harm principle; consenting adults harm no one.',
      ],
      against: [
        'Law must protect from harm: consent, age, exploitation.',
        'Sexual behaviour affects families and children.',
      ],
      judgement: 'Sexual behaviour between consenting adults should be private, but law is needed where consent or harm to others is involved.',
    },
    {
      question: 'Are the normative theories useful in sexual ethics?',
      for: [
        'Kant and situation ethics highlight consent, respect and love.',
        'Utilitarianism focuses on harm, which matches modern law.',
      ],
      against: [
        'Natural law’s conclusions are rejected by many.',
        'The theories give different answers, so they cannot settle debates.',
      ],
      judgement: 'The theories are useful for clarifying values (respect, love, harm), even if they do not agree on conclusions.',
    },
  ],
  essayPlan: {
    question: '“Religious beliefs have no continuing role in sexual ethics.” Discuss.',
    thesis: 'Religious beliefs no longer set society’s norms, but they still have a role in shaping values of commitment and respect.',
    paragraphs: [
      'Traditional teaching: Genesis 2, the commandments, Paul, Humanae Vitae.',
      'Change and secularism: law from 1967 to 2013; the harm principle.',
      'Changes within the churches: Issues in Human Sexuality, blessings, varied positions.',
      'Normative theories: natural law supports tradition; situation ethics and Kant can support change on religious grounds.',
    ],
    conclusion: 'Religious beliefs have a continuing role, not as law for all but as a source of values, especially as churches reinterpret their traditions.',
  },
  terms: [
    ['Premarital sex', 'Sex before marriage.'],
    ['Extramarital sex', 'Sex outside marriage by a married person (adultery).'],
    ['Unitive', 'Bringing a couple together.'],
    ['Procreative', 'Open to having children.'],
    ['Humanae Vitae', 'Paul VI’s 1968 encyclical on marriage and contraception.'],
    ['Secularism', 'The decline of religion’s influence on society and law.'],
    ['Harm principle', 'Mill: power may only be used to prevent harm to others.'],
    ['Concupiscence', 'Disordered desire, according to Augustine.'],
  ],
}
