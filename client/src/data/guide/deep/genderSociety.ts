import type { Upgrade } from './types'

export const GENDER_SOCIETY: Upgrade = {
  exam: [
    { p: 'Gender and society is a Year 13 topic on Paper 3 (Developments in Christian Thought). Each essay is worth 40 marks: 16 for knowledge (AO1) and 24 for evaluation (AO2). It covers the effects of changing views of gender and gender roles on Christian thought and practice, Christian teaching on the family and motherhood, and secular views of gender.' },
    {
      table: {
        head: ['The question asks…', 'What it is really testing'],
        rows: [
          ['‘Christian teaching on gender should resist secular views.’ Discuss.', 'Complementarity and tradition against equality and adaptation'],
          ['‘Secular views of gender equality have undermined Christian gender roles.’ Discuss.', 'Whether equality destroys or renews Christian teaching'],
          ['‘Motherhood is liberating, not restricting.’ Discuss.', 'Christian ideals of motherhood against feminist critiques'],
          ['‘The family is entirely culturally determined.’ Discuss.', 'Christian teaching on the family as natural and God-given against social construction'],
        ],
      },
    },
    { tip: 'Christian teaching is not one view. Distinguish complementarian teaching (equal dignity, different roles: Mulieris Dignitatem) from egalitarian Christianity (Galatians 3:28, women bishops). Most top answers use the tension between them.' },
  ],
  quotes: [
    ['Male and female', '“So God created mankind in his own image…male and female he created them.”', 'Genesis 1:27'],
    ['After the Fall', '“Your desire will be for your husband, and he will rule over you.”', 'Genesis 3:16'],
    ['Wives and husbands', '“Wives, submit yourselves to your own husbands as you do to the Lord…Husbands, love your wives, just as Christ loved the church.”', 'Ephesians 5:22, 25'],
    ['All one in Christ', '“There is neither Jew nor Gentile, neither slave nor free, nor is there male and female, for you are all one in Christ Jesus.”', 'Galatians 3:28'],
    ['Mulieris Dignitatem', 'Men and women are equal in dignity but complementary; women have a particular “feminine genius”.', 'Pope John Paul II, Mulieris Dignitatem (1988)'],
    ['The domestic church', 'The Christian family is a “domestic church”, the first school of faith and love.', 'Pope John Paul II, Familiaris Consortio (1981)'],
    ['De Beauvoir', '“One is not born, but rather becomes, a woman.”', 'Simone de Beauvoir, The Second Sex (1949)'],
    ['Motherhood as institution', 'Motherhood as experience can be fulfilling; motherhood as an institution controlled by men has restricted women.', 'Adrienne Rich, Of Woman Born (1976)'],
    ['Women priests and bishops', 'The Church of England ordained women priests from 1994 and consecrated its first woman bishop in 2015.', 'Church of England'],
    ['A capable wife', 'The “wife of noble character” runs a household, trades, buys land and “speaks with wisdom”.', 'Proverbs 31:10–31'],
  ],
  deep: [
    {
      id: 'resist',
      deck: 'resist secular views?',
      question: 'Should Christian teaching on gender resist secular views?',
      asked: ['‘Christian teaching on gender should resist secular views.’ Discuss.', 'Evaluate whether secular views of gender equality have undermined Christian gender roles.'],
      line: 'Christian teaching should not simply adopt or resist secular views, but test them against its own sources. Secular equality has often recovered something genuinely Christian (Galatians 3:28, equal dignity in Genesis 1:27), which the Church had obscured; but where secular views deny any meaning to bodily sex, many Christians have reason to resist.',
      moves: [
        {
          point: 'Resist: Christian teaching rests on revelation, not culture. Complementarity (Mulieris Dignitatem) holds that men and women are equal in dignity but different in role, reflecting God’s design in Genesis. Secular views change with fashion.',
          reply: 'Christian teaching on gender has itself been shaped by culture: “he will rule over you” (Genesis 3:16) describes the consequence of the Fall, not God’s design. Galatians 3:28 points to equality in Christ.',
          counter: 'Complementarians agree on equal dignity; they disagree only about roles. The question is whether different roles are God-given or cultural.',
        },
        {
          point: 'Secular equality has led Christians to rediscover their own sources: the Church of England ordained women priests (1994) and bishops (2015), arguing from scripture and tradition, not only from culture.',
          reply: 'The Catholic and Orthodox Churches have not changed, holding that the male priesthood follows Christ’s choice of male apostles; the Church of England change divided the Anglican Communion.',
          counter: 'This shows the question is genuinely disputed within Christianity, not simply a contest between Christianity and secular society.',
        },
      ],
      judgement: 'Christian teaching should neither simply resist nor simply adopt secular views of gender, but test them against scripture and tradition. Secular equality has helped Christians recover the equal dignity of Genesis 1:27 and Galatians 3:28, which the Church often obscured. But Christianity has its own account of the body and of marriage, and where secular views conflict with it, Christians have reason to keep their own.',
      traps: [
        'Treating “Christian teaching” as one view. Churches disagree deeply.',
        'Assuming secular views are one view either. Feminists disagree too.',
      ],
      hint: 'Ask whether secular equality contradicts or recovers Christian sources.',
      model:
        'The question assumes a clear opposition between Christian and secular views of gender, but the reality is more complicated. The case for resistance holds that Christian teaching rests on revelation rather than culture: men and women are equal in dignity but complementary, as John Paul II argued in Mulieris Dignitatem, reflecting God’s design in Genesis, whereas secular views change with fashion. Yet Christian teaching has itself been shaped by culture. The line “he will rule over you” in Genesis 3 describes the consequence of the Fall rather than God’s original intention, and Paul wrote that in Christ “there is neither…male and female”. When the Church of England ordained women priests in 1994 and consecrated its first woman bishop in 2015, it argued from scripture and tradition, not just from secular pressure, suggesting that secular equality helped Christians recover something genuinely their own. The Catholic and Orthodox Churches disagree, holding that Christ’s choice of male apostles sets a pattern for the priesthood, which shows the question is disputed within Christianity itself. Christian teaching should therefore neither simply resist nor simply adopt secular views, but test them against its own sources. Where secular equality echoes Genesis 1:27 and Galatians 3:28, it has helped the Church to correct itself; where secular views conflict with Christian teaching on the body and marriage, Christians have their own reasons to keep that teaching.',
      why: [
        'It challenges the opposition assumed in the question.',
        'It uses scripture on both sides and reads Genesis 3:16 precisely.',
        'It shows disagreement within Christianity, using real Church decisions.',
      ],
      cards: [
        ['quote', 'Genesis 1:27: “So God created mankind in his own image…', '…male and female he created them.”'],
        ['quote', 'Genesis 3:16: “Your desire will be for your husband…', '…and he will rule over you.”'],
        ['argument', 'How egalitarians read Genesis 3:16', 'As the consequence of the Fall, not God’s design.'],
        ['term', 'Complementarity', 'Men and women are equal in dignity but have different, complementary roles.'],
        ['argument', 'Mulieris Dignitatem (1988)', 'Equal dignity, complementarity, and the “feminine genius”.'],
        ['argument', 'The Church of England and women', 'Women priests from 1994; first woman bishop consecrated 2015.'],
        ['debate', 'The judgement on resisting secular views', 'Neither resist nor adopt: test them against Christian sources.'],
      ],
    },
    {
      id: 'motherhood',
      deck: 'is motherhood liberating?',
      question: 'Is motherhood liberating or restricting?',
      asked: ['‘Motherhood is liberating, not restricting.’ Discuss.', 'Evaluate Christian teaching on motherhood.'],
      line: 'Motherhood can be liberating as an experience, a source of meaning and love that Christian teaching honours. But as an institution that confines women to the home and defines them by it, it has been restricting. Rich’s distinction shows the answer depends on whether motherhood is chosen and supported.',
      moves: [
        {
          point: 'Christian teaching honours motherhood: Mary as the mother of God, the family as the “domestic church” (Familiaris Consortio), and John Paul II’s “feminine genius” of care. Many mothers find it the most meaningful part of their lives.',
          reply: 'De Beauvoir: women have been defined by their reproductive role, which confines them to the home and keeps them from public life and independence. Christian idealisation can reinforce this.',
          counter: 'Christian teaching does not require women to be only mothers: Proverbs 31 praises a woman who runs a household and trades in the market.',
        },
        {
          point: 'Rich: motherhood as experience can be deeply fulfilling; motherhood as an institution, controlled by men and society, has restricted women.',
          reply: 'Some feminists argue that motherhood will always limit women’s freedom because of its demands.',
          counter: 'Many of these demands come from how society organises care (lack of childcare, unequal sharing by fathers), not from motherhood itself.',
        },
      ],
      judgement: 'Motherhood is neither simply liberating nor simply restricting. As a freely chosen and supported experience, it can be among the most meaningful parts of a life, as Christian teaching affirms. As an institution that defines women by it and confines them to the home, it has restricted them. Christian teaching liberates when it honours motherhood without making it women’s only calling.',
      traps: [
        'Treating feminist views as uniformly hostile to motherhood.',
        'Using only Catholic teaching. Proverbs 31 and Galatians 3:28 widen the Christian picture.',
      ],
      hint: 'Use Rich’s distinction between experience and institution.',
      model:
        'Christian teaching has always honoured motherhood. Mary is venerated as the mother of God, John Paul II described the family as a “domestic church” and spoke of women’s “feminine genius” for care, and many mothers describe motherhood as the most meaningful part of their lives. De Beauvoir, however, argued that women have been defined by their reproductive role, which confined them to the home and kept them from independence and public life, and Christian idealisation of motherhood has sometimes reinforced this. Adrienne Rich offers a useful distinction between motherhood as an experience, which can be profoundly fulfilling, and motherhood as an institution controlled by men and society, which has restricted women. This suggests the question cannot be answered in general. Whether motherhood liberates or restricts depends on whether it is freely chosen and supported, and on whether women are defined by it. Christian teaching need not restrict: the woman praised in Proverbs 31 runs a household, buys land and trades, and Galatians 3:28 makes identity in Christ more fundamental than gender. Some feminists reply that motherhood’s demands will always limit freedom, but many of these demands come from how society organises care, such as unequal sharing by fathers, rather than from motherhood itself. Motherhood is therefore liberating as a chosen and supported experience, but restricting as an institution that defines women by it.',
      why: [
        'It uses Rich’s distinction to structure the answer.',
        'It widens Christian teaching beyond the Catholic sources.',
        'It separates the demands of motherhood from how society organises care.',
      ],
      cards: [
        ['term', 'Domestic church', 'John Paul II: the Christian family as the first school of faith and love.'],
        ['quote', 'De Beauvoir (1949): “One is not born…', '…but rather becomes, a woman.”'],
        ['argument', 'De Beauvoir on motherhood', 'Women have been defined by reproduction and confined to the home.'],
        ['who', 'Who distinguished motherhood as experience from motherhood as institution (1976)?', 'Adrienne Rich, Of Woman Born.'],
        ['argument', 'Proverbs 31 as evidence', 'The noble wife runs a household, trades and buys land.'],
        ['argument', 'Where the restrictions of motherhood often come from', 'How society organises care, not motherhood itself.'],
        ['debate', 'The judgement on motherhood', 'Liberating as chosen experience; restricting as defining institution.'],
      ],
    },
    {
      id: 'culture',
      deck: 'is the family culturally made?',
      question: 'Is the idea of the family entirely culturally determined?',
      asked: ['‘The family is entirely culturally determined.’ Discuss.', 'Evaluate Christian teaching on the family.'],
      line: 'Much about the family is cultural: its size, the roles within it, and who counts as family have all varied widely, including within the Bible. But not entirely: the bond between parents and children, and the need for committed care, are found in every culture, which supports the Christian claim that the family has a natural, God-given basis.',
      moves: [
        {
          point: 'Social construction: family forms vary enormously across history and cultures (extended, nuclear, polygamous, single-parent, same-sex). Even the Bible shows polygamy (Abraham, Jacob, David) and very different household structures.',
          reply: 'Some features are universal: children need long-term care, and every culture has institutions for raising them and committing partners to each other.',
          counter: 'Universal needs do not fix one form of family: the needs can be met by many arrangements.',
        },
        {
          point: 'Christian teaching sees the family as created by God: marriage from Genesis 2:24 (“one flesh”), and the family as a “domestic church” (Familiaris Consortio).',
          reply: 'Jesus relativised the family: “Who are my mother and my brothers?…Whoever does God’s will is my brother and sister and mother” (Mark 3:33–35). Christian community can be a new family.',
          counter: 'This shows the Christian view is not simply the traditional nuclear family, but it still affirms committed bonds of care as basic to human life.',
        },
      ],
      judgement: 'The family is largely, but not entirely, culturally determined. Its forms and roles have varied enormously, even in the Bible. But the needs it meets (long-term care for children, committed bonds between people) are universal, supporting the Christian claim that family life has a natural basis. Jesus’ own teaching suggests Christianity should care more about these bonds than about any one cultural form.',
      traps: [
        'Assuming the Christian view is the 1950s nuclear family.',
        'Ignoring Mark 3:33–35, which shows Jesus relativising the family.',
      ],
      hint: 'Separate the forms of family (cultural) from the needs it meets (universal).',
      model:
        'There is strong evidence that the family is culturally shaped. Its forms have varied enormously across history and cultures: extended, nuclear, polygamous, single-parent and same-sex families are all found, and the Bible itself records polygamy among Abraham, Jacob and David, and household structures very different from the modern nuclear family. Roles within the family have changed too, with the decline of the male breadwinner model in recent decades. But it does not follow that the family is entirely cultural. Some features are universal: human children need many years of care, and every known culture has institutions for raising them and for binding partners in commitment. These needs can be met by many arrangements, so they do not fix one form of family, but they do suggest family life has a natural basis, which fits the Christian view that it is part of God’s creation, from the “one flesh” of Genesis 2:24 to the “domestic church” of Familiaris Consortio. Strikingly, Jesus himself relativised the family, asking “Who are my mother and my brothers?” and answering that whoever does God’s will is his family. This shows that the Christian view is not simply the traditional nuclear family. The family is therefore largely, but not entirely, culturally determined: its forms vary, but the bonds of care it provides are universal, and those bonds are what Christian teaching most deeply affirms.',
      why: [
        'It uses biblical evidence (polygamy) for the cultural view, which is unexpected.',
        'It separates forms from needs, which structures the judgement.',
        'It uses Jesus’ teaching to show the Christian view is not the nuclear family.',
      ],
      cards: [
        ['argument', 'Evidence that the family is culturally shaped', 'Forms vary widely; the Bible records polygamy (Abraham, Jacob, David).'],
        ['argument', 'Evidence that the family has a natural basis', 'Children everywhere need long-term care; every culture has institutions for it.'],
        ['quote', 'Genesis 2:24: a man is united to his wife…', '…“and they become one flesh”.'],
        ['quote', 'Mark 3:35: Jesus says…', '…“Whoever does God’s will is my brother and sister and mother.”'],
        ['argument', 'What Mark 3:33–35 shows', 'Jesus relativised the biological family in favour of God’s family.'],
        ['argument', 'The difference between forms and needs', 'Needs are universal; the forms that meet them are cultural.'],
        ['debate', 'The judgement on the family', 'Largely but not entirely cultural; the bonds of care are universal.'],
      ],
    },
  ],
  essayPlan: {
    question: '‘Christian teaching on gender should resist secular views.’ Discuss.',
    thesis: 'Christian teaching should test secular views against its own sources, neither simply resisting nor adopting them.',
    paragraphs: [
      'Christian teaching: Genesis 1–3, Ephesians 5, Galatians 3:28; complementarity and Mulieris Dignitatem.',
      'Secular views: de Beauvoir and equality; challenges to fixed roles.',
      'Where equality recovers Christian sources: women priests and bishops.',
      'Motherhood and the family: Rich’s distinction; Jesus relativising the family.',
      'Where Christians may resist: bodily sex and marriage.',
    ],
    conclusion: 'Secular equality has helped the Church correct itself, but Christianity keeps its own account of the body and the family.',
  },
}
