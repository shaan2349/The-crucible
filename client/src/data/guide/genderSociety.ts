import type { Guide } from './types'

/** Gender and society. */
export const GENDER_SOCIETY: Guide = {
  nutshell: [
    'The topic is about how changing views of gender and gender roles have affected Christian thought and practice.',
    'Traditional Christian teaching gives men and women different but complementary roles in the family and society. Key texts: Ephesians 5:22–33 (wives and husbands) and Mulieris Dignitatem 18–19 (John Paul II on the dignity of women and motherhood).',
    'Secular views, especially liberal feminism, argue for equality of opportunity and challenge fixed gender roles.',
    'Christians have both adapted (women priests in the Church of England, egalitarian marriage) and challenged (Catholic teaching on complementarity and motherhood) these changes.',
    'Issues include motherhood and parenthood, and different types of family (single-parent, blended, same-sex).',
    'The exam asks whether Christian teaching should resist secular views of gender, whether equality has undermined Christian roles, whether motherhood is liberating or restricting, and whether family is entirely cultural.',
  ],
  checklist: [
    'Christian teaching on the roles of men and women in the family and society: Ephesians 5:22–33',
    'Christian teaching: Mulieris Dignitatem 18–19',
    'Christian responses to secular views: adapting and challenging',
    'Issues of motherhood and parenthood',
    'Issues of different types of family',
  ],
  sections: [
    {
      heading: '1. Key teachings',
      blocks: [
        { quote: 'Be subject to one another out of reverence for Christ.', source: 'Ephesians 5:21' },
        { p: 'Ephesians 5:22–33: wives are to be subject to their husbands “as you are to the Lord”, for the husband is the head of the wife as Christ is head of the Church. Husbands must love their wives “just as Christ loved the church and gave himself up for her”, as they love their own bodies.' },
        {
          table: {
            head: ['Reading', 'Interpretation'],
            rows: [
              ['Traditional (complementarian)', 'Men and women are equal in dignity but have different roles: husbands lead with self-giving love, wives submit.'],
              ['Egalitarian', 'Verse 21 (mutual submission) is the key; the rest reflects first-century household codes, not timeless rules.'],
              ['Feminist critique', 'The passage has been used to justify male domination and even abuse.'],
            ],
          },
        },
        { p: 'Mulieris Dignitatem (“On the Dignity of Women”, Pope John Paul II, 1988), paragraphs 18–19: motherhood is linked to the personal structure of a woman and involves a special openness to new life and to the person. Women have a special “genius” for caring for the human person. Mary is the model: her motherhood is both physical and spiritual. Spiritual motherhood is open to all women, including those who are not mothers (such as religious sisters).' },
        { p: 'John Paul II also wrote that Ephesians 5 should be read as mutual subjection, which was new for official teaching. Catholic teaching holds that men and women are equal in dignity but complementary in role, and keeps the priesthood male.' },
      ],
    },
    {
      heading: '2. Secular views and Christian responses',
      blocks: [
        { p: 'Secular liberal feminism (Rosemarie Tong, Feminist Thought, chapter 1) argues that women should have equal rights and opportunities in education, work and public life. Laws such as the Equal Pay Act (1970), the Sex Discrimination Act (1975) and the Equality Act (2010) reflect this. Simone de Beauvoir argued that gender roles are made by society: “one is not born, but rather becomes, a woman”.' },
        {
          table: {
            head: ['Christians who adapted', 'Christians who challenged'],
            rows: [
              ['Church of England ordained women priests (1994) and bishops (2014)', 'Catholic and Orthodox Churches keep a male priesthood'],
              ['Marriage services offer the option of mutual vows rather than the wife promising to “obey”', 'Some evangelicals defend male headship in the home'],
              ['Many churches accept single parents, cohabiting couples and blended families', 'Catholic teaching emphasises the family based on marriage between a man and a woman'],
              ['Some churches accept same-sex couples and their families', 'Concern that secular views treat gender as purely chosen'],
            ],
          },
        },
      ],
    },
    {
      heading: '3. Motherhood, parenthood and family',
      blocks: [
        { p: 'Motherhood: traditional Christian teaching honours motherhood as a vocation (Mary as a model). Some feminists, such as Shulamith Firestone, saw biological motherhood as the root of women’s oppression; others celebrate it as a source of power and value, but insist it should be chosen, not imposed.' },
        { p: 'Parenthood: modern Christian thinking increasingly emphasises shared parenthood, with fathers as active carers, which fits mutual submission.' },
        {
          table: {
            head: ['Type of family', 'Description'],
            rows: [
              ['Nuclear', 'Two married parents and their children'],
              ['Extended', 'Several generations living together or close'],
              ['Single-parent', 'One parent raising children'],
              ['Blended (reconstituted)', 'Parents with children from previous relationships'],
              ['Same-sex', 'Two parents of the same sex'],
            ],
          },
        },
        { p: 'Christian responses vary: the Catholic Church stresses that every child has a right to a mother and father; others emphasise that love and stability matter more than the form of the family. Jesus himself redefined family: “whoever does the will of God is my brother and sister and mother” (Mark 3:35).' },
        { tip: 'Use Neil Messer (SCM Study Guide to Christian Ethics, ch. 8) to show Christians on both sides of these debates, rather than presenting one “Christian view”.' },
      ],
    },
  ],
  debates: [
    {
      question: 'Should official Christian teaching resist secular views of gender?',
      for: [
        'Christian teaching is based on revelation, not social fashion.',
        'Complementarity protects the value of motherhood and family.',
      ],
      against: [
        'Christianity itself teaches equality: “there is no longer male and female … in Christ Jesus” (Galatians 3:28).',
        'Resistance makes churches seem irrelevant and unjust.',
      ],
      judgement: 'Christian teaching should not simply follow secular views, but it should accept the equality its own scriptures teach.',
    },
    {
      question: 'Have secular views of gender equality undermined Christian gender roles?',
      for: [
        'Traditional roles (male headship, women at home) have largely disappeared.',
      ],
      against: [
        'Many Christians see equality as fulfilling Christian teaching (Ephesians 5:21; Galatians 3:28).',
        'Churches have adapted roles rather than abandoned values.',
      ],
      judgement: 'Secular equality has changed Christian roles, but it has not so much undermined them as forced churches to rediscover their egalitarian roots.',
    },
    {
      question: 'Is motherhood liberating or restricting?',
      for: [
        'Liberating: a source of meaning, dignity and power (Mulieris Dignitatem).',
      ],
      against: [
        'Restricting: when imposed, it limits women’s choices and careers (Firestone).',
      ],
      judgement: 'Motherhood is liberating when freely chosen and supported, and restricting when imposed as a woman’s only role.',
    },
    {
      question: 'Is the idea of family entirely culturally determined?',
      for: [
        'Family forms vary across history and cultures.',
        'De Beauvoir: roles are made by society.',
      ],
      against: [
        'Biology: children need care from adults; families exist in every culture.',
        'Christian teaching: the family is part of God’s design (Genesis 2:24).',
      ],
      judgement: 'The form of the family is largely cultural, but its core purpose, the care of children and committed love, is universal.',
    },
  ],
  essayPlan: {
    question: '“Christian teaching on gender roles is outdated.” Discuss.',
    thesis: 'Some Christian teaching on gender roles reflects ancient cultures and is outdated, but its core values of mutual love and dignity are not.',
    paragraphs: [
      'Ephesians 5: submission and headship versus mutual submission.',
      'Mulieris Dignitatem: dignity and motherhood; complementarity.',
      'Secular feminism and how churches have adapted (women priests) or resisted.',
      'Motherhood and the family: liberating or restricting? Different types of family.',
    ],
    conclusion: 'Christian teaching on fixed gender roles is outdated, but its teaching on mutual self-giving love and the dignity of women and men is not, and can even challenge secular culture.',
  },
  terms: [
    ['Complementarity', 'Men and women equal in dignity but different in roles.'],
    ['Egalitarianism', 'Equality of roles as well as dignity.'],
    ['Patriarchy', 'A society structured around male power.'],
    ['Headship', 'The husband’s leadership in marriage (Ephesians 5).'],
    ['Mutual submission', 'Ephesians 5:21: being subject to one another.'],
    ['Mulieris Dignitatem', 'John Paul II’s 1988 letter on the dignity of women.'],
    ['Liberal feminism', 'Seeks equal rights and opportunities for women.'],
    ['Blended family', 'A family including children from previous relationships.'],
  ],
}
