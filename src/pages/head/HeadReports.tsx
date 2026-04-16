import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useLibrary } from '@/context/LibraryContext';
import { Send, FileText } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const HeadReports = () => {
  const { user } = useAuth();
  const { addReport, reports } = useLibrary();
  const { toast } = useToast();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    addReport({ userId: user.id, userName: user.name, userRole: user.role, title, content, type: 'general' });
    toast({ title: 'Berhasil', description: 'Laporan berhasil dibuat!' });
    setTitle(''); setContent('');
  };

  const incomingReports = reports.filter((r) => r.userRole !== 'kepala');
  const myReports = reports.filter((r) => r.userId === user?.id);

  return (
    <div className="space-y-8 animate-fade-in">
      <form onSubmit={handleSubmit} className="glass-card p-6 space-y-4">
        <h3 className="font-semibold text-lg">Buat Laporan</h3>
        <div>
          <label className="block text-sm font-medium mb-2">Judul</label>
          <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} required
            className="w-full px-4 py-3 rounded-lg bg-secondary border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Isi</label>
          <textarea value={content} onChange={(e) => setContent(e.target.value)} required rows={4}
            className="w-full px-4 py-3 rounded-lg bg-secondary border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none" />
        </div>
        <button type="submit" className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg lunar-gradient text-primary-foreground font-medium hover:opacity-90 transition">
          <Send className="w-4 h-4" /> Buat Laporan
        </button>
      </form>

      <div>
        <h3 className="text-lg font-semibold mb-4">Laporan Masuk</h3>
        {incomingReports.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">
            <FileText className="w-10 h-10 mx-auto mb-3 opacity-50" />
            <p>Belum ada laporan masuk.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {incomingReports.map((r) => (
              <div key={r.id} className="glass-card p-4">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium">{r.title}</h4>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-1 text-xs rounded-md bg-secondary capitalize">{r.type}</span>
                    <span className="px-2 py-1 text-xs rounded-md bg-primary/20 text-primary capitalize">{r.userRole}</span>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">{r.content}</p>
                <p className="text-xs text-muted-foreground mt-2">Oleh: {r.userName} · {r.createdAt}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {myReports.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold mb-4">Laporan Saya</h3>
          <div className="space-y-3">
            {myReports.map((r) => (
              <div key={r.id} className="glass-card p-4">
                <h4 className="font-medium mb-1">{r.title}</h4>
                <p className="text-sm text-muted-foreground">{r.content}</p>
                <p className="text-xs text-muted-foreground mt-2">{r.createdAt}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default HeadReports;
