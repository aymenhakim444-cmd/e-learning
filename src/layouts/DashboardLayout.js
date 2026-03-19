import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import './DashboardLayout.css';

const DashboardLayout = ({ role }) => {
  return (
    <div className="dashboard-layout">
      <Navbar mode="dashboard" />
      <div className="dashboard-body">
        <Sidebar role={role} />
        <main className="dashboard-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
