import React, { useState } from 'react';
import { Member } from '../types';
import { Search, Phone, Shield, Droplets } from 'lucide-react';

interface MembersViewProps {
  members: Member[];
}

export const MembersView: React.FC<MembersViewProps> = ({ members }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRole, setSelectedRole] = useState('all');

  // Extract unique roles for filtering
  const roles = ['all', ...Array.from(new Set(members.map(m => m.role)))];

  const filteredMembers = members.filter(m => {
    const matchesSearch = m.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          m.phone.includes(searchTerm) || 
                          m.role.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = selectedRole === 'all' || m.role === selectedRole;
    return matchesSearch && matchesRole;
  });

  return (
    <div className="space-y-6 pb-24">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-emerald-700 to-teal-600 rounded-3xl p-6 sm:p-8 text-white shadow-xl">
        <h2 className="text-2xl sm:text-3xl font-bold mb-2">
          বাগীশিক উ.মা সংসদের সদস্যবৃন্দ ({members.length} জন)
        </h2>
        <p className="text-emerald-100 text-sm sm:text-base max-w-2xl">
          সংগঠনের ৩১ জন সম্মানিত কার্যনির্বাহী সদস্য ও দায়িত্বশীল ব্যক্তিবর্গের তালিকা।
        </p>
      </div>

      {/* Search & Filter bar */}
      <div className="bg-white dark:bg-slate-900 p-4 sm:p-6 rounded-3xl shadow-xl border border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="relative w-full sm:w-96">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            placeholder="নাম, পদ বা নাম্বার দিয়ে খুঁজুন..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
          />
        </div>

        {/* Role Filter dropdown */}
        <div className="w-full sm:w-auto flex items-center space-x-2">
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 whitespace-nowrap">পদ ফিল্টার:</span>
          <select
            value={selectedRole}
            onChange={(e) => setSelectedRole(e.target.value)}
            className="w-full sm:w-auto px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm font-medium"
          >
            <option value="all">সকল পদ ({members.length})</option>
            {roles.filter(r => r !== 'all').map(role => (
              <option key={role} value={role}>{role}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Members Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredMembers.map((member) => (
          <div
            key={member.id}
            className="bg-white dark:bg-slate-900 rounded-3xl shadow-xl border border-slate-100 dark:border-slate-800 overflow-hidden hover:scale-[1.02] transition duration-300 flex flex-col group"
          >
            <div className="relative h-56 overflow-hidden bg-slate-100 dark:bg-slate-800">
              <img
                src={member.photoUrl}
                alt={member.name}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex items-end p-4">
                <span className="inline-flex items-center space-x-1 px-3 py-1 rounded-full bg-emerald-600 text-white text-xs font-bold shadow-lg">
                  <Shield className="w-3.5 h-3.5" />
                  <span>{member.role}</span>
                </span>
              </div>
              <div className="absolute top-3 right-3 bg-rose-600 text-white text-xs px-2.5 py-1 rounded-full font-bold shadow-md flex items-center space-x-1">
                <Droplets className="w-3.5 h-3.5" />
                <span>{member.bloodGroup}</span>
              </div>
            </div>

            <div className="p-5 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1 group-hover:text-emerald-600 transition">
                  {member.name}
                </h3>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 mt-4 flex items-center justify-between">
                <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                  {member.phone}
                </span>
                <a
                  href={`tel:${member.phone}`}
                  className="flex items-center space-x-1.5 px-3.5 py-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-600 hover:text-white transition shadow-sm font-semibold text-xs"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>কল করুন</span>
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredMembers.length === 0 && (
        <div className="text-center py-16 bg-white dark:bg-slate-900 rounded-3xl shadow-xl border border-slate-100 dark:border-slate-800">
          <p className="text-slate-500 dark:text-slate-400 text-lg">কোনো সদস্য পাওয়া যায়নি।</p>
        </div>
      )}
    </div>
  );
};
