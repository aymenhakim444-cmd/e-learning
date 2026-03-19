import React from 'react';
import { PlayCircle, CheckCircle } from 'lucide-react';
import './LessonList.css';

const LessonList = ({ lessons, currentLessonId, onSelectLesson }) => {
  return (
    <div className="lesson-list">
      <h3 className="lesson-list-title">Course Content</h3>
      <div className="lessons-container">
        {lessons.map((lesson, idx) => {
          const isActive = lesson.id === currentLessonId;
          return (
            <div 
              key={lesson.id} 
              className={`lesson-item ${isActive ? 'active' : ''} ${lesson.completed ? 'completed' : ''}`}
              onClick={() => onSelectLesson(lesson.id)}
            >
              <div className="lesson-icon">
                {lesson.completed ? (
                  <CheckCircle size={20} className="icon-completed" />
                ) : (
                  <PlayCircle size={20} />
                )}
              </div>
              <div className="lesson-details">
                <span className="lesson-idx">Lesson {idx + 1}</span>
                <span className="lesson-title">{lesson.title}</span>
              </div>
              <span className="lesson-duration">{lesson.duration}</span>
            </div>
          )
        })}
      </div>
    </div>
  );
};

export default LessonList;
