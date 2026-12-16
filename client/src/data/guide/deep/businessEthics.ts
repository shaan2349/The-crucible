import type { Upgrade } from './types'

export const BUSINESS_ETHICS: Upgrade = {
  exam: [
    { p: 'Business ethics is a Year 12 applied topic on Paper 2 (Religion and Ethics). Each essay is worth 40 marks: 16 for knowledge (AO1) and 24 for evaluation (AO2). The specification requires you to apply Kantian ethics and utilitarianism, so revise those theories alongside it.' },
    {
      table: {
        head: ['The question asks…', 'What it is really testing'],
        rows: [
          ['“Kantian ethics is more useful than utilitarianism in business.” Discuss.', 'Applying both theories precisely to real business cases, and judging which guides better'],
          ['“Corporate social responsibility is just hypocritical window-dressing.” Discuss.', 'Friedman’s view against stakeholder theory and the evidence from real companies'],
          ['To what extent can human beings flourish under capitalism and consumerism?', 'Smith and rising living standards against alienation, materialism and the evidence on happiness'],
          ['Evaluate whether globalisation encourages good ethics in business.', 'Falling global poverty against the race to the bottom (Rana Plaza)'],
        ],
      },
    },
    { tip: 'Business essays reward real cases. Learn three or four well (Rana Plaza, Volkswagen, Enron, Patagonia) and use them as evidence, not decoration.' },
  ],
  quotes: [
    ['Friedman: the purpose of business', '“There is one and only one social responsibility of business – to use its resources and engage in activities designed to increase its profits so long as it stays within the rules of the game.”', 'Friedman, New York Times Magazine (1970)'],
    ['Friedman: CSR as a front', 'Friedman argued that firms often “cloak” self-interested spending as social responsibility: the view the specification calls “hypocritical window-dressing”.', 'Friedman (1970); OCR specification'],
    ['Smith: self-interest serves others', '“It is not from the benevolence of the butcher, the brewer, or the baker that we expect our dinner, but from their regard to their own interest.”', 'Adam Smith, The Wealth of Nations (1776)'],
    ['Stakeholder theory', 'A business is responsible to everyone affected by it (employees, customers, suppliers, communities), not just shareholders.', 'R. Edward Freeman, Strategic Management: A Stakeholder Approach (1984)'],
    ['A Kantian view of business', 'Businesses must respect the dignity of employees and customers, never using them merely as means to profit.', 'Norman Bowie, Business Ethics: A Kantian Perspective (1999)'],
    ['Cost-benefit gone wrong', 'Ford judged it cheaper to pay for burn injuries and deaths than to fix the Pinto’s fuel tank.', 'Grimshaw v Ford Motor Co (1981)'],
    ['Globalisation’s cost', 'The Rana Plaza garment factory in Bangladesh collapsed, killing over 1,100 workers making clothes for Western brands.', 'Rana Plaza (2013)'],
    ['Deception for profit', 'Volkswagen fitted software to cheat diesel emissions tests on about 11 million cars.', 'Volkswagen emissions scandal (2015)'],
    ['Consumerism and well-being', 'People who prize wealth and possessions report lower well-being.', 'Tim Kasser, The High Price of Materialism (2002)'],
    ['Having and being', 'Modern society is organised around “having” rather than “being”.', 'Erich Fromm, To Have or To Be? (1976)'],
    ['Globalisation’s critics', 'Globalisation has often been managed in the interests of rich countries and finance.', 'Joseph Stiglitz, Globalization and Its Discontents (2002)'],
  ],
  deep: [
    {
      id: 'apply',
      deck: 'Kant or utilitarianism?',
      question: 'How do Kantian ethics and utilitarianism apply to business, and which is more useful?',
      asked: ['‘Kantian ethics is more useful than utilitarianism in business ethics.’ Discuss.', 'Evaluate the application of utilitarianism to business ethics.'],
      line: 'Utilitarianism fits how businesses already reason (costs and benefits), which is both its usefulness and its danger: the Ford Pinto shows cost-benefit reasoning approving harm. Kant gives the limits that cost-benefit lacks (no deception, no exploitation), so Kant is the more useful framework, with utilitarian reasoning working inside it.',
      moves: [
        {
          point: 'Utilitarianism suits business: decisions already weigh costs and benefits for many stakeholders, and Mill’s concern for the general happiness supports CSR, fair wages and avoiding harm to communities.',
          reply: 'Cost-benefit reasoning can approve terrible things. Ford calculated that paying compensation for burn deaths was cheaper than fixing the Pinto’s fuel tank. If the numbers favour harm, act utilitarianism goes with them.',
          counter: 'A rule utilitarian would say businesses that put prices on customers’ lives destroy trust, and a rule against it maximises happiness. But this repair imports a Kantian-looking limit.',
        },
        {
          point: 'Kant: never treat people merely as means. This forbids deceptive advertising (Volkswagen’s emissions cheating), exploitative wages and unsafe conditions, whatever the profit.',
          reply: 'Business necessarily uses people as means: employees work for wages, customers provide revenue. If any use is wrong, business is impossible.',
          counter: 'Kant forbids using people merely as means. A fair contract, freely agreed with honest information, treats both sides as ends too. Bowie applies this to argue that respect for workers and customers is compatible with profit.',
        },
      ],
      judgement: 'Utilitarianism is useful for weighing the outcomes of business decisions, but dangerous on its own, because cost-benefit reasoning can price human lives. Kant is more useful as the basic framework, since his limits (no deception, no exploitation) are exactly what business scandals violate. The best approach is Kantian limits with utilitarian weighing inside them.',
      traps: [
        'Applying the theories in general terms. Use a real case for each.',
        'Saying Kant forbids using people as means: he forbids using them merely as means.',
      ],
      hint: 'Apply each theory to a real case (Ford Pinto, Volkswagen), then judge which gives the better framework.',
      model:
        'Utilitarianism suits business so well that its dangers are easy to miss. Businesses already weigh costs and benefits, and Mill’s concern for the general happiness supports fair wages and care for communities affected by a firm’s decisions. But cost-benefit reasoning will approve harm whenever the numbers favour it, as when Ford concluded it was cheaper to pay compensation for burn deaths than to redesign the Pinto’s fuel tank. A rule utilitarian could reply that a rule against pricing customers’ lives maximises trust and so happiness, but this repair borrows a limit of exactly the kind Kant provides from the start. The formula of humanity forbids treating people merely as means, which condemns Volkswagen’s deliberate deception of regulators and customers over emissions, however profitable. The obvious objection, that all business uses people as means, fails because Kant forbids only using them merely as means: a fair wage, freely agreed with honest information, treats a worker as an end as well. Kantian ethics is therefore the more useful framework for business, because its limits are precisely what business scandals break, but within those limits, utilitarian weighing of costs and benefits remains the right way to choose between legitimate options.',
      why: [
        'Each theory is applied to a real case, not described in general.',
        'It answers the obvious objection to Kant with the exact wording (“merely”).',
        'The judgement combines the theories in a justified structure.',
      ],
      cards: [
        ['argument', 'Why utilitarianism suits business reasoning', 'Businesses already weigh costs and benefits for many stakeholders.'],
        ['argument', 'The Ford Pinto shows…', 'Cost-benefit reasoning can approve harm: paying for deaths was judged cheaper than fixing the car.'],
        ['argument', 'How the formula of humanity applies to advertising', 'Deceptive advertising uses customers merely as means.'],
        ['argument', 'The Volkswagen scandal (2015)', 'Software cheated diesel emissions tests on about 11 million cars.'],
        ['argument', 'The reply to “all business uses people as means”', 'Kant forbids using them merely as means; fair, honest contracts treat both sides as ends.'],
        ['who', 'Who wrote Business Ethics: A Kantian Perspective (1999)?', 'Norman Bowie.'],
        ['debate', 'The judgement: Kant or utilitarianism in business?', 'Kantian limits, with utilitarian weighing inside them.'],
      ],
    },
    {
      id: 'window-dressing',
      deck: 'CSR: window-dressing?',
      question: 'Is corporate social responsibility just “hypocritical window-dressing” for profit?',
      asked: ['‘Corporate social responsibility is nothing more than hypocritical window-dressing.’ Discuss.', 'Evaluate Friedman’s view of the social responsibility of business.'],
      line: 'Much CSR is window-dressing, as Friedman said, but that does not make it worthless or hypocritical in every case. Where CSR changes how a company actually operates and costs it something, it is real; Friedman’s deeper claim, that profit is business’s only duty, is the weaker part of his view.',
      moves: [
        {
          point: 'Friedman: a manager spending shareholders’ money on social causes is spending other people’s money without their consent. Business’s only responsibility is to make profit within the law; social goals belong to governments and individuals.',
          reply: 'Freeman’s stakeholder theory: businesses affect employees, customers, suppliers and communities, and have duties to all of them, not just shareholders. The law alone cannot anticipate every harm.',
          counter: 'Friedman’s concern about accountability remains: unelected managers deciding social priorities is not obviously better than leaving them to democratic government.',
        },
        {
          point: 'Evidence of window-dressing: “greenwashing”, glossy sustainability reports from companies with poor records, and CSR budgets tiny compared with marketing.',
          reply: 'Some CSR is real and costly: Patagonia’s founder transferred ownership of the company to a trust and charity in 2022 so that profits fund climate work. Fairtrade sourcing and Living Wage commitments change real outcomes.',
          counter: 'Even sincere CSR often pays: customers and workers reward it. But that a good action is also profitable does not make it hypocritical. Kant would ask about the motive; a utilitarian would care that the outcome is good either way.',
        },
      ],
      judgement: 'CSR is sometimes window-dressing, and Friedman’s phrase rightly warns against confusing public relations with responsibility. But it is not just window-dressing: where CSR changes operations at real cost, it reflects genuine duties to stakeholders. Friedman’s narrower claim, that profit is business’s only responsibility, is the weakest part of his argument, because the law cannot foresee every harm business can do.',
      traps: [
        'Misquoting Friedman: he did not oppose obeying the law or ethics; he said profit “within the rules of the game”.',
        'Treating “profitable” as the same as “hypocritical”. A good act can also pay.',
      ],
      hint: 'Separate Friedman’s two claims: that CSR is often fake, and that profit is business’s only duty.',
      model:
        'Friedman’s attack on corporate social responsibility contains two claims that should be judged separately. The first, that much CSR is what the specification calls “hypocritical window-dressing”, is often true: greenwashing, glossy sustainability reports from heavy polluters and charity budgets dwarfed by advertising show that CSR can be public relations disguised as virtue. The second, that business has “one and only one social responsibility”, to increase profits within the rules of the game, is weaker. Friedman’s best argument is about accountability: managers who spend shareholders’ money on causes they choose are spending other people’s money without consent. But Freeman’s stakeholder theory exposes the gap in this view, since businesses affect employees, suppliers and communities in ways no law can fully anticipate, and “within the rules” leaves those people unprotected wherever the rules are weak, as the Rana Plaza collapse in Bangladesh showed. Nor is all CSR window-dressing: Patagonia’s transfer of the company’s ownership to a climate trust cost its founder control of his own firm. That responsible business sometimes also pays does not make it hypocritical, any more than an honest shopkeeper is a hypocrite for being trusted. CSR is therefore sometimes window-dressing, but Friedman is wrong that responsibility to stakeholders is never real, and wrong that profit is business’s only duty.',
      why: [
        'It separates Friedman’s two claims and gives a different verdict on each.',
        'Evidence works on both sides (greenwashing; Patagonia; Rana Plaza).',
        'It answers the “profitable means hypocritical” confusion precisely.',
      ],
      cards: [
        ['quote', 'Friedman (1970): “There is one and only one social responsibility of business…', '…to use its resources and engage in activities designed to increase its profits so long as it stays within the rules of the game.”'],
        ['argument', 'Friedman’s accountability argument', 'Managers spending on social causes spend shareholders’ money without their consent.'],
        ['who', 'Who developed stakeholder theory (1984)?', 'R. Edward Freeman.'],
        ['term', 'Stakeholder', 'Anyone affected by a business: employees, customers, suppliers, communities, shareholders.'],
        ['term', 'Greenwashing', 'Presenting a company as environmentally responsible without real change.'],
        ['argument', 'An example of costly, genuine CSR', 'Patagonia’s founder transferred the company to a climate trust and charity (2022).'],
        ['argument', 'Why “profitable” does not mean “hypocritical”', 'A good action can also pay; the outcome is good either way, and the motive may be sincere.'],
        ['debate', 'The judgement on CSR', 'Sometimes window-dressing, but not only; profit is not business’s only duty.'],
      ],
    },
    {
      id: 'flourish',
      deck: 'flourishing under capitalism',
      question: 'Can human beings flourish under capitalism and consumerism?',
      asked: ['To what extent can human beings flourish under capitalism and consumerism?', '‘Consumerism prevents human flourishing.’ Discuss.'],
      line: 'Capitalism has made flourishing possible for billions by ending extreme poverty; consumerism, a cultural attitude it encourages, tends to undermine flourishing once basic needs are met. People can flourish under capitalism, but not by living as consumers.',
      moves: [
        {
          point: 'Smith: markets turn self-interest into public benefit (“not from the benevolence of the butcher…”). Capitalism has raised living standards, health and life expectancy, and extreme poverty fell from over a third of the world’s population in 1990 to around a tenth by 2015.',
          reply: 'Flourishing is more than wealth. Marx argued that capitalism alienates workers from their work, its products and each other; Fromm said it organises life around “having” rather than “being”.',
          counter: 'Alienation is not inevitable under capitalism: worker ownership, meaningful work and good employment law exist within market economies. Marx’s critique fits some workplaces much better than others.',
        },
        {
          point: 'Consumerism: the belief that buying things brings happiness. Kasser found that people who prize wealth and possessions report lower well-being, and the Easterlin paradox suggests happiness stops rising with income once basic needs are met.',
          reply: 'Consumer choice also expresses freedom and creativity, and many goods (books, travel, music) contribute to flourishing.',
          counter: 'Goods can support flourishing; consumerism, which makes acquiring them the goal of life, does not. The distinction is between using wealth for a good life and mistaking wealth for one.',
        },
      ],
      judgement: 'Capitalism makes human flourishing possible on a scale no other system has achieved, by meeting basic needs. Consumerism undermines it, by teaching people to seek in possessions what possessions cannot give. Humans can flourish under capitalism, but only by resisting the consumerist values it promotes.',
      traps: [
        'Treating capitalism and consumerism as the same thing. The specification names both because they differ.',
        'Using only Marx. The evidence on wealth and happiness is more persuasive to modern examiners.',
      ],
      hint: 'Separate capitalism (an economic system) from consumerism (a value system), and judge each.',
      model:
        'The question runs together two things that need separating: capitalism, an economic system, and consumerism, the belief that buying things brings happiness. Capitalism has a strong claim to have made flourishing possible. Smith argued that markets turn self-interest into public benefit, and the evidence is striking: extreme poverty fell from over a third of the world’s population in 1990 to around a tenth by 2015, with gains in health and life expectancy that make every other kind of flourishing possible. Marx’s charge that capitalism alienates workers from their work and from each other has force, but it fits some workplaces far better than others, and market economies also contain worker cooperatives and meaningful employment. Consumerism is harder to defend. Kasser found that people who prize wealth and possessions report lower well-being, and the Easterlin paradox suggests that once basic needs are met, rising income brings little lasting happiness. Fromm’s distinction between “having” and “being” captures why: possessions can support a good life, but cannot constitute one. Human beings can therefore flourish under capitalism, because it meets the needs on which flourishing depends, but not as consumers: the system succeeds only when people resist the values it so readily encourages.',
      why: [
        'It separates the two terms the question runs together, which is the key move.',
        'It uses economic and psychological evidence, not just theory.',
        'The judgement reaches different verdicts on capitalism and consumerism, and explains why.',
      ],
      cards: [
        ['quote', 'Smith: “It is not from the benevolence of the butcher, the brewer, or the baker that we expect our dinner…', '…but from their regard to their own interest.” (Wealth of Nations, 1776)'],
        ['argument', 'The fall in extreme poverty under global capitalism', 'From over a third of the world in 1990 to around a tenth by 2015.'],
        ['term', 'Alienation (Marx)', 'Workers estranged from their work, its products, each other and their own nature.'],
        ['who', 'Who contrasted “having” and “being” (1976)?', 'Erich Fromm.'],
        ['who', 'Whose research found materialistic values linked to lower well-being?', 'Tim Kasser, The High Price of Materialism (2002).'],
        ['term', 'Easterlin paradox', 'Beyond a point, rising income does not bring lasting rises in happiness.'],
        ['debate', 'The judgement on flourishing under capitalism', 'Capitalism makes flourishing possible; consumerism undermines it.'],
      ],
    },
    {
      id: 'globalisation',
      deck: 'globalisation',
      question: 'Does globalisation encourage or discourage good ethics as the foundation of good business?',
      asked: ['Evaluate whether globalisation encourages good ethics in business.', '‘Globalisation leads to a race to the bottom.’ Discuss.'],
      line: 'Globalisation creates pressure in both directions: competition pushes costs (and standards) down, while global media, consumers and supply-chain rules push them up. On balance it discourages good ethics where regulation is weak, unless consumers and governments make good ethics the price of access to markets.',
      moves: [
        {
          point: 'Race to the bottom: companies move production to where labour is cheapest and regulation weakest. The Rana Plaza collapse (2013), which killed over 1,100 garment workers making clothes for Western brands, is the result.',
          reply: 'Globalisation has also brought jobs and growth to poor countries; manufacturing work, even poorly paid, has lifted millions out of extreme poverty, especially in Asia.',
          counter: 'Both are true: globalisation reduces poverty and creates dangerous conditions. The ethical question is not whether to globalise but under what rules.',
        },
        {
          point: 'Globalisation can spread good ethics: a scandal anywhere is reported everywhere, and global brands depend on reputation. After Rana Plaza, the Bangladesh Accord on fire and building safety was signed by many brands.',
          reply: 'Reputation only works when consumers care and can see; most supply chains are long and hidden, and price usually wins at the till.',
          counter: 'This is why regulation matters: laws such as the UK Modern Slavery Act (2015), which requires large companies to report on slavery in their supply chains, make good ethics a condition of doing business rather than a marketing choice.',
        },
      ],
      judgement: 'Globalisation itself is ethically neutral: it amplifies whatever incentives exist. Where regulation is weak and consumers do not look, it discourages good ethics (the race to the bottom). Where law and public pressure follow companies across borders, it encourages it. So good ethics becomes the foundation of good business under globalisation only when governments and consumers make it so.',
      traps: [
        'Writing only about harms. Globalisation’s effect on poverty is the strongest point for the other side.',
        'Forgetting the “good ethics is good business” idea, which the specification names.',
      ],
      hint: 'Weigh the race to the bottom against reputation and regulation, using one real case.',
      model:
        'Globalisation pushes business ethics in two directions at once. Competition across borders rewards firms that cut costs, and costs are lowest where wages are low and regulation weak, which produces the race to the bottom: the collapse of the Rana Plaza factory in Bangladesh in 2013, killing over 1,100 workers making clothes for Western brands, is its starkest result. Yet the same process has brought jobs to poor countries on a scale that has lifted millions out of extreme poverty, so condemning globalisation outright ignores its greatest benefit. Globalisation also creates pressure upwards: a disaster in one country is reported everywhere, and brands that depend on reputation have reason to care, which is why many signed the Bangladesh Accord on building safety after Rana Plaza. But reputation is a weak force when supply chains are long and hidden and price decides most purchases, so it works best when backed by law, as with the UK Modern Slavery Act’s requirement that large companies report on their supply chains. Globalisation is therefore neither good nor bad for business ethics in itself; it amplifies whatever incentives exist, and good ethics becomes the foundation of good business only where governments and consumers make it the price of access to their markets.',
      why: [
        'It weighs harms and benefits with evidence on both sides.',
        'It follows one case (Rana Plaza) through to its consequences.',
        'The judgement identifies the condition on which the answer depends.',
      ],
      cards: [
        ['term', 'Race to the bottom', 'Competition that pushes companies to seek the lowest wages and weakest regulation.'],
        ['argument', 'The Rana Plaza collapse (2013)', 'A Bangladesh garment factory collapsed, killing over 1,100 workers making clothes for Western brands.'],
        ['argument', 'The Bangladesh Accord', 'An agreement on fire and building safety signed by many brands after Rana Plaza.'],
        ['argument', 'The strongest point for globalisation', 'It has brought jobs and growth that lifted millions out of extreme poverty.'],
        ['argument', 'What the UK Modern Slavery Act (2015) requires', 'Large companies must report on slavery in their supply chains.'],
        ['who', 'Who wrote Globalization and Its Discontents (2002)?', 'Joseph Stiglitz.'],
        ['debate', 'The judgement on globalisation', 'Neutral in itself: it encourages good ethics only where law and consumers demand it.'],
      ],
    },
  ],
  essayPlan: {
    question: '‘Corporate social responsibility is nothing more than hypocritical window-dressing.’ Discuss.',
    thesis: 'Much CSR is window-dressing, but not all of it, and Friedman’s deeper claim that profit is business’s only duty is the weaker part of his argument.',
    paragraphs: [
      'Friedman’s case: profit within the rules; the accountability argument; greenwashing as evidence.',
      'Stakeholder theory (Freeman): duties to all affected, because law cannot foresee every harm (Rana Plaza).',
      'Genuine CSR at real cost (Patagonia); “profitable” is not the same as “hypocritical”.',
      'Kant and utilitarianism applied: motive matters to Kant; outcomes to the utilitarian; both condemn Volkswagen.',
      'Globalisation: reputation and regulation make CSR more than a choice (Modern Slavery Act).',
    ],
    conclusion: 'CSR can be window-dressing, but responsibility to stakeholders is real; business has duties beyond profit because the rules of the game are never complete.',
  },
}
