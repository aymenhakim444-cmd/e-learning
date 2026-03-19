import React from 'react';
import { useNavigate } from 'react-router-dom';
import ProgressBar from '../components/ProgressBar';
import { PlayCircle } from 'lucide-react';
import './StudentDashboard.css';

const StudentDashboard = () => {
  const navigate = useNavigate();

  const myCourses = [
    {
      id: '1',
      title: 'Intro to Robotics for Kids',
      progress: 45,
      thumb: 'https://images.unsplash.com/photo-1561557944-6e7860d1a7eb?auto=format&fit=crop&q=80&w=400&h=250',
      nextLesson: 'Sensors and Actuators'
    },
    {
      id: '2',
      title: 'AI Basics: Smart Machines',
      progress: 10,
      thumb: 'https://images.unsplash.com/photo-1555255707-c07966088b7b?auto=format&fit=crop&q=80&w=400&h=250',
      nextLesson: 'What is AI?'
    }
  ];

  return (
    <div className="student-dashboard animate-fade-in">
      <div className="dashboard-header-simple">
        <h1>Welcome back, Alex! 👋</h1>
        <p>Ready to continue your learning journey?</p>
      </div>

      <div className="dashboard-stats-grid">
        <div className="stat-card">
          <div className="stat-val">2</div>
          <div className="stat-label">Active Courses</div>
        </div>
        <div className="stat-card">
          <div className="stat-val">12</div>
          <div className="stat-label">Completed Lessons</div>
        </div>
        <div className="stat-card">
          <div className="stat-val text-primary">850</div>
          <div className="stat-label">Total Points 🏆</div>
        </div>
      </div>

      <h2 className="section-title">My Courses</h2>
      <div className="my-courses-grid">
        {myCourses.map(course => (
          <div key={course.id} className="card my-course-card">
            <div className="my-course-thumb">
              <img src={course.thumb} alt={course.title} />
            </div>
            <div className="my-course-content">
              <h3>{course.title}</h3>
              <ProgressBar progress={course.progress} />
              
              <div className="my-course-action">
                <span className="next-up">Next: {course.nextLesson}</span>
                <button 
                  className="btn btn-primary btn-sm btn-icon" 
                  onClick={() => navigate('/student/lesson/l1')}
                >
                  <PlayCircle size={16} /> Continue
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StudentDashboard;
