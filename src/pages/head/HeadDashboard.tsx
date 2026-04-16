import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import DashboardLayout from '@/components/DashboardLayout';
import { LayoutDashboard, Users, UserCheck, BookOpen, FileText, User } from 'lucide-react';
import HeadHome from './HeadHome';
import HeadStaff from './HeadStaff';
import HeadMembers from './HeadMembers';
import HeadBooks from './HeadBooks';
import HeadReports from './HeadReports';
import HeadProfile from './HeadProfile';

const items = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
  { icon: UserCheck, label: 'Data Petugas', path: '/dashboard/staff' },
  { icon: Users, label: 'Data Anggota', path: '/dashboard/members' },
  { icon: BookOpen, label: 'Data Buku', path: '/dashboard/books' },
  { icon: FileText, label: 'Laporan', path: '/dashboard/reports' },
  { icon: User, label: 'Profil', path: '/dashboard/profile' },
];

const HeadDashboard = () => (
  <Routes>
    <Route path="/" element={<DashboardLayout items={items} title="Dashboard Kepala Perpustakaan"><HeadHome /></DashboardLayout>} />
    <Route path="/staff" element={<DashboardLayout items={items} title="Data Petugas"><HeadStaff /></DashboardLayout>} />
    <Route path="/members" element={<DashboardLayout items={items} title="Data Anggota"><HeadMembers /></DashboardLayout>} />
    <Route path="/books" element={<DashboardLayout items={items} title="Data Buku"><HeadBooks /></DashboardLayout>} />
    <Route path="/reports" element={<DashboardLayout items={items} title="Laporan"><HeadReports /></DashboardLayout>} />
    <Route path="/profile" element={<DashboardLayout items={items} title="Profil"><HeadProfile /></DashboardLayout>} />
    <Route path="*" element={<Navigate to="/dashboard" />} />
  </Routes>
);

export default HeadDashboard;
