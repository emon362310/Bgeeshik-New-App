import React, { useState, useEffect } from 'react';
import { SliderImage, School, Member, EventItem, FinancialRecord } from '../types';
import { Users, School as SchoolIcon, Calendar, DollarSign, ChevronLeft, ChevronRight, Sparkles, Award, HeartHandshake } from 'lucide-react';

interface HomeViewProps {
  sliderImages: SliderImage[];
  schools: School[];
  members: Member[];
  events: EventItem[];
  finances: FinancialRecord[];
  setActiveTab: (tab: string) => void;
  onSelectEvent: (event: EventItem) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  sliderImages,
  schools,
  members,
  events,
  finances,
  setActiveTab,
  onSelectEvent
}) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto-slide effect
  useEffect(() => {
    if (sliderImages.length === 0) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % sliderImages.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [sliderImages.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % sliderImages.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + sliderImages.length) % sliderImages.length);
  };

  // Calculate stats
  const totalStudents = schools.reduce((acc, s) => acc + s.students.length, 0);
  const totalTeachers = schools.reduce((acc, s) => acc + s.teachers.length, 0);
  const totalIncome = finances.filter(f => f.type === 'income').reduce((acc, f) => acc + f.amount, 0);
  const totalExpense = finances.filter(f => f.type === 'expense').reduce((acc, f) => acc + f.amount, 0);
  const balance = totalIncome - totalExpense;

  const currentSlider = sliderImages[currentSlide] || sliderImages[0];

  return (
    <div className="space-y-8 pb-24">
      {/* Hero Image Slider Section */}
      <div className="relative w-full h-[320px] sm:h-[450px] lg:h-[500px] overflow-hidden rounded-3xl shadow-2xl bg-slate-900">
        {sliderImages.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === currentSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-105 pointer-events-none'
            }`}
          >
            <img
              src={slide.imageUrl}
              alt={slide.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/40 to-transparent flex flex-col justify-end p-6 sm:p-10 text-white">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-600/90 backdrop-blur-md text-white text-xs font-semibold w-fit mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                <span>বাগীশিক উ.মা সংসদ</span>
              </div>
              <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-2 drop-shadow-md">
                {slide.title}
              </h2>
              <p className="text-sm sm:text-base lg:text-lg text-slate-200 max-w-2xl font-light drop-shadow">
                {slide.subtitle}
              </p>
            </div>
          </div>
        ))}

        {/* Slider Controls */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/40 hover:bg-black/70 text-white backdrop-blur-md transition shadow-lg"
          aria-label="Previous Slide"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/40 hover:bg-black/70 text-white backdrop-blur-md transition shadow-lg"
          aria-label="Next Slide"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Indicators */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
          {sliderImages.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`h-2 rounded-full transition-all duration-300 ${
                idx === currentSlide ? 'w-8 bg-emerald-500' : 'w-2 bg-white/50 hover:bg-white'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Welcome Message & Intro */}
      <div className="bg-gradient-to-br from-emerald-50 via-teal-50 to-white dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 rounded-3xl p-6 sm:p-10 border border-emerald-100 dark:border-slate-800 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-400/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="max-w-3xl relative z-10">
          <div className="inline-block p-3 rounded-2xl bg-emerald-600 text-white shadow-lg mb-4">
            <Award className="w-8 h-8" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-4">
            স্বাগতম বাগীশিক উ.মা সংসদ-এ
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg leading-relaxed mb-6">
            নৈতিকতা, শিক্ষা, কৃষ্টি ও মানবসেবায় নিবেদিত প্রাণ একটি সামাজিক ও সাংস্কৃতিক সংগঠন। আমাদের সংগঠনের ৩১ জন সম্মানিত কার্যনির্বাহী সদস্য ও ৬টি পরিচালিত স্কুলের মাধ্যমে আমরা নতুন প্রজন্মকে আলোকিত মানুষ হিসেবে গড়ে তুলতে নিরলস কাজ করে যাচ্ছি।
          </p>
          <div className="flex flex-wrap gap-4">
            <button
              onClick={() => setActiveTab('members')}
              className="px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold shadow-lg hover:shadow-emerald-500/25 transition"
            >
              সকল সদস্য দেখুন
            </button>
            <button
              onClick={() => setActiveTab('schools')}
              className="px-6 py-3 rounded-2xl bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-emerald-700 dark:text-emerald-300 font-semibold shadow-md border border-emerald-200 dark:border-slate-700 transition"
            >
              পরিচালিত স্কুলসমূহ ({schools.length})
            </button>
          </div>
        </div>
      </div>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
        <div 
          onClick={() => setActiveTab('members')}
          className="bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-xl border border-emerald-100 dark:border-slate-800 cursor-pointer hover:scale-[1.02] transition group"
        >
          <div className="w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-4 group-hover:bg-emerald-600 group-hover:text-white transition">
            <Users className="w-6 h-6" />
          </div>
          <h4 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-1">
            {members.length} জন
          </h4>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-medium">
            কার্যনির্বাহী সদস্যবৃন্দ
          </p>
        </div>

        <div 
          onClick={() => setActiveTab('schools')}
          className="bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-xl border border-teal-100 dark:border-slate-800 cursor-pointer hover:scale-[1.02] transition group"
        >
          <div className="w-12 h-12 rounded-2xl bg-teal-100 dark:bg-teal-950/50 text-teal-600 dark:text-teal-400 flex items-center justify-center mb-4 group-hover:bg-teal-600 group-hover:text-white transition">
            <SchoolIcon className="w-6 h-6" />
          </div>
          <h4 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-1">
            {schools.length} টি
          </h4>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-medium">
            পরিচালিত স্কুল ({totalStudents} জন শিক্ষার্থী)
          </p>
        </div>

        <div 
          onClick={() => setActiveTab('events')}
          className="bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-xl border border-purple-100 dark:border-slate-800 cursor-pointer hover:scale-[1.02] transition group"
        >
          <div className="w-12 h-12 rounded-2xl bg-purple-100 dark:bg-purple-950/50 text-purple-600 dark:text-purple-400 flex items-center justify-center mb-4 group-hover:bg-purple-600 group-hover:text-white transition">
            <Calendar className="w-6 h-6" />
          </div>
          <h4 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-1">
            {events.length} টি
          </h4>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-medium">
            ইভেন্ট ও কার্যক্রম
          </p>
        </div>

        <div 
          onClick={() => setActiveTab('finance')}
          className="bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-xl border border-amber-100 dark:border-slate-800 cursor-pointer hover:scale-[1.02] transition group"
        >
          <div className="w-12 h-12 rounded-2xl bg-amber-100 dark:bg-amber-950/50 text-amber-600 dark:text-amber-400 flex items-center justify-center mb-4 group-hover:bg-amber-600 group-hover:text-white transition">
            <DollarSign className="w-6 h-6" />
          </div>
          <h4 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-1">
            ৳ {balance.toLocaleString('en-IN')}
          </h4>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-medium">
            বর্তমান উদ্বৃত্ত তহবিল
          </p>
        </div>
      </div>

      {/* Latest Events Preview */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
              সাম্প্রতিক ইভেন্ট ও কার্যক্রম
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              আমাদের সাম্প্রতিক আয়োজিত প্রোগ্রাম ও সামাজিক কার্যক্রমসমূহ
            </p>
          </div>
          <button
            onClick={() => setActiveTab('events')}
            className="text-emerald-600 dark:text-emerald-400 font-semibold hover:underline text-sm"
          >
            সব দেখুন →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.slice(0, 3).map((ev) => (
            <div
              key={ev.id}
              onClick={() => onSelectEvent(ev)}
              className="bg-white dark:bg-slate-900 rounded-3xl overflow-hidden shadow-xl border border-slate-100 dark:border-slate-800 hover:scale-[1.02] transition cursor-pointer flex flex-col group"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={ev.coverImage}
                  alt={ev.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                <div className="absolute top-3 left-3 bg-emerald-600/90 backdrop-blur-md text-white text-xs px-3 py-1 rounded-full font-medium">
                  {ev.date}
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2 line-clamp-2 group-hover:text-emerald-600 transition">
                    {ev.title}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mb-4 line-clamp-2">
                    {ev.description}
                  </p>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                  <span>বিস্তারিত পড়ুন</span>
                  <span>→</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
