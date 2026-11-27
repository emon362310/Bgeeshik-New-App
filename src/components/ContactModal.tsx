import React from 'react';
import { X, MessageCircle, Phone, Globe, Heart } from 'lucide-react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-emerald-100 dark:border-slate-800 p-6 sm:p-8 overflow-hidden text-center">
        {/* Background glow */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-700 dark:hover:text-slate-200 transition"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Org Logo / Icon */}
        <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center text-white shadow-xl ring-4 ring-emerald-100 dark:ring-emerald-900/50 animate-float">
          <Globe className="w-10 h-10" />
        </div>

        <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-1">
          যোগাযোগ করুন
        </h3>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
          বাগীশিক উ.মা সংসদের অফিসিয়াল যোগাযোগ মাধ্যমসমূহ
        </p>

        {/* Contact Action Buttons */}
        <div className="space-y-3.5">
          {/* Facebook Page Button */}
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center space-x-3 w-full py-3.5 px-5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-medium shadow-lg hover:shadow-blue-500/25 transition duration-300 group"
          >
            <div className="p-1 rounded-full bg-white/20 group-hover:scale-110 transition">
              <Globe className="w-5 h-5" />
            </div>
            <span className="text-base">অফিসিয়াল ফেসবুক পেজ</span>
          </a>

          {/* WhatsApp Button */}
          <a
            href="https://whatsapp.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center space-x-3 w-full py-3.5 px-5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-medium shadow-lg hover:shadow-emerald-500/25 transition duration-300 group"
          >
            <div className="p-1 rounded-full bg-white/20 group-hover:scale-110 transition">
              <MessageCircle className="w-5 h-5" />
            </div>
            <span className="text-base">হোয়াটসঅ্যাপ গ্রুপ / চ্যাট</span>
          </a>

          {/* Call Button */}
          <a
            href="tel:+8801711223344"
            className="flex items-center justify-center space-x-3 w-full py-3.5 px-5 rounded-2xl bg-teal-600 hover:bg-teal-700 text-white font-medium shadow-lg hover:shadow-teal-500/25 transition duration-300 group"
          >
            <div className="p-1 rounded-full bg-white/20 group-hover:scale-110 transition">
              <Phone className="w-5 h-5" />
            </div>
            <span className="text-base">সরাসরি কল করুন (+880 1711-223344)</span>
          </a>
        </div>

        <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-400 flex items-center justify-center space-x-1">
          <span>বাগীশিক উ.মা সংসদ সেবা ডেস্ক</span>
          <Heart className="w-3.5 h-3.5 text-rose-500 fill-current" />
        </div>
      </div>
    </div>
  );
};
