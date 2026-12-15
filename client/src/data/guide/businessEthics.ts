import type { Guide } from './types'

/** Business ethics. */
export const BUSINESS_ETHICS: Guide = {
  nutshell: [
    'Business ethics asks how businesses should treat their stakeholders: employees, customers, the local community, the country, governments and the environment, as well as shareholders.',
    'Corporate social responsibility (CSR): a business has responsibilities towards the community and environment, not just to make profit. Milton Friedman disagreed: the social responsibility of business is to increase its profits, within the law.',
    'Whistle-blowing: an employee discloses wrongdoing to the employer or the public. It tests the contract of loyalty between employee and employer.',
    '“Good ethics is good business”: ethical decisions are good business decisions, because they build trust and long-term profit.',
    'Globalisation: economies, industries, markets, cultures and policy-making around the world are integrated. It brings growth but also exploitation (Rana Plaza).',
    'The exam asks how Kant and utilitarianism apply, whether CSR is “hypocritical window-dressing”, whether humans can flourish under capitalism and consumerism, and whether globalisation helps or hinders ethics.',
  ],
  checklist: [
    'Corporate social responsibility and its application to stakeholders',
    'Whistle-blowing and the contract between employee and employer',
    'Good ethics is good business: application to shareholders and profit',
    'Globalisation and its impact on stakeholders',
    'Applying Kantian ethics and utilitarianism to business',
  ],
  sections: [
    {
      heading: '1. Corporate social responsibility',
      blocks: [
        { p: 'CSR is the idea that a business has responsibilities towards the community and the environment, not only to its owners. Stakeholders are all those affected by a business.' },
        {
          table: {
            head: ['Stakeholder', 'What responsibility might mean'],
            rows: [
              ['Employees', 'Fair pay, safe conditions, respect'],
              ['Customers', 'Safe products, honest advertising'],
              ['Local community', 'Jobs, not polluting, supporting local projects'],
              ['The country', 'Paying fair taxes'],
              ['Governments', 'Obeying the law, not corrupting officials'],
              ['Environment', 'Sustainability, reducing emissions'],
            ],
          },
        },
        { scholar: 'Milton Friedman, “The Social Responsibility of Business is to Increase its Profits” (New York Times Magazine, 1970)', view: 'Managers are employees of the shareholders; spending their money on social causes is like taxing them without consent. Business should make profit “without deception or fraud” and within the rules of the game. Social goals belong to governments.' },
        { p: 'Indexes such as FTSE4Good set measurable standards (environment, human rights, anti-bribery) for including companies, which encourages real CSR. Crane and Matten’s Business Ethics (2003) is a standard text on stakeholders and CSR.' },
      ],
    },
    {
      heading: '2. Whistle-blowing',
      blocks: [
        { p: 'Whistle-blowing is when an employee discloses wrongdoing (fraud, danger to the public, illegal activity) to the employer or the public. It strains the contract between employee and employer, which involves loyalty and confidentiality.' },
        { p: 'In the UK, the Public Interest Disclosure Act 1998 offers some legal protection. Example: Sherron Watkins warned Enron’s chief executive about accounting fraud before the company’s collapse in 2001.' },
        {
          strengths: ['Protects the public and exposes wrongdoing.', 'Duty to society outweighs loyalty to a company.'],
          weaknesses: ['Whistle-blowers often lose jobs and suffer.', 'Can damage trust and be misused for grudges.'],
        },
      ],
    },
    {
      heading: '3. Good ethics is good business',
      blocks: [
        { p: 'The claim: good business decisions are good ethical decisions. Treating workers and customers well builds loyalty, a good reputation and long-term profit, which benefits shareholders.' },
        { p: 'Evidence for: scandals such as the Volkswagen emissions case (2015) cost billions. Firms with good reputations (fair trade products) can charge more.' },
        { p: 'Evidence against: some firms profit from unethical practices for years; ethics sometimes costs money (a cheaper supplier who uses child labour). If ethics is only good when it pays, it is really self-interest.' },
      ],
    },
    {
      heading: '4. Globalisation',
      blocks: [
        { p: 'Globalisation is the integration of economies, industries, markets, cultures and policy-making around the world. Multinational corporations operate across many countries.' },
        {
          strengths: [
            'Brings jobs, investment and lower prices.',
            'Has lifted millions out of poverty.',
            'Spreads ideas, technology and standards.',
          ],
          weaknesses: [
            'Sweatshops and exploitation in supply chains: the Rana Plaza factory collapse in Bangladesh (2013) killed over 1,100 garment workers.',
            '“Race to the bottom” in wages, safety and tax.',
            'Weakens local cultures and small businesses.',
          ],
        },
      ],
    },
    {
      heading: '5. Applying Kant and utilitarianism',
      blocks: [
        {
          table: {
            head: ['Issue', 'Kantian ethics', 'Utilitarianism'],
            rows: [
              ['General principle', 'Never treat stakeholders merely as means; universalise your maxims', 'Choose the action that produces the greatest good for all stakeholders'],
              ['CSR', 'A duty: workers and customers are ends in themselves', 'Justified if it produces more happiness overall'],
              ['Whistle-blowing', 'A duty of honesty; deception cannot be universalised', 'Justified if the harm prevented outweighs the harm caused'],
              ['Globalisation', 'Exploiting workers treats them as means, so wrong', 'May be justified if it raises total welfare, but must count all those affected'],
              ['Weakness', 'Duties may conflict (loyalty vs honesty)', 'Can justify exploiting a few for the profit of many'],
            ],
          },
        },
        { tip: 'Kant’s formula of humanity is the clearest tool in this topic: exploitation in supply chains is the textbook case of using people merely as means.' },
      ],
    },
  ],
  debates: [
    {
      question: 'Is CSR nothing more than hypocritical window-dressing?',
      for: [
        'Many firms advertise CSR while exploiting suppliers (greenwashing).',
        'If CSR is done because it pays, it is really self-interest.',
        'Friedman: it is a distraction from the real business of profit.',
      ],
      against: [
        'FTSE4Good and similar standards involve real, measurable costs.',
        'Even self-interested CSR improves conditions for stakeholders.',
        'Kant: motive matters, but the outcome still helps people.',
      ],
      judgement: 'Some CSR is window-dressing, but not all; the test is whether it costs the firm something real.',
    },
    {
      question: 'Can humans flourish under capitalism and consumerism?',
      for: [
        'Capitalism has produced unprecedented wealth, health and freedom.',
        'Free markets allow choice and creativity.',
      ],
      against: [
        'Consumerism encourages greed and measures worth by possessions.',
        'Christian teaching: “you cannot serve God and wealth” (Matthew 6:24); Catholic social teaching warns against the idolatry of money.',
        'Aristotle: flourishing comes from virtue, not consumption.',
      ],
      judgement: 'Capitalism provides the material conditions for flourishing, but consumerism undermines it unless balanced by values beyond profit.',
    },
    {
      question: 'Does globalisation encourage or discourage good ethics in business?',
      for: [
        'Encourages: global scrutiny and media exposure make bad practices visible.',
        'International standards (UN Global Compact).',
      ],
      against: [
        'Discourages: supply chains hide exploitation (Rana Plaza).',
        'Firms move to countries with the weakest regulations.',
      ],
      judgement: 'Globalisation increases both the opportunities for exploitation and the pressure against it; whether it encourages ethics depends on consumers, regulators and investors.',
    },
  ],
  essayPlan: {
    question: '“Corporate social responsibility is just window-dressing.” Discuss.',
    thesis: 'CSR is often window-dressing, but it can be genuine when it is measurable and costly, and Kant shows why it matters.',
    paragraphs: [
      'Define CSR and stakeholders; Friedman’s view that profit is business’s only responsibility.',
      'Evidence of window-dressing: greenwashing, Rana Plaza despite CSR policies.',
      'Evidence of genuine CSR: FTSE4Good standards, good ethics is good business.',
      'Kant (motive and treating people as ends) and utilitarianism (outcomes) give different verdicts.',
    ],
    conclusion: 'CSR is not just window-dressing: even when partly self-interested, it can improve the lives of stakeholders, though Kant would say its moral worth depends on doing it from duty.',
  },
  terms: [
    ['Stakeholder', 'Anyone affected by a business.'],
    ['Shareholder', 'An owner of shares in a company.'],
    ['CSR', 'Corporate social responsibility: duties to community and environment.'],
    ['Whistle-blowing', 'Disclosing wrongdoing by an employer.'],
    ['Globalisation', 'Integration of world economies, markets and cultures.'],
    ['Consumerism', 'A culture that values buying and owning goods.'],
    ['Greenwashing', 'Presenting a misleading image of environmental responsibility.'],
    ['Supply chain', 'The network of suppliers that make a product.'],
  ],
}
