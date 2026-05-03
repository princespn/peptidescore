// components/blog/BlogPostViews.tsx
"use client";

import { useEffect, useState } from "react";
import apiService from "@/lib/api";

export default function BlogPostViews({ slug }) {
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
    }, []);

    useEffect(() => {
        if (!isClient) return;

        const incrementViews = async () => {
            try {
                const viewedKey = `viewed-${slug}`;

                if (!localStorage.getItem(viewedKey)) {
                    await apiService.incrementBlogViews(slug);
                    localStorage.setItem(viewedKey, "true");
                }
            } catch (error) {
                console.error("Error Incrementing views:", error);
            }
        };

        incrementViews();
    }, [slug, isClient]);

    return null;
}