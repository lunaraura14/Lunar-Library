// Komponen layout utama untuk semua dashboard (anggota, petugas, kepala perpustakaan)
// Menampilkan sidebar navigasi, header, dan konten utama

import React, { ReactNode } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { LogOut } from 'lucide-react';

// Tipe untuk item menu sidebar
interface SidebarItem {
  icon: React.ComponentType<{ className?: string }>; // Ikon komponen
  label: string; // Label teks menu
  path: string; // Path navigasi
}

// Props untuk komponen DashboardLayout
interface DashboardLayoutProps {
  children: ReactNode; // Konten halaman
  items: SidebarItem[]; // Daftar menu sidebar
  title: string; // Judul halaman di header
}

const DashboardLayout = ({ children, items, title }: DashboardLayoutProps) => {
  const { user, logout } = useAuth(); // Ambil data user dan fungsi logout
  const location = useLocation(); // Untuk mendeteksi halaman aktif
  const navigate = useNavigate(); // Untuk navigasi setelah logout

  // Fungsi untuk menangani logout
  const handleLogout = () => {
    logout(); // Hapus sesi user
    navigate('/'); // Arahkan ke halaman utama
  };

  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar navigasi */}
      <aside className="w-64 bg-card border-r border-border flex flex-col shrink-0">
        {/* Logo dan nama aplikasi */}
        <div className="p-6 border-b border-border">
          <Link to="/dashboard" className="flex items-center gap-3">
            {/* Logo SMK Negeri 3 Banjar */}
            <img src="/logo-smkn3.png" alt="Logo SMKN 3 Banjar" className="w-10 h-10 rounded-xl object-contain" />
            <span className="text-lg font-bold lunar-gradient-text">Lunar Library</span>
          </Link>
        </div>

        {/* Menu navigasi */}
        <nav className="flex-1 p-4 space-y-1">
          {items.map(({ icon: Icon, label, path }) => {
            // Cek apakah menu ini sedang aktif
            const isActive = location.pathname === path;
            return (
              <Link key={path} to={path} className={isActive ? 'sidebar-item-active' : 'sidebar-item'}>
                <Icon className="w-5 h-5" />
                <span className="text-sm">{label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Info user dan tombol logout di bawah sidebar */}
        <div className="p-4 border-t border-border">
          {/* Avatar dan nama user */}
          <div className="flex items-center gap-3 mb-4 px-2">
            <div className="w-9 h-9 rounded-full lunar-gradient flex items-center justify-center text-sm font-bold text-primary-foreground">
              {user?.name?.charAt(0)?.toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{user?.name}</p>
              {/* Tampilkan label role user */}
              <p className="text-xs text-muted-foreground capitalize">
                {user?.role === 'kepala' ? 'Kepala Perpustakaan' : user?.role}
              </p>
            </div>
          </div>
          {/* Tombol logout */}
          <button onClick={handleLogout} className="sidebar-item w-full text-destructive hover:text-destructive hover:bg-destructive/10">
            <LogOut className="w-5 h-5" />
            <span className="text-sm">Logout</span>
          </button>
        </div>
      </aside>

      {/* Konten utama */}
      <main className="flex-1 overflow-auto">
        {/* Header halaman */}
        <header className="px-8 py-5 border-b border-border">
          <h1 className="text-xl font-bold">{title}</h1>
        </header>
        {/* Area konten */}
        <div className="p-8">
          {children}
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;
