import { UserInput, PassiveIncomeIdea } from '../types/PassiveIncome';

const ideaDatabase: PassiveIncomeIdea[] = [
  {
    title: 'Online Course Creation',
    description: 'Create and sell educational courses on platforms like Udemy, Teachable, or your own website.',
    difficulty: 'Intermediate',
    potentialEarnings: '500-5000/month',
    tags: ['Education', 'Digital', 'Scalable'],
    category: 'Digital Products',
    initialInvestment: '$100-200',
    timeToProfit: '3-6 months'
  },
  {
    title: 'Stock Photography',
    description: 'Sell your photos on stock photography websites like Shutterstock, Adobe Stock, and Getty Images.',
    difficulty: 'Beginner',
    potentialEarnings: '100-1500/month',
    tags: ['Photography', 'Creative', 'Flexible'],
    category: 'Creative Assets',
    initialInvestment: '$50-300',
    timeToProfit: '1-3 months'
  },
  {
    title: 'Dividend Stock Portfolio',
    description: 'Build a diversified portfolio of dividend-paying stocks for regular passive income.',
    difficulty: 'Intermediate',
    potentialEarnings: '200-2000/month',
    tags: ['Finance', 'Long-term', 'Stable'],
    category: 'Investments',
    initialInvestment: '$1000+',
    timeToProfit: '6-12 months'
  },
  {
    title: 'YouTube Channel Monetization',
    description: 'Create content on YouTube and monetize through ads, sponsorships, and affiliate marketing.',
    difficulty: 'Intermediate',
    potentialEarnings: '300-3000/month',
    tags: ['Video', 'Content', 'Social Media'],
    category: 'Content Creation',
    initialInvestment: '$200-500',
    timeToProfit: '6-12 months'
  },
  {
    title: 'Affiliate Marketing Website',
    description: 'Create a niche website that promotes products and earns commissions through affiliate links.',
    difficulty: 'Intermediate',
    potentialEarnings: '200-2500/month',
    tags: ['Marketing', 'Website', 'Commission'],
    category: 'Online Business',
    initialInvestment: '$100-300',
    timeToProfit: '4-8 months'
  },
  {
    title: 'Print-on-Demand Products',
    description: 'Design and sell custom products like t-shirts, mugs, and phone cases without inventory.',
    difficulty: 'Beginner',
    potentialEarnings: '150-1200/month',
    tags: ['Design', 'E-commerce', 'Creative'],
    category: 'Creative Assets',
    initialInvestment: '$0-100',
    timeToProfit: '2-4 months'
  },
  {
    title: 'Real Estate Investment Trust (REIT)',
    description: 'Invest in REITs to earn passive income from real estate without owning physical properties.',
    difficulty: 'Beginner',
    potentialEarnings: '100-800/month',
    tags: ['Real Estate', 'Investment', 'Passive'],
    category: 'Investments',
    initialInvestment: '$500+',
    timeToProfit: '1-3 months'
  },
  {
    title: 'Digital Template Store',
    description: 'Create and sell digital templates for presentations, websites, or social media.',
    difficulty: 'Intermediate',
    potentialEarnings: '200-1800/month',
    tags: ['Design', 'Templates', 'Digital'],
    category: 'Digital Products',
    initialInvestment: '$50-150',
    timeToProfit: '2-5 months'
  },
  {
    title: 'Peer-to-Peer Lending',
    description: 'Lend money through P2P platforms and earn interest on your investments.',
    difficulty: 'Intermediate',
    potentialEarnings: '100-600/month',
    tags: ['Finance', 'Lending', 'Returns'],
    category: 'Investments',
    initialInvestment: '$1000+',
    timeToProfit: '1-2 months'
  },
  {
    title: 'App Development',
    description: 'Create mobile apps and monetize through ads, in-app purchases, or subscriptions.',
    difficulty: 'Advanced',
    potentialEarnings: '500-5000/month',
    tags: ['Technology', 'Mobile', 'Programming'],
    category: 'Digital Products',
    initialInvestment: '$200-1000',
    timeToProfit: '6-12 months'
  }
];

export const generateIdeas = (input: UserInput): PassiveIncomeIdea[] => {
  const { skills, timeAvailable, budget, interests } = input;
  
  // Simple matching algorithm based on user input
  const matchedIdeas = ideaDatabase.filter(idea => {
    let score = 0;
    
    // Match skills
    const skillKeywords = skills.map(s => s.toLowerCase());
    const ideaText = (idea.title + ' ' + idea.description + ' ' + idea.tags.join(' ')).toLowerCase();
    
    skillKeywords.forEach(skill => {
      if (ideaText.includes(skill) || 
          (skill === 'writing' && ideaText.includes('content')) ||
          (skill === 'programming' && ideaText.includes('app')) ||
          (skill === 'photography' && ideaText.includes('photo')) ||
          (skill === 'graphic design' && ideaText.includes('design'))) {
        score += 3;
      }
    });
    
    // Match interests
    const interestKeywords = interests.map(i => i.toLowerCase());
    interestKeywords.forEach(interest => {
      if (ideaText.includes(interest) ||
          (interest === 'technology' && ideaText.includes('app')) ||
          (interest === 'finance' && ideaText.includes('investment'))) {
        score += 2;
      }
    });
    
    // Match time commitment
    if (timeAvailable === '1-5 hours/week' && idea.difficulty === 'Beginner') {
      score += 2;
    } else if (timeAvailable === '5-15 hours/week' && idea.difficulty === 'Intermediate') {
      score += 2;
    } else if (timeAvailable === '15+ hours/week' && idea.difficulty === 'Advanced') {
      score += 2;
    }
    
    // Match budget
    const budgetMatch = budget === '$0-100' && idea.initialInvestment.includes('$0-100') ||
                       budget === '$100-1000' && (idea.initialInvestment.includes('$100') || idea.initialInvestment.includes('$200')) ||
                       budget === '$1000+' && idea.initialInvestment.includes('$1000');
    
    if (budgetMatch) {
      score += 2;
    }
    
    return score > 0;
  });
  
  // Sort by relevance and return top 5
  return matchedIdeas
    .sort(() => Math.random() - 0.5) // Add some randomness
    .slice(0, 5);
};