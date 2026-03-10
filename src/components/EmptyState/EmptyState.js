import React from 'react';

const EmptyState = ({ onStartQuiz }) => {
  return (
    <div className="flex-1 flex items-center justify-center p-8 bg-gradient-to-br from-dark-300 to-dark-100">
      <div className="max-w-lg text-center">
        {/* Icon */}
        <div className="w-24 h-24 mx-auto mb-8 bg-gradient-to-br from-primary-500 to-pink-500 rounded-full flex items-center justify-center animate-pulse-slow shadow-lg shadow-primary-500/30">
          <svg className="w-12 h-12 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M9 18V5l12-2v13" />
            <circle cx="6" cy="18" r="3" />
            <circle cx="18" cy="16" r="3" />
          </svg>
        </div>
        
        {/* Title */}
        <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-primary-400 via-pink-400 to-primary-400 bg-clip-text text-transparent">
          Welcome to 90s Music Trivia!
        </h1>
        
        {/* Description */}
        <p className="text-gray-400 text-lg leading-relaxed mb-8">
          Test your knowledge of the greatest decade in music! From grunge to pop, 
          hip-hop to R&B — let's see how well you remember the 90s hits.
        </p>

        {/* Features */}
        <div className="flex justify-center gap-8 mb-10">
          <div className="flex flex-col items-center gap-2">
            <span className="text-3xl">🎤</span>
            <span className="text-sm text-gray-500 font-medium">90s Music Questions</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <span className="text-3xl">📊</span>
            <span className="text-sm text-gray-500 font-medium">Track Your Score</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <span className="text-3xl">💬</span>
            <span className="text-sm text-gray-500 font-medium">Chat-Based Quiz</span>
          </div>
        </div>

        {/* Start Button */}
        <button 
          className="btn-primary inline-flex items-center gap-3 text-lg px-8 py-4"
          onClick={onStartQuiz}
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Start New Quiz Session
        </button>

        {/* Hint */}
        <p className="text-gray-600 text-sm mt-6">
          Or select a previous quiz session from the sidebar
        </p>
      </div>
    </div>
  );
};

export default EmptyState;
