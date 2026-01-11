
export interface Instructor {
  name: string;
  role: string;
  bio: string;
  image: string;
}

export type CourseCategory = 'Tech' | 'Design' | 'Marketing' | 'Audiovisuel' | 'Sécurité' | 'Autre';

export interface Course {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: CourseCategory;
  longDescription: string;
  prerequisites: string[];
  instructor: Instructor;
  duration: string;
}

export interface Registration {
  id: string;
  courseId: string;
  courseTitle: string;
  name: string;
  email: string;
  phone: string;
  date: string;
}

export interface RegistrationData {
  courseId: string;
  courseName: string;
  name: string;
  email: string;
  phone: string;
}
