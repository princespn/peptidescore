// components/reviews/ReviewSection.tsx
'use client';
import { useState, useEffect } from 'react';
import { handleFormatDate } from '@/lib/formatDate';
import ReviewModalClient from '@/components/modals/ReviewModalClient';
import apiService from '@/lib/api';
import RenderStars from '@/components/ui/RenderStars';
import { toast } from 'sonner';


export default function ReviewSection({
    title,
    targetId,
    type,
    comments = []
}) {
    const [reviews, setReviews] = useState([]);
    const [loading, setLoading] = useState(true);

    // Fetch reviews from API based on type
    const fetchReviews = async () => {
        try {
            let response;

            if (type === 'vendor') {
                response = await apiService.getAllReviews(targetId);
            } else {
                response = {
                    success: true,
                    data: comments
                }
            }
            if (response.success) {
                setReviews(response.data || []);
            }
        } catch (error) {
            console.error('Error fetching reviews:', error);
            toast.error('Failed to load reviews. Please try again later.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (targetId) {
            fetchReviews();
        }
    }, [targetId, type, reviews.length]);

    return (
        <div className="container max-w-6xl mx-auto py-6 font-inter bg-white px-6 space-y-6 rounded-lg">
            {/* Reviews List */}
            <h3 className='text-2xl font-semibold text-gray-900 underline underline-offset-4'>{title}</h3>
            {loading ? (
                <div className="text-center py-8">Loading reviews...</div>
            ) : reviews.length > 0 ? (
                <div className="space-y-6">
                    {reviews.map((review) => (
                        <div key={review.id} className="border border-slate-200 bg-slate-50 p-6 rounded-2xl">
                            <div className="flex justify-between items-start mb-2">
                                <div>
                                    <h3 className="flex items-start justify-start flex-col font-semibold text-gray-800">
                                        <span className='font-light mr-3'>{handleFormatDate(review?.createdAt)}</span>
                                        <span>{review.user || 'Anonymous'}</span>
                                    </h3>

                                    {type === 'vendor' && review.rating && (
                                        <div className="flex items-center mt-1">
                                            {RenderStars(review.rating)}
                                        </div>
                                    )}
                                </div>
                            </div>
                            <p className="text-gray-700 mt-2 text-[14px] px-3 py-6 block w-full bg-white rounded-3xl ">{review.comment}</p>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="text-sm bold italic text-center py-8 text-gray-500">
                    No {type === 'vendor' ? 'reviews' : 'comments'} yet. Be the first to leave one!
                </div>
            )}

            <div className="flex justify-center md:justify-end items-center w-full">
                {type === 'vendor' ? (
                    <ReviewModalClient targetId={targetId} type={"vendor"} />
                ) : (
                    <ReviewModalClient
                        targetId={targetId}
                        type="blog"
                        text="Leave a comment"
                    />)}
            </div>
        </div>
    );
}