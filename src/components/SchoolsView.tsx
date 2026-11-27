import React, { useState } from 'react';
import { School, Student, FridayAttendance } from '../types';
import { School as SchoolIcon, Users, Phone, MapPin, Calendar, ArrowLeft, Image as ImageIcon, CheckCircle2, XCircle, Download, Award, ZoomIn } from 'lucide-react';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

interface SchoolsViewProps {
  schools: School[];
  setSchools: React.Dispatch<React.SetStateAction<School[]>>;
  isAdminLoggedIn: boolean;
}

export const SchoolsView: React.FC<SchoolsViewProps> = ({ schools, setSchools, isAdminLoggedIn }) => {
  const [selectedSchool, setSelectedSchool] = useState<School | null>(null);
  const [isAttendanceModalOpen, setIsAttendanceModalOpen] = useState(false);
  const [activeMonth, setActiveMonth] = useState<string>('জানুয়ারি ২০২৬');
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  const all12Months = [
    'জানুয়ারি ২০২৬', 'ফেব্রুয়ারি ২০২৬', 'মার্চ ২০২৬', 'এপ্রিল ২০২৬',
    'মে ২০২৬', 'জুন ২০২৬', 'জুলাই ২০২৬', 'আগস্ট ২০২৬',
    'সেপ্টেম্বর ২০২৬', 'অক্টোবর ২০২৬', 'নভেম্বর ২০২৬', 'ডিসেম্বর ২০২৬'
  ];

  const handleFridayAttendanceToggle = (schoolId: string, month: string, studentId: string, dateKey: string, newStatus: 'present' | 'absent') => {
    if (!isAdminLoggedIn) {
      alert('শুধুমাত্র এডমিন ও সাব-এডমিনগণ উপস্থিতি পরিবর্তন করতে পারবেন।');
      return;
    }

    const updatedSchools = schools.map(sch => {
      if (sch.id !== schoolId) return sch;

      const defaultFridays = [
        { dateKey: 'f1', dateLabel: '১ম শুক্রবার', status: 'present' as const },
        { dateKey: 'f2', dateLabel: '২য় শুক্রবার', status: 'present' as const },
        { dateKey: 'f3', dateLabel: '৩য় শুক্রবার', status: 'present' as const },
        { dateKey: 'f4', dateLabel: '৪র্থ শুক্রবার', status: 'present' as const }
      ];

      let updatedAttendance = [...sch.attendance];
      const monthIndex = updatedAttendance.findIndex(a => a.month === month);

      if (monthIndex >= 0) {
        const mObj = updatedAttendance[monthIndex];
        const recIndex = mObj.records.findIndex(r => r.studentId === studentId);
        let newRecords = [...mObj.records];

        if (recIndex >= 0) {
          const rObj = newRecords[recIndex];
          const friIndex = rObj.fridays.findIndex(f => f.dateKey === dateKey);
          let newFridays = [...rObj.fridays];
          if (friIndex >= 0) {
            newFridays[friIndex] = { ...newFridays[friIndex], status: newStatus };
          } else {
            newFridays.push({ dateKey, dateLabel: dateKey, status: newStatus });
          }
          newRecords[recIndex] = { ...rObj, fridays: newFridays };
        } else {
          newRecords.push({
            studentId,
            fridays: defaultFridays.map(f => f.dateKey === dateKey ? { ...f, status: newStatus } : f)
          });
        }

        updatedAttendance[monthIndex] = { ...mObj, records: newRecords };
      } else {
        updatedAttendance.push({
          month,
          fridayDates: [
            { key: 'f1', label: '১ম শুক্রবার' },
            { key: 'f2', label: '২য় শুক্রবার' },
            { key: 'f3', label: '৩য় শুক্রবার' },
            { key: 'f4', label: '৪র্থ শুক্রবার' }
          ],
          records: [{
            studentId,
            fridays: defaultFridays.map(f => f.dateKey === dateKey ? { ...f, status: newStatus } : f)
          }]
        });
      }

      return { ...sch, attendance: updatedAttendance };
    });

    setSchools(updatedSchools);
    const currentSch = updatedSchools.find(s => s.id === schoolId);
    if (currentSch) {
      setSelectedSchool(currentSch);
    }
  };

  const handleDownloadReport = async () => {
    const input = document.getElementById('attendance-report-print');
    if (!input) return;
    try {
      const canvas = await html2canvas(input, { scale: 2, useCORS: true });
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const imgWidth = 210;
      const pageHeight = 295;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;
      let position = 0;

      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      pdf.save(`School_Attendance_${activeMonth}.pdf`);
    } catch (err) {
      console.error('PDF error:', err);
      window.print();
    }
  };

  if (selectedSchool) {
    const currentAttendance = selectedSchool.attendance.find(a => a.month === activeMonth) || {
      month: activeMonth,
      fridayDates: [
        { key: 'f1', label: '১ম শুক্রবার' },
        { key: 'f2', label: '২য় শুক্রবার' },
        { key: 'f3', label: '৩য় শুক্রবার' },
        { key: 'f4', label: '৪র্থ শুক্রবার' }
      ],
      records: []
    };

    const totalStudents = selectedSchool.students.length;
    const defaultFridays: FridayAttendance[] = [
      { dateKey: 'f1', dateLabel: '১ম শুক্রবার', status: 'present' },
      { dateKey: 'f2', dateLabel: '২য় শুক্রবার', status: 'present' },
      { dateKey: 'f3', dateLabel: '৩য় শুক্রবার', status: 'present' },
      { dateKey: 'f4', dateLabel: '৪র্থ শুক্রবার', status: 'present' }
    ];

    const teacherCount = selectedSchool.teachers.length;

    return (
      <div className="space-y-6 sm:space-y-8 pb-36 animate-fadeIn">
        {/* Back Button */}
        <button
          onClick={() => setSelectedSchool(null)}
          className="flex items-center space-x-2 px-4 py-2 rounded-2xl bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 shadow-md transition font-medium text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>সকল স্কুলে ফিরে যান</span>
        </button>

        {/* Thumbnail Size School Name Card with Attendance Button on Right */}
        <div className="bg-gradient-to-r from-teal-700 to-emerald-600 rounded-3xl p-5 sm:p-7 text-white shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-3.5 w-full sm:w-auto">
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-white shadow-inner shrink-0">
              <SchoolIcon className="w-6 h-6 sm:w-7 sm:h-7" />
            </div>
            <div className="min-w-0">
              <span className="text-[10px] sm:text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-white/20 text-white uppercase tracking-wider">
                পরিচালিত বিদ্যালয়
              </span>
              <h2 className="text-lg sm:text-2xl font-bold mt-1 truncate">
                {selectedSchool.name}
              </h2>
              <p className="flex items-center space-x-1 text-teal-100 text-xs mt-0.5 truncate">
                <MapPin className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{selectedSchool.address} • মোট: {totalStudents} জন</span>
              </p>
            </div>
          </div>

          {/* Attendance Button on the Right */}
          <button
            onClick={() => setIsAttendanceModalOpen(true)}
            className="w-full sm:w-auto flex items-center justify-center space-x-2 px-5 py-3 rounded-2xl bg-white text-emerald-800 hover:bg-emerald-50 font-bold shadow-lg transition text-xs sm:text-sm shrink-0 ring-4 ring-white/20"
          >
            <Calendar className="w-4 h-4 text-emerald-700" />
            <span>উপস্থিতি (Attendance) চেক করুন</span>
          </button>
        </div>

        {/* Teachers Section */}
        <div>
          <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-3 flex items-center space-x-2">
            <Users className="w-5 h-5 text-teal-600" />
            <span>শিক্ষকবৃন্দ ({teacherCount} জন)</span>
          </h3>
          <div className={`grid gap-4 ${
            teacherCount === 2 
              ? 'grid-cols-1 sm:grid-cols-2 max-w-xl mx-auto' 
              : teacherCount === 1 
              ? 'grid-cols-1 max-w-xs mx-auto' 
              : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
          }`}>
            {selectedSchool.teachers.map((teacher) => (
              <div key={teacher.id} className="bg-white dark:bg-slate-900 rounded-3xl p-5 shadow-xl border border-slate-100 dark:border-slate-800 flex flex-col items-center text-center">
                <div 
                  onClick={() => setLightboxImage(teacher.photoUrl)}
                  className="relative group cursor-pointer mb-3"
                >
                  <img
                    src={teacher.photoUrl}
                    alt={teacher.name}
                    className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover shadow-md ring-4 ring-teal-500/20 group-hover:scale-105 transition"
                  />
                  <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition rounded-2xl flex items-center justify-center text-white">
                    <ZoomIn className="w-5 h-5" />
                  </div>
                </div>
                <span className="text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-teal-100 dark:bg-teal-950/50 text-teal-700 dark:text-teal-300 mb-1">
                  {teacher.role}
                </span>
                <h4 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                  {teacher.name}
                </h4>
                <a
                  href={`tel:${teacher.phone}`}
                  className="inline-flex items-center space-x-1 text-xs text-emerald-600 dark:text-emerald-400 font-semibold mt-1 hover:underline"
                >
                  <Phone className="w-3 h-3" />
                  <span>{teacher.phone}</span>
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Students List in 3 Columns with Clickable Zoomable Image */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white flex items-center space-x-2">
              <Users className="w-5 h-5 text-emerald-600" />
              <span>সকল শিক্ষার্থী তথ্য ({selectedSchool.students.length} জন)</span>
            </h3>
            <span className="text-xs text-slate-500 font-medium">ছবিতে ক্লিক করে বড় করে দেখুন</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {selectedSchool.students.map((student) => (
              <div key={student.id} className="bg-white dark:bg-slate-900 rounded-3xl p-4 shadow-xl border border-slate-100 dark:border-slate-800 flex items-center space-x-4 transition">
                {/* Left side zoomable image */}
                <div 
                  onClick={() => setLightboxImage(student.photoUrl)}
                  className="relative group cursor-pointer shrink-0"
                  title="বড় করে দেখুন"
                >
                  <img
                    src={student.photoUrl}
                    alt={student.name}
                    className="w-16 h-16 sm:w-18 sm:h-18 rounded-2xl object-cover shadow-md ring-2 ring-emerald-500/20 group-hover:scale-105 transition"
                  />
                  <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition rounded-2xl flex items-center justify-center text-white">
                    <ZoomIn className="w-4 h-4" />
                  </div>
                </div>

                {/* Right side details */}
                <div className="min-w-0 flex-1">
                  <h4 className="font-bold text-slate-900 dark:text-white text-base sm:text-lg truncate">
                    {student.name}
                  </h4>
                  <p className="text-xs sm:text-sm text-emerald-600 dark:text-emerald-400 font-semibold mt-0.5 truncate">
                    {student.className}
                  </p>
                  <a
                    href={`tel:${student.guardianPhone}`}
                    className="inline-flex items-center space-x-1 text-xs text-slate-500 dark:text-slate-400 mt-1 hover:text-emerald-600 transition truncate"
                  >
                    <Phone className="w-3 h-3 text-emerald-600 shrink-0" />
                    <span className="truncate">নাম্বার: {student.guardianPhone}</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* School Photo Gallery Below Student Info */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-100 dark:border-slate-800">
          <div className="flex items-center space-x-3 mb-6">
            <div className="p-3 rounded-2xl bg-purple-100 dark:bg-purple-950/50 text-purple-600">
              <ImageIcon className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                স্কুলের ফটো গ্যালারি
              </h3>
              <p className="text-xs text-slate-500">
                এডমিন প্যানেল থেকে আপলোডকৃত স্কুলের সকল ছবিসমূহ
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {selectedSchool.galleryPhotos.map((photo, idx) => (
              <div
                key={idx}
                onClick={() => setLightboxImage(photo)}
                className="relative h-44 sm:h-48 rounded-2xl overflow-hidden shadow-lg cursor-pointer group"
              >
                <img
                  src={photo}
                  alt={`School Gallery ${idx}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition flex items-center justify-center text-white font-semibold">
                  <span>বড় করে দেখুন</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 12 Months Attendance Modal / Popup */}
        {isAttendanceModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/70 backdrop-blur-md overflow-y-auto">
            <div className="relative w-full max-w-5xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-emerald-100 dark:border-slate-800 p-4 sm:p-8 max-h-[90vh] overflow-y-auto">
              <button
                onClick={() => setIsAttendanceModalOpen(false)}
                className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-700 transition"
              >
                ✕
              </button>

              <div id="attendance-report-print" className="space-y-6">
                {/* Header Banner with all 12 months selector */}
                <div className="bg-gradient-to-r from-blue-700 to-teal-700 rounded-3xl p-5 sm:p-6 text-white shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div>
                    <h2 className="text-lg sm:text-2xl font-bold">১২ মাসের শুক্রবারের উপস্থিতি রেকর্ড</h2>
                    <p className="text-xs text-blue-100 mt-1">{selectedSchool.name} — মাসভিত্তিক শুক্রবারের ক্লাস উপস্থিতি</p>
                  </div>
                  <div className="flex items-center space-x-2 bg-white/25 px-4 py-2 rounded-2xl">
                    <Calendar className="w-4 h-4 text-white" />
                    <select
                      value={activeMonth}
                      onChange={(e) => setActiveMonth(e.target.value)}
                      className="bg-transparent text-white font-bold text-sm focus:outline-none cursor-pointer"
                    >
                      {all12Months.map(m => (
                        <option key={m} value={m} className="bg-slate-900 text-white">{m}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Detailed Table with 4 Friday Dates and Present (Green) / Absent (Red) buttons */}
                <div className="overflow-x-auto border rounded-2xl">
                  <table className="w-full text-left border-collapse min-w-[650px]">
                    <thead>
                      <tr className="bg-slate-100 dark:bg-slate-800 text-xs uppercase font-semibold text-slate-600 dark:text-slate-300">
                        <th className="p-3">#</th>
                        <th className="p-3">শিক্ষার্থীর নাম</th>
                        <th className="p-3">১ম শুক্রবার</th>
                        <th className="p-3">২য় শুক্রবার</th>
                        <th className="p-3">৩য় শুক্রবার</th>
                        <th className="p-3">৪র্থ শুক্রবার</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-xs sm:text-sm">
                      {selectedSchool.students.map((st, idx) => {
                        const rec = currentAttendance.records.find(r => r.studentId === st.id);
                        const studentFridays = rec?.fridays || defaultFridays;

                        return (
                          <tr key={st.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                            <td className="p-3 font-bold text-slate-500">{idx + 1}</td>
                            <td className="p-3 flex items-center space-x-2.5">
                              <img src={st.photoUrl} alt={st.name} className="w-8 h-8 rounded-full object-cover shrink-0 cursor-pointer" onClick={() => setLightboxImage(st.photoUrl)} />
                              <div className="min-w-0">
                                <span className="font-bold text-slate-900 dark:text-white text-xs truncate block">{st.name}</span>
                                <span className="text-[10px] text-slate-500 block truncate">{st.className}</span>
                              </div>
                            </td>

                            {studentFridays.map((fri) => (
                              <td key={fri.dateKey} className="p-3">
                                <div className="flex items-center space-x-1">
                                  <button
                                    onClick={() => handleFridayAttendanceToggle(selectedSchool.id, activeMonth, st.id, fri.dateKey, 'present')}
                                    className={`px-2 py-1 rounded-lg text-[10px] font-bold transition ${
                                      fri.status === 'present'
                                        ? 'bg-emerald-600 text-white shadow'
                                        : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                                    }`}
                                  >
                                    Present
                                  </button>
                                  <button
                                    onClick={() => handleFridayAttendanceToggle(selectedSchool.id, activeMonth, st.id, fri.dateKey, 'absent')}
                                    className={`px-2 py-1 rounded-lg text-[10px] font-bold transition ${
                                      fri.status === 'absent'
                                        ? 'bg-rose-600 text-white shadow'
                                        : 'bg-rose-50 text-rose-700 hover:bg-rose-100'
                                    }`}
                                  >
                                    Absent
                                  </button>
                                </div>
                              </td>
                            ))}
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* Download PDF Report Button */}
                <div className="flex justify-end pt-4">
                  <button
                    onClick={handleDownloadReport}
                    className="flex items-center space-x-2 px-6 py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold shadow-lg text-sm"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download {activeMonth} Report (PDF)</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Lightbox Modal for Enlarge Image */}
        {lightboxImage && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md" onClick={() => setLightboxImage(null)}>
            <div className="relative max-w-4xl max-h-[90vh]">
              <img src={lightboxImage} alt="Enlarged" className="max-w-full max-h-[85vh] rounded-2xl shadow-2xl object-contain ring-4 ring-white/20" />
              <button onClick={() => setLightboxImage(null)} className="absolute top-4 right-4 p-2.5 rounded-full bg-black/60 text-white hover:bg-black transition">✕</button>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-28">
      <div className="bg-gradient-to-r from-teal-700 to-emerald-600 rounded-3xl p-6 sm:p-8 text-white shadow-xl">
        <h2 className="text-2xl sm:text-3xl font-bold mb-2">
          পরিচালিত স্কুলসমূহ ({schools.length}টি)
        </h2>
        <p className="text-teal-100 text-sm sm:text-base max-w-2xl">
          যেকোনো স্কুল কার্ডে ক্লিক করলে শিক্ষার্থী কার্ডের বামে ছবি, ডানে নাম ও নাম্বার, পাশাপাশি শিক্ষক কার্ড এবং ফটো গ্যালারি দেখতে পাবেন। ছবিতে ক্লিক করলে বড় আকারে দেখা যাবে।
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {schools.map((school) => {
          const totalStudents = school.students.length;
          return (
            <div
              key={school.id}
              onClick={() => setSelectedSchool(school)}
              className="bg-white dark:bg-slate-900 rounded-3xl shadow-xl border border-slate-100 dark:border-slate-800 overflow-hidden hover:scale-[1.02] transition duration-300 cursor-pointer flex flex-col group"
            >
              <div className="relative h-48 bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <img
                  src={school.galleryPhotos[0] || 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?q=80&w=800&auto=format&fit=crop'}
                  alt={school.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex items-end p-4">
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-teal-600 text-white shadow-lg">
                    {totalStudents} জন শিক্ষার্থী
                  </span>
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-teal-600 transition">
                    {school.name}
                  </h3>
                  <p className="flex items-center space-x-1 text-xs text-slate-500 dark:text-slate-400 mb-4">
                    <MapPin className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                    <span className="line-clamp-1">{school.address}</span>
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-semibold text-teal-600">
                  <span>স্কুল ডিটেইলস ও শিক্ষার্থী তালিকা দেখুন</span>
                  <span>→</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
