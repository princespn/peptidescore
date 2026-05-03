export const VendorSkeleton = () => {
  return (
    <div className="flex items-center gap-6 py-3 animate-pulse">
      <div className="w-8 h-8 bg-gray-200 rounded-full" />
      <div className="flex-1 h-4 bg-gray-200 rounded" />
      <div className="flex gap-2">
        <div className="w-6 h-6 bg-gray-200 rounded-full" />
        <div className="w-10 h-6 bg-gray-200 rounded-full" />
      </div>
      <div className="w-6 h-4 bg-gray-200 rounded" />
      <div className="w-6 h-4 bg-gray-200 rounded" />
      <div className="w-10 h-6 bg-gray-200 rounded-full" />
      <div className="w-10 h-6 bg-gray-200 rounded-full" />
      <div className="w-10 h-6 bg-gray-200 rounded-full" />
      <div className="w-20 h-4 bg-gray-200 rounded" />
      <div className="w-20 h-4 bg-gray-200 rounded" />
    </div>
  );
};
