// Halaman katalog buku untuk anggota
// Anggota bisa melihat semua buku, filter berdasarkan tipe, dan mengajukan peminjaman

import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useLibrary } from '@/context/LibraryContext';
import { Search, BookOpen, Wifi, Building2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const MemberBooks = () => {
  const { user } = useAuth();
  const { books, requestBorrow } = useLibrary();
  const { toast } = useToast();

  // State pencarian dan filter
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'all' | 'online' | 'offline'>('all');
  const [selectedBook, setSelectedBook] = useState<string | null>(null); // Buku yang dipilih untuk dipinjam

  // Filter buku berdasarkan pencarian dan tipe
  const filtered = books.filter((b) => {
    const matchSearch = b.title.toLowerCase().includes(search.toLowerCase()) || b.author.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === 'all' || b.type === filter;
    return matchSearch && matchFilter;
  });

  // Fungsi untuk mengajukan peminjaman buku
  const handleBorrow = (bookId: string, bookTitle: string, type: 'online' | 'offline') => {
    if (!user) return;
    const result = requestBorrow(user.id, user.name, bookId, bookTitle, type);
    toast({
      title: result.success ? 'Berhasil' : 'Gagal',
      description: result.message,
      variant: result.success ? 'default' : 'destructive',
    });
    setSelectedBook(null); // Tutup pilihan setelah submit
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Pencarian dan filter tipe buku */}
      <div className="flex flex-col sm:flex-row gap-4">
        {/* Input pencarian */}
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text" value={search} onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
            placeholder="Cari buku berdasarkan judul atau penulis..."
          />
        </div>
        {/* Tombol filter: Semua, Online, Offline */}
        <div className="flex gap-2">
          {(['all', 'online', 'offline'] as const).map((f) => (
            <button key={f} onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${filter === f ? 'lunar-gradient text-primary-foreground' : 'bg-secondary text-muted-foreground hover:text-foreground'}`}>
              {f === 'all' ? 'Semua' : f === 'online' ? 'Online' : 'Offline'}
            </button>
          ))}
        </div>
      </div>

      {/* Grid kartu buku */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((book) => (
          <div key={book.id} className="glass-card overflow-hidden group hover:border-primary/30 transition-all">
            {/* Cover buku — tampilkan gambar jika ada, atau gradient default */}
            <div className="h-40 relative overflow-hidden">
              {book.cover ? (
                <img src={book.cover} alt={`Cover ${book.title}`} className="w-full h-full object-cover" loading="lazy" />
              ) : (
                <div className="w-full h-full lunar-gradient flex items-center justify-center">
                  <BookOpen className="w-12 h-12 text-primary-foreground/50" />
                </div>
              )}
              {/* Badge tipe buku (online/offline) */}
              <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-1 rounded-full bg-background/80 text-xs font-medium">
                {book.type === 'online' ? <Wifi className="w-3 h-3" /> : <Building2 className="w-3 h-3" />}
                {book.type === 'online' ? 'Online' : 'Offline'}
              </div>
            </div>
            {/* Detail buku */}
            <div className="p-5">
              <h3 className="font-semibold text-lg mb-1 line-clamp-1">{book.title}</h3>
              <p className="text-sm text-muted-foreground mb-2">{book.author}</p>
              <p className="text-xs text-muted-foreground mb-3 line-clamp-2">{book.synopsis}</p>
              {/* Kategori dan stok */}
              <div className="flex items-center justify-between mb-4">
                <span className="px-2 py-1 text-xs rounded-md bg-secondary text-muted-foreground">{book.category}</span>
                <span className={`text-xs font-medium ${book.stock > 0 ? 'text-success' : 'text-destructive'}`}>
                  Stok: {book.stock}
                </span>
              </div>

              {/* Tombol pinjam atau pilihan jenis peminjaman */}
              {selectedBook === book.id ? (
                <div className="space-y-2">
                  <p className="text-xs text-muted-foreground mb-2">Pilih jenis peminjaman:</p>
                  <div className="flex gap-2">
                    {/* Tombol pinjam online (jika buku tipe online) */}
                    {book.type === 'online' && (
                      <button onClick={() => handleBorrow(book.id, book.title, 'online')}
                        className="flex-1 py-2 text-xs rounded-lg bg-primary/20 text-primary hover:bg-primary/30 transition font-medium">
                        Pinjam Online
                      </button>
                    )}
                    {/* Tombol pinjam offline (jika buku tipe offline) */}
                    {book.type === 'offline' && (
                      <button onClick={() => handleBorrow(book.id, book.title, 'offline')}
                        className="flex-1 py-2 text-xs rounded-lg bg-accent/20 text-accent hover:bg-accent/30 transition font-medium">
                        Pinjam Offline
                      </button>
                    )}
                    {/* Tombol batal */}
                    <button onClick={() => setSelectedBook(null)}
                      className="px-3 py-2 text-xs rounded-lg bg-secondary text-muted-foreground hover:text-foreground transition">
                      Batal
                    </button>
                  </div>
                </div>
              ) : (
                <button onClick={() => setSelectedBook(book.id)} disabled={book.stock <= 0}
                  className="w-full py-2.5 rounded-lg text-sm font-medium lunar-gradient text-primary-foreground hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed">
                  {book.stock > 0 ? 'Pinjam Buku' : 'Stok Habis'}
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Pesan jika tidak ada buku ditemukan */}
      {filtered.length === 0 && (
        <div className="text-center py-16 text-muted-foreground">
          <BookOpen className="w-12 h-12 mx-auto mb-4 opacity-50" />
          <p>Tidak ada buku ditemukan.</p>
        </div>
      )}
    </div>
  );
};

export default MemberBooks;
