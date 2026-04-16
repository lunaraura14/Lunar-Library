// Context untuk manajemen data perpustakaan
// Mengelola buku, peminjaman, denda, dan laporan
// Data disimpan di localStorage agar persisten

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Book, Borrowing, Fine, Report, BorrowStatus } from '@/types';

// Tipe untuk semua fungsi dan data yang tersedia di context
interface LibraryContextType {
  books: Book[]; // Daftar semua buku
  borrowings: Borrowing[]; // Daftar semua peminjaman
  fines: Fine[]; // Daftar semua denda
  reports: Report[]; // Daftar semua laporan
  addBook: (book: Omit<Book, 'id' | 'createdAt'>) => void; // Tambah buku baru
  updateBook: (id: string, book: Partial<Book>) => void; // Edit data buku
  deleteBook: (id: string) => void; // Hapus buku
  requestBorrow: (userId: string, userName: string, bookId: string, bookTitle: string, type: 'online' | 'offline') => { success: boolean; message: string }; // Ajukan peminjaman
  approveBorrow: (id: string) => void; // Setujui peminjaman
  rejectBorrow: (id: string) => void; // Tolak peminjaman
  returnBook: (id: string) => void; // Kembalikan buku
  addFine: (fine: Omit<Fine, 'id' | 'createdAt'>) => void; // Tambah denda manual
  payFine: (id: string, method: 'offline' | 'digital') => void; // Bayar denda
  addReport: (report: Omit<Report, 'id' | 'createdAt'>) => void; // Buat laporan
  getUserFines: (userId: string) => Fine[]; // Ambil denda user tertentu
  getUserBorrowings: (userId: string) => Borrowing[]; // Ambil peminjaman user tertentu
  hasUnpaidFines: (userId: string) => boolean; // Cek apakah ada denda belum dibayar
}

// Buat context
const LibraryContext = createContext<LibraryContextType | undefined>(undefined);

// Data default buku perpustakaan (dengan foto cover)
const defaultBooks: Book[] = [
  { id: 'b1', title: 'Laskar Pelangi', author: 'Andrea Hirata', isbn: '978-979-1227-00-2', category: 'Novel', synopsis: 'Kisah inspiratif tentang 10 anak dari Belitung yang berjuang meraih pendidikan. Novel ini menggambarkan semangat dan keteguhan hati dalam mengejar mimpi meskipun dalam keterbatasan.', stock: 5, type: 'offline', publisher: 'Bentang Pustaka', year: 2005, cover: '/covers/laskar-pelangi.jpg', createdAt: '2024-01-01' },
  { id: 'b2', title: 'Bumi Manusia', author: 'Pramoedya Ananta Toer', isbn: '978-979-3062-00-1', category: 'Novel Sejarah', synopsis: 'Novel berlatar era kolonial Belanda yang mengisahkan kehidupan Minke, seorang pribumi yang mendapat pendidikan Eropa dan berjuang melawan ketidakadilan.', stock: 3, type: 'offline', publisher: 'Hasta Mitra', year: 1980, cover: '/covers/bumi-manusia.jpg', createdAt: '2024-01-01' },
  { id: 'b3', title: 'Filosofi Teras', author: 'Henry Manampiring', isbn: '978-602-291-000-1', category: 'Pengembangan Diri', synopsis: 'Buku yang membahas filsafat Stoisisme dan bagaimana menerapkannya dalam kehidupan sehari-hari untuk mencapai ketenangan batin.', stock: 7, type: 'online', publisher: 'Kompas', year: 2018, cover: '/covers/filosofi-teras.jpg', createdAt: '2024-01-01' },
  { id: 'b4', title: 'Atomic Habits', author: 'James Clear', isbn: '978-0-7352-1129-2', category: 'Pengembangan Diri', synopsis: 'Panduan praktis untuk membangun kebiasaan baik dan menghilangkan kebiasaan buruk melalui perubahan kecil yang menghasilkan dampak besar.', stock: 4, type: 'online', publisher: 'Gramedia', year: 2019, cover: '/covers/atomic-habits.jpg', createdAt: '2024-01-01' },
  { id: 'b5', title: 'Sang Pemimpi', author: 'Andrea Hirata', isbn: '978-979-1227-01-9', category: 'Novel', synopsis: 'Kelanjutan kisah Laskar Pelangi yang mengisahkan mimpi-mimpi besar Ikal dan Arai untuk mengejar pendidikan ke Eropa.', stock: 6, type: 'offline', publisher: 'Bentang Pustaka', year: 2006, cover: '/covers/sang-pemimpi.jpg', createdAt: '2024-01-01' },
  { id: 'b6', title: 'Sapiens', author: 'Yuval Noah Harari', isbn: '978-0-06-231609-7', category: 'Sains', synopsis: 'Sejarah singkat umat manusia dari zaman purba hingga era modern, mengeksplorasi bagaimana Homo sapiens menjadi spesies yang mendominasi bumi.', stock: 2, type: 'online', publisher: 'Harper', year: 2014, cover: '/covers/sapiens.jpg', createdAt: '2024-01-01' },
];

