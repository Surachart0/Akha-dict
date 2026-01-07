import React from 'react';
import { useApp } from '../context/AppContext';
import { THEMES, FONTS } from '../constants';
import { ThemeName } from '../types';
import { Type, Moon, Globe } from '../components/Icons';

export const Settings: React.FC = () => {
  const { settings, updateSettings, currentTheme } = useApp();

  return (
    <div className="space-y-6 animate-fade-in pb-10">
      <h1 className="text-3xl font-bold mb-4">{settings.language === 'th' ? 'การตั้งค่า' : 'Settings'}</h1>

      {/* Language */}
      <section className={`p-5 rounded-2xl ${currentTheme.bgCard} border ${currentTheme.border} shadow-sm`}>
        <div className="flex items-center gap-3 mb-4">
          <Globe className={currentTheme.textMain} size={20} />
          <h2 className="text-lg font-bold">{settings.language === 'th' ? 'ภาษา' : 'Language'}</h2>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <button 
            onClick={() => updateSettings({ language: 'th' })}
            className={`h-12 rounded-xl border-2 transition-all font-medium ${settings.language === 'th' ? `${currentTheme.primary} border-transparent text-white` : 'border-gray-200 hover:border-gray-300'}`}
          >
            ไทย
          </button>
          <button 
            onClick={() => updateSettings({ language: 'en' })}
            className={`h-12 rounded-xl border-2 transition-all font-medium ${settings.language === 'en' ? `${currentTheme.primary} border-transparent text-white` : 'border-gray-200 hover:border-gray-300'}`}
          >
            English
          </button>
        </div>
      </section>

      {/* Fonts */}
      <section className={`p-5 rounded-2xl ${currentTheme.bgCard} border ${currentTheme.border} shadow-sm`}>
        <div className="flex items-center gap-3 mb-4">
          <Type className={currentTheme.textMain} size={20} />
          <h2 className="text-lg font-bold">{settings.language === 'th' ? 'ตัวอักษร' : 'Typography'}</h2>
        </div>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2 opacity-70">{settings.language === 'th' ? 'รูปแบบตัวอักษร' : 'Font Family'}</label>
            <div className="relative">
                <select 
                value={settings.fontFamily}
                onChange={(e) => updateSettings({ fontFamily: e.target.value })}
                className={`w-full h-12 pl-3 pr-8 rounded-xl bg-gray-50 border border-gray-200 outline-none focus:ring-2 focus:ring-current appearance-none`}
                >
                {FONTS.map(font => (
                    <option key={font.name} value={font.value}>{font.name}</option>
                ))}
                </select>
                <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none opacity-50">▼</div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2 opacity-70">
              {settings.language === 'th' ? 'ขนาดตัวอักษร' : 'Font Size'}
            </label>
            <div className="flex items-center gap-4 h-12 bg-gray-50 rounded-xl px-4 border border-gray-200">
              <span className="text-xs">A</span>
              <input 
                type="range" 
                min="0.8" 
                max="1.4" 
                step="0.1" 
                value={settings.fontSizeScale}
                onChange={(e) => updateSettings({ fontSizeScale: parseFloat(e.target.value) })}
                className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-gray-800"
              />
              <span className="text-lg">A</span>
            </div>
          </div>
        </div>
      </section>

      {/* Themes */}
      <section className={`p-5 rounded-2xl ${currentTheme.bgCard} border ${currentTheme.border} shadow-sm`}>
        <div className="flex items-center gap-3 mb-4">
          <Moon className={currentTheme.textMain} size={20} />
          <h2 className="text-lg font-bold">{settings.language === 'th' ? 'ธีมสี' : 'Themes'}</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {Object.keys(THEMES).map((themeName) => {
            const theme = THEMES[themeName as ThemeName];
            return (
              <button
                key={themeName}
                onClick={() => updateSettings({ theme: themeName as ThemeName })}
                className={`h-12 px-3 rounded-xl border-2 text-left transition-all flex flex-col justify-center gap-1 ${settings.theme === themeName ? 'border-gray-800 ring-1 ring-gray-800 bg-gray-50' : 'border-transparent hover:bg-gray-50'}`}
              >
                <div className="flex gap-1">
                   <div className={`w-2.5 h-2.5 rounded-full ${theme.bgMain} border border-gray-300`}></div>
                   <div className={`w-2.5 h-2.5 rounded-full ${theme.primary}`}></div>
                   <div className={`w-2.5 h-2.5 rounded-full ${theme.accent}`}></div>
                </div>
                <span className="text-[10px] font-bold truncate w-full uppercase tracking-wide opacity-70 leading-none">{themeName}</span>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};