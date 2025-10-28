import React from 'react';
import './Card.css';

/**
 * Reusable Card component
 * @param {Object} props - Component props
 * @param {React.ReactNode} props.children - Card content
 * @param {string} props.className - Additional CSS classes
 * @param {boolean} props.hoverable - Add hover effect
 */
const Card = ({ children, className = '', hoverable = false, ...rest }) => {
  const classNames = ['card', hoverable && 'card-hoverable', className]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classNames} {...rest}>
      {children}
    </div>
  );
};

export default Card;