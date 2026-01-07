import React from 'react';
import { useApp } from '../context/AppContext';
import { Link } from 'react-router-dom';
import { Heart } from '../components/Icons';

export const Favorites: React.FC = () => {
  const { words, favorites, currentTheme, settings } = useApp();

  const favoriteWords = words.filter(w => favorites.includes(w.id));

  return (
    <div className="animate-fade-in space-y-6">
      <h1 className="text-3xl font-bold mb-6 flex items-center gap-3">
        <Heart className="text-red-500 fill-current" />
        {settings.language === 'th' ? 'คำศัพท์ที่บันทึกไว้' : 'Saved Words'}
      </h1>

      {favoriteWords.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {favoriteWords.map(word => (
            <Link 
              to={`/word/${word.id}`} 
              key={word.id} 
              className={`block group relative overflow-hidden rounded-xl border ${currentTheme.border} ${currentTheme.bgCard} hover:shadow-md transition-all duration-300 p-3`}
            >
               <div className="flex justify-between items-start mb-1">
                <div className="flex flex-col">
                  <h3 className={`text-xl font-bold ${currentTheme.textMain} leading-tight`}>{word.akha}</h3>
                  <span className={`text-xs ${currentTheme.textSub} -mt-0.5`}>/{word.pronunciation}/</span>
                </div>
                <Heart size={16} className="text-red-500 fill-current" />
              </div>
              
              <div className="flex justify-between items-baseline gap-2 mt-2 pt-1 border-t border-gray-100/10">
                <p className="text-base font-medium text-left truncate flex-1">{word.thai}</p>
                <p className={`text-sm ${currentTheme.textSub} text-right truncate flex-1`}>{word.english}</p>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 opacity-50">
          <Heart size={64} className="mx-auto mb-4 text-gray-300" />
          <p>{settings.language === 'th' ? 'ยังไม่มีรายการที่บันทึก' : 'No saved words yet'}</p>
          <Link to="/" className={`mt-4 inline-block ${currentTheme.textMain} underline`}>
            {settings.language === 'th' ? 'ไปค้นหาคำศัพท์' : 'Go explore words'}
          </Link>
        </div>
      )}
    </div>
  );
};