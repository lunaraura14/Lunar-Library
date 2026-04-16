import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import DashboardLayout from '@/components/DashboardLayout';
import { LayoutDashboard, BookOpen, Users, Clock, FileText, User } from 'lucide-react';
import StaffHome from './StaffHome';
import StaffBooks from './StaffBooks';
import StaffMembers from './StaffMembers';
import StaffBorrowings from './StaffBorrowings';
import StaffReports from './StaffReports';
import StaffProfile from './StaffProfile';

const items = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
  { icon: BookOpen, label: 'Buku', path: '/dashboard/books' },
  { icon: Users, label: 'Anggota', path: '/dashboard/members' },
  { icon: Clock, label: 'Peminjaman', path: '/dashboard/borrowings' },
  { icon: FileText, label: 'Laporan', path: '/dashboard/reports' },
  { icon: User, label: 'Profil', path: '/dashboard/profile' },
];

const StaffDashboard = () => (
  <Routes>
    <Route path="/" element={<DashboardLayout items={items} title="Dashboard Petugas"><StaffHome /></DashboardLayout>} />
    <Route path="/books" element={<DashboardLayout items={items} title="Manajemen Buku"><StaffBooks /></DashboardLayout>} />
    <Route path="/members" element={<DashboardLayout items={items} title="Data Anggota"><StaffMembers /></DashboardLayout>} />
    <Route path="/borrowings" element={<DashboardLayout items={items} title="Peminjaman"><StaffBorrowings /></DashboardLayout>} />
    <Route path="/reports" element={<DashboardLayout items={items} title="Laporan"><StaffReports /></DashboardLayout>} />
    <Route path="/profile" element={<DashboardLayout items={items} title="Profil"><StaffProfile /></DashboardLayout>} />
    <Route path="*" element={<Navigate to="/dashboard" />} />
  </Routes>
);

export default StaffDashboard;
