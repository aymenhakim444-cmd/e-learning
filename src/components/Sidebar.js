import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, BookOpen, Settings, PlayCircle, PlusCircle, Video } from 'lucide-react';
import './Sidebar.css';

const Sidebar = ({ role }) => {
  const isStudent = role === 'student';

  const menuItems = isStudent ? [
    { name: 'My Dashboard', path: '/student', icon: <LayoutDashboard size={20} /> },
    { name: 'My Courses', path: '/student/courses', icon: <BookOpen size={20} /> },
    { name: 'Active Lessons', path: '/student/lessons', icon: <PlayCircle size={20} /> },
    { name: 'Settings', path: '/student/settings', icon: <Settings size={20} /> },
  ] : [
    { name: 'Teacher Panel', path: '/teacher', icon: <LayoutDashboard size={20} /> },
    { name: 'Create Course', path: '/teacher/create-course', icon: <PlusCircle size={20} /> },
    { name: 'Manage Courses', path: '/teacher/manage-courses', icon: <BookOpen size={20} /> },
    { name: 'Upload Lessons', path: '/teacher/upload-lessons', icon: <Video size={20} /> },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h3>{isStudent ? 'Student Area' : 'Instructor Area'}</h3>
      </div>
      <nav className="sidebar-nav">
        {menuItems.map((item, index) => (
          <NavLink 
            key={index} 
            to={item.path} 
            className={({isActive}) => `sidebar-link ${isActive ? 'active' : ''}`}
            end={item.path === '/student' || item.path === '/teacher'}
          >
            {item.icon}
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
