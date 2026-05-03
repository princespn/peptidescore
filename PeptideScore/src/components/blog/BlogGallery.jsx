// components/blog/BlogGallery.tsx
import Image from 'next/image';

export default function BlogGallery({ gallery }) {
    if (!gallery || gallery.length === 0) return null;

    return (
        <section className="my-12">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {gallery.map((item, index) => (
                    <div key={index} className="group relative rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
                        <div className="relative aspect-square">
                            <Image
                                src={item.image.url}
                                alt={item.caption || `Gallery image ${index + 1}`}
                                fill
                                className="object-cover group-hover:scale-105 transition-transform duration-300"
                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            />
                        </div>
                        {item.caption && (
                            <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-60 text-white p-3">
                                <p className="text-sm text-center">{item.caption}</p>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </section>
    );
}