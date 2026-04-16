import React from 'react';
import { useAuth } from '@/context/AuthContext';
import { Users } from 'lucide-react';

const HeadMembers = () => {
  const { users } = useAuth();
  const members = users.filter((u) => u.role === 'anggota');

  return (
    <div className="animate-fade-in">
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
            {members.map((m) => (
              <tr key={m.id} className="border-b border-border/50 hover:bg-secondary/30 transition">
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full lunar-gradient flex items-center justify-center text-xs font-bold text-primary-foreground">{m.name.charAt(0)}</div>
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
        {members.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">
            <Users className="w-10 h-10 mx-auto mb-3 opacity-50" />
            <p>Belum ada data anggota.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default HeadMembers;
