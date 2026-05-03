import BlogPostPreview from "@/components/preview/BlogPostPreview";
import apiService from "@/lib/apiService";

export default async function BlogPostPage({ params }) {
    const { slug } = params;

    const [blogResponse, relatedResponse] = await Promise.allSettled([
        apiService.getBlogBySlug(slug),
        apiService.getRelatedPosts(slug, 3),
    ]);

    const blogPost = blogResponse.status === "fulfilled" ? blogResponse.value?.data : null;
    const relatedPosts = relatedResponse.status === "fulfilled" ? relatedResponse.value?.data : [];

    if (!blogPost) notFound();

    return (
        <BlogPostPreview
            initialData={blogPost}
            relatedPosts={relatedPosts}
        />
    );
}
