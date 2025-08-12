import React, { useState } from 'react';
import { Menu, X, DollarSign } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm border-b border-gray-200 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-r from-emerald-500 to-blue-600 p-2 rounded-lg">
              <DollarSign className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent">
              PassiveWealth
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#generator" className="text-gray-700 hover:text-emerald-600 transition-colors font-medium">
              Generator
            </a>
            <a href="#categories" className="text-gray-700 hover:text-emerald-600 transition-colors font-medium">
              Categories
            </a>
            <a href="#stories" className="text-gray-700 hover:text-emerald-600 transition-colors font-medium">
              Success Stories
            </a>
            <a href="#resources" className="text-gray-700 hover:text-emerald-600 transition-colors font-medium">
              Resources
            </a>
            <button className="bg-gradient-to-r from-emerald-500 to-blue-600 text-white px-6 py-2 rounded-full hover:shadow-lg transition-all duration-300 font-medium">
              Get Started
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <nav className="flex flex-col space-y-4">
              <a href="#generator" className="text-gray-700 hover:text-emerald-600 transition-colors font-medium">
                Generator
              </a>
              <a href="#categories" className="text-gray-700 hover:text-emerald-600 transition-colors font-medium">
                Categories
              </a>
              <a href="#stories" className="text-gray-700 hover:text-emerald-600 transition-colors font-medium">
                Success Stories
              </a>
              <a href="#resources" className="text-gray-700 hover:text-emerald-600 transition-colors font-medium">
                Resources
              </a>
              <button className="bg-gradient-to-r from-emerald-500 to-blue-600 text-white px-6 py-2 rounded-full hover:shadow-lg transition-all duration-300 font-medium self-start">
                Get Started
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;