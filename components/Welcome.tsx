import React from 'react';
import { Heart, ArrowRight } from 'lucide-react';
import { AppStage } from '../types';

interface WelcomeProps {
  setStage: (stage: AppStage) => void;
}

const Welcome: React.FC<WelcomeProps> = ({ setStage }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[100dvh] text-center p-4">
      <div className="animate-float mb-8">
        <Heart className="text-red-500 fill-red-500 w-32 h-32 drop-shadow-xl" />
      </div>
      
      <h1 className="text-5xl md:text-6xl font-bold text-pink-600 mb-6 drop-shadow-sm">
        Hey Zalika!
      </h1>
      
      <p className="text-xl md:text-2xl text-gray-700 mb-12 max-w-md font-medium">
        I have a very important, very serious question for you...
      </p>

      <button
        onClick={() => setStage(AppStage.QUESTION)}
        className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white transition-all duration-200 bg-pink-500 rounded-full hover:bg-pink-600 focus:outline-none focus:ring-4 focus:ring-pink-300 transform hover:scale-110 shadow-lg"
      >
        <span>Ready?</span>
        <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
      </button>
    </div>
  );
};

export default Welcome;