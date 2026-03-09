import React from 'react';
import { motion } from 'framer-motion';

const stories = [
  { id: 1, name: 'My Farm', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=150&h=150&fit=crop', viewed: false },
  { id: 2, name: 'Pest Alert', image: 'https://images.unsplash.com/photo-1535241749838-299277b63f7f?w=150&h=150&fit=crop', viewed: true },
  { id: 3, name: 'Tips', image: 'https://images.unsplash.com/photo-1592982537447-6f2a6a0c7c18?w=150&h=150&fit=crop', viewed: false },
  { id: 4, name: 'Events', image: 'https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=150&h=150&fit=crop', viewed: true },
  { id: 5, name: 'Market', image: 'https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=150&h=150&fit=crop', viewed: false },
  { id: 6, name: 'Seeds', image: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=150&h=150&fit=crop', viewed: false },
];

const StoriesSection = ({ onStoryClick }) => {
  return (
    <div className="pt-4 pb-2 overflow-x-auto no-scrollbar">
      <div className="flex px-4 gap-4">
        {stories.map((story) => (
          <div 
            key={story.id} 
            onClick={() => onStoryClick && onStoryClick(story)}
            className="flex flex-col items-center gap-1 min-w-[70px] cursor-pointer group"
          >
            <div className={`p-[2px] rounded-full transition-all group-hover:scale-105 ${story.viewed ? 'bg-gray-300' : 'bg-gradient-to-tr from-farmer-green to-farmer-yellow'}`}>
              <div className="p-[2px] bg-white rounded-full">
                <img
                  src={story.image}
                  alt={story.name}
                  className="w-16 h-16 rounded-full object-cover"
                />
              </div>
            </div>
            <span className="text-xs text-gray-600 font-medium truncate w-full text-center group-hover:text-farmer-green transition-colors">{story.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StoriesSection;
