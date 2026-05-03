"use client"
import { useEffect, useState } from "react";
import apiService from "@/lib/api";
import Cards from "../ui/Cards";

export default function BlogList() {

    const [blogPosts, setBlogPosts] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(true)

    const fetchBlogs = async () => {
        try {
            setLoading(true);
            setError(null);
            const blogsResponse = await apiService.getHomeBlogs()
            if (!blogsResponse.success || !blogsResponse.data) {
                console.error("Invalid products response:", blogsResponse);
                setError("Failed to load products data");
                return;
            }
            setBlogPosts(blogsResponse.data)
        } catch (error) {
            console.error("Error in fetchBlogs:", error);
            setError("Failed to load data. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBlogs();
    }, [])


    return (
        <section className="w-full bg-white pb-12 md:pb-28 mx-auto">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
                <div className="text-center mb-8 md:mb-14">
                    <h2 className="text-3xl md:text-4xl font-inter font-semibold lg:text-[45px] leading-none tracking-normal text-center md:mb-7 mb-5">
                        Our Blog
                    </h2>
                    <p className="text-sm md:text-xl font-normal font-inter leading-relaxed text-[#2C2E3E] max-w-4xl mx-auto">
                        Discover the latest insights and updates about peptide testing and safety.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 w-full">
                    {loading ? (
                        <div className="w-full text-center py-8">
                            <p className="text-gray-600">Loading product ratings...</p>
                        </div>
                    ) : error ? (
                        <div className="w-full text-center py-8">
                            <p className="text-gray-600">{error}</p>
                        </div>
                    ) : (
                        <>
                            {
                                blogPosts.map((post, index) => (
                                    <Cards key={index} post={post} />
                                ))
                            }
                        </>
                    )}
                </div>
            </div>
        </section>
    );
}