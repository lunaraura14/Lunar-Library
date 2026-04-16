import React from 'react';
import { useAuth } from '@/context/AuthContext';
import { useLibrary } from '@/context/LibraryContext';
import { BookOpen, Users, Clock, DollarSign } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const StaffHome = () => {
  const { users } = useAuth();
  const { books, borrowings, fines } = useLibrary();

  const members = users.filter((u) => u.role === 'anggota');
  const activeBorrowings = borrowings.filter((b) => b.status === 'approved' || b.status === 'borrowed');
  const totalFineIncome = fines.filter((f) => f.paid).reduce((sum, f) => sum + f.amount, 0);

  const stats = [
    { icon: BookOpen, label: 'Total Buku', value: books.length, color: 'text-primary' },
    { icon: Users, label: 'Total Anggota', value: members.length, color: 'text-accent' },
    { icon: Clock, label: 'Peminjaman Aktif', value: activeBorrowings.length, color: 'text-warning' },
    { icon: DollarSign, label: 'Pemasukan Denda', value: `Rp ${totalFineIncome.toLocaleString('id-ID')}`, color: 'text-success' },
  ];

  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  const chartData = months.map((m, i) => {
    const count = borrowings.filter((b) => {
      const d = new Date(b.borrowDate);
      return d.getMonth() === i;
    }).length;
    return { name: m, peminjaman: count };
  });

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map(({ icon: Icon, label, value, color }, i) => (
          <div key={i} className="glass-card p-5">
            <Icon className={`w-5 h-5 ${color} mb-3`} />
            <p className="text-2xl font-bold">{value}</p>
            <p className="text-sm text-muted-foreground">{label}</p>
          </div>
        ))}
      </div>

      <div className="glass-card p-6">
        <h3 className="font-semibold mb-4">Statistik Peminjaman per Bulan</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(222 30% 18%)" />
            <XAxis dataKey="name" stroke="hsl(215 20% 55%)" fontSize={12} />
            <YAxis stroke="hsl(215 20% 55%)" fontSize={12} />
            <Tooltip contentStyle={{ background: 'hsl(222 47% 9%)', border: '1px solid hsl(222 30% 18%)', borderRadius: '8px', color: 'hsl(210 40% 96%)' }} />
            <Bar dataKey="peminjaman" fill="hsl(217 91% 60%)" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default StaffHome;
