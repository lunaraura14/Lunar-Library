import React from 'react';
import { useLibrary } from '@/context/LibraryContext';
import { BookOpen, Search } from 'lucide-react';
import { useState } from 'react';

const HeadBooks = () => {
  const { books } = useLibrary();
  const [search, setSearch] = useState('');
  const filtered = books.filter((b) => b.title.toLowerCase().includes(search.toLowerCase()) || b.author.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <input type="text" value={search} onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-3 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
          placeholder="Cari buku..." />
      </div>

      <div className="glass-card overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              {['Judul', 'Penulis', 'Kategori', 'Tipe', 'Stok'].map((h) => (
                <th key={h} className="text-left px-5 py-4 text-sm font-medium text-muted-foreground">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((book) => (
              <tr key={book.id} className="border-b border-border/50 hover:bg-secondary/30 transition">
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center"><BookOpen className="w-4 h-4 text-primary" /></div>
                    <span className="font-medium text-sm">{book.title}</span>
                  </div>
                </td>
                <td className="px-5 py-4 text-sm text-muted-foreground">{book.author}</td>
                <td className="px-5 py-4 text-sm"><span className="px-2 py-1 rounded-md bg-secondary text-xs">{book.category}</span></td>
                <td className="px-5 py-4 text-sm capitalize">{book.type}</td>
                <td className="px-5 py-4 text-sm"><span className={`font-semibold ${book.stock > 0 ? 'text-success' : 'text-destructive'}`}>{book.stock}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default HeadBooks;
