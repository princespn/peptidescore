import React from "react"
import Image from "next/image"
import Link from "next/link"

export default function Cards({ post }) {
    return (
        <article
            key={post.slug}
            className="bg-white rounded-xl shadow-md overflow-hidden flex flex-col hover:shadow-lg transition-all duration-300"
        >
            <Link href={`/peptide-score-blog/${post.slug}`} className="relative h-48 w-full">
                {post.heroImage?.url && (
                    <Image
                        src={post.heroImage.url ?? null}
                        alt={post.title}
                        width={100}
                        height={100}
                        className="object-contain hover:scale-105 transition-transform duration-300 w-full h-full"
                    />
                )}

            </Link>

            <div className="flex flex-col justify-between flex-1 p-5">
                <div>
                    <div className="flex items-center gap-3 text-xs text-gray-500 mb-2">
                        <span>{post.author?.name || post.author}</span>
                        <span>•</span>
                        <span>{new Date(post.publishedAt).toLocaleDateString()}</span>
                        <span>•</span>
                        <span>{post.readTime}</span>
                    </div>

                    <h3 className="text-lg font-semibold text-gray-800 mb-3 line-clamp-2">
                        <Link href={`/peptide-score-blog/${post.slug}`} className="hover:text-sky-600">
                            {post.title}
                        </Link>
                    </h3>

                    <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                        {post.excerpt}
                    </p>
                </div>

                <Link
                    href={`/peptide-score-blog/${post.slug}`}
                    className="text-sky-500 font-medium hover:text-sky-600 text-sm"
                >
                    Read more →
                </Link>
            </div>
        </article>
    )
}
