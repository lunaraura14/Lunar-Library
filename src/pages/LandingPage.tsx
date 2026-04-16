// Halaman utama (landing page) yang bisa diakses semua pengguna sebelum login
// Menampilkan informasi tentang perpustakaan, fitur unggulan, dan statistik

import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Users, Clock, Star, ArrowRight } from 'lucide-react';

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Navbar atas */}
      <nav className="flex items-center justify-between px-8 py-4 border-b border-border/50">
        {/* Logo dan nama aplikasi */}
        <div className="flex items-center gap-3">
          <img src="/logo-smkn3.png" alt="Logo SMKN 3 Banjar" className="w-10 h-10 rounded-xl object-contain" />
          <span className="text-xl font-bold lunar-gradient-text">Lunar Library</span>
        </div>
        {/* Tombol masuk dan daftar */}
        <div className="flex items-center gap-4">
          <Link to="/login" className="px-5 py-2 text-sm font-medium text-foreground hover:text-primary transition-colors">
            Masuk
          </Link>
          <Link to="/register" className="px-5 py-2 text-sm font-medium rounded-lg lunar-gradient text-primary-foreground hover:opacity-90 transition-opacity">
            Daftar
          </Link>
        </div>
      </nav>

      {/* Bagian hero / pembuka */}
      <section className="relative px-8 py-24 text-center overflow-hidden">
        {/* Efek blur dekoratif di background */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-1/4 w-72 h-72 rounded-full bg-primary/30 blur-[100px]" />
          <div className="absolute bottom-20 right-1/4 w-96 h-96 rounded-full bg-accent/20 blur-[120px]" />
        </div>
        {/* Konten hero */}
        <div className="relative max-w-4xl mx-auto animate-fade-in">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
            Selamat Datang di{' '}
            <span className="lunar-gradient-text">Lunar Library</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-10">
            Perpustakaan digital sekolah yang modern. Pinjam buku fisik maupun digital dengan mudah, cepat, dan terorganisir.
          </p>
          {/* Tombol aksi */}
          <div className="flex items-center justify-center gap-4">
            <Link to="/register" className="inline-flex items-center gap-2 px-8 py-3 rounded-lg lunar-gradient text-primary-foreground font-semibold hover:opacity-90 transition-opacity lunar-glow">
              Mulai Sekarang <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/login" className="inline-flex items-center gap-2 px-8 py-3 rounded-lg border border-border text-foreground font-semibold hover:bg-secondary transition-colors">
              Masuk
            </Link>
          </div>
        </div>
      </section>

      {/* Bagian fitur unggulan */}
      <section className="px-8 py-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Fitur <span className="lunar-gradient-text">Unggulan</span></h2>
          {/* Grid kartu fitur */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: BookOpen, title: 'Koleksi Lengkap', desc: 'Buku fisik dan digital tersedia untuk dipinjam kapan saja.' },
              { icon: Users, title: 'Multi Role', desc: 'Anggota, petugas, dan kepala perpustakaan dengan akses berbeda.' },
              { icon: Clock, title: 'Peminjaman Mudah', desc: 'Proses peminjaman cepat dengan sistem persetujuan.' },
              { icon: Star, title: 'Manajemen Denda', desc: 'Sistem denda otomatis dengan pembayaran offline dan digital.' },
            ].map(({ icon: Icon, title, desc }, i) => (
              <div key={i} className="glass-card p-6 hover:border-primary/30 transition-all duration-300 group">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:lunar-gradient transition-all">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{title}</h3>
                <p className="text-sm text-muted-foreground">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bagian statistik ringkas */}
      <section className="px-8 py-16 border-t border-border/30">
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { num: '500+', label: 'Buku Tersedia' },
            { num: '200+', label: 'Anggota Aktif' },
            { num: '1000+', label: 'Peminjaman' },
            { num: '50+', label: 'Kategori' },
          ].map(({ num, label }, i) => (
            <div key={i}>
              <div className="text-3xl font-bold lunar-gradient-text">{num}</div>
              <div className="text-sm text-muted-foreground mt-1">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="px-8 py-8 border-t border-border/30 text-center text-sm text-muted-foreground">
        <p>© 2024 Lunar Library — SMK Negeri 3 Banjar. Perpustakaan Digital Sekolah.</p>
      </footer>
    </div>
  );
};

export default LandingPage;
