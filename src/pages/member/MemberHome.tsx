import React from 'react';
import { useAuth } from '@/context/AuthContext';
import { useLibrary } from '@/context/LibraryContext';
import { BookOpen, Clock, AlertTriangle, CheckCircle } from 'lucide-react';

const MemberHome = () => {
  const { user } = useAuth();
  const { getUserBorrowings, getUserFines, books } = useLibrary();

  const myBorrowings = user ? getUserBorrowings(user.id) : [];
  const myFines = user ? getUserFines(user.id) : [];
  const activeBorrowings = myBorrowings.filter((b) => b.status === 'approved' || b.status === 'borrowed');
  const pendingBorrowings = myBorrowings.filter((b) => b.status === 'pending');
  const unpaidFines = myFines.filter((f) => !f.paid);

  const stats = [
    { icon: BookOpen, label: 'Total Buku', value: books.length, color: 'text-primary' },
    { icon: Clock, label: 'Sedang Dipinjam', value: activeBorrowings.length, color: 'text-warning' },
    { icon: CheckCircle, label: 'Menunggu Persetujuan', value: pendingBorrowings.length, color: 'text-success' },
    { icon: AlertTriangle, label: 'Denda Belum Bayar', value: unpaidFines.length, color: 'text-destructive' },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h2 className="text-2xl font-bold mb-1">Halo, {user?.name}! 👋</h2>
        <p className="text-muted-foreground">Selamat datang di perpustakaan Lunar Library.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map(({ icon: Icon, label, value, color }, i) => (
          <div key={i} className="glass-card p-5">
            <div className="flex items-center justify-between mb-3">
              <Icon className={`w-5 h-5 ${color}`} />
            </div>
            <p className="text-2xl font-bold">{value}</p>
            <p className="text-sm text-muted-foreground">{label}</p>
          </div>
        ))}
      </div>

      {unpaidFines.length > 0 && (
        <div className="glass-card p-5 border-destructive/30">
          <div className="flex items-center gap-3 mb-3">
            <AlertTriangle className="w-5 h-5 text-destructive" />
            <h3 className="font-semibold text-destructive">Denda Belum Dibayar</h3>
          </div>
          <p className="text-sm text-muted-foreground mb-3">
            Anda memiliki {unpaidFines.length} denda yang belum dibayar. Silakan bayar denda untuk dapat meminjam buku kembali.
          </p>
          <div className="space-y-2">
            {unpaidFines.map((f) => (
              <div key={f.id} className="flex items-center justify-between text-sm bg-secondary/50 p-3 rounded-lg">
                <span>{f.bookTitle} — {f.reason}</span>
                <span className="font-semibold text-destructive">Rp {f.amount.toLocaleString('id-ID')}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeBorrowings.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold mb-4">Buku Yang Sedang Dipinjam</h3>
          <div className="grid gap-3">
            {activeBorrowings.map((b) => (
              <div key={b.id} className="glass-card p-4 flex items-center justify-between">
                <div>
                  <p className="font-medium">{b.bookTitle}</p>
                  <p className="text-sm text-muted-foreground">
                    Tenggat: {new Date(b.dueDate).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                  </p>
                </div>
                <span className="px-3 py-1 text-xs rounded-full bg-warning/20 text-warning font-medium capitalize">
                  {b.type}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default MemberHome;
