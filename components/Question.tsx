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

  const moveButton = (e: React.MouseEvent | React.TouchEvent) => {
    // Prevent default touch actions (like scrolling or clicking) when trying to touch the button
    if (e.type === 'touchstart') {
        // e.preventDefault() is passive by default in React 18+, so we handle logic carefully
    }

    setIsAbsolute(true);
    
    // Bounds calculation
    // We leave a margin so the button doesn't go off screen
    const buttonWidth = 150; 
    const buttonHeight = 60;
    const margin = 20;

    const maxX = window.innerWidth - buttonWidth - margin;
    const maxY = window.innerHeight - buttonHeight - margin;

    const x = Math.max(margin, Math.random() * maxX);
    const y = Math.max(margin, Math.random() * maxY);
    
    setNoBtnPosition({
      top: `${y}px`,
      left: `${x}px`
    });
    
    // Pick a random funny text
    const randomText = funnyTexts[Math.floor(Math.random() * funnyTexts.length)];
    setNoText(randomText);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[100dvh] p-4 text-center overflow-hidden relative">
      <img 
        src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExajFqanFwMzJqanFwMzJqanFwMzJqanFwMzJqanFwMzJqanFwMzJ/26BRv0ThflsKCqLXW/giphy.gif" 
        alt="Cute begging gif"
        className="w-64 h-64 mb-8 rounded-lg shadow-xl"
      />

      <h2 className="text-4xl md:text-6xl font-bold text-pink-600 mb-12 drop-shadow-md bg-white/50 p-4 rounded-xl backdrop-blur-sm z-10">
        Will you be my Valentine?
      </h2>

      <div className="flex flex-col md:flex-row gap-8 items-center justify-center w-full max-w-lg z-10">
        {/* YES BUTTON - Big and Easy */}
        <button
          onClick={() => setStage(AppStage.SUCCESS)}
          className="px-12 py-6 text-2xl md:text-3xl font-bold text-white bg-green-500 rounded-2xl shadow-[0_10px_0_rgb(21,128,61)] active:shadow-[0_4px_0_rgb(21,128,61)] active:translate-y-[6px] transition-all hover:bg-green-600 hover:scale-105 z-20"
        >
          YES! 🥰
        </button>

        {/* NO BUTTON - Runaway */}
        <button
          style={{
            position: isAbsolute ? 'absolute' : 'static',
            top: noBtnPosition.top,
            left: noBtnPosition.left,
            transition: 'all 0.2s ease-out',
            touchAction: 'none' // Important for mobile to prevent default touch handling
          }}
          onMouseEnter={moveButton}
          onTouchStart={(e) => moveButton(e)}
          onClick={(e) => {
              // Last ditch effort to prevent clicking if they somehow catch it
              e.preventDefault(); 
              moveButton(e);
          }}
          className="px-8 py-4 text-xl font-bold text-white bg-red-500 rounded-xl shadow-lg hover:bg-red-600 z-30 whitespace-nowrap"
        >
          {noText}
        </button>
      </div>
    </div>
  );
};

export default Question;