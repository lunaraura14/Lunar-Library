// Halaman laporan untuk anggota
// Anggota bisa membuat laporan tentang buku, website, atau umum
// Judul laporan otomatis terisi dari buku yang sedang dipinjam (disetujui petugas)

import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useLibrary } from '@/context/LibraryContext';
import { Send, FileText } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const MemberReports = () => {
  const { user } = useAuth();
  const { addReport, reports, getUserBorrowings } = useLibrary();
  const { toast } = useToast();

  // State untuk form laporan
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [type, setType] = useState<'book' | 'website' | 'general'>('general');

  // Ambil peminjaman aktif milik anggota ini (yang sudah disetujui atau sedang dipinjam)
  const myActiveBorrowings = user
    ? getUserBorrowings(user.id).filter((b) => b.status === 'approved' || b.status === 'borrowed')
    : [];

  // Filter laporan milik anggota ini
  const myReports = reports.filter((r) => r.userId === user?.id);

  // Fungsi submit laporan
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    addReport({ userId: user.id, userName: user.name, userRole: user.role, title, content, type });
    toast({ title: 'Berhasil', description: 'Laporan berhasil dikirim!' });
    // Reset form setelah submit
    setTitle('');
    setContent('');
    setType('general');
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Form buat laporan baru */}
      <form onSubmit={handleSubmit} className="glass-card p-6 space-y-4">
        <h3 className="font-semibold text-lg">Buat Laporan Baru</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Input judul laporan — otomatis terisi dari buku yang dipinjam */}
          <div>
            <label className="block text-sm font-medium mb-2">Judul</label>
            {myActiveBorrowings.length > 0 ? (
              // Jika ada buku yang sedang dipinjam, tampilkan sebagai pilihan dropdown
              // Jika hanya 1 buku, tetap dropdown agar konsisten
              <select
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                className="w-full px-4 py-3 rounded-lg bg-secondary border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
              >
                <option value="">— Pilih judul buku yang dipinjam —</option>
                {/* Tampilkan semua buku yang sedang dipinjam sebagai pilihan */}
                {myActiveBorrowings.map((b) => (
                  <option key={b.id} value={`Laporan: ${b.bookTitle}`}>
                    {b.bookTitle}
                  </option>
                ))}
                {/* Opsi untuk menulis judul sendiri */}
                <option value="__custom__">Tulis judul sendiri...</option>
              </select>
            ) : (
              // Jika tidak ada buku yang dipinjam, input manual biasa
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                className="w-full px-4 py-3 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                placeholder="Judul laporan"
              />
            )}
            {/* Input manual jika user memilih "Tulis judul sendiri" */}
            {title === '__custom__' && (
              <input
                type="text"
                value=""
                onChange={(e) => setTitle(e.target.value)}
                required
                className="w-full px-4 py-3 mt-2 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                placeholder="Tulis judul laporan..."
              />
            )}
          </div>
          {/* Pilihan tipe laporan */}
          <div>
            <label className="block text-sm font-medium mb-2">Tipe</label>
            <select value={type} onChange={(e) => setType(e.target.value as any)}
              className="w-full px-4 py-3 rounded-lg bg-secondary border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50">
              <option value="book">Tentang Buku</option>
              <option value="website">Tentang Website</option>
              <option value="general">Umum</option>
            </select>
          </div>
        </div>
        {/* Input isi laporan */}
        <div>
          <label className="block text-sm font-medium mb-2">Isi Laporan</label>
          <textarea value={content} onChange={(e) => setContent(e.target.value)} required rows={4}
            className="w-full px-4 py-3 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
            placeholder="Tulis isi laporan..." />
        </div>
        {/* Tombol kirim laporan */}
        <button type="submit" className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg lunar-gradient text-primary-foreground font-medium hover:opacity-90 transition">
          <Send className="w-4 h-4" /> Kirim Laporan
        </button>
      </form>

      {/* Daftar laporan yang sudah dibuat */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Laporan Saya</h3>
        {myReports.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">
            <FileText className="w-10 h-10 mx-auto mb-3 opacity-50" />
            <p>Belum ada laporan.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {myReports.map((r) => (
              <div key={r.id} className="glass-card p-4">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium">{r.title}</h4>
                  <span className="px-2 py-1 text-xs rounded-md bg-secondary capitalize">{r.type}</span>
                </div>
                <p className="text-sm text-muted-foreground">{r.content}</p>
                <p className="text-xs text-muted-foreground mt-2">{r.createdAt}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MemberReports;
