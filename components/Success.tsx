import React, { useEffect, useState } from 'react';
import { generateLovePoem } from '../services/ai';
import { Sparkles, RefreshCcw } from 'lucide-react';

const Success: React.FC = () => {
  const [poem, setPoem] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchPoem = async () => {
      setLoading(true);
      const generatedPoem = await generateLovePoem("Reon", "Zalika");
      setPoem(generatedPoem);
      setLoading(false);
    };

    fetchPoem();
    
    // Trigger confetti effect
    const confettiInterval = setInterval(() => {
        createConfetti();
    }, 100);

    return () => clearInterval(confettiInterval);
  }, []);

  const createConfetti = () => {
    const colors = ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff'];
    const confetti = document.createElement('div');
    confetti.className = 'fixed w-3 h-3 rounded-full pointer-events-none z-0';
    confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    confetti.style.left = Math.random() * 100 + 'vw';
    confetti.style.top = '-10px';
    confetti.style.opacity = Math.random().toString();
    confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
    
    // Animation
    confetti.animate([
        { transform: `translateY(0) rotate(0)`, opacity: 1 },
        { transform: `translateY(100vh) rotate(${Math.random() * 720}deg)`, opacity: 0 }
    ], {
        duration: Math.random() * 2000 + 1500,
        easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
    }).onfinish = () => confetti.remove();

    document.body.appendChild(confetti);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[100dvh] p-6 text-center z-10 relative">
      <div className="bg-white/80 backdrop-blur-md p-8 rounded-3xl shadow-2xl max-w-2xl border-4 border-pink-300">
        <h1 className="text-4xl md:text-6xl font-bold text-pink-600 mb-6 animate-bounce">
          YAY! She said YES! 💍
        </h1>
        
        <img 
          src="https://media.giphy.com/media/T86i6yDyOYz7J6dPhf/giphy.gif" 
          alt="Celebrating gif"
          className="w-full h-64 object-cover rounded-xl mb-8 shadow-md"
        />

        <div className="mb-8">
          <h3 className="text-xl font-bold text-gray-500 mb-4 flex items-center justify-center gap-2">
            <Sparkles className="text-yellow-400" />
            A Poem for Zalika
            <Sparkles className="text-yellow-400" />
          </h3>
          
          {loading ? (
            <div className="flex flex-col items-center gap-2 animate-pulse">
              <div className="w-8 h-8 border-4 border-pink-500 border-t-transparent rounded-full animate-spin"></div>
              <p className="text-gray-400 italic">Writing a masterpiece...</p>
            </div>
          ) : (
            <div className="bg-pink-50 p-6 rounded-xl border border-pink-200">
              <p className="whitespace-pre-wrap text-xl md:text-2xl font-handwriting text-gray-800 leading-relaxed italic">
                "{poem}"
              </p>
              <p className="text-right mt-4 font-bold text-pink-500">- From Reon with ❤️</p>
            </div>
          )}
        </div>

        <button 
          onClick={() => window.location.reload()}
          className="text-gray-400 hover:text-pink-500 transition-colors flex items-center justify-center gap-2 mx-auto text-sm"
        >
          <RefreshCcw size={14} /> Replay goofy game
        </button>
      </div>
    </div>
  );
};

export default Success;