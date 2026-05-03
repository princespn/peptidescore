// components/blog/BlogMetadata.tsx
import { handleFormatDate } from '@/lib/formatDate';
export default function BlogMetadata({ author, publishedAt, readTime }) {
    return (
        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-6">
            <div className="flex items-center gap-2">
                <p className="font-medium">By <span className='px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium'>{author}</span></p>
            </div>

            <div className="w-px h-4 bg-gray-300" />

            <time dateTime={publishedAt} className="text-gray-500">
                {handleFormatDate(publishedAt)}
            </time>

            {readTime && (
                <>
                    <div className="w-px h-4 bg-gray-300" />
                    <span className="text-gray-500">{readTime}</span>
                </>
            )}
        </div>
    );
}