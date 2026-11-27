import { Member, School, EventItem, FinancialRecord, SliderImage, SubAdmin } from './types';

export const initialSliderImages: SliderImage[] = [
  {
    id: '1',
    title: 'বাগীশিক উ.মা সংসদ',
    subtitle: 'নৈতিকতা, শিক্ষা ও সেবায় নিবেদিত প্রাণ সংগঠন',
    imageUrl: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1200&auto=format&fit=crop'
  },
  {
    id: '2',
    title: 'শিক্ষা বিস্তারে ৬টি পরিচালিত স্কুল',
    subtitle: 'দরিদ্র ও মেধাবী শিক্ষার্থীদের মাঝে আলো ছড়াচ্ছে আমাদের পরিচালিত বিদ্যালয়সমূহ',
    imageUrl: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?q=80&w=1200&auto=format&fit=crop'
  },
  {
    id: '3',
    title: 'সামাজিক ও সাংস্কৃতিক কার্যক্রম',
    subtitle: 'সমাজ সংস্কার, রক্তদান ও ত্রাণ বিতরণে সর্বদা অগ্রগামী',
    imageUrl: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?q=80&w=1200&auto=format&fit=crop'
  },
  {
    id: '4',
    title: 'বার্ষিক ক্রীড়া ও সাংস্কৃতিক প্রতিযোগিতা',
    subtitle: 'শিক্ষার্থীদের প্রতিভা বিকাশে নিয়মিত আয়োজন',
    imageUrl: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?q=80&w=1200&auto=format&fit=crop'
  }
];

