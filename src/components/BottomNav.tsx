import React from 'react';
import { Home, Users, School, Calendar, DollarSign, ShieldAlert } from 'lucide-react';

interface BottomNavProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenAdmin: () => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  activeTab,
  setActiveTab,
  onOpenAdmin
}) => {
  const navItems = [
    { id: 'home', label: 'হোম', icon: Home },
    { id: 'members', label: 'সদস্য', icon: Users },
    { id: 'schools', label: 'স্কুল', icon: School },
    { id: 'events', label: 'ইভেন্ট', icon: Calendar },
    { id: 'finance', label: 'হিসাব', icon: DollarSign },
  ];

  return (
    <div className="fixed bottom-3 left-3 right-3 z-40 max-w-sm mx-auto">
      <div className="relative bg-slate-900/95 dark:bg-slate-900/95 backdrop-blur-xl border border-emerald-500/30 rounded-full shadow-2xl px-2.5 py-1.5 flex items-center justify-between">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`relative flex flex-col items-center justify-center py-1.5 px-2 rounded-full transition-all duration-300 group ${
                isActive
                  ? 'text-white'
                  : 'text-slate-400 hover:text-emerald-400'
              }`}
            >
              {isActive ? (
                /* Compact Floating Active Bubble */
                <div className="absolute -top-6 w-10 h-10 rounded-full bg-emerald-600 border-3 border-slate-900 shadow-lg flex items-center justify-center text-white transform -translate-y-1">
                  <Icon className="w-4 h-4 stroke-[2.5]" />
                </div>
              ) : (
                <div className="p-1 rounded-full group-hover:bg-emerald-500/10 transition">
                  <Icon className="w-4 h-4 stroke-[1.8]" />
                </div>
              )}
              <span className={`text-[9px] sm:text-[10px] mt-0.5 font-medium tracking-tight ${isActive ? 'text-emerald-400 font-bold translate-y-0.5' : ''}`}>
                {item.label}
              </span>
            </button>
          );
        })}

        {/* Admin Button on Nav */}
        <button
          onClick={onOpenAdmin}
          className="relative flex flex-col items-center justify-center py-1.5 px-2 rounded-full text-slate-400 hover:text-rose-400 transition group"
        >
          <div className="p-1 rounded-full group-hover:bg-rose-500/10 transition">
            <ShieldAlert className="w-4 h-4 stroke-[1.8]" />
          </div>
          <span className="text-[9px] sm:text-[10px] mt-0.5 font-medium tracking-tight">
            এডমিন
          </span>
        </button>
      </div>
    </div>
  );
};
