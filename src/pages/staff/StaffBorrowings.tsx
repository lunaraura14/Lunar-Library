import React from 'react';
import { useLibrary } from '@/context/LibraryContext';
import { CheckCircle, XCircle, RotateCcw, Clock, AlertTriangle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const StaffBorrowings = () => {
  const { borrowings, approveBorrow, rejectBorrow, returnBook, addFine } = useLibrary();
  const { toast } = useToast();

  const pending = borrowings.filter((b) => b.status === 'pending');
  const active = borrowings.filter((b) => b.status === 'approved' || b.status === 'borrowed');
  const history = borrowings.filter((b) => b.status === 'returned' || b.status === 'rejected');

  const handleApprove = (id: string) => {
    approveBorrow(id);
    toast({ title: 'Disetujui', description: 'Peminjaman berhasil disetujui.' });
  };

  const handleReject = (id: string) => {
    rejectBorrow(id);
    toast({ title: 'Ditolak', description: 'Peminjaman ditolak.' });
  };

  const handleReturn = (id: string) => {
    returnBook(id);
    toast({ title: 'Dikembalikan', description: 'Buku berhasil dikembalikan.' });
  };

  const handleReportLost = (b: typeof borrowings[0]) => {
    addFine({
      userId: b.userId, userName: b.userName, borrowingId: b.id, bookTitle: b.bookTitle,
      amount: 15000, reason: 'Buku hilang/rusak', paid: false,
    });
    returnBook(b.id);
    toast({ title: 'Dilaporkan', description: 'Buku dilaporkan hilang/rusak. Denda telah ditambahkan.' });
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Pending */}
      <div>
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Clock className="w-5 h-5 text-warning" /> Menunggu Persetujuan ({pending.length})
        </h3>
        {pending.length === 0 ? (
          <p className="text-sm text-muted-foreground">Tidak ada permintaan peminjaman.</p>
        ) : (
          <div className="space-y-3">
            {pending.map((b) => (
              <div key={b.id} className="glass-card p-4 flex items-center justify-between">
                <div>
                  <p className="font-medium">{b.bookTitle}</p>
                  <p className="text-sm text-muted-foreground">Oleh: {b.userName} · Tipe: {b.type}</p>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => handleApprove(b.id)}
                    className="inline-flex items-center gap-1 px-4 py-2 text-xs rounded-lg bg-success/20 text-success hover:bg-success/30 transition font-medium">
                    <CheckCircle className="w-3 h-3" /> Setujui
                  </button>
                  <button onClick={() => handleReject(b.id)}
                    className="inline-flex items-center gap-1 px-4 py-2 text-xs rounded-lg bg-destructive/20 text-destructive hover:bg-destructive/30 transition font-medium">
                    <XCircle className="w-3 h-3" /> Tolak
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Active */}
      <div>
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <CheckCircle className="w-5 h-5 text-primary" /> Sedang Dipinjam ({active.length})
        </h3>
        {active.length === 0 ? (
          <p className="text-sm text-muted-foreground">Tidak ada peminjaman aktif.</p>
        ) : (
          <div className="space-y-3">
            {active.map((b) => {
              const isOverdue = new Date() > new Date(b.dueDate);
              return (
                <div key={b.id} className={`glass-card p-4 flex items-center justify-between ${isOverdue ? 'border-destructive/30' : ''}`}>
                  <div>
                    <p className="font-medium">{b.bookTitle}</p>
                    <p className="text-sm text-muted-foreground">
                      {b.userName} · Tenggat: {b.dueDate}
                      {isOverdue && <span className="text-destructive ml-2 font-medium">⚠ Terlambat!</span>}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => handleReturn(b.id)}
                      className="inline-flex items-center gap-1 px-4 py-2 text-xs rounded-lg bg-primary/20 text-primary hover:bg-primary/30 transition font-medium">
                      <RotateCcw className="w-3 h-3" /> Kembalikan
                    </button>
                    <button onClick={() => handleReportLost(b)}
                      className="inline-flex items-center gap-1 px-4 py-2 text-xs rounded-lg bg-destructive/20 text-destructive hover:bg-destructive/30 transition font-medium">
                      <AlertTriangle className="w-3 h-3" /> Hilang/Rusak
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* History */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Riwayat</h3>
        <div className="glass-card overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                {['Buku', 'Peminjam', 'Tanggal', 'Status'].map((h) => (
                  <th key={h} className="text-left px-5 py-4 text-sm font-medium text-muted-foreground">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {history.map((b) => (
                <tr key={b.id} className="border-b border-border/50">
                  <td className="px-5 py-3 text-sm font-medium">{b.bookTitle}</td>
                  <td className="px-5 py-3 text-sm text-muted-foreground">{b.userName}</td>
                  <td className="px-5 py-3 text-sm text-muted-foreground">{b.borrowDate}</td>
                  <td className="px-5 py-3">
                    <span className={`px-2 py-1 text-xs rounded-full font-medium ${b.status === 'returned' ? 'bg-success/20 text-success' : 'bg-destructive/20 text-destructive'}`}>
                      {b.status === 'returned' ? 'Dikembalikan' : 'Ditolak'}
                    </span>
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

export default StaffBorrowings;
