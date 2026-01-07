import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Gamepad2 } from '../components/Icons';
import { WordEntry } from '../types';

export const Quiz: React.FC = () => {
  const { words, settings, currentTheme } = useApp();
  const [currentQuestion, setCurrentQuestion] = useState<WordEntry | null>(null);
  const [options, setOptions] = useState<WordEntry[]>([]);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);

  const generateQuestion = () => {
    if (words.length < 4) return;
    
    // Pick random word
    const correct = words[Math.floor(Math.random() * words.length)];
    
    // Pick 3 distractions
    const distractions: WordEntry[] = [];
    while (distractions.length < 3) {
      const w = words[Math.floor(Math.random() * words.length)];
      if (w.id !== correct.id && !distractions.find(d => d.id === w.id)) {
        distractions.push(w);
      }
    }

    const allOptions = [...distractions, correct].sort(() => Math.random() - 0.5);
    
    setCurrentQuestion(correct);
    setOptions(allOptions);
    setSelectedOption(null);
  };

  useEffect(() => {
    if (words.length >= 4) {
      generateQuestion();
    }
  }, [words]);

  const handleAnswer = (id: number) => {
    if (selectedOption !== null || !currentQuestion) return; // Prevent double click
    setSelectedOption(id);
    
    if (id === currentQuestion.id) {
      setScore(s => s + 10);
      setStreak(s => s + 1);
      setTimeout(generateQuestion, 1500);
    } else {
      setStreak(0);
      setTimeout(generateQuestion, 2000); // Longer pause on error
    }
  };

  if (words.length < 4) return (
    <div className="text-center p-10 opacity-50">
       <Gamepad2 size={48} className="mx-auto mb-4" />
       Not enough words for quiz (Need at least 4)
    </div>
  );

  return (
    <div className="animate-fade-in max-w-2xl mx-auto text-center space-y-8 pb-10">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <Gamepad2 /> {settings.language === 'th' ? 'ทดสอบคำศัพท์' : 'Vocabulary Quiz'}
        </h1>
        <div className="flex gap-4 text-sm font-bold">
          <div className={`${currentTheme.primary} text-white px-3 py-1 rounded-full`}>
            Score: {score}
          </div>
          <div className="bg-orange-500 text-white px-3 py-1 rounded-full">
            Streak: {streak} 🔥
          </div>
        </div>
      </div>

      {currentQuestion && (
        <div className={`p-10 rounded-3xl ${currentTheme.bgCard} shadow-xl border ${currentTheme.border} relative overflow-hidden`}>
          <p className="text-sm uppercase tracking-widest opacity-50 mb-4">Translate this</p>
          <h2 className="text-5xl font-bold mb-4">{currentQuestion.akha}</h2>
          <p className="opacity-60 italic">/{currentQuestion.pronunciation}/</p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {options.map((opt) => {
          let bgClass = `${currentTheme.bgCard} hover:bg-gray-50 border ${currentTheme.border}`;
          
          if (selectedOption !== null && currentQuestion) {
            if (opt.id === currentQuestion.id) {
              bgClass = 'bg-green-500 text-white border-green-600';
            } else if (opt.id === selectedOption) {
              bgClass = 'bg-red-500 text-white border-red-600';
            } else {
              bgClass = 'opacity-50';
            }
          }

          return (
            <button
              key={opt.id}
              onClick={() => handleAnswer(opt.id)}
              disabled={selectedOption !== null}
              className={`p-6 rounded-xl text-xl font-medium transition-all transform active:scale-95 shadow-sm ${bgClass}`}
            >
              {settings.language === 'th' ? opt.thai : opt.english}
            </button>
          );
        })}
      </div>
    </div>
  );
};