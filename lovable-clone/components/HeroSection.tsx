'use client';

import { useState } from 'react';

export default function HeroSection() {
  const [inputValue, setInputValue] = useState('');

  const handleCreate = () => {
    if (inputValue.trim()) {
      console.log('Creating project:', inputValue);
      // Add your project creation logic here
    }
  };

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-blue-50 to-white">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
          Build something 🎨 Lovable
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Create beautiful apps and websites by chatting with AI
        </p>

        <div className="max-w-2xl mx-auto">
          <div className="flex gap-3">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="What do you want to build?"
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              onKeyPress={(e) => e.key === 'Enter' && handleCreate()}
            />
            <button
              onClick={handleCreate}
              className="btn-primary px-6 py-3"
            >
              Create
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
