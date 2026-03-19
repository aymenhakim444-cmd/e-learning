import React from 'react';
import './CategoryCard.css';

const CategoryCard = ({ category, onClick }) => {
  return (
    <div 
      className="card category-card" 
      onClick={onClick}
      style={{ '--cat-bg': category.bgColor, '--cat-color': category.color }}
    >
      <div className="cat-icon-wrapper">
        {category.icon}
      </div>
      <h3 className="cat-title">{category.name}</h3>
      <p className="cat-count">{category.count} Courses</p>
    </div>
  );
};

export default CategoryCard;
