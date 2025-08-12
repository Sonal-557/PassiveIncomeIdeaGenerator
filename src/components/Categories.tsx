import React from 'react';
import { 
  Laptop, Home, TrendingUp, Camera, PenTool, 
  Globe, ShoppingCart, BookOpen, Music, Coins
} from 'lucide-react';

const Categories = () => {
  const categories = [
    {
      icon: <Laptop className="w-8 h-8" />,
      title: 'Digital Products',
      description: 'Create and sell courses, ebooks, templates, and software',
      examples: ['Online Courses', 'Stock Photos', 'Digital Templates', 'Mobile Apps'],
      potentialEarnings: '$100-10K/month',
      color: 'from-blue-400 to-blue-600'
    },
    {
      icon: <Home className="w-8 h-8" />,
      title: 'Real Estate',
      description: 'Generate rental income through property investments',
      examples: ['Rental Properties', 'REITs', 'Airbnb Hosting', 'Real Estate Crowdfunding'],
      potentialEarnings: '$500-5K/month',
      color: 'from-emerald-400 to-emerald-600'
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: 'Investments',
      description: 'Build wealth through stocks, bonds, and dividend income',
      examples: ['Dividend Stocks', 'Index Funds', 'Bonds', 'Peer-to-Peer Lending'],
      potentialEarnings: '$50-2K/month',
      color: 'from-purple-400 to-purple-600'
    },
    {
      icon: <Camera className="w-8 h-8" />,
      title: 'Content Creation',
      description: 'Monetize your creativity through various media channels',
      examples: ['YouTube Channel', 'Stock Photography', 'Podcast Sponsorships', 'Blog Monetization'],
      potentialEarnings: '$200-3K/month',
      color: 'from-pink-400 to-pink-600'
    },
    {
      icon: <PenTool className="w-8 h-8" />,
      title: 'Creative Assets',
      description: 'Sell your creative work on multiple platforms',
      examples: ['Print-on-Demand', 'Stock Illustrations', 'Music Licensing', 'Art Prints'],
      potentialEarnings: '$100-1.5K/month',
      color: 'from-amber-400 to-amber-600'
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: 'Online Business',
      description: 'Build automated online revenue streams',
      examples: ['Affiliate Marketing', 'Dropshipping', 'Membership Sites', 'SaaS Products'],
      potentialEarnings: '$300-5K/month',
      color: 'from-indigo-400 to-indigo-600'
    }
  ];

  return (
    <section id="categories" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Passive Income Categories
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore different types of passive income streams and find the ones 
            that align with your skills and interests.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] group"
            >
              <div className={`bg-gradient-to-r ${category.color} w-16 h-16 rounded-xl flex items-center justify-center mb-6 text-white group-hover:scale-110 transition-transform duration-300`}>
                {category.icon}
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {category.title}
              </h3>
              
              <p className="text-gray-600 mb-4 leading-relaxed">
                {category.description}
              </p>
              
              <div className="mb-4">
                <h4 className="font-semibold text-gray-900 mb-2">Examples:</h4>
                <ul className="space-y-1">
                  {category.examples.map((example, idx) => (
                    <li key={idx} className="text-sm text-gray-600 flex items-center">
                      <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full mr-2"></div>
                      {example}
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="pt-4 border-t border-gray-100">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-500">Potential Earnings</span>
                  <span className="text-lg font-bold text-emerald-600">
                    {category.potentialEarnings}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;