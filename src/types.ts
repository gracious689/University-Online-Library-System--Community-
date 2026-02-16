export interface Book {
  id: string;
  title: string;
  author: string;
  isbn: string;
  publisher: string;
  year: number;
  category: string;
  description: string;
  available: number;
  total: number;
  coverUrl: string;
  dueDate?: Date;
}

export interface User {
  id: string;
  name: string;
  email: string;
  type: 'student' | 'staff';
  borrowLimit: number;
}