export const initialMembers: Member[] = [
  { id: '1', name: 'প্রসেনজিত কুমার রায়', role: 'সভাপতি', bloodGroup: 'A+', phone: '+880 1711-223344', photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop' },
  { id: '2', name: 'সুব্রত সরকার', role: 'সহ-সভাপতি', bloodGroup: 'B+', phone: '+880 1812-334455', photoUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop' },
  { id: '3', name: 'পার্থ প্রতিম দেব', role: 'সাধারণ সম্পাদক', bloodGroup: 'O+', phone: '+880 1913-445566', photoUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400&auto=format&fit=crop' },
  { id: '4', name: 'সৈকত মজুমদার', role: 'যুগ্ম সাধারণ সম্পাদক', bloodGroup: 'AB+', phone: '+880 1614-556677', photoUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=400&auto=format&fit=crop' },
  { id: '5', name: 'অসীম কুমার দাস', role: 'সাংগঠনিক সম্পাদক', bloodGroup: 'A-', phone: '+880 1515-667788', photoUrl: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?q=80&w=400&auto=format&fit=crop' },
  { id: '6', name: 'বিপ্লব বিশ্বাস', role: 'অর্থ সম্পাদক', bloodGroup: 'B-', phone: '+880 1716-778899', photoUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=400&auto=format&fit=crop' },
  { id: '7', name: 'প্রিয়াংকা রানী সাহা', role: 'দপ্তর সম্পাদক', bloodGroup: 'O-', phone: '+880 1817-889900', photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop' },
  { id: '8', name: 'সুবর্ণা সেন', role: 'প্রচার সম্পাদক', bloodGroup: 'AB-', phone: '+880 1918-990011', photoUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=400&auto=format&fit=crop' },
  { id: '9', name: 'দীপক কুমার শীল', role: 'শিক্ষা ও সংস্কৃতি সম্পাদক', bloodGroup: 'A+', phone: '+880 1619-001122', photoUrl: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?q=80&w=400&auto=format&fit=crop' },
  { id: '10', name: 'সঞ্জয় কর্মকার', role: 'সমাজকল্যাণ সম্পাদক', bloodGroup: 'B+', phone: '+880 1520-112233', photoUrl: 'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?q=80&w=400&auto=format&fit=crop' },
  { id: '11', name: 'মিতালী দে', role: 'মহিলা বিষয়ক সম্পাদক', bloodGroup: 'O+', phone: '+880 1721-223344', photoUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400&auto=format&fit=crop' },
  { id: '12', name: 'পংকজ নাথ', role: 'ধর্ম বিষয়ক সম্পাদক', bloodGroup: 'AB+', phone: '+880 1822-334455', photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop' },
  { id: '13', name: 'রূপক চৌধুরী', role: 'ক্রীড়া সম্পাদক', bloodGroup: 'A+', phone: '+880 1923-445566', photoUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop' },
  { id: '14', name: 'তন্ময় ভৌমিক', role: 'তথ্য ও প্রযুক্তি সম্পাদক', bloodGroup: 'B+', phone: '+880 1624-556677', photoUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400&auto=format&fit=crop' },
  { id: '15', name: 'অর্পিতা দেবনাথ', role: 'আইন বিষয়ক সম্পাদক', bloodGroup: 'O-', phone: '+880 1525-667788', photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop' },
  { id: '16', name: 'সৌরভ দত্ত', role: 'কার্যনির্বাহী সদস্য', bloodGroup: 'A+', phone: '+880 1726-778899', photoUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=400&auto=format&fit=crop' },
  { id: '17', name: 'জয়ন্ত শীল', role: 'কার্যনির্বাহী সদস্য', bloodGroup: 'B+', phone: '+880 1827-889900', photoUrl: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?q=80&w=400&auto=format&fit=crop' },
  { id: '18', name: 'শুভাশিস মন্ডল', role: 'কার্যনির্বাহী সদস্য', bloodGroup: 'O+', phone: '+880 1928-990011', photoUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=400&auto=format&fit=crop' },
  { id: '19', name: 'তনুশ্রী রায়', role: 'কার্যনির্বাহী সদস্য', bloodGroup: 'AB+', phone: '+880 1629-001122', photoUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=400&auto=format&fit=crop' },
  { id: '20', name: 'সাগর তালুকদার', role: 'কার্যনির্বাহী সদস্য', bloodGroup: 'A-', phone: '+880 1530-112233', photoUrl: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?q=80&w=400&auto=format&fit=crop' },
  { id: '21', name: 'কনক কান্তি দাস', role: 'কার্যনির্বাহী সদস্য', bloodGroup: 'B-', phone: '+880 1731-223344', photoUrl: 'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?q=80&w=400&auto=format&fit=crop' },
  { id: '22', name: 'ঝুমুর রানী দাশ', role: 'কার্যনির্বাহী সদস্য', bloodGroup: 'O+', phone: '+880 1832-334455', photoUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400&auto=format&fit=crop' },
  { id: '23', name: 'পলাশ কর', role: 'কার্যনির্বাহী সদস্য', bloodGroup: 'AB-', phone: '+880 1933-445566', photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop' },
  { id: '24', name: 'সুকান্ত পাল', role: 'কার্যনির্বাহী সদস্য', bloodGroup: 'A+', phone: '+880 1634-556677', photoUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop' },
  { id: '25', name: 'নূপুর ভট্টাচার্য', role: 'কার্যনির্বাহী সদস্য', bloodGroup: 'B+', phone: '+880 1535-667788', photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop' },
  { id: '26', name: 'অনিক চন্দ্র শীল', role: 'কার্যনির্বাহী সদস্য', bloodGroup: 'O+', phone: '+880 1736-778899', photoUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400&auto=format&fit=crop' },
  { id: '27', name: 'দিব্যেন্দু সরকার', role: 'কার্যনির্বাহী সদস্য', bloodGroup: 'AB+', phone: '+880 1837-889900', photoUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=400&auto=format&fit=crop' },
  { id: '28', name: 'মৌসুমি ভৌমিক', role: 'কার্যনির্বাহী সদস্য', bloodGroup: 'A-', phone: '+880 1938-990011', photoUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=400&auto=format&fit=crop' },
  { id: '29', name: 'সাগরিকা নন্দী', role: 'কার্যনির্বাহী সদস্য', bloodGroup: 'B+', phone: '+880 1639-001122', photoUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400&auto=format&fit=crop' },
  { id: '30', name: 'বিজয় কৃষ্ণ দেব', role: 'কার্যনির্বাহী সদস্য', bloodGroup: 'O+', phone: '+880 1540-112233', photoUrl: 'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?q=80&w=400&auto=format&fit=crop' },
  { id: '31', name: 'সঞ্জীব কুমার দে', role: 'প্রধান উপদেষ্টা', bloodGroup: 'A+', phone: '+880 1741-223344', photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop' }
];

export const initialSchools: School[] = [
  {
    id: 'school-1',
    name: 'বাগীশিক আদর্শ শিশু বিদ্যালয়',
    address: 'কেন্দ্রীয় রোড, সদর, ঢাকা',
    teachers: [
      { id: 't1', name: 'শিক্ষক রতন কুমার দাস', role: 'প্রধান শিক্ষক', phone: '+880 1711-112233', photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop' },
      { id: 't2', name: 'শিক্ষিকা সুমিত্রা রানী', role: 'সহকারী শিক্ষক', phone: '+880 1812-223344', photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop' }
    ],
    students: [
      { id: 'st1', name: 'অর্পণ দেবনাথ', className: 'পঞ্চম শ্রেণি', guardianPhone: '+880 1711-998877', photoUrl: 'https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=400&auto=format&fit=crop' },
      { id: 'st2', name: 'সৃজনী সাহা', className: 'চতুর্থ শ্রেণি', guardianPhone: '+880 1812-887766', photoUrl: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?q=80&w=400&auto=format&fit=crop' },
      { id: 'st3', name: 'প্রীতম কর্মকার', className: 'তৃতীয় শ্রেণি', guardianPhone: '+880 1913-776655', photoUrl: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?q=80&w=400&auto=format&fit=crop' },
      { id: 'st4', name: 'অনন্যা রায়', className: 'পঞ্চম শ্রেণি', guardianPhone: '+880 1614-665544', photoUrl: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?q=80&w=400&auto=format&fit=crop' },
      { id: 'st5', name: 'সৌরভ ভৌমিক', className: 'দ্বিতীয় শ্রেণি', guardianPhone: '+880 1515-554433', photoUrl: 'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?q=80&w=400&auto=format&fit=crop' },
      { id: 'st6', name: 'জয়িতা সেন', className: 'প্রথম শ্রেণি', guardianPhone: '+880 1722-998877', photoUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=400&auto=format&fit=crop' }
    ],
    galleryPhotos: [
      'https://images.unsplash.com/photo-1580582932707-520aed937b7b?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?q=80&w=800&auto=format&fit=crop'
    ],
    attendance: [
      {
        month: 'জানুয়ারি ২০২৬',
        fridayDates: [
          { key: 'f1', label: '৭ জানুয়ারি' },
          { key: 'f2', label: '১৪ জানুয়ারি' },
          { key: 'f3', label: '২১ জানুয়ারি' },
          { key: 'f4', label: '২৮ জানুয়ারি' }
        ],
        records: [
          {
            studentId: 'st1',
            fridays: [
              { dateKey: 'f1', dateLabel: '৭ জানুয়ারি', status: 'present' },
              { dateKey: 'f2', dateLabel: '১৪ জানুয়ারি', status: 'present' },
              { dateKey: 'f3', dateLabel: '২১ জানুয়ারি', status: 'present' },
              { dateKey: 'f4', dateLabel: '২৮ জানুয়ারি', status: 'present' }
            ]
          },
          {
            studentId: 'st2',
            fridays: [
              { dateKey: 'f1', dateLabel: '৭ জানুয়ারি', status: 'present' },
              { dateKey: 'f2', dateLabel: '১৪ জানুয়ারি', status: 'absent' },
              { dateKey: 'f3', dateLabel: '২১ জানুয়ারি', status: 'present' },
              { dateKey: 'f4', dateLabel: '২৮ জানুয়ারি', status: 'present' }
            ]
          },
          {
            studentId: 'st3',
            fridays: [
              { dateKey: 'f1', dateLabel: '৭ জানুয়ারি', status: 'absent' },
              { dateKey: 'f2', dateLabel: '১৪ জানুয়ারি', status: 'present' },
              { dateKey: 'f3', dateLabel: '২১ জানুয়ারি', status: 'present' },
              { dateKey: 'f4', dateLabel: '২৮ জানুয়ারি', status: 'absent' }
            ]
          },
          {
            studentId: 'st4',
            fridays: [
              { dateKey: 'f1', dateLabel: '৭ জানুয়ারি', status: 'present' },
              { dateKey: 'f2', dateLabel: '১৪ জানুয়ারি', status: 'present' },
              { dateKey: 'f3', dateLabel: '২১ জানুয়ারি', status: 'present' },
              { dateKey: 'f4', dateLabel: '২৮ জানুয়ারি', status: 'present' }
            ]
          },
          {
            studentId: 'st5',
            fridays: [
              { dateKey: 'f1', dateLabel: '৭ জানুয়ারি', status: 'present' },
              { dateKey: 'f2', dateLabel: '১৪ জানুয়ারি', status: 'present' },
              { dateKey: 'f3', dateLabel: '২১ জানুয়ারি', status: 'absent' },
              { dateKey: 'f4', dateLabel: '২৮ জানুয়ারি', status: 'present' }
            ]
          },
          {
            studentId: 'st6',
            fridays: [
              { dateKey: 'f1', dateLabel: '৭ জানুয়ারি', status: 'present' },
              { dateKey: 'f2', dateLabel: '১৪ জানুয়ারি', status: 'present' },
              { dateKey: 'f3', dateLabel: '২১ জানুয়ারি', status: 'present' },
              { dateKey: 'f4', dateLabel: '২৮ জানুয়ারি', status: 'present' }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'school-2',
    name: 'বাগীশিক প্রীতি শিশু শিক্ষা নিকেতন',
    address: 'উত্তর পাড়া, চট্টগ্রাম',
    teachers: [
      { id: 't3', name: 'শিক্ষক প্রণব মজুমদার', role: 'প্রধান শিক্ষক', phone: '+880 1722-112233', photoUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop' }
    ],
    students: [
      { id: 'st7', name: 'তন্ময় কর', className: 'চতুর্থ শ্রেণি', guardianPhone: '+880 1823-887766', photoUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400&auto=format&fit=crop' },
      { id: 'st8', name: 'প্রসেনজিৎ শীল', className: 'তৃতীয় শ্রেণি', guardianPhone: '+880 1733-998877', photoUrl: 'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?q=80&w=400&auto=format&fit=crop' }
    ],
    galleryPhotos: [
      'https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=800&auto=format&fit=crop'
    ],
    attendance: [
      {
        month: 'জানুয়ারি ২০২৬',
        fridayDates: [
          { key: 'f1', label: '৭ জানুয়ারি' },
          { key: 'f2', label: '১৪ জানুয়ারি' },
          { key: 'f3', label: '২১ জানুয়ারি' },
          { key: 'f4', label: '২৮ জানুয়ারি' }
        ],
        records: [
          {
            studentId: 'st7',
            fridays: [
              { dateKey: 'f1', dateLabel: '৭ জানুয়ারি', status: 'present' },
              { dateKey: 'f2', dateLabel: '১৪ জানুয়ারি', status: 'present' },
              { dateKey: 'f3', dateLabel: '২১ জানুয়ারি', status: 'present' },
              { dateKey: 'f4', dateLabel: '২৮ জানুয়ারি', status: 'present' }
            ]
          },
          {
            studentId: 'st8',
            fridays: [
              { dateKey: 'f1', dateLabel: '৭ জানুয়ারি', status: 'present' },
              { dateKey: 'f2', dateLabel: '১৪ জানুয়ারি', status: 'absent' },
              { dateKey: 'f3', dateLabel: '২১ জানুয়ারি', status: 'present' },
              { dateKey: 'f4', dateLabel: '২৮ জানুয়ারি', status: 'present' }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'school-3',
    name: 'বাগীশিক বিদ্যাপীঠ ও শিশু কল্যাণ কেন্দ্র',
    address: 'স্টেশন রোড, সিলেট',
    teachers: [
      { id: 't4', name: 'শিক্ষক নিমাই চন্দ্র দে', role: 'প্রধান শিক্ষক', phone: '+880 1733-112233', photoUrl: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?q=80&w=400&auto=format&fit=crop' }
    ],
    students: [
      { id: 'st9', name: 'রিপা পাল', className: 'তৃতীয় শ্রেণি', guardianPhone: '+880 1834-887766', photoUrl: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?q=80&w=400&auto=format&fit=crop' }
    ],
    galleryPhotos: [
      'https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=800&auto=format&fit=crop'
    ],
    attendance: [
      {
        month: 'জানুয়ারি ২০২৬',
        fridayDates: [
          { key: 'f1', label: '৭ জানুয়ারি' },
          { key: 'f2', label: '১৪ জানুয়ারি' },
          { key: 'f3', label: '২১ জানুয়ারি' },
          { key: 'f4', label: '২৮ জানুয়ারি' }
        ],
        records: [
          {
            studentId: 'st9',
            fridays: [
              { dateKey: 'f1', dateLabel: '৭ জানুয়ারি', status: 'present' },
              { dateKey: 'f2', dateLabel: '১৪ জানুয়ারি', status: 'present' },
              { dateKey: 'f3', dateLabel: '২১ জানুয়ারি', status: 'present' },
              { dateKey: 'f4', dateLabel: '২৮ জানুয়ারি', status: 'present' }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'school-4',
    name: 'বাগীশিক সরস্বতী শিশু শিক্ষালায়',
    address: 'কলেজ রোড, রাজশাহী',
    teachers: [
      { id: 't5', name: 'শিক্ষক সুবাস চন্দ্র সরকার', role: 'প্রধান শিক্ষক', phone: '+880 1744-112233', photoUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=400&auto=format&fit=crop' }
    ],
    students: [
      { id: 'st10', name: 'অনির্বাণ ভট্টাচার্য', className: 'পঞ্চম শ্রেণি', guardianPhone: '+880 1744-998877', photoUrl: 'https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=400&auto=format&fit=crop' }
    ],
    galleryPhotos: [
      'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?q=80&w=800&auto=format&fit=crop'
    ],
    attendance: [
      {
        month: 'জানুয়ারি ২০২৬',
        fridayDates: [
          { key: 'f1', label: '৭ জানুয়ারি' },
          { key: 'f2', label: '১৪ জানুয়ারি' },
          { key: 'f3', label: '২১ জানুয়ারি' },
          { key: 'f4', label: '২৮ জানুয়ারি' }
        ],
        records: [
          {
            studentId: 'st10',
            fridays: [
              { dateKey: 'f1', dateLabel: '৭ জানুয়ারি', status: 'present' },
              { dateKey: 'f2', dateLabel: '১৪ জানুয়ারি', status: 'present' },
              { dateKey: 'f3', dateLabel: '২১ জানুয়ারি', status: 'present' },
              { dateKey: 'f4', dateLabel: '২৮ জানুয়ারি', status: 'present' }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'school-5',
    name: 'বাগীশিক আনন্দ শিশু বিদ্যালয়',
    address: 'নদী বন্দর, খুলনা',
    teachers: [
      { id: 't6', name: 'শিক্ষক বিকাশ বিশ্বাস', role: 'প্রধান শিক্ষক', phone: '+880 1755-112233', photoUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=400&auto=format&fit=crop' }
    ],
    students: [
      { id: 'st11', name: 'সৌরভ দত্ত', className: 'চতুর্থ শ্রেণি', guardianPhone: '+880 1755-998877', photoUrl: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?q=80&w=400&auto=format&fit=crop' }
    ],
    galleryPhotos: [
      'https://images.unsplash.com/photo-1580582932707-520aed937b7b?q=80&w=800&auto=format&fit=crop'
    ],
    attendance: [
      {
        month: 'জানুয়ারি ২০২৬',
        fridayDates: [
          { key: 'f1', label: '৭ জানুয়ারি' },
          { key: 'f2', label: '১৪ জানুয়ারি' },
          { key: 'f3', label: '২১ জানুয়ারি' },
          { key: 'f4', label: '২৮ জানুয়ারি' }
        ],
        records: [
          {
            studentId: 'st11',
            fridays: [
              { dateKey: 'f1', dateLabel: '৭ জানুয়ারি', status: 'present' },
              { dateKey: 'f2', dateLabel: '১৪ জানুয়ারি', status: 'present' },
              { dateKey: 'f3', dateLabel: '২১ জানুয়ারি', status: 'present' },
              { dateKey: 'f4', dateLabel: '২৮ জানুয়ারি', status: 'present' }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'school-6',
    name: 'বাগীশিক প্রগতি শিশু শিক্ষা নিকেতন',
    address: 'নতুন বাজার, বরিশাল',
    teachers: [
      { id: 't7', name: 'শিক্ষক অসিত রঞ্জন দাস', role: 'প্রধান শিক্ষক', phone: '+880 1766-112233', photoUrl: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?q=80&w=400&auto=format&fit=crop' }
    ],
    students: [
      { id: 'st12', name: 'চন্দন মন্ডল', className: 'পঞ্চম শ্রেণি', guardianPhone: '+880 1766-998877', photoUrl: 'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?q=80&w=400&auto=format&fit=crop' }
    ],
    galleryPhotos: [
      'https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=800&auto=format&fit=crop'
    ],
    attendance: [
      {
        month: 'জানুয়ারি ২০২৬',
        fridayDates: [
          { key: 'f1', label: '৭ জানুয়ারি' },
          { key: 'f2', label: '১৪ জানুয়ারি' },
          { key: 'f3', label: '২১ জানুয়ারি' },
          { key: 'f4', label: '২৮ জানুয়ারি' }
        ],
        records: [
          {
            studentId: 'st12',
            fridays: [
              { dateKey: 'f1', dateLabel: '৭ জানুয়ারি', status: 'present' },
              { dateKey: 'f2', dateLabel: '১৪ জানুয়ারি', status: 'present' },
              { dateKey: 'f3', dateLabel: '২১ জানুয়ারি', status: 'present' },
              { dateKey: 'f4', dateLabel: '২৮ জানুয়ারি', status: 'present' }
            ]
          }
        ]
      }
    ]
  }
];

export const initialEvents: EventItem[] = [
  {
    id: 'ev-1',
    title: 'বাগীশিক উ.মা সংসদের বার্ষিক সাধারণ সভা ও গুণীজন সংবর্ধনা ২০২৬',
    date: '১৫ জানুয়ারি ২০২৬',
    location: 'কেন্দ্রীয় শহীদ মিনার মিলনায়তন, ঢাকা',
    description: 'বাগীশিক উ.মা সংসদের উদ্যোগে অত্যন্ত জাঁকজমকপূর্ণভাবে অনুষ্ঠিত হলো বার্ষিক সাধারণ সভা ও কৃতি শিক্ষার্থী এবং গুণীজন সংবর্ধনা অনুষ্ঠান। সংগঠনের সভাপতি প্রসেনজিত কুমার রায়ের সভাপতিত্বে অনুষ্ঠানে প্রধান অতিথি হিসেবে উপস্থিত ছিলেন বিশিষ্ট শিক্ষাবিদ ও সমাজসেবক। সারা দেশ থেকে সংগঠনের ৩১ জন সদস্য ও পরিচালিত ৬টি স্কুলের শিক্ষক-শিক্ষার্থীরা এই অনুষ্ঠানে স্বতঃস্ফূর্তভাবে অংশগ্রহণ করেন। অনুষ্ঠানে মেধাবী শিক্ষার্থীদের মাঝে শিক্ষাবৃত্তি ও ক্রেস্ট বিতরণ করা হয়।',
    coverImage: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?q=80&w=1200&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1511632765486-a01980e01a18?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=800&auto=format&fit=crop'
    ]
  },
  {
    id: 'ev-2',
    title: 'মহান শহীদ দিবস ও আন্তর্জাতিক মাতৃভাষা দিবস পালন',
    date: '২১ ফেব্রুয়ারি ২০২৬',
    location: 'কেন্দ্রীয় শহীদ মিনার ও পরিচালিত স্কুলসমূহ',
    description: 'মহান একুশে ফেব্রুয়ারি উপলক্ষে বাগীশিক উ.মা সংসদের কেন্দ্রীয় নেতৃবৃন্দ এবং ৬টি স্কুলের শিক্ষক-শিক্ষার্থীরা ভোরে প্রভাতফেরিতে অংশগ্রহণ করেন এবং শহীদ মিনারে পুষ্পস্তবক অর্পণ করেন। পরবর্তীতে শিশুদের জন্য চিত্রাঙ্কন ও রচনা প্রতিযোগিতার আয়োজন করা হয়।',
    coverImage: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?q=80&w=1200&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1593113598332-cd288d649433?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=800&auto=format&fit=crop'
    ]
  }
];

export const initialFinances: FinancialRecord[] = [
  {
    id: 'f-1',
    type: 'income',
    category: 'মাসিক চাঁদা',
    amount: 15000,
    date: '2026-01-05',
    description: '৩১ জন সদস্যের জানুয়ারি মাসের নিয়মিত মাসিক চাঁদা সংগ্রহ।',
    donorOrRecipient: 'সকল সদস্যবৃন্দ',
    eventId: 'ev-1'
  },
  {
    id: 'f-2',
    type: 'expense',
    category: 'অনুষ্ঠান খরচ',
    amount: 12000,
    date: '2026-01-15',
    description: 'বার্ষিক সাধারণ সভা ও সংবর্ধনা অনুষ্ঠানের স্টেজ ও সাউন্ড সিস্টেম ভাড়া।',
    donorOrRecipient: 'সাউন্ড ভিউ ডেকোরেটর',
    eventId: 'ev-1'
  }
];

export const initialSubAdmins: SubAdmin[] = [
  {
    id: 'sub-1',
    username: 'subadmin1',
    phone: '01811223344',
    password: 'admin123_sub',
    roleTitle: 'সহকারী তথ্য সচিব'
  }
];
