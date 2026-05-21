import React from 'react';
import * as Icons from 'lucide-react';

export default function CategoryFilter({ categories, activeCategory, onCategoryChange }) {
  
  const getIcon = (iconName) => {
    // Map database icon string to Lucide icon component
    let LucideIcon = Icons[iconName];
    if (!LucideIcon) {
      // Fallback mappings if not found
      if (iconName === 'Tree') LucideIcon = Icons.Trees;
      else LucideIcon = Icons.Home;
    }
    return <LucideIcon className="w-6 h-6 mb-2" />;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 mb-8">
      <div className="flex items-center space-x-8 overflow-x-auto pb-4 no-scrollbar border-b border-gray-100 dark:border-gray-800 transition-colors">
        
        {/* All option */}
        <button
          onClick={() => onCategoryChange(null)}
          className={`flex flex-col items-center pb-2 border-b-2 text-xs font-semibold tracking-wide transition whitespace-nowrap min-w-[70px] ${
            activeCategory === null
              ? 'border-gray-900 text-gray-900 dark:border-white dark:text-white'
              : 'border-transparent text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300'
          }`}
        >
          <Icons.LayoutGrid className="w-6 h-6 mb-2" />
          <span>All Properties</span>
        </button>

        {/* Categories from API */}
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => onCategoryChange(category.id)}
            className={`flex flex-col items-center pb-2 border-b-2 text-xs font-semibold tracking-wide transition whitespace-nowrap min-w-[70px] ${
              activeCategory === category.id
                ? 'border-gray-900 text-gray-900 dark:border-white dark:text-white'
                : 'border-transparent text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300'
            }`}
          >
            {getIcon(category.icon)}
            <span>{category.name}</span>
          </button>
        ))}

      </div>
    </div>
  );
}
