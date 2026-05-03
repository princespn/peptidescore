// components/blog/BlogTags.tsx
export default function BlogTags({ tags }) {
  if (!tags || tags.length === 0) return null;

  return (
    <section className="my-8">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Tags</h3>
      <div className="flex flex-wrap gap-2">
        {tags.map((tag, index) => (
          <span
            key={index}
            className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm font-medium hover:bg-gray-200 transition-colors cursor-pointer"
          >
            #{tag.tag}
          </span>
        ))}
      </div>
    </section>
  );
}