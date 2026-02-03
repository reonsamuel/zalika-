import React, { useState } from 'react';
import { AppStage } from './types';
import Welcome from './components/Welcome';
import Question from './components/Question';
import Success from './components/Success';

export default function App() {
  const [stage, setStage] = useState<AppStage>(AppStage.INTRO);

  return (
    <div className="min-h-[100dvh] w-full heart-bg overflow-hidden relative">
      {/* Background overlay for tint */}
      <div className="absolute inset-0 bg-pink-100/30 pointer-events-none z-0"></div>

      {/* Main Content Area */}
      <main className="relative z-10">
        {stage === AppStage.INTRO && <Welcome setStage={setStage} />}
        {stage === AppStage.QUESTION && <Question setStage={setStage} />}
        {stage === AppStage.SUCCESS && <Success />}
      </main>
    </div>
  );
}