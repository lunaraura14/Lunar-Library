import React, { useState } from 'react';
import { useLibrary } from '@/context/LibraryContext';
import { Plus, Pencil, Trash2, BookOpen, Search, X } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Book, BookType } from '@/types';

const emptyForm = { title: '', author: '', isbn: '', category: '', synopsis: '', stock: 0, type: 'offline' as BookType, publisher: '', year: new Date().getFullYear() };

const StaffBooks = () => {
  const { books, addBook, updateBook, deleteBook } = useLibrary();
  const { toast } = useToast();
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyForm);

  const filtered = books.filter((b) => b.title.toLowerCase().includes(search.toLowerCase()) || b.author.toLowerCase().includes(search.toLowerCase()));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editId) {
      updateBook(editId, form);
      toast({ title: 'Berhasil', description: 'Buku berhasil diperbarui!' });
    } else {
      addBook(form);
      toast({ title: 'Berhasil', description: 'Buku berhasil ditambahkan!' });
    }
    setForm(emptyForm); setShowForm(false); setEditId(null);
  };

  const handleEdit = (book: Book) => {
    setForm({ title: book.title, author: book.author, isbn: book.isbn, category: book.category, synopsis: book.synopsis, stock: book.stock, type: book.type, publisher: book.publisher || '', year: book.year || new Date().getFullYear() });
    setEditId(book.id); setShowForm(true);
  };

  const handleDelete = (id: string) => {
    deleteBook(id);
    toast({ title: 'Berhasil', description: 'Buku berhasil dihapus!' });
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input type="text" value={search} onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
            placeholder="Cari buku..." />
        </div>
        <button onClick={() => { setShowForm(true); setEditId(null); setForm(emptyForm); }}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-lg lunar-gradient text-primary-foreground font-medium hover:opacity-90 transition">
          <Plus className="w-4 h-4" /> Tambah Buku
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="glass-card p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-lg">{editId ? 'Edit Buku' : 'Tambah Buku Baru'}</h3>
            <button type="button" onClick={() => { setShowForm(false); setEditId(null); }} className="text-muted-foreground hover:text-foreground"><X className="w-5 h-5" /></button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { label: 'Judul', key: 'title', type: 'text' },
              { label: 'Penulis', key: 'author', type: 'text' },
              { label: 'ISBN', key: 'isbn', type: 'text' },
              { label: 'Kategori', key: 'category', type: 'text' },
              { label: 'Penerbit', key: 'publisher', type: 'text' },
              { label: 'Tahun', key: 'year', type: 'number' },
              { label: 'Stok', key: 'stock', type: 'number' },
            ].map(({ label, key, type }) => (
              <div key={key}>
                <label className="block text-sm font-medium mb-2">{label}</label>
                <input type={type} value={(form as any)[key]} onChange={(e) => setForm({ ...form, [key]: type === 'number' ? Number(e.target.value) : e.target.value })} required
                  className="w-full px-4 py-3 rounded-lg bg-secondary border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50" />
              </div>
            ))}
            <div>
              <label className="block text-sm font-medium mb-2">Tipe Buku</label>
              <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value as BookType })}
                className="w-full px-4 py-3 rounded-lg bg-secondary border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50">
                <option value="offline">Offline (Fisik)</option>
                <option value="online">Online (Digital)</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Sinopsis</label>
            <textarea value={form.synopsis} onChange={(e) => setForm({ ...form, synopsis: e.target.value })} required rows={3}
              className="w-full px-4 py-3 rounded-lg bg-secondary border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none" />
          </div>
          <button type="submit" className="px-6 py-2.5 rounded-lg lunar-gradient text-primary-foreground font-medium hover:opacity-90 transition">
            {editId ? 'Simpan Perubahan' : 'Tambah Buku'}
          </button>
        </form>
      )}

      {/* Book table */}
      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                {['Judul', 'Penulis', 'Kategori', 'Tipe', 'Stok', 'Aksi'].map((h) => (
                  <th key={h} className="text-left px-5 py-4 text-sm font-medium text-muted-foreground">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((book) => (
                <tr key={book.id} className="border-b border-border/50 hover:bg-secondary/30 transition">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                        <BookOpen className="w-4 h-4 text-primary" />
                      </div>
                      <span className="font-medium text-sm">{book.title}</span>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-sm text-muted-foreground">{book.author}</td>
                  <td className="px-5 py-4 text-sm"><span className="px-2 py-1 rounded-md bg-secondary text-xs">{book.category}</span></td>
                  <td className="px-5 py-4 text-sm capitalize">{book.type}</td>
                  <td className="px-5 py-4 text-sm"><span className={`font-semibold ${book.stock > 0 ? 'text-success' : 'text-destructive'}`}>{book.stock}</span></td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <button onClick={() => handleEdit(book)} className="p-2 rounded-lg hover:bg-primary/10 text-primary transition"><Pencil className="w-4 h-4" /></button>
                      <button onClick={() => handleDelete(book.id)} className="p-2 rounded-lg hover:bg-destructive/10 text-destructive transition"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default StaffBooks;
