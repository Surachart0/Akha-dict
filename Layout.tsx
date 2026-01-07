import React from 'react';
import { useApp } from '../context/AppContext';
import { Link, useLocation } from 'react-router-dom';
import { Home, Book, Heart, Settings, Gamepad2 } from './Icons';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { currentTheme, settings } = useApp();
  const location = useLocation();

  const navItems = [
    { path: '/', icon: Home, label: settings.language === 'th' ? 'หน้าหลัก' : 'Home' },
    { path: '/favorites', icon: Heart, label: settings.language === 'th' ? 'บันทึก' : 'Saved' },
    { path: '/quiz', icon: Gamepad2, label: settings.language === 'th' ? 'เกม' : 'Quiz' },
    { path: '/settings', icon: Settings, label: settings.language === 'th' ? 'ตั้งค่า' : 'Settings' },
  ];

  return (
    <div 
      className={`min-h-screen flex flex-col ${currentTheme.bgMain} ${currentTheme.textMain} transition-colors duration-300`}
      style={{ fontFamily: settings.fontFamily, fontSize: `${settings.fontSizeScale}rem` }}
    >
      {/* Desktop Header */}
      <header className={`hidden md:flex items-center justify-between px-8 py-4 ${currentTheme.bgCard} shadow-sm sticky top-0 z-50 border-b ${currentTheme.border}`}>
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-lg ${currentTheme.primary} flex items-center justify-center text-white font-bold text-xl`}>A</div>
          <h1 className="text-xl font-bold tracking-tight">Akha Dictionary Pro</h1>
        </div>
        <nav className="flex gap-6">
          {navItems.map(item => (
            <Link 
              key={item.path} 
              to={item.path}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${location.pathname === item.path ? `${currentTheme.primary} text-white` : 'hover:bg-gray-100'}`}
            >
              <item.icon size={20} />
              <span className="font-medium">{item.label}</span>
            </Link>
          ))}
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-5xl mx-auto p-4 pb-24 md:pb-8">
        {children}
      </main>

      {/* Mobile Bottom Nav */}
      <nav className={`md:hidden fixed bottom-0 left-0 right-0 ${currentTheme.bgCard} border-t ${currentTheme.border} px-4 py-2 flex justify-between items-center z-50 pb-safe`}>
        {navItems.map(item => (
          <Link 
            key={item.path} 
            to={item.path}
            className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-all ${location.pathname === item.path ? currentTheme.textMain : 'text-gray-400'}`}
          >
            <item.icon size={24} className={location.pathname === item.path ? 'fill-current opacity-20' : ''} strokeWidth={location.pathname === item.path ? 2.5 : 2} />
            <span className="text-[10px] font-medium">{item.label}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
};