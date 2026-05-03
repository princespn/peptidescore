"use client";
import { useLivePreview } from "@payloadcms/live-preview-react";
import Image from "next/image";
import Link from "next/link";
import RichTextRenderer from "@/components/richText/RichTextRenderer";
import BlogComments from "@/components/blog/BlogComments";
import BlogMetadata from "@/components/blog/BlogMetadata";
import BlogGallery from "@/components/blog/BlogGallery";
import BlogTags from "@/components/blog/BlogTags";
import BlogEngagement from "@/components/blog/BlogEngagement";
import TableOfContents from "@/components/blog/TableOfContents";
import { ChevronLeft } from "lucide-react";

export default function BlogPostPreview({ initialData, relatedPosts }) {
  const { data: blogPost } = useLivePreview({
    initialData,
    serverURL: process.env.NEXT_PUBLIC_PAYLOAD_URL,
    depth: 2,
    collection: "blog-posts",
  });

  if (!blogPost) return <p>Loading...</p>;

  return (
    <article className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gray-50 py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <BlogMetadata
                author={blogPost.author}
                publishedAt={blogPost.publishedAt}
                readTime={blogPost.readTime}
              />

              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                {blogPost.title}
              </h1>

              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                {blogPost.excerpt}
              </p>
            </div>

            {/* Hero Image */}
            {blogPost.heroImage && (
              <div className="relative w-full h-80 lg:h-96 rounded-2xl overflow-hidden">
                <Image
                  src={blogPost.heroImage.url}
                  alt={blogPost.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 400px"
                  className="object-cover"
                  priority
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Main Content with Sidebar */}
      <section className="py-12">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 w-lg:grid-cols-3 gap-8 items-start">
            {/* Table of Contents Sidebar */}
            <aside className="lg:col-span-1">
              <div className="sticky top-24">
                <TableOfContents content={blogPost.content} />
              </div>
            </aside>

            {/* Main Article Content */}
            <div className="lg:col-span-2">
              <div className="prose prose-lg max-w-none">
                <RichTextRenderer data={blogPost.content} />
              </div>

              {/* Gallery */}
              <BlogGallery gallery={blogPost.gallery} />

              {/* Tags */}
              <BlogTags tags={blogPost.tags} />

              {/* Engagement Stats */}
              <BlogEngagement
                views={blogPost.views}
                likes={blogPost.likes}
                featured={blogPost.featured}
              />
            </div>

           
          </div>
          {/* Comments Section */}
          <BlogComments
            title={"Section comment"}
            targetId={blogPost.id}
            type={"blog"}
            comments={blogPost.comments}
          />
        </div>
      </section>

      {/* Back to Blog Link */}
      <section className="bg-gray-50 py-12">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <Link
            href="/peptide-score-blog"
            className="inline-flex items-center text-sky-600 hover:text-sky-700 font-semibold transition-colors group"
          >
            <ChevronLeft />
            Back to Blog
          </Link>
        </div>
      </section>
    </article>
  );
}
