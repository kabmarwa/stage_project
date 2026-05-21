import React from 'react';

export function PropertyCardSkeleton() {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-3xl overflow-hidden shadow-sm animate-pulse border border-gray-100 dark:border-gray-800">
      <div className="aspect-[4/3] w-full bg-gray-200 dark:bg-gray-700"></div>
      <div className="p-5 space-y-3">
        <div className="flex items-center justify-between">
          <div className="w-16 h-3 bg-gray-200 dark:bg-gray-700 rounded-md"></div>
          <div className="w-10 h-3 bg-gray-200 dark:bg-gray-700 rounded-md"></div>
        </div>
        <div className="w-full h-5 bg-gray-200 dark:bg-gray-700 rounded-md"></div>
        <div className="w-2/3 h-4 bg-gray-200 dark:bg-gray-700 rounded-md"></div>
        <div className="pt-3 border-t border-gray-50 dark:border-gray-700 flex justify-between items-center">
          <div className="w-20 h-3 bg-gray-200 dark:bg-gray-700 rounded-md"></div>
          <div className="w-16 h-5 bg-gray-200 dark:bg-gray-700 rounded-md"></div>
        </div>
      </div>
    </div>
  );
}

export function PropertyDetailSkeleton() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-pulse">
      
      {/* Title & Location Skeleton */}
      <div className="space-y-3 mb-6">
        <div className="w-2/3 h-8 bg-gray-200 dark:bg-gray-700 rounded-lg"></div>
        <div className="w-1/3 h-4 bg-gray-200 dark:bg-gray-700 rounded-lg"></div>
      </div>

      {/* Grid Images Gallery Skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 h-[350px] md:h-[450px] rounded-3xl overflow-hidden mb-12">
        <div className="md:col-span-2 h-full bg-gray-200 dark:bg-gray-700"></div>
        <div className="hidden md:flex flex-col gap-4 h-full col-span-1">
          <div className="h-1/2 bg-gray-200 dark:bg-gray-700"></div>
          <div className="h-1/2 bg-gray-200 dark:bg-gray-700"></div>
        </div>
        <div className="hidden md:flex flex-col gap-4 h-full col-span-1">
          <div className="h-1/2 bg-gray-200 dark:bg-gray-700"></div>
          <div className="h-1/2 bg-gray-200 dark:bg-gray-700"></div>
        </div>
      </div>

      {/* Columns details Skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        
        {/* Main details */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center space-x-4 border-b border-gray-100 dark:border-gray-800 pb-6">
            <div className="w-12 h-12 rounded-full bg-gray-200 dark:bg-gray-700"></div>
            <div className="space-y-2">
              <div className="w-32 h-4 bg-gray-200 dark:bg-gray-700 rounded-md"></div>
              <div className="w-20 h-3 bg-gray-200 dark:bg-gray-700 rounded-md"></div>
            </div>
          </div>

          <div className="space-y-2">
            <div className="w-full h-4 bg-gray-200 dark:bg-gray-700 rounded-md"></div>
            <div className="w-full h-4 bg-gray-200 dark:bg-gray-700 rounded-md"></div>
            <div className="w-4/5 h-4 bg-gray-200 dark:bg-gray-700 rounded-md"></div>
          </div>
        </div>

        {/* Sidebar Widget */}
        <div className="lg:col-span-1">
          <div className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-800 shadow-xl rounded-3xl p-6 h-[400px]"></div>
        </div>

      </div>

    </div>
  );
}

export function GridSkeleton({ count = 8 }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
      {Array.from({ length: count }).map((_, i) => (
        <PropertyCardSkeleton key={i} />
      ))}
    </div>
  );
}
