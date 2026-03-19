import React from 'react';
import { PlayCircle, Star } from 'lucide-react';
import './CourseCard.css';

const CourseCard = ({ course, onClick }) => {
  return (
    <div className="card course-card" onClick={onClick}>
      <div className="course-thumb">
        <img src={course.thumb} alt={course.title} />
        <div className={`course-badge ${course.price === 'Free' ? 'badge-free' : 'badge-pro'}`}>
          {course.price}
        </div>
      </div>
      <div className="course-content">
        <div className="course-meta">
          <span className="course-category">{course.category}</span>
          <span className="course-rating">
            <Star size={14} className="star-icon" fill="currentColor" />
            {course.rating}
          </span>
        </div>
        <h3 className="course-title">{course.title}</h3>
        <div className="course-footer">
          <div className="course-lessons">
            <PlayCircle size={16} />
            {course.lessons} Lessons
          </div>
          <button className="btn btn-primary btn-sm">View Course</button>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;
