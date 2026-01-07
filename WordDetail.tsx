import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { ArrowLeft, Volume2, Heart, Share2 } from '../components/Icons';

export const WordDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { words, settings, currentTheme, favorites, toggleFavorite } = useApp();
  
  const word = words.find(w => w.id === Number(id));

  if (!word) {
    return <div className="p-8 text-center">Word not found</div>;
  }

  const isFavorite = favorites.includes(word.id);

  const speak = (text: string) => {
    // Basic TTS placeholder
    const utterance = new SpeechSynthesisUtterance(text);
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="animate-fade-in pb-10 max-w-xl mx-auto">
      {/* Navigation Bar */}
      <div className="flex justify-between items-center mb-4 px-1">
        <button 
          onClick={() => navigate(-1)} 
          className={`flex items-center gap-2 ${currentTheme.textSub} hover:${currentTheme.textMain} transition-colors`}
        >
          <ArrowLeft size={20} />
          <span className="font-medium">{settings.language === 'th' ? 'ย้อนกลับ' : 'Back'}</span>
        </button>
      </div>

      <div className={`rounded-2xl ${currentTheme.bgCard} shadow-lg border ${currentTheme.border} overflow-hidden`}>
        <div className="p-5">
          {/* Top Row: Category & Favorite */}
          <div className="flex justify-between items-start mb-2">
            <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider ${currentTheme.primary} text-white`}>
              {word.category}
            </span>
            <button 
              onClick={() => toggleFavorite(word.id)}
              className={`p-2 -mr-2 -mt-2 rounded-full ${isFavorite ? 'text-red-500' : 'text-gray-300 hover:text-gray-400'} transition-colors`}
            >
              <Heart size={22} fill={isFavorite ? "currentColor" : "none"} />
            </button>
          </div>

          {/* Main Word Section */}
          <div className="mb-6">
            <div className="flex items-baseline gap-3 flex-wrap">
              <h1 className={`text-3xl md:text-4xl font-bold ${currentTheme.textMain} leading-tight`}>
                {word.akha}
              </h1>
              <button 
                onClick={() => speak(word.akha)}
                className={`p-1.5 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 transition-colors`}
              >
                <Volume2 size={16} />
              </button>
            </div>
            <p className={`text-lg font-serif italic ${currentTheme.textSub} opacity-80 mt-1`}>
              /{word.pronunciation}/
            </p>
          </div>

          {/* Meanings: Side by Side */}
          <div className={`grid grid-cols-2 gap-4 py-4 border-t border-b ${currentTheme.border} border-opacity-20`}>
            <div className="pr-2 border-r border-gray-100">
              <label className="text-[10px] font-bold uppercase opacity-40 block mb-1">Thai</label>
              <p className="text-xl font-medium leading-snug">{word.thai}</p>
            </div>
            <div className="pl-2 text-right">
              <label className="text-[10px] font-bold uppercase opacity-40 block mb-1">English</label>
              <p className="text-xl font-medium leading-snug">{word.english}</p>
            </div>
          </div>

          {/* Example Section */}
          <div className="mt-5">
             <label className="block text-xs font-bold uppercase opacity-40 mb-2">
               {settings.language === 'th' ? 'ตัวอย่างประโยค' : 'Example'}
             </label>
             <div className={`p-4 rounded-xl ${currentTheme.bgMain} bg-opacity-50 border ${currentTheme.border} border-opacity-30`}>
                 <p className={`text-lg font-medium ${currentTheme.textMain} mb-2`}>{word.ex_akha}</p>
                 <div className="space-y-1">
                   <p className={`text-sm ${currentTheme.textSub}`}>{word.ex_thai}</p>
                   <p className={`text-sm ${currentTheme.textSub} italic opacity-80`}>{word.ex_english}</p>
                 </div>
             </div>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mt-5">
             {word.tags.split(',').map(tag => (
               <span key={tag} className="px-2 py-1 bg-gray-50 text-gray-400 rounded-md text-[10px] uppercase tracking-wide border border-gray-100">
                 #{tag.trim()}
               </span>
             ))}
          </div>
        </div>
      </div>
    </div>
  );
};