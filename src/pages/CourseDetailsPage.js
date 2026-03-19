import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Star, Clock, Users, BookOpen, Check } from 'lucide-react';
import LessonList from '../components/LessonList';
import './CourseDetailsPage.css';

const CourseDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Mock data fetching based on ID
  const course = {
    id: id,
    title: 'Intro to Robotics for Kids',
    category: 'Robotics',
    price: 'Free',
    rating: 4.9,
    students: 1240,
    duration: '2h 30m',
    thumb: 'https://images.unsplash.com/photo-1561557944-6e7860d1a7eb?auto=format&fit=crop&q=80&w=800&h=400',
    desc: 'Dive into the fascinating world of robotics! This course is designed specially for children aged 10-16 to learn the basics of building and programming simple machines.',
    features: [
      'Understand what makes a robot',
      'Learn basic block programming',
      'Build your first virtual robot',
      'Interactive challenges and quizzes'
    ],
    lessons: [
      { id: 'l1', title: 'What is a Robot?', duration: '5:00', completed: false },
      { id: 'l2', title: 'Sensors and Actuators', duration: '8:30', completed: false },
      { id: 'l3', title: 'Programming Logic', duration: '12:00', completed: false },
      { id: 'l4', title: 'Building the Chassis', duration: '15:20', completed: false },
    ]
  };

  return (
    <div className="course-details-page animate-fade-in">
      <div className="course-hero" style={{ backgroundImage: `url(${course.thumb})` }}>
        <div className="hero-overlay">
          <div className="container hero-content">
            <span className="badge badge-cat">{course.category}</span>
            <h1 className="course-title-huge">{course.title}</h1>
            <div className="course-stats">
              <span className="stat-item"><Star size={18} className="text-warning" /> {course.rating}</span>
              <span className="stat-item"><Users size={18} /> {course.students} Students</span>
              <span className="stat-item"><Clock size={18} /> {course.duration}</span>
              <span className="stat-item"><BookOpen size={18} /> {course.lessons.length} Lessons</span>
            </div>
            <p className="course-short-desc">{course.desc}</p>
          </div>
        </div>
      </div>

      <div className="container page-content">
        <div className="course-main">
          <section className="course-section">
            <h2 className="section-title">What you'll learn</h2>
            <div className="features-grid">
              {course.features.map((feat, idx) => (
                <div key={idx} className="feature-item">
                  <Check size={20} className="text-primary" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="course-section">
            <h2 className="section-title">Curriculum</h2>
            <LessonList 
              lessons={course.lessons} 
              currentLessonId={null} 
              onSelectLesson={(lessonId) => navigate(`/student/lesson/${lessonId}`)} 
            />
          </section>
        </div>

        <div className="course-sidebar">
          <div className="enroll-card">
            <div className="enroll-price">{course.price === 'Free' ? 'Free Course' : 'Pro - 200 MAD/mo'}</div>
            <p className="enroll-desc">
              {course.price === 'Free' 
                ? 'Get full access to this course for free. Just enroll and start learning!'
                : 'Subscribe to our Pro plan to unlock this course and 50+ others.'}
            </p>
            <button className="btn btn-primary btn-lg w-100" onClick={() => navigate('/student')}>
              {course.price === 'Free' ? 'Enroll Now' : 'Subscribe Now'}
            </button>
            <ul className="enroll-perks">
              <li><Check size={16} /> Full lifetime access</li>
              <li><Check size={16} /> Certificate of completion</li>
              <li><Check size={16} /> Access on mobile and TV</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetailsPage;
