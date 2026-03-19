import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Brain, Cpu, ArrowRight, Play, CheckCircle } from 'lucide-react';
import './HomePage.css';

// Components we will create next
import CourseCard from '../components/CourseCard';
import CategoryCard from '../components/CategoryCard';

const FEATURED_COURSES = [
  { id: '1', title: 'Intro to Robotics for Kids', category: 'Robotics', price: 'Free', rating: 4.9, thumb: 'https://images.unsplash.com/photo-1561557944-6e7860d1a7eb?auto=format&fit=crop&q=80&w=400&h=250', lessons: 12 },
  { id: '2', title: 'AI Basics: Smart Machines', category: 'Artificial Intelligence', price: 'Pro', rating: 4.8, thumb: 'https://images.unsplash.com/photo-1555255707-c07966088b7b?auto=format&fit=crop&q=80&w=400&h=250', lessons: 8 },
  { id: '3', title: 'Master Your Memory', category: 'Memory', price: 'Pro', rating: 5.0, thumb: 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&q=80&w=400&h=250', lessons: 10 },
];

const CATEGORIES = [
  { id: 'cat1', name: 'Artificial Intelligence', icon: <Sparkles size={32} />, color: '#4F46E5', bgColor: '#EEF2FF', count: 15 },
  { id: 'cat2', name: 'Robotics', icon: <Cpu size={32} />, color: '#10B981', bgColor: '#DCFCE7', count: 12 },
  { id: 'cat3', name: 'Memory Improvement', icon: <Brain size={32} />, color: '#F59E0B', bgColor: '#FEF3C7', count: 8 },
];

const HomePage = () => {
  const navigate = useNavigate();

  return (
    <div className="home-page animate-fade-in">
      {/* Hero Section */}
      <section className="hero">
        <div className="container hero-container">
          <div className="hero-content">
            <span className="badge">New: AI For Kids Course 🎉</span>
            <h1 className="hero-title">
              Unlock Your Child's <span className="text-gradient">Potential</span>
            </h1>
            <p className="hero-desc">
              Discover a fun, interactive way to learn Artificial Intelligence, Robotics, and Memory Skills. Built for future innovators.
            </p>
            <div className="hero-actions">
              <button className="btn btn-primary" onClick={() => navigate('/courses')}>
                Explore Courses <ArrowRight size={20} />
              </button>
              <button className="btn btn-secondary">
                <Play size={20} /> Watch Video
              </button>
            </div>
            <div className="hero-stats">
              <div className="stat"><CheckCircle size={16} className="text-primary" /> 100+ Lessons</div>
              <div className="stat"><CheckCircle size={16} className="text-primary" /> Expert Teachers</div>
              <div className="stat"><CheckCircle size={16} className="text-primary" /> Fun & Interactive</div>
            </div>
          </div>
          <div className="hero-image-wrapper">
            <img 
              src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=800&h=600" 
              alt="Kids learning" 
              className="hero-image"
            />
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories-section section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Explore by Category</h2>
            <p className="section-subtitle">Find the perfect learning path for your child.</p>
          </div>
          <div className="categories-grid">
            {CATEGORIES.map(cat => (
              <CategoryCard key={cat.id} category={cat} onClick={() => navigate(`/courses?cat=${cat.id}`)} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Courses Section */}
      <section className="featured-section section">
        <div className="container">
          <div className="section-header flex-between">
            <div>
              <h2 className="section-title">Trending Courses</h2>
              <p className="section-subtitle">Our most popular programming and robotics courses.</p>
            </div>
            <button className="btn btn-outline" onClick={() => navigate('/courses')}>
              View All
            </button>
          </div>
          <div className="courses-grid">
            {FEATURED_COURSES.map(course => (
              <CourseCard key={course.id} course={course} onClick={() => navigate(`/courses/${course.id}`)} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container cta-container">
          <h2 className="cta-title">Ready to start learning?</h2>
          <p className="cta-desc">Get access to all our interactive courses for just 200 MAD / month.</p>
          <button className="btn btn-primary btn-lg" onClick={() => navigate('/student')}>
            Subscribe Now
          </button>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
