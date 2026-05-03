// components/blog/BlogEngagement.tsx
import { Eye, Heart, Star } from "lucide-react";
export default function BlogEngagement({ views, likes, featured }) {
    const formatNumber = (num) => {
        if (num >= 1000) {
            return `${(num / 1000).toFixed(1)}k`;
        }
        return num.toString();
    };

    return (
        <div className="flex items-center gap-6 text-sm text-gray-600 my-8 py-4 border-t border-b border-gray-200">
            <div className="flex items-center gap-2">
                <span className="text-gray-500 hover:text-blue-500 cursor-pointer"><Eye className="w-4 h-4" /></span>
                <span>{formatNumber(views)} views</span>
            </div>

            <div className="flex items-center gap-2">
                <span className="text-gray-500 hover:text-red-500 cursor-pointer"><Heart className="w-4 h-4" /></span>
                <span>{formatNumber(likes)} likes</span>
            </div>

            {featured && (
                <div className="flex items-center gap-2">
                    <span className="flex items-center justify-center w-[120px] px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs font-medium gap-3">
                        <Star className="w-4 h-4 text-amber-400" /> Featured
                    </span>
                </div>
            )}
        </div>
    );
}