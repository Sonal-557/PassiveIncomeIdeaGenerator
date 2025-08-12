import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import IdeaGenerator from './components/IdeaGenerator';
import Categories from './components/Categories';
import SuccessStories from './components/SuccessStories';
import Resources from './components/Resources';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <Header />
      <Hero />
      <IdeaGenerator />
      <Categories />
      <SuccessStories />
      <Resources />
      <Newsletter />
      <Footer />
    </div>
  );
}

export default App;