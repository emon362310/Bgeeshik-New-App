import React from 'react';
import { Palette, PhoneCall, Code, ShieldCheck } from 'lucide-react';

interface HeaderTopProps {
  currentTheme: string;
  setTheme: (theme: string) => void;
  onOpenContact: () => void;
  onOpenDeveloper: () => void;
  onOpenAdmin: () => void;
  isAdminLoggedIn: boolean;
}

export const HeaderTop: React.FC<HeaderTopProps> = ({
  currentTheme,
  setTheme,
  onOpenContact,
  onOpenDeveloper,
  onOpenAdmin,
  isAdminLoggedIn
}) => {
  return (
    <header className="sticky top-0 z-50 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md shadow-sm border-b border-emerald-100 dark:border-slate-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo & Org Name Side-by-Side */}
        <div className="flex items-center space-x-2 min-w-0">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center text-white shadow-md ring-2 ring-emerald-400/20 shrink-0">
            <span className="font-bold text-xs sm:text-sm">বা.উ</span>
          </div>
          <div className="flex flex-col justify-center min-w-0">
            <h1 className="text-sm sm:text-xl font-bold bg-gradient-to-r from-emerald-700 to-teal-600 dark:from-emerald-400 dark:to-teal-300 bg-clip-text text-transparent tracking-tight truncate">
              বাগীশিক উ.মা সংসদ
            </h1>
            <p className="text-[9px] sm:text-[11px] text-slate-500 dark:text-slate-400 font-medium leading-none truncate">
              Bagishik U.Ma. Sangsad
            </p>
          </div>
        </div>

        {/* Compact Single Icon Header Buttons for Sleek Mobile Look */}
        <div className="flex items-center space-x-1 sm:space-x-2 shrink-0">
          {/* Theme Button */}
          <button
            onClick={() => {
              const themes = ['emerald', 'royal', 'crimson', 'dark'];
              const next = themes[(themes.indexOf(currentTheme) + 1) % themes.length];
              setTheme(next);
            }}
            title="থিম পরিবর্তন"
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-emerald-50 dark:bg-slate-800 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-slate-700 transition shadow-sm flex items-center justify-center"
          >
            <Palette className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>

          {/* Contact Button */}
          <button
            onClick={onOpenContact}
            title="যোগাযোগ"
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-teal-50 dark:bg-slate-800 text-teal-700 dark:text-teal-300 hover:bg-teal-100 dark:hover:bg-slate-700 transition shadow-sm flex items-center justify-center animate-pulse-slow"
          >
            <PhoneCall className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>

          {/* Developer Button */}
          <button
            onClick={onOpenDeveloper}
            title="ডেভেলপার"
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-purple-50 dark:bg-slate-800 text-purple-700 dark:text-purple-300 hover:bg-purple-100 dark:hover:bg-slate-700 transition shadow-sm flex items-center justify-center"
          >
            <Code className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>

          {/* Admin Button */}
          <button
            onClick={onOpenAdmin}
            title="এডমিন"
            className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full text-white shadow-md transition flex items-center justify-center ${
              isAdminLoggedIn 
                ? 'bg-emerald-600 hover:bg-emerald-700 ring-2 ring-emerald-400' 
                : 'bg-slate-800 hover:bg-slate-900 dark:bg-emerald-700 dark:hover:bg-emerald-600'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};
