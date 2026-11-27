import React from 'react';
import { X, Code, Globe, MessageCircle, Twitter, Linkedin, Briefcase } from 'lucide-react';

interface DeveloperModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DeveloperModal: React.FC<DeveloperModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-purple-100 dark:border-slate-800 p-6 sm:p-8 overflow-hidden text-center">
        {/* Background glow */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-700 dark:hover:text-slate-200 transition"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Developer Photo */}
        <div className="relative w-28 h-28 mx-auto mb-4">
          <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-purple-600 to-indigo-500 animate-pulse-slow blur-sm opacity-75" />
          <img
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop"
            alt="Developer"
            className="relative w-28 h-28 rounded-full object-cover border-4 border-white dark:border-slate-800 shadow-xl"
          />
        </div>

        {/* Developer Name with Animation */}
        <h3 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 dark:from-purple-400 dark:to-indigo-300 bg-clip-text text-transparent mb-1 animate-float">
          প্রকৌশলী রাহুল দেব
        </h3>
        <p className="text-sm font-semibold text-purple-700 dark:text-purple-300 mb-1">
          লিড সফটওয়্যার ইঞ্জিনিয়ার ও টেক আর্কিটেক্ট
        </p>
        <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">
          বাগীশিক উ.মা সংসদ ওয়েব অ্যাপস ও প্রযুক্তি রূপকার
        </p>

        {/* Social / Contact Grid Buttons (Single buttons) */}
        <div className="grid grid-cols-5 gap-3 mb-6">
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            title="ফেসবুক"
            className="flex flex-col items-center justify-center py-3 rounded-2xl bg-blue-50 dark:bg-slate-800 text-blue-600 dark:text-blue-400 hover:bg-blue-600 hover:text-white transition shadow-sm group"
          >
            <Globe className="w-5 h-5 group-hover:scale-110 transition" />
            <span className="text-[10px] mt-1 font-medium">ফেসবুক</span>
          </a>

          <a
            href="https://whatsapp.com"
            target="_blank"
            rel="noopener noreferrer"
            title="হোয়াটসঅ্যাপ"
            className="flex flex-col items-center justify-center py-3 rounded-2xl bg-emerald-50 dark:bg-slate-800 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-600 hover:text-white transition shadow-sm group"
          >
            <MessageCircle className="w-5 h-5 group-hover:scale-110 transition" />
            <span className="text-[10px] mt-1 font-medium">চ্যাট</span>
          </a>

          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            title="টুইটার"
            className="flex flex-col items-center justify-center py-3 rounded-2xl bg-sky-50 dark:bg-slate-800 text-sky-500 hover:bg-sky-500 hover:text-white transition shadow-sm group"
          >
            <Twitter className="w-5 h-5 group-hover:scale-110 transition" />
            <span className="text-[10px] mt-1 font-medium">টুইটার</span>
          </a>

          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            title="লিংকডইন"
            className="flex flex-col items-center justify-center py-3 rounded-2xl bg-blue-50 dark:bg-slate-800 text-blue-700 hover:bg-blue-700 hover:text-white transition shadow-sm group"
          >
            <Linkedin className="w-5 h-5 group-hover:scale-110 transition" />
            <span className="text-[10px] mt-1 font-medium">লিংকডইন</span>
          </a>

          <a
            href="https://portfolio.com"
            target="_blank"
            rel="noopener noreferrer"
            title="পোর্টফোলিও"
            className="flex flex-col items-center justify-center py-3 rounded-2xl bg-purple-50 dark:bg-slate-800 text-purple-600 hover:bg-purple-600 hover:text-white transition shadow-sm group"
          >
            <Briefcase className="w-5 h-5 group-hover:scale-110 transition" />
            <span className="text-[10px] mt-1 font-medium">ওয়েবসাইট</span>
          </a>
        </div>

        <div className="pt-4 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-400 flex items-center justify-center space-x-1.5">
          <Code className="w-4 h-4 text-purple-500" />
          <span>সার্বাঙ্গীন উন্নয়নে প্রযুক্তির ছোঁয়া</span>
        </div>
      </div>
    </div>
  );
};
