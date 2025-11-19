export const ProjectCardSkeleton = () => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden animate-pulse">
      <div className="w-full h-48 bg-gray-200" />
      <div className="p-6 space-y-4">
        <div className="h-6 bg-gray-200 rounded w-3/4" />
        <div className="space-y-2">
          <div className="h-4 bg-gray-200 rounded" />
          <div className="h-4 bg-gray-200 rounded w-5/6" />
        </div>
        <div className="flex flex-wrap gap-2">
          <span className="h-6 w-16 bg-gray-200 rounded-full" />
          <span className="h-6 w-20 bg-gray-200 rounded-full" />
          <span className="h-6 w-12 bg-gray-200 rounded-full" />
        </div>
        <div className="flex gap-4">
          <span className="h-4 bg-gray-200 rounded w-16" />
          <span className="h-4 bg-gray-200 rounded w-16" />
        </div>
      </div>
    </div>
  );
};

export const BlogPostCardSkeleton = () => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden animate-pulse">
      <div className="w-full h-48 bg-gray-200" />
      <div className="p-6 space-y-4">
        <div className="h-6 bg-gray-200 rounded w-4/5" />
        <div className="space-y-2">
          <div className="h-4 bg-gray-200 rounded" />
          <div className="h-4 bg-gray-200 rounded w-5/6" />
          <div className="h-4 bg-gray-200 rounded w-2/3" />
        </div>
        <div className="flex items-center justify-between text-sm text-gray-500">
          <span className="h-4 bg-gray-200 rounded w-20" />
          <span className="h-4 bg-gray-200 rounded w-24" />
        </div>
      </div>
    </div>
  );
};




