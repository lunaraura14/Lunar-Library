// Halaman login untuk semua role (anggota, petugas, kepala perpustakaan)
// Petugas dan kepala hanya bisa login, tidak bisa register

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { Eye, EyeOff } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const LoginPage = () => {
  // State untuk form login
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false); // Toggle tampilkan password
  const { login } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  // Fungsi submit form login
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = login(email, password);
    if (result.success) {
      toast({ title: 'Berhasil', description: result.message });
      navigate('/dashboard'); // Arahkan ke dashboard sesuai role
    } else {
      toast({ title: 'Gagal', description: result.message, variant: 'destructive' });
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4 relative overflow-hidden">
      {/* Efek blur dekoratif */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-1/3 w-96 h-96 rounded-full bg-primary/30 blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/3 w-72 h-72 rounded-full bg-accent/20 blur-[100px]" />
      </div>

      <div className="relative w-full max-w-md animate-fade-in">
        {/* Logo dan judul */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-3 mb-4">
            {/* Logo SMK Negeri 3 Banjar */}
            <img src="/logo-smkn3.png" alt="Logo SMKN 3 Banjar" className="w-12 h-12 rounded-xl object-contain" />
            <span className="text-2xl font-bold lunar-gradient-text">Lunar Library</span>
          </Link>
          <h1 className="text-2xl font-bold mt-4">Masuk ke Akun</h1>
          <p className="text-muted-foreground text-sm mt-1">Masukkan email dan password Anda</p>
        </div>

        {/* Form login */}
        <form onSubmit={handleSubmit} className="glass-card p-8 space-y-5">
          {/* Input email */}
          <div>
            <label className="block text-sm font-medium mb-2">Email</label>
            <input
              type="email" value={email} onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition"
              placeholder="email@contoh.com" required
            />
          </div>
          {/* Input password dengan toggle show/hide */}
          <div>
            <label className="block text-sm font-medium mb-2">Password</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition pr-12"
                placeholder="••••••••" required
              />
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>
          {/* Tombol submit */}
          <button type="submit" className="w-full py-3 rounded-lg lunar-gradient text-primary-foreground font-semibold hover:opacity-90 transition-opacity">
            Masuk
          </button>
          {/* Link ke halaman register */}
          <p className="text-center text-sm text-muted-foreground">
            Belum punya akun?{' '}
            <Link to="/register" className="text-primary hover:underline">Daftar sebagai anggota</Link>
          </p>
        </form>

        
      </div>
    </div>
  );
};

export default LoginPage;
