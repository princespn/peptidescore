// components/blog/RelatedPosts.tsx
import Image from 'next/image';
import Link from 'next/link';
import { handleFormatDate } from '@/lib/formatDate';

export default function RelatedPosts({ posts, currentSlug }) {
    const filteredPosts = posts.filter(post => post.slug !== currentSlug);

    if (filteredPosts.length === 0) return null;

    return (
        <aside className="rounded-sm px-6 py-3">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Related Posts</h3>
            <div className="space-y-6">
                {filteredPosts.slice(0, 3).map((post) => (
                    <article key={post.id} className="group my-3 bg-gray-50 p-3 rounded-lg">
                        <Link href={`/peptide-score-blog/${post.slug}`} className="block">
                            {post.heroImage && (
                                <div className="relative aspect-video rounded-lg overflow-hidden mb-3">
                                    <Image
                                        src={post.heroImage.url}
                                        alt={post.heroImage.alt || post.title}
                                        fill
                                        className="object-contain group-hover:scale-105 transition-transform duration-300"
                                        sizes="(max-width: 768px) 100vw, 400px"
                                    />
                                </div>
                            )}
                            <h4 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-2 mb-2">
                                {post.title}
                            </h4>
                            <p className="text-sm text-gray-600 line-clamp-2 mb-2">
                                {post.excerpt}
                            </p>
                            <div className="flex items-center gap-2 text-xs text-gray-500">
                                <time dateTime={post.publishedAt}>
                                    {handleFormatDate(post.publishedAt)}
                                </time>
                                {post.readTime && (
                                    <>
                                        <span>•</span>
                                        <span>{post.readTime}</span>
                                    </>
                                )}
                            </div>
                        </Link>
                    </article>
                ))}
            </div>
        </aside>
    );
}