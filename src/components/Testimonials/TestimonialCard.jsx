import React from 'react';
import { motion } from 'framer-motion';
import './Testimonials.css';

const TestimonialCard = ({ data, isActive, isLeft, isRight }) => {
  return (
    <motion.div 
      className={`testimonial-card ${isActive ? 'active' : ''} ${isLeft ? 'left' : ''} ${isRight ? 'right' : ''}`}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ 
        opacity: isActive ? 1 : 0.5, 
        scale: isActive ? 1.1 : 0.9,
        x: isLeft ? '-50%' : isRight ? '50%' : '0%',
        zIndex: isActive ? 2 : 1,
        filter: isActive ? 'blur(0px)' : 'blur(2px)'
      }}
      transition={{ duration: 0.5 }}
    >
      <div className="card-header">
         <img src={data.image} alt={data.name} className="testimonial-img" />
         <div className="stars">★★★★★</div>
      </div>
      
      <p className="testimonial-review">"{data.review}"</p>
      
      <div className="testimonial-footer">
        <span className="name">{data.name}</span>
        <span className="status"> - {data.status}</span>
      </div>
    </motion.div>
  );
};

export default TestimonialCard;
