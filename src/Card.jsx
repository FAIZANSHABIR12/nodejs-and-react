import React from 'react';
import './card.css'

const Card = ({ 
  title = 'Default Card Title',
  description = 'This is a default card description that can be overwritten with props.',
  imageUrl = 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/a216a7f7-06ad-4d87-a5ec-f7f0abd8054a.png', 
  altText = 'Modern minimalist card design with placeholder image',
  buttonText = 'Learn More' 
}) => {
  return (
    <div className="card group relative overflow-hidden rounded-xl shadow-lg transition-all duration-300 hover:shadow-2xl hover:-translate-y-1">
      {/* Image container */}
      <div className="card-image-container h-48 overflow-hidden">
        <img 
          src={imageUrl} 
          alt={altText}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      {/* Content container */}
      <div className="card-content p-6 bg-white dark:bg-gray-800">
        <h3 className="text-xl font-bold mb-2 text-gray-800 dark:text-white">{title}</h3>
        <p className="text-gray-600 dark:text-gray-300 mb-4">{description}</p>
        
        {/* Button */}
        <button className="inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors duration-200">
          {buttonText}
          <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default Card;

