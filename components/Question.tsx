import React, { useState, useRef } from 'react';
import { AppStage } from '../types';

interface QuestionProps {
  setStage: (stage: AppStage) => void;
}

const Question: React.FC<QuestionProps> = ({ setStage }) => {
  const [noBtnPosition, setNoBtnPosition] = useState<{ top: string; left: string }>({ top: 'auto', left: 'auto' });
  const [isAbsolute, setIsAbsolute] = useState(false);
  const [noText, setNoText] = useState("No 🙅‍♀️");
  
  const funnyTexts = [
    "No 🙅‍♀️",
    "Are you sure? 🥺",
    "Misclick? 🤔",
    "Don't do it! 😱",
    "Try again! 😈",
    "Wrong button! ❌",
    "Nice try! 💨",
    "Too slow! 🏎️"
  ];

  const moveButton = () => {
    setIsAbsolute(true);
    const x = Math.random() * (window.innerWidth - 100);
    const y = Math.random() * (window.innerHeight - 50);
    
    setNoBtnPosition({
      top: `${y}px`,
      left: `${x}px`
    });
    
    // Pick a random funny text
    const randomText = funnyTexts[Math.floor(Math.random() * funnyTexts.length)];
    setNoText(randomText);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 text-center overflow-hidden relative">
      <img 
        src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExajFqanFwMzJqanFwMzJqanFwMzJqanFwMzJqanFwMzJqanFwMzJ/26BRv0ThflsKCqLXW/giphy.gif" 
        alt="Cute begging gif"
        className="w-64 h-64 mb-8 rounded-lg shadow-xl"
      />

      <h2 className="text-4xl md:text-6xl font-bold text-pink-600 mb-12 drop-shadow-md bg-white/50 p-4 rounded-xl backdrop-blur-sm">
        Will you be my Valentine?
      </h2>

      <div className="flex flex-col md:flex-row gap-8 items-center justify-center w-full max-w-lg">
        {/* YES BUTTON - Big and Easy */}
        <button
          onClick={() => setStage(AppStage.SUCCESS)}
          className="z-10 px-12 py-6 text-2xl md:text-3xl font-bold text-white bg-green-500 rounded-2xl shadow-[0_10px_0_rgb(21,128,61)] active:shadow-[0_4px_0_rgb(21,128,61)] active:translate-y-[6px] transition-all hover:bg-green-600 hover:scale-105"
        >
          YES! 🥰
        </button>

        {/* NO BUTTON - Runaway */}
        <button
          style={{
            position: isAbsolute ? 'absolute' : 'static',
            top: noBtnPosition.top,
            left: noBtnPosition.left,
            transition: 'all 0.2s ease-out'
          }}
          onMouseEnter={moveButton}
          onTouchStart={moveButton}
          className="px-8 py-4 text-xl font-bold text-white bg-red-500 rounded-xl shadow-lg hover:bg-red-600 z-20"
        >
          {noText}
        </button>
      </div>
    </div>
  );
};

export default Question;