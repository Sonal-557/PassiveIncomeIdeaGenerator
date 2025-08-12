import React, { useState } from 'react';
import { Sparkles, ArrowRight, Clock, DollarSign, User, Zap } from 'lucide-react';
import { generateIdeas } from '../utils/ideaGenerator';
import { UserInput, PassiveIncomeIdea } from '../types/PassiveIncome';

const IdeaGenerator = () => {
  const [userInput, setUserInput] = useState<UserInput>({
    skills: [],
    timeAvailable: '',
    budget: '',
    interests: []
  });
  const [ideas, setIdeas] = useState<PassiveIncomeIdea[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);

  const skillOptions = [
    'Writing', 'Graphic Design', 'Programming', 'Photography', 'Video Editing',
    'Marketing', 'Teaching', 'Music', 'Art', 'Cooking', 'Fitness', 'Finance',
    'Real Estate', 'E-commerce', 'Social Media', 'Web Development'
  ];

  const interestOptions = [
    'Technology', 'Finance', 'Health & Fitness', 'Travel', 'Food', 'Fashion',
    'Education', 'Entertainment', 'Real Estate', 'Cryptocurrency', 'Art', 'Music'
  ];

  const handleSkillToggle = (skill: string) => {
    setUserInput(prev => ({
      ...prev,
      skills: prev.skills.includes(skill)
        ? prev.skills.filter(s => s !== skill)
        : [...prev.skills, skill]
    }));
  };

  const handleInterestToggle = (interest: string) => {
    setUserInput(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }));
  };

  const handleGenerate = async () => {
    setIsGenerating(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    const generatedIdeas = generateIdeas(userInput);
    setIdeas(generatedIdeas);
    setIsGenerating(false);
  };

  return (
    <section id="generator" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            <Sparkles className="inline-block w-8 h-8 text-emerald-500 mr-2" />
            Passive Income Idea Generator
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Answer a few questions and get personalized passive income recommendations 
            tailored to your unique situation.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Input Form */}
          <div className="space-y-8">
            {/* Skills Section */}
            <div>
              <label className="flex items-center text-lg font-semibold text-gray-900 mb-4">
                <User className="w-5 h-5 mr-2 text-emerald-500" />
                What skills do you have?
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {skillOptions.map(skill => (
                  <button
                    key={skill}
                    onClick={() => handleSkillToggle(skill)}
                    className={`p-3 rounded-lg text-sm font-medium transition-all duration-300 ${
                      userInput.skills.includes(skill)
                        ? 'bg-emerald-500 text-white shadow-lg'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {skill}
                  </button>
                ))}
              </div>
            </div>

            {/* Time Available */}
            <div>
              <label className="flex items-center text-lg font-semibold text-gray-900 mb-4">
                <Clock className="w-5 h-5 mr-2 text-blue-500" />
                How much time can you dedicate?
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {['1-5 hours/week', '5-15 hours/week', '15+ hours/week'].map(time => (
                  <button
                    key={time}
                    onClick={() => setUserInput(prev => ({ ...prev, timeAvailable: time }))}
                    className={`p-4 rounded-lg font-medium transition-all duration-300 ${
                      userInput.timeAvailable === time
                        ? 'bg-blue-500 text-white shadow-lg'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>

            {/* Budget */}
            <div>
              <label className="flex items-center text-lg font-semibold text-gray-900 mb-4">
                <DollarSign className="w-5 h-5 mr-2 text-amber-500" />
                What's your starting budget?
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {['$0-100', '$100-1000', '$1000+'].map(budget => (
                  <button
                    key={budget}
                    onClick={() => setUserInput(prev => ({ ...prev, budget }))}
                    className={`p-4 rounded-lg font-medium transition-all duration-300 ${
                      userInput.budget === budget
                        ? 'bg-amber-500 text-white shadow-lg'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {budget}
                  </button>
                ))}
              </div>
            </div>

            {/* Interests */}
            <div>
              <label className="flex items-center text-lg font-semibold text-gray-900 mb-4">
                <Zap className="w-5 h-5 mr-2 text-purple-500" />
                What interests you?
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {interestOptions.map(interest => (
                  <button
                    key={interest}
                    onClick={() => handleInterestToggle(interest)}
                    className={`p-3 rounded-lg text-sm font-medium transition-all duration-300 ${
                      userInput.interests.includes(interest)
                        ? 'bg-purple-500 text-white shadow-lg'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {interest}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleGenerate}
              disabled={isGenerating || userInput.skills.length === 0}
              className="w-full bg-gradient-to-r from-emerald-500 to-blue-600 text-white py-4 px-8 rounded-xl text-lg font-semibold hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] disabled:opacity-50 disabled:transform-none disabled:hover:shadow-none flex items-center justify-center"
            >
              {isGenerating ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                  Generating Ideas...
                </>
              ) : (
                <>
                  Generate My Ideas
                  <ArrowRight className="w-5 h-5 ml-2" />
                </>
              )}
            </button>
          </div>

          {/* Results */}
          <div>
            {ideas.length > 0 ? (
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Your Personalized Ideas
                </h3>
                {ideas.map((idea, index) => (
                  <div
                    key={index}
                    className="bg-gradient-to-r from-white to-gray-50 p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <h4 className="text-xl font-bold text-gray-900">{idea.title}</h4>
                      <div className="flex items-center space-x-2">
                        <span className="bg-emerald-100 text-emerald-800 text-sm font-medium px-3 py-1 rounded-full">
                          {idea.difficulty}
                        </span>
                        <span className="bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1 rounded-full">
                          ${idea.potentialEarnings}
                        </span>
                      </div>
                    </div>
                    <p className="text-gray-600 mb-4">{idea.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {idea.tags.map(tag => (
                        <span
                          key={tag}
                          className="bg-gray-200 text-gray-700 text-xs font-medium px-2 py-1 rounded"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-gray-50 rounded-xl p-12 text-center">
                <Sparkles className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-600 mb-2">
                  Ready to Generate Ideas?
                </h3>
                <p className="text-gray-500">
                  Fill out the form on the left to get personalized passive income recommendations.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default IdeaGenerator;