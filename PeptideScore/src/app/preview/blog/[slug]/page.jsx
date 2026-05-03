// src/preview/blog/[slug]/page.jsx
import BlogPostPreview from "@/components/preview/blog/BlogPostPreview";
import { RefreshRouteOnSave } from "@/lib/payloadcms";
import apiService from "@/lib/api";

export default async function BlogPostPreviewPage({ params }) {
  const { slug } = await params;

  const blogsResponse = await apiService.getBlogBySlug(slug, { draft: true });
  const initialData = blogsResponse?.data || null;

  return (
    <>
      <RefreshRouteOnSave initialData={initialData} collection="blog-posts" />
      <BlogPostPreview initialData={initialData} />
    </>
  );
}
