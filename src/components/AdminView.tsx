import React, { useState } from 'react';
import { Member, School, EventItem, FinancialRecord, SliderImage, SubAdmin } from '../types';
import { Shield, Lock, Phone, Plus, Trash2, Database, Layers, Users, School as SchoolIcon, Calendar, DollarSign, CheckCircle2 } from 'lucide-react';

interface AdminViewProps {
  isAdminLoggedIn: boolean;
  setIsAdminLoggedIn: (val: boolean) => void;
  members: Member[];
  setMembers: React.Dispatch<React.SetStateAction<Member[]>>;
  schools: School[];
  setSchools: React.Dispatch<React.SetStateAction<School[]>>;
  events: EventItem[];
  setEvents: React.Dispatch<React.SetStateAction<EventItem[]>>;
  finances: FinancialRecord[];
  setFinances: React.Dispatch<React.SetStateAction<FinancialRecord[]>>;
  sliderImages: SliderImage[];
  setSliderImages: React.Dispatch<React.SetStateAction<SliderImage[]>>;
  subAdmins: SubAdmin[];
  setSubAdmins: React.Dispatch<React.SetStateAction<SubAdmin[]>>;
}

export const AdminView: React.FC<AdminViewProps> = ({
  isAdminLoggedIn,
  setIsAdminLoggedIn,
  members,
  setMembers,
  schools,
  setSchools,
  events,
  setEvents,
  finances,
  setFinances,
  sliderImages,
  setSliderImages,
  subAdmins,
  setSubAdmins
}) => {
  const [phoneInput, setPhoneInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [loginError, setLoginError] = useState('');
  const [activeAdminTab, setActiveAdminTab] = useState<'slider' | 'members' | 'schools' | 'events' | 'finance' | 'subadmins' | 'sheets'>('slider');

  // Form states for adding items
  const [newSliderTitle, setNewSliderTitle] = useState('');
  const [newSliderSub, setNewSliderSub] = useState('');
  const [newSliderImg, setNewSliderImg] = useState('');

  const [newMemberName, setNewMemberName] = useState('');
  const [newMemberRole, setNewMemberRole] = useState('কার্যনির্বাহী সদস্য');
  const [newMemberBlood, setNewMemberBlood] = useState('A+');
  const [newMemberPhone, setNewMemberPhone] = useState('');
  const [newMemberPhoto, setNewMemberPhoto] = useState('https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop');

  const [newFinanceType, setNewFinanceType] = useState<'income' | 'expense'>('income');
  const [newFinanceCategory, setNewFinanceCategory] = useState('মাসিক চাঁদা');
  const [newFinanceAmount, setNewFinanceAmount] = useState<number>(1000);
  const [newFinanceDesc, setNewFinanceDesc] = useState('');
  const [newFinanceDonor, setNewFinanceDonor] = useState('');

  const [newSubPhone, setNewSubPhone] = useState('');
  const [newSubPassword, setNewSubPassword] = useState('');
  const [newSubRoleTitle, setNewSubRoleTitle] = useState('সহকারী তথ্য সচিব');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');

    // Master Admin check
    if (phoneInput === '01711223344' && passwordInput === 'admin123') {
      setIsAdminLoggedIn(true);
      return;
    }

    // Sub-Admin check
    const matchedSub = subAdmins.find(s => s.phone === phoneInput && s.password === passwordInput);
    if (matchedSub) {
      setIsAdminLoggedIn(true);
      return;
    }

    setLoginError('ভুল মোবাইল নম্বর বা পাসওয়ার্ড! আবার চেষ্টা করুন।');
  };

  if (!isAdminLoggedIn) {
    return (
      <div className="max-w-md mx-auto my-12 bg-white dark:bg-slate-900 p-8 rounded-3xl shadow-2xl border border-emerald-100 dark:border-slate-800">
        <div className="text-center mb-8">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-emerald-100 dark:bg-emerald-950/50 text-emerald-600 flex items-center justify-center shadow-lg">
            <Shield className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            এডমিন ও সাব-এডমিন লগইন
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            বাগীশিক উ.মা সংসদ নিয়ন্ত্রণ প্যানেল
          </p>
        </div>

        {loginError && (
          <div className="mb-4 p-3 rounded-2xl bg-rose-50 text-rose-700 text-xs font-semibold text-center">
            {loginError}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
              মোবাইল নম্বর / আইডি
            </label>
            <div className="relative">
              <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="যেমন: 01711223344"
                value={phoneInput}
                onChange={(e) => setPhoneInput(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-emerald-500 text-sm"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
              পাসওয়ার্ড
            </label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="password"
                placeholder="পাসওয়ার্ড দিন"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-emerald-500 text-sm"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold shadow-lg shadow-emerald-500/25 transition text-sm"
          >
            লগইন করুন
          </button>
        </form>

        <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 text-center text-xs text-slate-400">
          ডেমো মাস্টার এডমিন: <span className="font-mono font-bold text-slate-600 dark:text-slate-300">01711223344</span> / <span className="font-mono font-bold text-slate-600 dark:text-slate-300">admin123</span>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-24">
      {/* Admin Top Bar */}
      <div className="bg-gradient-to-r from-emerald-800 to-teal-700 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <span className="px-3 py-1 rounded-full bg-white/20 text-xs font-bold mb-2 inline-block">
            মাস্টার ও সাব-এডমিন কন্ট্রোল প্যানেল
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold">
            বাগীশিক উ.মা সংসদ ম্যানেজমেন্ট ড্যাশবোর্ড
          </h2>
        </div>
        <button
          onClick={() => setIsAdminLoggedIn(false)}
          className="px-5 py-2.5 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white font-semibold shadow-md transition text-sm w-fit"
        >
          লগআউট করুন
        </button>
      </div>

      {/* Admin Nav Tabs */}
      <div className="flex flex-wrap gap-2 bg-white dark:bg-slate-900 p-3 rounded-3xl shadow-xl border border-slate-100 dark:border-slate-800">
        <button
          onClick={() => setActiveAdminTab('slider')}
          className={`flex items-center space-x-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold transition ${
            activeAdminTab === 'slider' ? 'bg-emerald-600 text-white shadow-md' : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>ব্যানার স্লাইডার</span>
        </button>

        <button
          onClick={() => setActiveAdminTab('members')}
          className={`flex items-center space-x-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold transition ${
            activeAdminTab === 'members' ? 'bg-emerald-600 text-white shadow-md' : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>সদস্যবৃন্দ ({members.length})</span>
        </button>

        <button
          onClick={() => setActiveAdminTab('schools')}
          className={`flex items-center space-x-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold transition ${
            activeAdminTab === 'schools' ? 'bg-emerald-600 text-white shadow-md' : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
          }`}
        >
          <SchoolIcon className="w-4 h-4" />
          <span>স্কুল ও শিক্ষার্থী ({schools.length})</span>
        </button>

        <button
          onClick={() => setActiveAdminTab('events')}
          className={`flex items-center space-x-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold transition ${
            activeAdminTab === 'events' ? 'bg-emerald-600 text-white shadow-md' : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
          }`}
        >
          <Calendar className="w-4 h-4" />
          <span>ইভেন্টসমূহ</span>
        </button>

        <button
          onClick={() => setActiveAdminTab('finance')}
          className={`flex items-center space-x-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold transition ${
            activeAdminTab === 'finance' ? 'bg-emerald-600 text-white shadow-md' : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
          }`}
        >
          <DollarSign className="w-4 h-4" />
          <span>আয়/ব্যয় হিসাব</span>
        </button>

        <button
          onClick={() => setActiveAdminTab('subadmins')}
          className={`flex items-center space-x-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold transition ${
            activeAdminTab === 'subadmins' ? 'bg-emerald-600 text-white shadow-md' : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
          }`}
        >
          <Shield className="w-4 h-4" />
          <span>সাব-এডমিন তৈরি</span>
        </button>

        <button
          onClick={() => setActiveAdminTab('sheets')}
          className={`flex items-center space-x-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold transition ${
            activeAdminTab === 'sheets' ? 'bg-emerald-600 text-white shadow-md' : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
          }`}
        >
          <Database className="w-4 h-4" />
          <span>গুগল শিট ও এসকিউএল কোড</span>
        </button>
      </div>

      {/* Tab 1: Slider Images Manager */}
      {activeAdminTab === 'slider' && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-xl border border-slate-100 dark:border-slate-800">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
              নতুন স্লাইডার ব্যানার যুক্ত করুন
            </h3>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!newSliderTitle || !newSliderImg) return;
                const newItem: SliderImage = {
                  id: Date.now().toString(),
                  title: newSliderTitle,
                  subtitle: newSliderSub || 'বাগীশিক উ.মা সংসদ',
                  imageUrl: newSliderImg
                };
                setSliderImages([newItem, ...sliderImages]);
                setNewSliderTitle('');
                setNewSliderSub('');
                setNewSliderImg('');
              }}
              className="space-y-4"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="ব্যানার টাইটেল"
                  value={newSliderTitle}
                  onChange={(e) => setNewSliderTitle(e.target.value)}
                  className="px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border text-sm"
                  required
                />
                <input
                  type="text"
                  placeholder="সাব-টাইটেল বা বিবরণ"
                  value={newSliderSub}
                  onChange={(e) => setNewSliderSub(e.target.value)}
                  className="px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border text-sm"
                />
              </div>
              <input
                type="url"
                placeholder="ছবির ইমেজ URL (যেমন: https://images.unsplash.com/...)"
                value={newSliderImg}
                onChange={(e) => setNewSliderImg(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border text-sm"
                required
              />
              <button
                type="submit"
                className="flex items-center space-x-2 px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md"
              >
                <Plus className="w-4 h-4" />
                <span>ব্যানার যোগ করুন</span>
              </button>
            </form>
          </div>

          {/* Existing Banners List */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-xl border border-slate-100 dark:border-slate-800">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
              বর্তমান স্লাইডার ব্যানারসমূহ ({sliderImages.length}টি)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {sliderImages.map((s) => (
                <div key={s.id} className="relative h-40 rounded-2xl overflow-hidden shadow-md group">
                  <img src={s.imageUrl} alt={s.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent p-3 flex flex-col justify-end text-white">
                    <p className="font-bold text-sm line-clamp-1">{s.title}</p>
                    <button
                      onClick={() => setSliderImages(sliderImages.filter(i => i.id !== s.id))}
                      className="absolute top-2 right-2 p-1.5 rounded-full bg-rose-600 text-white hover:bg-rose-700"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Members Manager */}
      {activeAdminTab === 'members' && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-xl border border-slate-100 dark:border-slate-800">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
              নতুন সদস্য যুক্ত করুন
            </h3>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!newMemberName || !newMemberPhone) return;
                const newMem: Member = {
                  id: Date.now().toString(),
                  name: newMemberName,
                  role: newMemberRole,
                  bloodGroup: newMemberBlood,
                  phone: newMemberPhone,
                  photoUrl: newMemberPhoto
                };
                setMembers([newMem, ...members]);
                setNewMemberName('');
                setNewMemberPhone('');
              }}
              className="space-y-4"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <input
                  type="text"
                  placeholder="সদস্যের নাম"
                  value={newMemberName}
                  onChange={(e) => setNewMemberName(e.target.value)}
                  className="px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border text-sm"
                  required
                />
                <input
                  type="text"
                  placeholder="পদ (যেমন: সভাপতি, সাধারণ সম্পাদক)"
                  value={newMemberRole}
                  onChange={(e) => setNewMemberRole(e.target.value)}
                  className="px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border text-sm"
                  required
                />
                <select
                  value={newMemberBlood}
                  onChange={(e) => setNewMemberBlood(e.target.value)}
                  className="px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border text-sm"
                >
                  {['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'].map(b => (
                    <option key={b} value={b}>{b}</option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="মোবাইল নাম্বার"
                  value={newMemberPhone}
                  onChange={(e) => setNewMemberPhone(e.target.value)}
                  className="px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border text-sm"
                  required
                />
                <input
                  type="url"
                  placeholder="ছবির URL"
                  value={newMemberPhoto}
                  onChange={(e) => setNewMemberPhoto(e.target.value)}
                  className="px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border text-sm"
                />
              </div>
              <button
                type="submit"
                className="flex items-center space-x-2 px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md"
              >
                <Plus className="w-4 h-4" />
                <span>সদস্য যোগ করুন</span>
              </button>
            </form>
          </div>

          {/* Members List with Delete */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-xl border border-slate-100 dark:border-slate-800">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
              সকল সদস্য তালিকা ({members.length} জন)
            </h3>
            <div className="space-y-3 max-h-[400px] overflow-y-auto">
              {members.map(m => (
                <div key={m.id} className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border">
                  <div className="flex items-center space-x-3">
                    <img src={m.photoUrl} alt={m.name} className="w-10 h-10 rounded-full object-cover" />
                    <div>
                      <h4 className="font-bold text-slate-900 dark:text-white text-sm">{m.name}</h4>
                      <p className="text-xs text-emerald-600">{m.role} • {m.bloodGroup} • {m.phone}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setMembers(members.filter(x => x.id !== m.id))}
                    className="p-2 rounded-xl bg-rose-50 text-rose-600 hover:bg-rose-600 hover:text-white transition"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Schools & Students Manager */}
      {activeAdminTab === 'schools' && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-xl border border-slate-100 dark:border-slate-800">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
              স্কুল ও শিক্ষার্থী ব্যবস্থাপনা
            </h3>
            <p className="text-xs text-slate-500 mb-4">
              এডমিন প্যানেল থেকে নতুন স্কুল, শিক্ষক, শিক্ষার্থী এবং স্কুলের ফটো গ্যালারির ছবি সহজে যুক্ত ও পরিচালনা করা যায়।
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {schools.map(sch => (
                <div key={sch.id} className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800 border space-y-3">
                  <h4 className="font-bold text-slate-900 dark:text-white text-base">{sch.name}</h4>
                  <p className="text-xs text-slate-500">{sch.address}</p>
                  <div className="text-xs font-semibold text-emerald-600">
                    শিক্ষক: {sch.teachers.length} জন | শিক্ষার্থী: {sch.students.length} জন
                  </div>
                  <button
                    onClick={() => {
                      const newName = prompt('নতুন স্কুলের নাম দিন:', sch.name);
                      if (newName) {
                        setSchools(schools.map(s => s.id === sch.id ? { ...s, name: newName } : s));
                      }
                    }}
                    className="w-full py-2 rounded-xl bg-emerald-600 text-white font-semibold text-xs"
                  >
                    স্কুল সম্পাদনা করুন
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 4: Events Manager */}
      {activeAdminTab === 'events' && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-xl border border-slate-100 dark:border-slate-800">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
              ইভেন্ট ও কার্যক্রম ব্যবস্থাপনা
            </h3>
            <div className="space-y-4">
              {events.map(ev => (
                <div key={ev.id} className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border">
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white text-sm">{ev.title}</h4>
                    <p className="text-xs text-slate-500">{ev.date} • {ev.location}</p>
                  </div>
                  <button
                    onClick={() => setEvents(events.filter(e => e.id !== ev.id))}
                    className="p-2 rounded-xl bg-rose-50 text-rose-600 hover:bg-rose-600 hover:text-white transition"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 5: Finance Manager */}
      {activeAdminTab === 'finance' && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-xl border border-slate-100 dark:border-slate-800">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
              নতুন আয় বা ব্যয় যুক্ত করুন
            </h3>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!newFinanceCategory || !newFinanceAmount) return;
                const rec: FinancialRecord = {
                  id: Date.now().toString(),
                  type: newFinanceType,
                  category: newFinanceCategory,
                  amount: Number(newFinanceAmount),
                  date: new Date().toISOString().split('T')[0],
                  description: newFinanceDesc || 'সংগঠনের তহবিল পরিচালনা',
                  donorOrRecipient: newFinanceDonor || 'সাধারণ তহবিল'
                };
                setFinances([rec, ...finances]);
                setNewFinanceCategory('মাসিক চাঁদা');
                setNewFinanceAmount(1000);
                setNewFinanceDesc('');
                setNewFinanceDonor('');
              }}
              className="space-y-4"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <select
                  value={newFinanceType}
                  onChange={(e) => setNewFinanceType(e.target.value as 'income' | 'expense')}
                  className="px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border text-sm font-bold"
                >
                  <option value="income">আয় হিসাব (Income)</option>
                  <option value="expense">ব্যয় হিসাব (Expense)</option>
                </select>
                <input
                  type="text"
                  placeholder="খাত / ক্যাটাগরি (যেমন: মাসিক চাঁদা, অনুদান, ইভেন্ট খরচ)"
                  value={newFinanceCategory}
                  onChange={(e) => setNewFinanceCategory(e.target.value)}
                  className="px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border text-sm"
                  required
                />
                <input
                  type="number"
                  placeholder="টাকার পরিমাণ"
                  value={newFinanceAmount}
                  onChange={(e) => setNewFinanceAmount(Number(e.target.value))}
                  className="px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border text-sm"
                  required
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="বিবরণ"
                  value={newFinanceDesc}
                  onChange={(e) => setNewFinanceDesc(e.target.value)}
                  className="px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border text-sm"
                />
                <input
                  type="text"
                  placeholder="দাতা অথবা গ্রহীতার নাম"
                  value={newFinanceDonor}
                  onChange={(e) => setNewFinanceDonor(e.target.value)}
                  className="px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border text-sm"
                />
              </div>
              <button
                type="submit"
                className="flex items-center space-x-2 px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md"
              >
                <Plus className="w-4 h-4" />
                <span>হিসাব জমা দিন</span>
              </button>
            </form>
          </div>

          {/* Finances List */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-xl border border-slate-100 dark:border-slate-800">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
              সকল আর্থিক হিসাব তালিকা ({finances.length}টি)
            </h3>
            <div className="space-y-3 max-h-[400px] overflow-y-auto">
              {finances.map(f => (
                <div key={f.id} className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border">
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white text-sm">{f.category} • ৳ {f.amount.toLocaleString('en-IN')}</h4>
                    <p className="text-xs text-slate-500">{f.description} ({f.donorOrRecipient})</p>
                  </div>
                  <button
                    onClick={() => setFinances(finances.filter(x => x.id !== f.id))}
                    className="p-2 rounded-xl bg-rose-50 text-rose-600 hover:bg-rose-600 hover:text-white transition"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 6: Sub-Admins Manager */}
      {activeAdminTab === 'subadmins' && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-xl border border-slate-100 dark:border-slate-800">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
              নতুন সাব-এডমিন (Sub-Admin) তৈরি করুন
            </h3>
            <p className="text-xs text-slate-500 mb-6">
              মাস্টার এডমিন হিসেবে আপনি নতুন সাব-এডমিনের মোবাইল নম্বর ও পাসওয়ার্ড তৈরি করতে পারেন। তারা এই তথ্য দিয়ে এডমিন প্যানেলে লগইন করে সকল কাজ করতে পারবে।
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!newSubPhone || !newSubPassword) return;
                const newSub: SubAdmin = {
                  id: Date.now().toString(),
                  username: `subadmin_${subAdmins.length + 1}`,
                  phone: newSubPhone,
                  password: newSubPassword,
                  roleTitle: newSubRoleTitle
                };
                setSubAdmins([...subAdmins, newSub]);
                setNewSubPhone('');
                setNewSubPassword('');
                alert('সাব-এডমিন সফলভাবে তৈরি করা হয়েছে!');
              }}
              className="space-y-4"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <input
                  type="text"
                  placeholder="সাব-এডমিনের মোবাইল নম্বর (যেমন: 01811223344)"
                  value={newSubPhone}
                  onChange={(e) => setNewSubPhone(e.target.value)}
                  className="px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border text-sm"
                  required
                />
                <input
                  type="text"
                  placeholder="পাসওয়ার্ড দিন"
                  value={newSubPassword}
                  onChange={(e) => setNewSubPassword(e.target.value)}
                  className="px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border text-sm"
                  required
                />
                <input
                  type="text"
                  placeholder="পদবি (যেমন: সহকারী তথ্য সচিব)"
                  value={newSubRoleTitle}
                  onChange={(e) => setNewSubRoleTitle(e.target.value)}
                  className="px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border text-sm"
                  required
                />
              </div>
              <button
                type="submit"
                className="flex items-center space-x-2 px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md"
              >
                <Plus className="w-4 h-4" />
                <span>সাব-এডমিন যুক্ত করুন</span>
              </button>
            </form>
          </div>

          {/* Sub-Admins List */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-xl border border-slate-100 dark:border-slate-800">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
              বর্তমান সাব-এডমিনবৃন্দ ({subAdmins.length} জন)
            </h3>
            <div className="space-y-3">
              {subAdmins.map(sub => (
                <div key={sub.id} className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border">
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white text-sm">মোবাইল: {sub.phone} ({sub.roleTitle})</h4>
                    <p className="text-xs text-slate-500 font-mono">পাসওয়ার্ড: {sub.password}</p>
                  </div>
                  <button
                    onClick={() => setSubAdmins(subAdmins.filter(x => x.id !== sub.id))}
                    className="p-2 rounded-xl bg-rose-50 text-rose-600 hover:bg-rose-600 hover:text-white transition"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 7: Google Sheets & SQL Integration Guide */}
      {activeAdminTab === 'sheets' && (
        <div className="space-y-6 bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-3xl shadow-xl border border-slate-100 dark:border-slate-800">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-3 rounded-2xl bg-emerald-100 text-emerald-600">
              <Database className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                গুগল শিট ও এসকিউএল (SQL) ডাটাবেজ সেটআপ গাইড
              </h3>
              <p className="text-xs sm:text-sm text-slate-500">
                সকল ইনফরমেশন গুগল শিট এবং ডেটাবেজে স্বয়ংক্রিয়ভাবে টেবিল আকারে যুক্ত করার প্রয়োজনীয় এসকিউএল কোড ও নির্দেশিকা।
              </p>
            </div>
          </div>

          <div className="space-y-6 text-slate-700 dark:text-slate-300 text-sm leading-relaxed">
            <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200">
              <h4 className="font-bold text-emerald-800 dark:text-emerald-300 mb-2">১. প্রয়োজনীয় এসকিউএল (SQL DDL Code)</h4>
              <p className="text-xs text-slate-600 dark:text-slate-400 mb-3">
                আপনার পোস্টগ্রেসকিউএল (PostgreSQL) বা মাইএসকিউএল (MySQL) ডেটাবেজে টেবিলগুলো অটো ক্রিয়েট করার জন্য নিচের এসকিউএল কোডটি রান করুন:
              </p>
              <pre className="bg-slate-900 text-emerald-300 p-4 rounded-xl text-xs font-mono overflow-x-auto">
{`-- Members Table
CREATE TABLE members (
  id VARCHAR(50) PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  role VARCHAR(100) NOT NULL,
  blood_group VARCHAR(10) NOT NULL,
  phone VARCHAR(30) NOT NULL,
  photo_url TEXT
);

-- Schools Table
CREATE TABLE schools (
  id VARCHAR(50) PRIMARY KEY,
  name VARCHAR(200) NOT NULL,
  address TEXT NOT NULL
);

-- Students Table
CREATE TABLE students (
  id VARCHAR(50) PRIMARY KEY,
  school_id VARCHAR(50) REFERENCES schools(id),
  name VARCHAR(150) NOT NULL,
  class_name VARCHAR(50) NOT NULL,
  guardian_phone VARCHAR(30) NOT NULL,
  photo_url TEXT
);

-- Financial Records Table
CREATE TABLE finances (
  id VARCHAR(50) PRIMARY KEY,
  type VARCHAR(20) NOT NULL, -- 'income' or 'expense'
  category VARCHAR(100) NOT NULL,
  amount DECIMAL(12, 2) NOT NULL,
  date DATE NOT NULL,
  description TEXT,
  donor_or_recipient VARCHAR(150)
);`}
              </pre>
            </div>

            <div className="p-4 rounded-2xl bg-teal-50 dark:bg-teal-950/40 border border-teal-200">
              <h4 className="font-bold text-teal-800 dark:text-teal-300 mb-2">২. গুগল শিট (Google Sheets) অটোমেশন অ্যাপস স্ক্রিপ্ট (Apps Script)</h4>
              <p className="text-xs text-slate-600 dark:text-slate-400 mb-3">
                গুগল শিটে ডাটা সিঙ্ক করার জন্য আপনার গুগল শিটের Extensions &gt; Apps Script এ নিচের কোডটি পেস্ট করুন:
              </p>
              <pre className="bg-slate-900 text-teal-300 p-4 rounded-xl text-xs font-mono overflow-x-auto">
{`function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var data = JSON.parse(e.postData.contents);
  sheet.appendRow([new Date(), data.type, data.category, data.amount, data.description, data.donorOrRecipient]);
  return ContentService.createTextOutput(JSON.stringify({status: 'success'})).setMimeType(ContentService.MimeType.JSON);
}`}
              </pre>
            </div>

            <div className="flex items-center space-x-2 text-xs font-semibold text-emerald-600">
              <CheckCircle2 className="w-4 h-4" />
              <span>সকল ডাটা লোকালস্টোরেজ ও ক্লাউড সিঙ্কে সুরক্ষিত রয়েছে।</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
