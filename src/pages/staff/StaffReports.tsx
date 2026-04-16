import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useLibrary } from '@/context/LibraryContext';
import { Send, FileText, DollarSign } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const StaffReports = () => {
  const { user } = useAuth();
  const { addReport, reports, fines } = useLibrary();
  const { toast } = useToast();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [type, setType] = useState<'fine' | 'general'>('general');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    addReport({ userId: user.id, userName: user.name, userRole: user.role, title, content, type });
    toast({ title: 'Berhasil', description: 'Laporan berhasil dikirim!' });
    setTitle(''); setContent(''); setType('general');
  };

  const paidFines = fines.filter((f) => f.paid);
  const totalIncome = paidFines.reduce((s, f) => s + f.amount, 0);

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Fine summary */}
      <div className="glass-card p-6">
        <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
          <DollarSign className="w-5 h-5 text-success" /> Transaksi Denda
        </h3>
        <div className="flex items-center gap-8 mb-4">
          <div>
            <p className="text-sm text-muted-foreground">Total Pemasukan</p>
            <p className="text-2xl font-bold text-success">Rp {totalIncome.toLocaleString('id-ID')}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Transaksi</p>
            <p className="text-2xl font-bold">{paidFines.length}</p>
          </div>
        </div>
        {paidFines.length > 0 && (
          <div className="space-y-2">
            {paidFines.map((f) => (
              <div key={f.id} className="flex items-center justify-between bg-secondary/50 p-3 rounded-lg text-sm">
                <div>
                  <span className="font-medium">{f.userName}</span>
                  <span className="text-muted-foreground"> — {f.bookTitle}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="px-2 py-0.5 text-xs rounded-full bg-success/20 text-success capitalize">{f.paymentMethod}</span>
                  <span className="font-semibold text-success">Rp {f.amount.toLocaleString('id-ID')}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Create report */}
      <form onSubmit={handleSubmit} className="glass-card p-6 space-y-4">
        <h3 className="font-semibold text-lg">Buat Laporan ke Kepala Perpustakaan</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2">Judul</label>
            <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} required
              className="w-full px-4 py-3 rounded-lg bg-secondary border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50" placeholder="Judul laporan" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Tipe</label>
            <select value={type} onChange={(e) => setType(e.target.value as any)}
              className="w-full px-4 py-3 rounded-lg bg-secondary border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50">
              <option value="fine">Laporan Denda</option>
              <option value="general">Umum</option>
            </select>
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Isi Laporan</label>
          <textarea value={content} onChange={(e) => setContent(e.target.value)} required rows={4}
            className="w-full px-4 py-3 rounded-lg bg-secondary border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none" placeholder="Tulis laporan..." />
        </div>
        <button type="submit" className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg lunar-gradient text-primary-foreground font-medium hover:opacity-90 transition">
          <Send className="w-4 h-4" /> Kirim
        </button>
      </form>

      {/* Incoming reports from members */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Laporan Masuk dari Anggota</h3>
        {reports.filter((r) => r.userRole === 'anggota').length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">
            <FileText className="w-10 h-10 mx-auto mb-3 opacity-50" />
            <p>Belum ada laporan dari anggota.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {reports.filter((r) => r.userRole === 'anggota').map((r) => (
              <div key={r.id} className="glass-card p-4">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium">{r.title}</h4>
                  <span className="px-2 py-1 text-xs rounded-md bg-secondary capitalize">{r.type}</span>
                </div>
                <p className="text-sm text-muted-foreground">{r.content}</p>
                <p className="text-xs text-muted-foreground mt-2">Oleh: {r.userName} · {r.createdAt}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default StaffReports;
