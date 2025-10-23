import React from 'react';

const FilterComponent = ({ categories, selectedCategory, onCategoryChange }) => {
  return (
    <div className="mb-8">
      <h3 className="text-lg font-semibold mb-4">Filter by Category</h3>
      <div className="flex flex-wrap gap-3">
        {categories.map(category => (
          <button
            key={category.value}
            onClick={() => onCategoryChange(category.value)}
            className={`px-5 py-2 rounded-full text-sm font-medium transition duration-300 ${
              selectedCategory === category.value
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50 hover:border-blue-300'
            }`}
          >
            {category.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default FilterComponent;