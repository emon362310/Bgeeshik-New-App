import React, { useState } from 'react';
import { EventItem, FinancialRecord } from '../types';
import { Calendar, MapPin, ArrowLeft, DollarSign, Image as ImageIcon, Share2, ThumbsUp, MessageSquare } from 'lucide-react';

interface EventsViewProps {
  events: EventItem[];
  finances: FinancialRecord[];
  selectedEvent: EventItem | null;
  setSelectedEvent: (event: EventItem | null) => void;
  setActiveTab: (tab: string) => void;
}

export const EventsView: React.FC<EventsViewProps> = ({
  events,
  finances,
  selectedEvent,
  setSelectedEvent,
  setActiveTab
}) => {
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  if (selectedEvent) {
    // Find financial records related to this event
    const eventFinances = finances.filter(f => f.eventId === selectedEvent.id);
    const eventIncome = eventFinances.filter(f => f.type === 'income').reduce((acc, f) => acc + f.amount, 0);
    const eventExpense = eventFinances.filter(f => f.type === 'expense').reduce((acc, f) => acc + f.amount, 0);

    return (
      <div className="space-y-6 pb-24 animate-fadeIn max-w-4xl mx-auto">
        {/* Back Button */}
        <button
          onClick={() => setSelectedEvent(null)}
          className="flex items-center space-x-2 px-4 py-2.5 rounded-2xl bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 shadow-md transition font-medium text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>সকল ইভেন্টে ফিরে যান</span>
        </button>

        {/* Facebook Post Style Detail Card */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-100 dark:border-slate-800 overflow-hidden">
          {/* Post Header */}
          <div className="p-6 sm:p-8 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center text-white font-bold shadow-md">
                বা.উ.স
              </div>
              <div>
                <h3 className="font-bold text-slate-900 dark:text-white text-base">
                  বাগীশিক উ.মা সংসদ (Official)
                </h3>
                <p className="text-xs text-slate-500 flex items-center space-x-2">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{selectedEvent.date}</span>
                  <span>•</span>
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{selectedEvent.location}</span>
                </p>
              </div>
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white leading-snug">
              {selectedEvent.title}
            </h1>
          </div>

          {/* Facebook Post Description */}
          <div className="p-6 sm:p-8 text-slate-700 dark:text-slate-300 text-base sm:text-lg leading-relaxed whitespace-pre-line border-b border-slate-100 dark:border-slate-800">
            {selectedEvent.description}
          </div>

          {/* Facebook Post Photo Gallery Grid */}
          <div className="p-6 sm:p-8 bg-slate-50 dark:bg-slate-950/50">
            <h4 className="text-sm font-bold text-slate-500 dark:text-slate-400 mb-4 flex items-center space-x-2">
              <ImageIcon className="w-4 h-4 text-emerald-600" />
              <span>ইভেন্টের ফটো অ্যালবাম ({selectedEvent.galleryImages.length}টি ছবি)</span>
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {selectedEvent.galleryImages.map((img, idx) => (
                <div
                  key={idx}
                  onClick={() => setLightboxImage(img)}
                  className="relative h-64 sm:h-80 rounded-2xl overflow-hidden shadow-lg cursor-pointer group"
                >
                  <img
                    src={img}
                    alt={`Event photo ${idx}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition flex items-center justify-center text-white font-semibold">
                    <span>বড় করে দেখুন</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Event Financial Summary Section */}
          <div className="p-6 sm:p-8 bg-emerald-50/50 dark:bg-emerald-950/20 border-t border-emerald-100 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h4 className="font-bold text-slate-900 dark:text-white text-base">
                এই ইভেন্টের আর্থিক বিবরণী
              </h4>
              <p className="text-xs text-slate-500">
                আয়: ৳ {eventIncome.toLocaleString('en-IN')} | ব্যয়: ৳ {eventExpense.toLocaleString('en-IN')}
              </p>
            </div>
            <div className="flex space-x-3">
              <button
                onClick={() => setActiveTab('finance')}
                className="flex items-center space-x-2 px-5 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold shadow-lg hover:shadow-emerald-500/25 transition text-sm"
              >
                <DollarSign className="w-4 h-4" />
                <span>আয় হিসাব বাটন</span>
              </button>
              <button
                onClick={() => setActiveTab('finance')}
                className="flex items-center space-x-2 px-5 py-3 rounded-2xl bg-teal-600 hover:bg-teal-700 text-white font-semibold shadow-lg hover:shadow-teal-500/25 transition text-sm"
              >
                <DollarSign className="w-4 h-4" />
                <span>ব্যয় হিসাব বাটন</span>
              </button>
            </div>
          </div>

          {/* Post Footer Reaction Bar */}
          <div className="px-6 py-4 bg-slate-50 dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 flex items-center justify-around text-slate-500 text-xs sm:text-sm font-semibold">
            <div className="flex items-center space-x-1.5 hover:text-emerald-600 cursor-pointer">
              <ThumbsUp className="w-4 h-4" />
              <span>লাইক</span>
            </div>
            <div className="flex items-center space-x-1.5 hover:text-emerald-600 cursor-pointer">
              <MessageSquare className="w-4 h-4" />
              <span>কমেন্ট</span>
            </div>
            <div className="flex items-center space-x-1.5 hover:text-emerald-600 cursor-pointer">
              <Share2 className="w-4 h-4" />
              <span>শেয়ার</span>
            </div>
          </div>
        </div>

        {/* Lightbox Modal */}
        {lightboxImage && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md" onClick={() => setLightboxImage(null)}>
            <div className="relative max-w-4xl max-h-[90vh]">
              <img src={lightboxImage} alt="Enlarged" className="max-w-full max-h-[85vh] rounded-2xl shadow-2xl object-contain" />
              <button
                onClick={() => setLightboxImage(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-black/60 text-white hover:bg-black transition"
              >
                ✕
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-24">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-emerald-700 to-teal-600 rounded-3xl p-6 sm:p-8 text-white shadow-xl">
        <h2 className="text-2xl sm:text-3xl font-bold mb-2">
          ইভেন্ট ও সামাজিক কার্যক্রম ({events.length}টি)
        </h2>
        <p className="text-emerald-100 text-sm sm:text-base max-w-2xl">
          বাগীশিক উ.মা সংসদের সকল বার্ষিক অনুষ্ঠান, সভা, রক্তদান ও সামাজিক কার্যক্রমের ফটো গ্যালারি ও বিবরণ।
        </p>
      </div>

      {/* Events Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
        {events.map((ev) => (
          <div
            key={ev.id}
            onClick={() => setSelectedEvent(ev)}
            className="bg-white dark:bg-slate-900 rounded-3xl shadow-xl border border-slate-100 dark:border-slate-800 overflow-hidden hover:scale-[1.01] transition duration-300 cursor-pointer flex flex-col group"
          >
            <div className="relative h-64 sm:h-72 overflow-hidden">
              <img
                src={ev.coverImage}
                alt={ev.title}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
              />
              <div className="absolute top-4 left-4 bg-emerald-600 text-white text-xs px-3.5 py-1.5 rounded-full font-bold shadow-lg">
                {ev.date}
              </div>
            </div>

            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
              <div>
                <p className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold mb-2 flex items-center space-x-1">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{ev.location}</span>
                </p>
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-emerald-600 transition">
                  {ev.title}
                </h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm line-clamp-3 mb-6">
                  {ev.description}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                <span>ফেসবুক পোস্ট স্টাইলে বিস্তারিত দেখুন</span>
                <span>→</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