// Data default peminjaman untuk contoh
const defaultBorrowings: Borrowing[] = [
  { id: 'br1', userId: 'anggota-1', userName: 'Andi Pratama', bookId: 'b1', bookTitle: 'Laskar Pelangi', borrowDate: '2024-03-01', dueDate: '2024-03-14', status: 'borrowed', type: 'offline' },
  { id: 'br2', userId: 'anggota-2', userName: 'Siti Nurhaliza', bookId: 'b3', bookTitle: 'Filosofi Teras', borrowDate: '2024-03-05', dueDate: '2024-03-19', returnDate: '2024-03-18', status: 'returned', type: 'online' },
];

// Provider komponen yang membungkus seluruh aplikasi
export function LibraryProvider({ children }: { children: ReactNode }) {
  // Inisialisasi state dari localStorage atau data default
  const [books, setBooks] = useState<Book[]>(() => {
    const s = localStorage.getItem('lunar_books');
    return s ? JSON.parse(s) : defaultBooks;
  });
  const [borrowings, setBorrowings] = useState<Borrowing[]>(() => {
    const s = localStorage.getItem('lunar_borrowings');
    return s ? JSON.parse(s) : defaultBorrowings;
  });
  const [fines, setFines] = useState<Fine[]>(() => {
    const s = localStorage.getItem('lunar_fines');
    return s ? JSON.parse(s) : [];
  });
  const [reports, setReports] = useState<Report[]>(() => {
    const s = localStorage.getItem('lunar_reports');
    return s ? JSON.parse(s) : [];
  });

  // Simpan data ke localStorage setiap kali berubah
  useEffect(() => { localStorage.setItem('lunar_books', JSON.stringify(books)); }, [books]);
  useEffect(() => { localStorage.setItem('lunar_borrowings', JSON.stringify(borrowings)); }, [borrowings]);
  useEffect(() => { localStorage.setItem('lunar_fines', JSON.stringify(fines)); }, [fines]);
  useEffect(() => { localStorage.setItem('lunar_reports', JSON.stringify(reports)); }, [reports]);

  // Fungsi untuk menambah buku baru (digunakan oleh petugas)
  const addBook = (book: Omit<Book, 'id' | 'createdAt'>) => {
    setBooks((prev) => [...prev, { ...book, id: `b-${Date.now()}`, createdAt: new Date().toISOString().split('T')[0] }]);
  };

  // Fungsi untuk mengedit data buku (digunakan oleh petugas)
  const updateBook = (id: string, data: Partial<Book>) => {
    setBooks((prev) => prev.map((b) => (b.id === id ? { ...b, ...data } : b)));
  };

  // Fungsi untuk menghapus buku (digunakan oleh petugas)
  const deleteBook = (id: string) => {
    setBooks((prev) => prev.filter((b) => b.id !== id));
  };

  // Cek apakah user memiliki denda yang belum dibayar
  const hasUnpaidFines = (userId: string) => fines.some((f) => f.userId === userId && !f.paid);

  // Fungsi untuk mengajukan peminjaman buku (digunakan oleh anggota)
  // Akan ditolak jika ada denda belum dibayar atau stok habis
  const requestBorrow = (userId: string, userName: string, bookId: string, bookTitle: string, type: 'online' | 'offline') => {
    // Cek denda belum dibayar
    if (hasUnpaidFines(userId)) {
      return { success: false, message: 'Anda memiliki denda yang belum dibayar. Silakan bayar denda terlebih dahulu.' };
    }
    // Cek ketersediaan stok buku
    const book = books.find((b) => b.id === bookId);
    if (!book || book.stock <= 0) {
      return { success: false, message: 'Stok buku habis!' };
    }
    // Buat data peminjaman baru dengan status pending (menunggu persetujuan)
    const newBorrowing: Borrowing = {
      id: `br-${Date.now()}`,
      userId, userName, bookId, bookTitle,
      borrowDate: new Date().toISOString().split('T')[0],
      dueDate: new Date(Date.now() + 14 * 86400000).toISOString().split('T')[0], // Jangka waktu 14 hari
      status: 'pending',
      type,
    };
    setBorrowings((prev) => [...prev, newBorrowing]);
    return { success: true, message: 'Permintaan peminjaman berhasil dikirim! Menunggu persetujuan petugas.' };
  };

  // Fungsi untuk menyetujui peminjaman (digunakan oleh petugas)
  // Stok buku akan berkurang saat disetujui
  const approveBorrow = (id: string) => {
    setBorrowings((prev) => prev.map((b) => {
      if (b.id === id && b.status === 'pending') {
        // Kurangi stok buku
        setBooks((bk) => bk.map((book) => book.id === b.bookId ? { ...book, stock: book.stock - 1 } : book));
        return { ...b, status: 'approved' as BorrowStatus };
      }
      return b;
    }));
  };

  // Fungsi untuk menolak peminjaman (digunakan oleh petugas)
  const rejectBorrow = (id: string) => {
    setBorrowings((prev) => prev.map((b) => b.id === id ? { ...b, status: 'rejected' as BorrowStatus } : b));
  };

  // Fungsi untuk mengembalikan buku
  // Stok buku akan bertambah saat dikembalikan
  // Jika terlambat, denda otomatis ditambahkan
  const returnBook = (id: string) => {
    setBorrowings((prev) => prev.map((b) => {
      if (b.id === id && (b.status === 'approved' || b.status === 'borrowed')) {
        // Tambah stok buku kembali
        setBooks((bk) => bk.map((book) => book.id === b.bookId ? { ...book, stock: book.stock + 1 } : book));
        const returnDate = new Date().toISOString().split('T')[0];
        // Cek apakah terlambat mengembalikan
        const isOverdue = new Date(returnDate) > new Date(b.dueDate);
        if (isOverdue) {
          // Buat denda otomatis Rp 15.000 untuk keterlambatan
          const fine: Fine = {
            id: `f-${Date.now()}`, userId: b.userId, userName: b.userName,
            borrowingId: b.id, bookTitle: b.bookTitle, amount: 15000,
            reason: 'Keterlambatan pengembalian buku', paid: false,
            createdAt: returnDate,
          };
          setFines((prev) => [...prev, fine]);
        }
        return { ...b, status: 'returned' as BorrowStatus, returnDate };
      }
      return b;
    }));
  };

  // Fungsi untuk menambah denda manual (misal buku hilang/rusak)
  const addFine = (fine: Omit<Fine, 'id' | 'createdAt'>) => {
    setFines((prev) => [...prev, { ...fine, id: `f-${Date.now()}`, createdAt: new Date().toISOString().split('T')[0] }]);
  };

  // Fungsi untuk membayar denda (bisa offline di perpustakaan atau via dompet digital)
  const payFine = (id: string, method: 'offline' | 'digital') => {
    setFines((prev) => prev.map((f) => f.id === id ? { ...f, paid: true, paymentMethod: method } : f));
  };

  // Fungsi untuk membuat laporan baru
  const addReport = (report: Omit<Report, 'id' | 'createdAt'>) => {
    setReports((prev) => [...prev, { ...report, id: `r-${Date.now()}`, createdAt: new Date().toISOString().split('T')[0] }]);
  };

  // Ambil denda berdasarkan userId
  const getUserFines = (userId: string) => fines.filter((f) => f.userId === userId);
  // Ambil peminjaman berdasarkan userId
  const getUserBorrowings = (userId: string) => borrowings.filter((b) => b.userId === userId);

  return (
    <LibraryContext.Provider value={{
      books, borrowings, fines, reports,
      addBook, updateBook, deleteBook,
      requestBorrow, approveBorrow, rejectBorrow, returnBook,
      addFine, payFine, addReport,
      getUserFines, getUserBorrowings, hasUnpaidFines,
    }}>
      {children}
    </LibraryContext.Provider>
  );
}

// Hook untuk mengakses data perpustakaan dari komponen manapun
export function useLibrary() {
  const ctx = useContext(LibraryContext);
  if (!ctx) throw new Error('useLibrary harus digunakan di dalam LibraryProvider');
  return ctx;
}
