import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import DashboardLayout from '@/components/DashboardLayout';
import { LayoutDashboard, BookOpen, Clock, FileText, User } from 'lucide-react';
import MemberHome from './MemberHome';
import MemberBooks from './MemberBooks';
import MemberBorrowings from './MemberBorrowings';
import MemberReports from './MemberReports';
import MemberProfile from './MemberProfile';

const items = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
  { icon: BookOpen, label: 'Buku', path: '/dashboard/books' },
  { icon: Clock, label: 'Peminjaman', path: '/dashboard/borrowings' },
  { icon: FileText, label: 'Laporan', path: '/dashboard/reports' },
  { icon: User, label: 'Profil', path: '/dashboard/profile' },
];

const MemberDashboard = () => {
  return (
    <Routes>
      <Route path="/" element={<DashboardLayout items={items} title="Dashboard Anggota"><MemberHome /></DashboardLayout>} />
      <Route path="/books" element={<DashboardLayout items={items} title="Katalog Buku"><MemberBooks /></DashboardLayout>} />
      <Route path="/borrowings" element={<DashboardLayout items={items} title="Peminjaman Saya"><MemberBorrowings /></DashboardLayout>} />
      <Route path="/reports" element={<DashboardLayout items={items} title="Laporan"><MemberReports /></DashboardLayout>} />
      <Route path="/profile" element={<DashboardLayout items={items} title="Profil Saya"><MemberProfile /></DashboardLayout>} />
      <Route path="*" element={<Navigate to="/dashboard" />} />
    </Routes>
  );
};

export default MemberDashboard;
