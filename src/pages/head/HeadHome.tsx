import React from 'react';
import { useAuth } from '@/context/AuthContext';
import { useLibrary } from '@/context/LibraryContext';
import { BookOpen, Users, UserCheck, DollarSign } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const COLORS = ['hsl(217 91% 60%)', 'hsl(262 83% 58%)', 'hsl(142 76% 36%)', 'hsl(38 92% 50%)', 'hsl(0 84% 60%)'];

const HeadHome = () => {
  const { users } = useAuth();
  const { books, borrowings, fines } = useLibrary();

  const members = users.filter((u) => u.role === 'anggota');
  const staff = users.filter((u) => u.role === 'petugas');
  const totalFines = fines.filter((f) => f.paid).reduce((s, f) => s + f.amount, 0);

  const stats = [
    { icon: BookOpen, label: 'Total Buku', value: books.length, color: 'text-primary' },
    { icon: Users, label: 'Total Anggota', value: members.length, color: 'text-accent' },
    { icon: UserCheck, label: 'Total Petugas', value: staff.length, color: 'text-success' },
    { icon: DollarSign, label: 'Pemasukan Denda', value: `Rp ${totalFines.toLocaleString('id-ID')}`, color: 'text-warning' },
  ];

  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  const chartData = months.map((m, i) => ({
    name: m,
    peminjaman: borrowings.filter((b) => new Date(b.borrowDate).getMonth() === i).length,
  }));

  const bookCounts: Record<string, number> = {};
  borrowings.forEach((b) => { bookCounts[b.bookTitle] = (bookCounts[b.bookTitle] || 0) + 1; });
  const topBooks = Object.entries(bookCounts).sort(([, a], [, b]) => b - a).slice(0, 5).map(([name, value]) => ({ name, value }));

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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-card p-6">
          <h3 className="font-semibold mb-4">Statistik Peminjaman per Bulan</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(222 30% 18%)" />
              <XAxis dataKey="name" stroke="hsl(215 20% 55%)" fontSize={12} />
              <YAxis stroke="hsl(215 20% 55%)" fontSize={12} />
              <Tooltip contentStyle={{ background: 'hsl(222 47% 9%)', border: '1px solid hsl(222 30% 18%)', borderRadius: '8px', color: 'hsl(210 40% 96%)' }} />
              <Bar dataKey="peminjaman" fill="hsl(217 91% 60%)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="glass-card p-6">
          <h3 className="font-semibold mb-4">Top Buku Terpopuler</h3>
          {topBooks.length > 0 ? (
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie data={topBooks} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} label={({ name, value }) => `${name} (${value})`}>
                  {topBooks.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip contentStyle={{ background: 'hsl(222 47% 9%)', border: '1px solid hsl(222 30% 18%)', borderRadius: '8px', color: 'hsl(210 40% 96%)' }} />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-sm text-muted-foreground text-center py-12">Belum ada data.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default HeadHome;
