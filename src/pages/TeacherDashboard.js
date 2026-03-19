import React, { useState } from 'react';
import { Upload, Plus, Edit2, Trash2, Image as ImageIcon } from 'lucide-react';
import './TeacherDashboard.css';

const TeacherDashboard = () => {
  const [activeTab, setActiveTab] = useState('courses');

  return (
    <div className="teacher-dashboard animate-fade-in">
      <div className="dashboard-header-simple flex-between">
        <div>
          <h1>Instructor Portal</h1>
          <p>Create and manage your educational content.</p>
        </div>
        <button className="btn btn-primary">
          <Plus size={20} /> New Course
        </button>
      </div>

      <div className="dashboard-tabs">
        <button 
          className={`tab-btn ${activeTab === 'courses' ? 'active' : ''}`}
          onClick={() => setActiveTab('courses')}
        >
          My Courses
        </button>
        <button 
          className={`tab-btn ${activeTab === 'students' ? 'active' : ''}`}
          onClick={() => setActiveTab('students')}
        >
          Students & Progress
        </button>
      </div>

      <div className="tab-content">
        <div className="teacher-course-list">
          {[1, 2].map((item) => (
            <div key={item} className="teacher-course-item">
              <div className="tc-thumb">
                <ImageIcon size={32} className="text-muted" />
              </div>
              <div className="tc-details">
                <h3>Course Title Example {item}</h3>
                <p>12 Lessons • Published</p>
              </div>
              <div className="tc-actions">
                <button className="btn btn-outline btn-sm"><Edit2 size={16} /> Edit</button>
                <button className="btn btn-outline btn-sm text-danger"><Trash2 size={16} /></button>
              </div>
            </div>
          ))}
        </div>

        <div className="create-course-mockup">
          <h2 className="section-title">Quick Upload Lesson</h2>
          <div className="upload-area">
            <Upload size={48} className="text-primary" />
            <h3>Drag & drop video lesson</h3>
            <p>or click to browse files (MP4, WebM)</p>
            <button className="btn btn-secondary mt-4">Select File</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeacherDashboard;
