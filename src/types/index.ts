export type UserRole = 'anggota' | 'petugas' | 'kepala';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  phone?: string;
  address?: string;
  avatar?: string;
  createdAt: string;
}

export type BookType = 'online' | 'offline';

export interface Book {
  id: string;
  title: string;
  author: string;
  isbn: string;
  category: string;
  synopsis: string;
  cover?: string;
  stock: number;
  type: BookType;
  publisher?: string;
  year?: number;
  createdAt: string;
}

export type BorrowStatus = 'pending' | 'approved' | 'rejected' | 'borrowed' | 'returned' | 'overdue';

export interface Borrowing {
  id: string;
  userId: string;
  userName: string;
  bookId: string;
  bookTitle: string;
  borrowDate: string;
  dueDate: string;
  returnDate?: string;
  status: BorrowStatus;
  type: BookType;
}

export interface Fine {
  id: string;
  userId: string;
  userName: string;
  borrowingId: string;
  bookTitle: string;
  amount: number;
  reason: string;
  paid: boolean;
  paymentMethod?: 'offline' | 'digital';
  createdAt: string;
}

export interface Report {
  id: string;
  userId: string;
  userName: string;
  userRole: UserRole;
  title: string;
  content: string;
  type: 'book' | 'website' | 'fine' | 'general';
  createdAt: string;
}
