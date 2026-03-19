import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle } from 'lucide-react';
import VideoPlayer from '../components/VideoPlayer';
import LessonList from '../components/LessonList';
import './LessonPage.css';

const LessonPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Mock data
  const course = {
    title: 'Intro to Robotics for Kids',
    lessons: [
      { id: 'l1', title: 'What is a Robot?', duration: '5:00', completed: true },
      { id: 'l2', title: 'Sensors and Actuators', duration: '8:30', completed: false },
      { id: 'l3', title: 'Programming Logic', duration: '12:00', completed: false },
    ]
  };

  const currentIdx = course.lessons.findIndex(l => l.id === id) || 0;
  const lesson = course.lessons[currentIdx] || course.lessons[0];

  return (
    <div className="lesson-page animate-fade-in">
      <div className="lesson-header">
        <button className="btn btn-outline" onClick={() => navigate(-1)}>
          <ArrowLeft size={20} /> Back
        </button>
        <div className="lesson-header-title">
          <span>{course.title}</span>
          <h2>{lesson.title}</h2>
        </div>
        <button className="btn btn-primary">
          <CheckCircle size={20} /> Mark Complete
        </button>
      </div>

      <div className="lesson-content">
        <div className="video-area">
          <VideoPlayer 
            url={`https://video.example.com/${lesson.id}`} 
            poster="https://images.unsplash.com/photo-1485602492652-520e7d95a120?auto=format&fit=crop&q=80&w=1200" 
          />
          
          <div className="lesson-description">
            <h3>About this lesson</h3>
            <p>
              In this interactive lesson, you'll learn all about {lesson.title}. 
              Make sure to follow along and pause the video to complete the exercises!
            </p>
          </div>
        </div>
        
        <div className="lesson-sidebar">
          <LessonList 
            lessons={course.lessons} 
            currentLessonId={lesson.id} 
            onSelectLesson={(lId) => navigate(`/student/lesson/${lId}`)} 
          />
        </div>
      </div>
    </div>
  );
};

export default LessonPage;
