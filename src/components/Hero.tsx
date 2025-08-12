import React, { useEffect, useState } from 'react';
import { TrendingUp, Clock, Target } from 'lucide-react';

const Hero = () => {
  const [successRate, setSuccessRate] = useState<number | null>(null);

  useEffect(() => {
    // You can fetch real data here later – this is placeholder logic
    const totalStories = 0; // Set to 0 for now since no stories yet
    const successfulStories = 0;

    if (totalStories === 0) {
      setSuccessRate(null); // Means no data yet
    } else {
      const rate = Math.round((successfulStories / totalStories) * 100);
      setSuccessRate(rate);
    }
  }, []);

  return (
    <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Turn Your Skills Into
            <span className="bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent block">
              Passive Income Streams
            </span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
            Discover personalized passive income opportunities that match your unique skills, 
            available time, and budget. Start building wealth while you sleep.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-gradient-to-r from-emerald-500 to-blue-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:shadow-xl transition-all duration-300 transform hover:scale-105">
              Generate My Ideas
            </button>
            <button className="border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-full text-lg font-semibold hover:border-emerald-500 hover:text-emerald-600 transition-all duration-300">
              Learn More
            </button>
          </div>
        </div>

        {/* Stats (3 cards only) */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-8 mb-16">
          <div className="text-center">
            <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <TrendingUp className="w-8 h-8 text-emerald-500 mx-auto mb-3" />
              <div className="text-2xl font-bold text-gray-900">50+</div>
              <div className="text-gray-600">Income Ideas</div>
            </div>
          </div>
          <div className="text-center">
            <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <Clock className="w-8 h-8 text-amber-500 mx-auto mb-3" />
              <div className="text-2xl font-bold text-gray-900">24/7</div>
              <div className="text-gray-600">Earning Potential</div>
            </div>
          </div>
          <div className="text-center">
            <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <Target className="w-8 h-8 text-purple-500 mx-auto mb-3" />
              <div className="text-2xl font-bold text-gray-900">
                {successRate !== null ? `${successRate}%` : 'No Stories Yet'}
              </div>
              <div className="text-gray-600">Success Rate</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
