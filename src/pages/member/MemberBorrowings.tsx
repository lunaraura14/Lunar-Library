import React from 'react';
import { useAuth } from '@/context/AuthContext';
import { useLibrary } from '@/context/LibraryContext';
import { Clock, CheckCircle, XCircle, AlertTriangle, CreditCard } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const statusConfig: Record<string, { label: string; color: string; icon: React.ComponentType<{ className?: string }> }> = {
  pending: { label: 'Menunggu', color: 'bg-warning/20 text-warning', icon: Clock },
  approved: { label: 'Disetujui', color: 'bg-success/20 text-success', icon: CheckCircle },
  rejected: { label: 'Ditolak', color: 'bg-destructive/20 text-destructive', icon: XCircle },
  borrowed: { label: 'Dipinjam', color: 'bg-primary/20 text-primary', icon: Clock },
  returned: { label: 'Dikembalikan', color: 'bg-muted text-muted-foreground', icon: CheckCircle },
  overdue: { label: 'Terlambat', color: 'bg-destructive/20 text-destructive', icon: AlertTriangle },
};

const MemberBorrowings = () => {
  const { user } = useAuth();
  const { getUserBorrowings, getUserFines, payFine } = useLibrary();
  const { toast } = useToast();

  const myBorrowings = user ? getUserBorrowings(user.id) : [];
  const myFines = user ? getUserFines(user.id) : [];
  const unpaidFines = myFines.filter((f) => !f.paid);

  const handlePayFine = (fineId: string, method: 'offline' | 'digital') => {
    payFine(fineId, method);
    toast({ title: 'Berhasil', description: `Denda berhasil dibayar via ${method === 'offline' ? 'langsung di perpustakaan' : 'dompet digital'}.` });
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Unpaid fines */}
      {unpaidFines.length > 0 && (
        <div className="glass-card p-5 border-destructive/30">
          <h3 className="font-semibold flex items-center gap-2 mb-4">
            <AlertTriangle className="w-5 h-5 text-destructive" />
            Denda Belum Dibayar
          </h3>
          <div className="space-y-3">
            {unpaidFines.map((f) => (
              <div key={f.id} className="bg-secondary/50 p-4 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <p className="font-medium">{f.bookTitle}</p>
                    <p className="text-xs text-muted-foreground">{f.reason}</p>
                  </div>
                  <span className="font-bold text-destructive">Rp {f.amount.toLocaleString('id-ID')}</span>
                </div>
                <div className="flex gap-2 mt-3">
                  <button onClick={() => handlePayFine(f.id, 'offline')}
                    className="flex items-center gap-1 px-3 py-1.5 text-xs rounded-lg bg-primary/20 text-primary hover:bg-primary/30 transition">
                    <CreditCard className="w-3 h-3" /> Bayar di Perpustakaan
                  </button>
                  <button onClick={() => handlePayFine(f.id, 'digital')}
                    className="flex items-center gap-1 px-3 py-1.5 text-xs rounded-lg bg-accent/20 text-accent hover:bg-accent/30 transition">
                    <CreditCard className="w-3 h-3" /> Dompet Digital
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Borrowings */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Riwayat Peminjaman</h3>
        <div className="space-y-3">
          {myBorrowings.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <Clock className="w-10 h-10 mx-auto mb-3 opacity-50" />
              <p>Belum ada peminjaman.</p>
            </div>
          ) : (
            myBorrowings.map((b) => {
              const cfg = statusConfig[b.status] || statusConfig.pending;
              const Icon = cfg.icon;
              return (
                <div key={b.id} className="glass-card p-4 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${cfg.color}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-medium">{b.bookTitle}</p>
                      <p className="text-xs text-muted-foreground">
                        Pinjam: {b.borrowDate} · Tenggat: {b.dueDate}
                        {b.returnDate && ` · Kembali: ${b.returnDate}`}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="px-2 py-1 text-xs rounded-full bg-secondary capitalize">{b.type}</span>
                    <span className={`px-3 py-1 text-xs rounded-full font-medium ${cfg.color}`}>{cfg.label}</span>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

export default MemberBorrowings;
