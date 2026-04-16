import React from 'react';
import { useAuth } from '@/context/AuthContext';
import { User, Mail, Phone, MapPin, Calendar } from 'lucide-react';

const MemberProfile = () => {
  const { user } = useAuth();

  const fields = [
    { icon: User, label: 'Nama', value: user?.name },
    { icon: Mail, label: 'Email', value: user?.email },
    { icon: Phone, label: 'Telepon', value: user?.phone || '-' },
    { icon: MapPin, label: 'Alamat', value: user?.address || '-' },
    { icon: Calendar, label: 'Bergabung', value: user?.createdAt },
  ];

  return (
    <div className="max-w-2xl animate-fade-in">
      <div className="glass-card p-8">
        <div className="flex items-center gap-5 mb-8">
          <div className="w-20 h-20 rounded-full lunar-gradient flex items-center justify-center text-3xl font-bold text-primary-foreground">
            {user?.name?.charAt(0)?.toUpperCase()}
          </div>
          <div>
            <h2 className="text-xl font-bold">{user?.name}</h2>
            <p className="text-sm text-muted-foreground capitalize">Anggota Perpustakaan</p>
          </div>
        </div>

        <div className="space-y-4">
          {fields.map(({ icon: Icon, label, value }, i) => (
            <div key={i} className="flex items-center gap-4 p-4 bg-secondary/50 rounded-lg">
              <Icon className="w-5 h-5 text-primary shrink-0" />
              <div>
                <p className="text-xs text-muted-foreground">{label}</p>
                <p className="font-medium">{value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MemberProfile;
