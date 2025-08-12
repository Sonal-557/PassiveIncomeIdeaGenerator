import React from 'react';
import { BookOpen, Video, FileText, Users, ExternalLink, Download } from 'lucide-react';

const Resources = () => {
  const resources = [
  {
    icon: <BookOpen className="w-6 h-6" />,
    title: 'Complete Passive Income Guide',
    description: 'A comprehensive 50-page guide covering all passive income strategies',
    type: 'PDF Guide',
    color: 'bg-blue-500',
    link: 'https://www.smartpassiveincome.com/downloads/'
  },
  {
    icon: <Video className="w-6 h-6" />,
    title: 'Video Course Library',
    description: 'Step-by-step video tutorials for each passive income method',
    type: 'Video Series',
    color: 'bg-purple-500',
    link: 'https://www.adobe.com/express/templates/video/business'
  },
  {
    icon: <FileText className="w-6 h-6" />,
    title: 'Business Plan Templates',
    description: 'Ready-to-use templates for starting your passive income business',
    type: 'Templates',
    color: 'bg-emerald-500',
    link: 'https://www.hubspot.com/free-business-tools'
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: 'Community Forum',
    description: 'Connect with other passive income entrepreneurs and share experiences',
    type: 'Community',
    color: 'bg-amber-500',
    link: 'https://www.freecodecamp.org/'
  }
];


  const tools = [
  {
    name: 'Income Tracker',
    description: 'Track your passive income streams and monitor growth',
    features: ['Monthly Reports', 'Goal Setting', 'Performance Analytics'],
    link: 'https://www.ziggma.com/dividend-tracker/' // Dividend & income tracking tool :contentReference[oaicite:2]{index=2}
  },
  {
    name: 'ROI Calculator',
    description: 'Calculate potential returns on your passive income investments',
    features: ['Investment Analysis', 'Risk Assessment', 'Profit Projections'],
    link: 'https://www.calculator.net/roi-calculator.html' // Straightforward ROI tool :contentReference[oaicite:3]{index=3}
  },
  {
    name: 'Idea Validator',
    description: 'Validate your passive income ideas before investing time',
    features: ['Market Research', 'Competition Analysis', 'Feasibility Score'],
    link: 'https://founderpal.ai/idea-validator' // Fast AI business idea validator :contentReference[oaicite:4]{index=4}
  }
];



  return (
    <section id="resources" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Resources & Tools
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Everything you need to succeed in building passive income streams. 
            From guides to calculators, we've got you covered.
          </p>
        </div>

        {/* Resource Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {resources.map((resource, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] group"
            >
              <div className={`${resource.color} w-12 h-12 rounded-lg flex items-center justify-center mb-4 text-white group-hover:scale-110 transition-transform duration-300`}>
                {resource.icon}
              </div>
              
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                {resource.title}
              </h3>
              
              <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                {resource.description}
              </p>
              
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-gray-500 bg-gray-100 px-2 py-1 rounded">
                  {resource.type}
                </span>
                <a
  href={resource.link}
  target="_blank"
  rel="noopener noreferrer"
  className="text-emerald-600 hover:text-emerald-700 font-medium text-sm flex items-center"
>
  Access
  <ExternalLink className="w-4 h-4 ml-1" />
</a>
              </div>
            </div>
          ))}
        </div>

        {/* Tools Section */}
        <div className="bg-white rounded-2xl p-8 shadow-lg">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Free Business Tools
          </h3>
          
          <div className="grid md:grid-cols-3 gap-8">
            {tools.map((tool, index) => (
              <div key={index} className="text-center">
                <div className="bg-gradient-to-r from-emerald-100 to-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Download className="w-8 h-8 text-emerald-600" />
                </div>
                
                <h4 className="text-lg font-bold text-gray-900 mb-2">
                  {tool.name}
                </h4>
                
                <p className="text-gray-600 text-sm mb-4">
                  {tool.description}
                </p>
                
                <ul className="space-y-1 mb-6">
                  {tool.features.map((feature, idx) => (
                    <li key={idx} className="text-xs text-gray-500 flex items-center justify-center">
                      <div className="w-1 h-1 bg-emerald-500 rounded-full mr-2"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <a
  href={tool.link}
  target="_blank"
  rel="noopener noreferrer"
  className="w-full inline-block text-center bg-gradient-to-r from-emerald-500 to-blue-600 text-white py-2 px-4 rounded-lg text-sm font-semibold hover:shadow-lg transition-all duration-300"
>
  Use Tool
</a>

              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Resources;