import React, { useState, useEffect } from 'react';
import { initialMembers, initialSchools, initialEvents, initialFinances, initialSliderImages, initialSubAdmins } from './mockData';
import { Member, School, EventItem, FinancialRecord, SliderImage, SubAdmin } from './types';
import { HeaderTop } from './components/HeaderTop';
import { BottomNav } from './components/BottomNav';
import { HomeView } from './components/HomeView';
import { MembersView } from './components/MembersView';
import { SchoolsView } from './components/SchoolsView';
import { EventsView } from './components/EventsView';
import { FinanceView } from './components/FinanceView';
import { AdminView } from './components/AdminView';
import { ContactModal } from './components/ContactModal';
import { DeveloperModal } from './components/DeveloperModal';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [currentTheme, setCurrentTheme] = useState<string>('emerald');
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isDeveloperOpen, setIsDeveloperOpen] = useState(false);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null);

  // App state with LocalStorage persistence
  const [members, setMembers] = useState<Member[]>(() => {
    const saved = localStorage.getItem('bagishik_members');
    return saved ? JSON.parse(saved) : initialMembers;
  });

  const [schools, setSchools] = useState<School[]>(() => {
    const saved = localStorage.getItem('bagishik_schools');
    return saved ? JSON.parse(saved) : initialSchools;
  });

  const [events, setEvents] = useState<EventItem[]>(() => {
    const saved = localStorage.getItem('bagishik_events');
    return saved ? JSON.parse(saved) : initialEvents;
  });

  const [finances, setFinances] = useState<FinancialRecord[]>(() => {
    const saved = localStorage.getItem('bagishik_finances');
    return saved ? JSON.parse(saved) : initialFinances;
  });

  const [sliderImages, setSliderImages] = useState<SliderImage[]>(() => {
    const saved = localStorage.getItem('bagishik_sliders');
    return saved ? JSON.parse(saved) : initialSliderImages;
  });

  const [subAdmins, setSubAdmins] = useState<SubAdmin[]>(() => {
    const saved = localStorage.getItem('bagishik_subadmins');
    return saved ? JSON.parse(saved) : initialSubAdmins;
  });

  // Save to localStorage on change
  useEffect(() => {
    localStorage.setItem('bagishik_members', JSON.stringify(members));
  }, [members]);

  useEffect(() => {
    localStorage.setItem('bagishik_schools', JSON.stringify(schools));
  }, [schools]);

  useEffect(() => {
    localStorage.setItem('bagishik_events', JSON.stringify(events));
  }, [events]);

  useEffect(() => {
    localStorage.setItem('bagishik_finances', JSON.stringify(finances));
  }, [finances]);

  useEffect(() => {
    localStorage.setItem('bagishik_sliders', JSON.stringify(sliderImages));
  }, [sliderImages]);

  useEffect(() => {
    localStorage.setItem('bagishik_subadmins', JSON.stringify(subAdmins));
  }, [subAdmins]);

  // Handle theme class on root
  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('dark', 'theme-royal', 'theme-crimson');
    if (currentTheme === 'dark') {
      root.classList.add('dark');
    } else if (currentTheme === 'royal') {
      root.classList.add('dark');
    }
  }, [currentTheme]);

  return (
    <div className={`min-h-screen bg-slate-100 dark:bg-slate-950 flex justify-center items-start transition-colors duration-300 ${
      currentTheme === 'dark' ? 'dark' : ''
    }`}>
      {/* Mobile App Container Shell */}
      <div className="w-full max-w-md min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 shadow-2xl relative flex flex-col overflow-x-hidden pb-32">
        {/* Top Header */}
        <HeaderTop
          currentTheme={currentTheme}
          setTheme={setCurrentTheme}
          onOpenContact={() => setIsContactOpen(true)}
          onOpenDeveloper={() => setIsDeveloperOpen(true)}
          onOpenAdmin={() => setActiveTab('admin')}
          isAdminLoggedIn={isAdminLoggedIn}
        />

        {/* Main Content Area */}
        <main className="flex-1 px-3 sm:px-4 pt-4 sm:pt-6">
          {activeTab === 'home' && (
            <HomeView
              sliderImages={sliderImages}
              schools={schools}
              members={members}
              events={events}
              finances={finances}
              setActiveTab={setActiveTab}
              onSelectEvent={(ev) => {
                setSelectedEvent(ev);
                setActiveTab('events');
              }}
            />
          )}

          {activeTab === 'members' && (
            <MembersView members={members} />
          )}

          {activeTab === 'schools' && (
            <SchoolsView
              schools={schools}
              setSchools={setSchools}
              isAdminLoggedIn={isAdminLoggedIn}
            />
          )}

          {activeTab === 'events' && (
            <EventsView
              events={events}
              finances={finances}
              selectedEvent={selectedEvent}
              setSelectedEvent={setSelectedEvent}
              setActiveTab={setActiveTab}
            />
          )}

          {activeTab === 'finance' && (
            <FinanceView finances={finances} />
          )}

          {activeTab === 'admin' && (
            <AdminView
              isAdminLoggedIn={isAdminLoggedIn}
              setIsAdminLoggedIn={setIsAdminLoggedIn}
              members={members}
              setMembers={setMembers}
              schools={schools}
              setSchools={setSchools}
              events={events}
              setEvents={setEvents}
              finances={finances}
              setFinances={setFinances}
              sliderImages={sliderImages}
              setSliderImages={setSliderImages}
              subAdmins={subAdmins}
              setSubAdmins={setSubAdmins}
            />
          )}
        </main>

        {/* Bottom Navigation Bar */}
        <BottomNav
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          onOpenAdmin={() => setActiveTab('admin')}
        />

        {/* Contact Modal */}
        <ContactModal
          isOpen={isContactOpen}
          onClose={() => setIsContactOpen(false)}
        />

        {/* Developer Modal */}
        <DeveloperModal
          isOpen={isDeveloperOpen}
          onClose={() => setIsDeveloperOpen(false)}
        />
      </div>
    </div>
  );
}
