import React, { useState } from 'react';
import { Star, DollarSign, Calendar } from 'lucide-react';

const SuccessStories = () => {
  const [stories, setStories] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    title: '',
    income: '',
    timeToSuccess: '',
    story: '',
    category: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newStory = { ...formData, rating: 5 };
    setStories([newStory, ...stories]);
    setFormData({
      name: '',
      title: '',
      income: '',
      timeToSuccess: '',
      story: '',
      category: ''
    });
  };

  return (
    <section id="stories" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            Share Your Success Story
          </h2>
          <p className="text-gray-600 text-lg">
            Inspire others by sharing how you built your passive income stream.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-gray-50 p-6 rounded-xl shadow mb-16">
          <div className="grid md:grid-cols-2 gap-4 mb-4">
            <input name="name" value={formData.name} onChange={handleChange} placeholder="Your Name" required className="p-3 border rounded w-full" />
            <input name="title" value={formData.title} onChange={handleChange} placeholder="Your Title (e.g., YouTuber)" required className="p-3 border rounded w-full" />
            <input name="income" value={formData.income} onChange={handleChange} placeholder="Monthly Income" required className="p-3 border rounded w-full" />
            <input name="timeToSuccess" value={formData.timeToSuccess} onChange={handleChange} placeholder="Time to Success" required className="p-3 border rounded w-full" />
            <input name="category" value={formData.category} onChange={handleChange} placeholder="Category (e.g., Investments)" required className="p-3 border rounded w-full" />
          </div>
          <textarea name="story" value={formData.story} onChange={handleChange} placeholder="Your Story" required className="p-3 border rounded w-full mb-4" rows="4" />
          <button type="submit" className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded font-semibold transition-all w-full">
            Share My Story
          </button>
        </form>

        {/* Display the stories */}
        <div className="grid md:grid-cols-2 gap-8">
          {stories.map((story, index) => (
            <div key={index} className="bg-white border border-gray-200 rounded-2xl p-6 shadow">
              <div className="mb-2">
                <h3 className="text-xl font-bold text-gray-900">{story.name}</h3>
                <p className="text-emerald-600">{story.title}</p>
                <div className="flex mt-2">
                  {[...Array(story.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                  ))}
                </div>
              </div>
              <p className="italic text-gray-600 mb-4">"{story.story}"</p>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 p-3 rounded">
                  <div className="flex items-center text-sm text-gray-500">
                    <DollarSign className="w-4 h-4 mr-1" />
                    Monthly Income
                  </div>
                  <div className="text-lg font-bold text-emerald-600">{story.income}</div>
                </div>
                <div className="bg-gray-50 p-3 rounded">
                  <div className="flex items-center text-sm text-gray-500">
                    <Calendar className="w-4 h-4 mr-1" />
                    Time to Success
                  </div>
                  <div className="text-lg font-bold text-blue-600">{story.timeToSuccess}</div>
                </div>
              </div>
              <div className="mt-2 text-xs text-gray-500">
                Category: <span className="font-medium">{story.category}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SuccessStories;









// import React from 'react';
// import { Star, TrendingUp, DollarSign, Calendar } from 'lucide-react';

// const SuccessStories = () => {
//   const stories = [
//     // {
//     //   name: 'Sarah Chen',
//     //   title: 'Online Course Creator',
//     //   image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400',
//     //   income: '$12,000/month',
//     //   timeToSuccess: '8 months',
//     //   story: 'Started with a photography course and now has 5 different courses generating consistent passive income.',
//     //   category: 'Digital Products',
//     //   rating: 5
//     // },
//     // {
//     //   name: 'Marcus Johnson',
//     //   title: 'Real Estate Investor',
//     //   image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400',
//     //   income: '$8,500/month',
//     //   timeToSuccess: '18 months',
//     //   story: 'Built a portfolio of 4 rental properties using strategic financing and now enjoys steady monthly income.',
//     //   category: 'Real Estate',
//     //   rating: 5
//     // },
//     // {
//     //   name: 'Emily Rodriguez',
//     //   title: 'YouTube Content Creator',
//     //   image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400',
//     //   income: '$6,200/month',
//     //   timeToSuccess: '14 months',
//     //   story: 'Grew her cooking channel to 250K subscribers and monetizes through ads, sponsorships, and affiliate marketing.',
//     //   category: 'Content Creation',
//     //   rating: 5
//     // },
//     // {
//     //   name: 'David Kim',
//     //   title: 'Dividend Investor',
//     //   image: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=400',
//     //   income: '$3,800/month',
//     //   timeToSuccess: '3 years',
//     //   story: 'Built a diversified dividend portfolio that now generates enough passive income to cover his living expenses.',
//     //   category: 'Investments',
//     //   rating: 5
//     // }
//   ];

//   return (
//     <section id="stories" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
//       <div className="max-w-7xl mx-auto">
//         <div className="text-center mb-16">
//           <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
//             Success Stories
//           </h2>
//           <p className="text-xl text-gray-600 max-w-3xl mx-auto">
//             Real people achieving financial freedom through passive income streams. 
//             Get inspired by their journeys and learn from their strategies.
//           </p>
//         </div>

//         <div className="grid md:grid-cols-2 gap-8">
//           {stories.map((story, index) => (
//             <div
//               key={index}
//               className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200"
//             >
//               <div className="flex items-start space-x-4 mb-6">
//                 <img
//                   src={story.image}
//                   alt={story.name}
//                   className="w-16 h-16 rounded-full object-cover"
//                 />
//                 <div className="flex-1">
//                   <h3 className="text-xl font-bold text-gray-900">{story.name}</h3>
//                   <p className="text-emerald-600 font-medium">{story.title}</p>
//                   <div className="flex items-center mt-2">
//                     {[...Array(story.rating)].map((_, i) => (
//                       <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
//                     ))}
//                   </div>
//                 </div>
//                 <span className="bg-emerald-100 text-emerald-800 text-sm font-medium px-3 py-1 rounded-full">
//                   {story.category}
//                 </span>
//               </div>

//               <p className="text-gray-600 mb-6 leading-relaxed italic">
//                 "{story.story}"
//               </p>

//               <div className="grid grid-cols-2 gap-4">
//                 <div className="bg-white p-4 rounded-lg">
//                   <div className="flex items-center mb-2">
//                     <DollarSign className="w-5 h-5 text-emerald-500 mr-2" />
//                     <span className="text-sm font-medium text-gray-500">Monthly Income</span>
//                   </div>
//                   <span className="text-2xl font-bold text-emerald-600">{story.income}</span>
//                 </div>
//                 <div className="bg-white p-4 rounded-lg">
//                   <div className="flex items-center mb-2">
//                     <Calendar className="w-5 h-5 text-blue-500 mr-2" />
//                     <span className="text-sm font-medium text-gray-500">Time to Success</span>
//                   </div>
//                   <span className="text-2xl font-bold text-blue-600">{story.timeToSuccess}</span>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>

//         <div className="mt-12 w-full flex justify-center items-center">
//   <a
//     href="#start-form"  // 👈 This scrolls to the section with id="start-form"
//     className="bg-gradient-to-r from-emerald-500 to-blue-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:shadow-xl transition-all duration-300 transform hover:scale-105"
//   >
//     Start Your Success Story
//   </a>
// </div>
// <section id="start-form" className="mt-20 bg-white p-8 rounded-xl shadow-lg max-w-3xl mx-auto">
//   <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Tell Us Your Success Story</h3>
//   <p className="text-gray-600 mb-6 text-center">We’d love to hear how you achieved financial freedom 💸</p>

//   <form>
//     <div className="mb-4">
//       <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Your Name</label>
//       <input
//         type="text"
//         id="name"
//         name="name"
//         className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500"
//         placeholder="Enter your name"
//       />
//     </div>

//     <div className="mb-4">
//       <label htmlFor="story" className="block text-sm font-medium text-gray-700 mb-1">Your Story</label>
//       <textarea
//         id="story"
//         name="story"
//         rows="6"
//         className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500"
//         placeholder="Share your journey with us..."
//       ></textarea>
//     </div>

//     <button
//       type="submit"
//       className="w-full bg-gradient-to-r from-emerald-500 to-blue-600 text-white font-semibold py-2 rounded-lg hover:shadow-xl transition-all duration-300"
//     >
//       Submit Story
//     </button>
//   </form>
// </section>



//       </div>
//     </section>
//   );
// };

// export default SuccessStories;