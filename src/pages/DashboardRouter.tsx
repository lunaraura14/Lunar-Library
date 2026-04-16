import React from 'react';
import { useAuth } from '@/context/AuthContext';
import { Navigate } from 'react-router-dom';
import MemberDashboard from './member/MemberDashboard';
import StaffDashboard from './staff/StaffDashboard';
import HeadDashboard from './head/HeadDashboard';

const DashboardRouter = () => {
  const { user, isAuthenticated } = useAuth();
  if (!isAuthenticated || !user) return <Navigate to="/login" />;

  switch (user.role) {
    case 'anggota': return <MemberDashboard />;
    case 'petugas': return <StaffDashboard />;
    case 'kepala': return <HeadDashboard />;
    default: return <Navigate to="/" />;
  }
};

export default DashboardRouter;
