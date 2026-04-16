import React from 'react';
import { useAuth } from '@/context/AuthContext';
import { Users, Search } from 'lucide-react';
import { useState } from 'react';

const StaffMembers = () => {
  const { users } = useAuth();
  const [search, setSearch] = useState('');
  const members = users.filter((u) => u.role === 'anggota');
  const filtered = members.filter((m) => m.name.toLowerCase().includes(search.toLowerCase()) || m.email.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <input type="text" value={search} onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-3 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
          placeholder="Cari anggota..." />
      </div>

      <div className="glass-card overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              {['Nama', 'Email', 'Telepon', 'Bergabung'].map((h) => (
                <th key={h} className="text-left px-5 py-4 text-sm font-medium text-muted-foreground">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((m) => (
              <tr key={m.id} className="border-b border-border/50 hover:bg-secondary/30 transition">
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full lunar-gradient flex items-center justify-center text-xs font-bold text-primary-foreground">
                      {m.name.charAt(0)}
                    </div>
                    <span className="font-medium text-sm">{m.name}</span>
                  </div>
                </td>
                <td className="px-5 py-4 text-sm text-muted-foreground">{m.email}</td>
                <td className="px-5 py-4 text-sm text-muted-foreground">{m.phone || '-'}</td>
                <td className="px-5 py-4 text-sm text-muted-foreground">{m.createdAt}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">
            <Users className="w-10 h-10 mx-auto mb-3 opacity-50" />
            <p>Tidak ada anggota ditemukan.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default StaffMembers;
