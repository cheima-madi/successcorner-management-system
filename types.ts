
export enum UserRole {
  ADMIN = 'ADMIN',
  TEACHER = 'TEACHER',
  STUDENT = 'STUDENT',
  GUEST = 'GUEST'
}

export interface User {
  id: number;
  name: string;
  email: string;
  age: number;
  role: UserRole;
}

export interface Message {
  id: number;
  name: string;
  email: string;
  phone: string;
  message: string;
}

export interface CourseFile {
  id: number;
  fileName: string;
  uploadDate: string;
  teacherName: string;
}
