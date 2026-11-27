export interface Member {
  id: string;
  name: string;
  role: string; // পদ
  bloodGroup: string;
  phone: string;
  photoUrl: string;
}

export interface Teacher {
  id: string;
  name: string;
  role: string; // প্রধান শিক্ষক / সহকারী শিক্ষক
  phone: string;
  photoUrl: string;
}

export interface Student {
  id: string;
  name: string;
  className: string; // কোন ক্লাসে পড়ে
  guardianPhone: string;
  photoUrl: string;
}

export interface FridayAttendance {
  dateKey: string; // e.g., "friday_1", "friday_2"
  dateLabel: string; // e.g., "৭ জানুয়ারি"
  status: 'present' | 'absent';
}

export interface StudentAttendanceRecord {
  studentId: string;
  fridays: FridayAttendance[];
}

export interface MonthlyAttendance {
  month: string; // e.g., "জানুয়ারি ২০২৬"
  fridayDates: { key: string; label: string }[]; // 4 Fridays
  records: StudentAttendanceRecord[];
}

export interface School {
  id: string;
  name: string;
  address: string;
  teachers: Teacher[];
  students: Student[];
  galleryPhotos: string[];
  attendance: MonthlyAttendance[];
}

export interface EventItem {
  id: string;
  title: string;
  date: string;
  location: string;
  description: string;
  coverImage: string;
  galleryImages: string[];
}

export interface FinancialRecord {
  id: string;
  type: 'income' | 'expense';
  category: string;
  amount: number;
  date: string;
  description: string;
  donorOrRecipient: string;
  eventId?: string;
}

export interface SliderImage {
  id: string;
  title: string;
  subtitle: string;
  imageUrl: string;
}

export interface SubAdmin {
  id: string;
  username: string;
  phone: string;
  password: string;
  roleTitle: string;
}
