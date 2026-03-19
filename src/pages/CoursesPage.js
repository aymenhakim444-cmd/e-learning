import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import CourseCard from '../components/CourseCard';
import './CoursesPage.css';

const ALL_COURSES = [
  { id: '1', title: 'Intro to Robotics for Kids', category: 'Robotics', price: 'Free', rating: 4.9, thumb: 'https://images.unsplash.com/photo-1561557944-6e7860d1a7eb?auto=format&fit=crop&q=80&w=400&h=250', lessons: 12 },
  { id: '2', title: 'AI Basics: Smart Machines', category: 'Artificial Intelligence', price: 'Pro', rating: 4.8, thumb: 'https://images.unsplash.com/photo-1555255707-c07966088b7b?auto=format&fit=crop&q=80&w=400&h=250', lessons: 8 },
  { id: '3', title: 'Master Your Memory', category: 'Memory', price: 'Pro', rating: 5.0, thumb: 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&q=80&w=400&h=250', lessons: 10 },
  { id: '4', title: 'Build Your First Robot', category: 'Robotics', price: 'Pro', rating: 4.7, thumb: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=400&h=250', lessons: 15 },
  { id: '5', title: 'How AI Sees the World', category: 'Artificial Intelligence', price: 'Free', rating: 4.6, thumb: 'https://images.unsplash.com/photo-1593508512255-86ab42a8e620?auto=format&fit=crop&q=80&w=400&h=250', lessons: 5 },
  { id: '6', title: 'Memory Palaces for Kids', category: 'Memory', price: 'Pro', rating: 4.9, thumb: 'https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?auto=format&fit=crop&q=80&w=400&h=250', lessons: 7 },
];

const CATEGORIES = ['All', 'Artificial Intelligence', 'Robotics', 'Memory'];

const CoursesPage = () => {
  const navigate = useNavigate();
  const [filterCat, setFilterCat] = useState('All');
  const [filterPricing, setFilterPricing] = useState('All');

  const filteredCourses = ALL_COURSES.filter(c => {
    if (filterCat !== 'All' && c.category !== filterCat) return false;
    if (filterPricing !== 'All' && c.price !== filterPricing) return false;
    return true;
  });

  return (
    <div className="courses-page animate-fade-in">
      <div className="container page-container">
        <div className="page-header">
          <h1 className="page-title">Explore Courses</h1>
          <p className="page-subtitle">Learn new skills with our interactive and fun curriculum.</p>
        </div>

        <div className="filters-bar">
          <div className="filter-group">
            <span className="filter-label">Category:</span>
            <div className="filter-buttons">
              {CATEGORIES.map(cat => (
                <button 
                  key={cat} 
                  className={`btn ${filterCat === cat ? 'btn-primary' : 'btn-outline'}`}
                  onClick={() => setFilterCat(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
          
          <div className="filter-group">
            <span className="filter-label">Access:</span>
            <div className="filter-buttons">
              {['All', 'Free', 'Pro'].map(p => (
                <button 
                  key={p} 
                  className={`btn ${filterPricing === p ? 'btn-primary' : 'btn-outline'}`}
                  onClick={() => setFilterPricing(p)}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="courses-grid">
          {filteredCourses.length > 0 ? (
            filteredCourses.map(course => (
              <CourseCard key={course.id} course={course} onClick={() => navigate(`/courses/${course.id}`)} />
            ))
          ) : (
            <div className="no-results">
              <h3>No courses found</h3>
              <p>Try adjusting your filters to see more results.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CoursesPage;
