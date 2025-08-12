export interface UserInput {
  skills: string[];
  timeAvailable: string;
  budget: string;
  interests: string[];
}

export interface PassiveIncomeIdea {
  title: string;
  description: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  potentialEarnings: string;
  tags: string[];
  category: string;
  initialInvestment: string;
  timeToProfit: string;
}