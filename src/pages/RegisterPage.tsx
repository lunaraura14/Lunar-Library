// Halaman registrasi khusus untuk anggota baru
// Petugas dan kepala perpustakaan tidak bisa register, hanya login

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { Eye, EyeOff } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const RegisterPage = () => {
  // State untuk form registrasi
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  // Fungsi submit form registrasi
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = register(name, email, password, phone, address);
    if (result.success) {
      toast({ title: 'Berhasil', description: result.message });
      navigate('/dashboard'); // Langsung masuk ke dashboard anggota
    } else {
      toast({ title: 'Gagal', description: result.message, variant: 'destructive' });
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4 py-8 relative overflow-hidden">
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
          <h1 className="text-2xl font-bold mt-4">Daftar Anggota Baru</h1>
          <p className="text-muted-foreground text-sm mt-1">Buat akun anggota perpustakaan</p>
        </div>

        {/* Form registrasi */}
        <form onSubmit={handleSubmit} className="glass-card p-8 space-y-4">
          {/* Input nama lengkap */}
          <div>
            <label className="block text-sm font-medium mb-2">Nama Lengkap</label>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition"
              placeholder="Nama lengkap" required />
          </div>
          {/* Input email */}
          <div>
            <label className="block text-sm font-medium mb-2">Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition"
              placeholder="email@contoh.com" required />
          </div>
          {/* Input password */}
          <div>
            <label className="block text-sm font-medium mb-2">Password</label>
            <div className="relative">
              <input type={showPassword ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition pr-12"
                placeholder="Minimal 6 karakter" required minLength={6} />
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>
          {/* Input nomor telepon */}
          <div>
            <label className="block text-sm font-medium mb-2">No. Telepon</label>
            <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)}
              className="w-full px-4 py-3 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition"
              placeholder="08xxxxxxxxxx" />
          </div>
          {/* Input alamat */}
          <div>
            <label className="block text-sm font-medium mb-2">Alamat</label>
            <textarea value={address} onChange={(e) => setAddress(e.target.value)}
              className="w-full px-4 py-3 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition resize-none"
              rows={2} placeholder="Alamat lengkap" />
          </div>
          {/* Tombol submit */}
          <button type="submit" className="w-full py-3 rounded-lg lunar-gradient text-primary-foreground font-semibold hover:opacity-90 transition-opacity">
            Daftar
          </button>
          {/* Link ke halaman login */}
          <p className="text-center text-sm text-muted-foreground">
            Sudah punya akun?{' '}
            <Link to="/login" className="text-primary hover:underline">Masuk di sini</Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default RegisterPage;
