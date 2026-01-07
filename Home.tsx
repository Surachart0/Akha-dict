import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { Search, X, Book, ChevronDown } from '../components/Icons';
import { Link } from 'react-router-dom';
import { PHONETICS_LIST, CATEGORIES_LIST, WordEntry } from '../types';

export const Home: React.FC = () => {
  const { words, settings, currentTheme, getWordOfTheDay } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [selectedPhonetic, setSelectedPhonetic] = useState<string>('');

  const wordOfTheDay = useMemo(() => getWordOfTheDay(), [getWordOfTheDay]);

  const filteredWords = useMemo(() => {
    return words.filter((word: WordEntry) => {
      const matchesSearch = 
        word.akha.toLowerCase().includes(searchTerm.toLowerCase()) ||
        word.thai.toLowerCase().includes(searchTerm.toLowerCase()) ||
        word.english.toLowerCase().includes(searchTerm.toLowerCase()) ||
        word.pronunciation.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesCategory = selectedCategory ? word.category === selectedCategory : true;
      const matchesPhonetic = selectedPhonetic ? word.pronunciation.toLowerCase().startsWith(selectedPhonetic.toLowerCase()) : true;

      return matchesSearch && matchesCategory && matchesPhonetic;
    });
  }, [words, searchTerm, selectedCategory, selectedPhonetic]);

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedCategory('');
    setSelectedPhonetic('');
  };

  const hasFilters = searchTerm || selectedCategory || selectedPhonetic;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Word of the Day Section */}
      {settings.showWordOfTheDay && wordOfTheDay && !hasFilters && (
        <div className={`p-6 rounded-2xl ${currentTheme.primary} text-white shadow-lg relative overflow-hidden`}>
          <div className="absolute top-0 right-0 opacity-10 transform translate-x-1/4 -translate-y-1/4">
            <Book size={200} />
          </div>
          <div className="relative z-10">
            <h2 className="text-sm font-bold uppercase opacity-80 mb-2">
              {settings.language === 'th' ? 'คำศัพท์ประจำวัน' : 'Word of the Day'}
            </h2>
            <div className="flex flex-col md:flex-row md:items-end gap-2 md:gap-6 mb-4">
              <h1 className="text-4xl font-bold">{wordOfTheDay.akha}</h1>
              <span className="text-xl opacity-90 italic">/{wordOfTheDay.pronunciation}/</span>
            </div>
            <div className="flex gap-4 text-lg">
              <span className="font-semibold">{wordOfTheDay.thai}</span>
              <span className="opacity-70">|</span>
              <span>{wordOfTheDay.english}</span>
            </div>
            <Link to={`/word/${wordOfTheDay.id}`} className="mt-4 inline-block bg-white/20 hover:bg-white/30 transition-colors px-4 py-2 rounded-full text-sm font-medium backdrop-blur-sm">
              {settings.language === 'th' ? 'ดูเพิ่มเติม' : 'View Details'}
            </Link>
          </div>
        </div>
      )}

      {/* Search & Filters Container */}
      <div className="flex flex-col gap-3 sticky top-2 z-30">
        
        {/* Search Bar */}
        <div className={`h-12 w-full rounded-xl ${currentTheme.bgCard} flex items-center gap-2 border ${currentTheme.border} shadow-sm overflow-hidden px-1`}>
          <div className="w-10 h-full flex items-center justify-center shrink-0">
             <Search className={`${currentTheme.textSub}`} size={20} />
          </div>
          <input 
            type="text"
            placeholder={settings.language === 'th' ? "ค้นหา..." : "Search..."}
            className="flex-1 bg-transparent border-none outline-none h-full text-base min-w-0"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          {searchTerm && (
            <button onClick={() => setSearchTerm('')} className="w-10 h-full flex items-center justify-center hover:bg-gray-100 rounded-lg">
              <X size={18} className="text-gray-400" />
            </button>
          )}
        </div>

        {/* Filters Row - All same height (h-12) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {/* Category Select */}
          <div className="relative">
            <select 
              value={selectedCategory} 
              onChange={(e) => setSelectedCategory(e.target.value)}
              className={`w-full h-12 pl-4 pr-8 rounded-xl border ${currentTheme.border} ${currentTheme.bgCard} text-sm font-medium outline-none appearance-none shadow-sm`}
            >
              <option value="">{settings.language === 'th' ? 'หมวดหมู่' : 'Category'}</option>
              {CATEGORIES_LIST.map((cat: string) => <option key={cat} value={cat}>{cat}</option>)}
            </select>
            <ChevronDown size={16} className={`absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none ${currentTheme.textSub}`} />
          </div>

          {/* Phonetic Select */}
          <div className="relative">
            <select 
              value={selectedPhonetic} 
              onChange={(e) => setSelectedPhonetic(e.target.value)}
              className={`w-full h-12 pl-4 pr-8 rounded-xl border ${currentTheme.border} ${currentTheme.bgCard} text-sm font-medium outline-none appearance-none shadow-sm`}
            >
              <option value="">{settings.language === 'th' ? 'เสียง' : 'Sound'}</option>
              {PHONETICS_LIST.map((ph: string) => <option key={ph} value={ph}>{ph}</option>)}
            </select>
            <ChevronDown size={16} className={`absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none ${currentTheme.textSub}`} />
          </div>
          
          {/* Clear Button - Spans full width on mobile if needed, or takes space */}
          {hasFilters && (
             <button 
              onClick={clearFilters}
              className={`col-span-2 md:col-span-1 h-12 px-4 rounded-xl border ${currentTheme.border} ${currentTheme.bgCard} text-sm font-medium hover:brightness-95 flex items-center justify-center gap-2 shadow-sm text-red-500`}
            >
               <X size={16} />
               {settings.language === 'th' ? 'ล้าง' : 'Clear'}
            </button>
          )}
        </div>
      </div>

      {/* Results List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pb-safe">
        {filteredWords.length > 0 ? (
          filteredWords.map((word: WordEntry) => (
            <Link 
              to={`/word/${word.id}`} 
              key={word.id} 
              className={`block group relative overflow-hidden rounded-xl border ${currentTheme.border} ${currentTheme.bgCard} hover:shadow-md transition-all duration-300 p-4`}
            >
              <div className="flex justify-between items-start mb-1">
                <div className="flex flex-col min-w-0">
                  <h3 className={`text-xl font-bold ${currentTheme.textMain} leading-tight group-hover:text-opacity-80 truncate`}>{word.akha}</h3>
                  <span className={`text-xs ${currentTheme.textSub} -mt-0.5`}>/{word.pronunciation}/</span>
                </div>
                <span className={`text-[10px] px-2 py-1 rounded-md ${currentTheme.bgMain} ${currentTheme.textSub} shrink-0 font-medium`}>
                  {word.category}
                </span>
              </div>
              <div className="flex justify-between items-baseline gap-2 mt-2 pt-2 border-t border-gray-100/10">
                <p className="text-base font-medium text-left truncate flex-1">{word.thai}</p>
                <p className={`text-sm ${currentTheme.textSub} text-right truncate flex-1`}>{word.english}</p>
              </div>
            </Link>
          ))
        ) : (
          <div className="col-span-full py-12 text-center opacity-50">
            <Book size={48} className="mx-auto mb-4" />
            <p>{settings.language === 'th' ? 'ไม่พบคำศัพท์' : 'No words found'}</p>
          </div>
        )}
      </div>
    </div>
  );
};