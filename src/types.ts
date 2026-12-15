export type RouteId =
  | 'home'
  | 'about'
  | 'faculties'
  | 'applicants'
  | 'students'
  | 'science'
  | 'international'
  | 'news'
  | 'contacts';

export type Lang = 'ru' | 'kg' | 'en';

export type NewsCategory = 'all' | 'science' | 'applicants' | 'events';

export interface FacultyDepartment {
  name: string;
  head: string;
  room: string;
  focus: string;
}

export interface StudyProgram {
  code: string;
  title: string;
  degree: 'bachelor' | 'master' | 'phd';
  duration: string;
  format: string;
  minOrt: number;
  tuitionSom: number;
  interestTags: ('finance' | 'it' | 'management' | 'tourism' | 'law' | 'analytics')[];
  description: string;
  careerPaths: string[];
}

export interface Institute {
  id: string;
  shortName: string;
  name: string;
  director: string;
  building: string;
  overview: string;
  highlights: string[];
  departments: FacultyDepartment[];
  programs: StudyProgram[];
}

export interface NewsItem {
  id: string;
  category: Exclude<NewsCategory, 'all'>;
  categoryLabel: Record<Lang, string>;
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  body: string[];
  image?: string;
  imageCaption?: string;
}

export interface ScheduleSlot {
  id: string;
  course: '1' | '2' | '3' | '4' | 'm1' | 'm2';
  instituteId: string;
  day: string;
  time: string;
  subject: string;
  type: string;
  room: string;
  lecturer: string;
}

export interface ContactDepartment {
  id: string;
  title: string;
  headOrNote: string;
  phone: string;
  email: string;
  room: string;
  hours: string;
}
