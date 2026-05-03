"use client"
import { Star, X } from 'lucide-react';
import Button from '@/components/Button';
import { useUser } from '@clerk/nextjs';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { reviewSchema } from '../validations/review.scheme';
import { blogCommentSchema } from '../validations/blogComment.scheme';
import apiService from '@/lib/api';
import { toast } from 'sonner';


export default function ReviewModal({
    targetId,
    type,
    onClose
}) {
    const { user, isSignedIn, isLoaded } = useUser();
    const [hover, setHover] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const schema = type === 'vendor' ? reviewSchema : blogCommentSchema;

    const {
        register,
        handleSubmit,
        watch,
        setValue,
        formState: { errors },
        reset,
    } = useForm({
        resolver: zodResolver(schema),
        defaultValues: {
            rating: type === 'vendor' ? 5 : undefined,
            comment: '',
        },
    });

    const rating = watch('rating');

    const onSubmit = async (data) => {
        if (!isSignedIn) {
            toast.error('You must be signed in to leave a ' + (type === 'vendor' ? 'review' : 'comment'));
            return;
        }

        setIsSubmitting(true);

        try {
            const payload = {
                comment: data.comment,
                user: user.primaryEmailAddress?.emailAddress || user.username || '',
                ...(type === 'vendor' && {
                    rating: data.rating,
                    vendor: targetId
                }),
                ...(type === 'blog' && {
                    blog: targetId
                }),
            };

            let response;

            if (type === 'vendor') {
                response = await apiService.createReview(payload);
            } else {
                response = await apiService.createCommentBlog(payload);
            }

            if (response.error) {
                console.error('Error submitting:', response.error);
                toast.error(`Failed to submit ${type === 'vendor' ? 'review' : 'comment'}. Please try again later`);
            } else {
                toast.success(`${type === 'vendor' ? 'Review' : 'Comment'} submitted successfully!`);
                reset();
                onClose();
            }
        } catch (error) {
            console.error('Error submitting:', error);
            toast.error(`Failed to submit ${type === 'vendor' ? 'review' : 'comment'}. Please try again later`);
        } finally {
            setIsSubmitting(false);
        }
    };

    const title = type === 'vendor' ? 'Write a Review' : 'Write a Comment';
    const experienceLabel = type === 'vendor' ? 'Your experience' : 'Your comment';
    const placeholder = type === 'vendor'
        ? 'Tell us about your experience…'
        : 'Share your thoughts about this blog post…';

    return (
        <div className="fixed inset-0 bg-black/50 bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-md w-full p-6">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-xl font-semibold">{title}</h3>
                    <button
                        onClick={onClose}
                        className="text-gray-500 hover:text-gray-700"
                        disabled={isSubmitting}
                    >
                        <X size={24} />
                    </button>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    {type === 'vendor' && (
                        <div>
                            <label className="block text-sm font-semibold text-gray-800 mb-2">
                                Your rating
                            </label>
                            <div className="flex space-x-1">
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <Star
                                        key={star}
                                        onClick={() => setValue('rating', star)}
                                        onMouseEnter={() => setHover(star)}
                                        onMouseLeave={() => setHover(null)}
                                        className={`h-8 w-8 cursor-pointer transition-colors ${(hover ?? rating) >= star
                                            ? 'text-yellow-500 fill-yellow-500'
                                            : 'text-gray-300'
                                            }`}
                                    />
                                ))}
                            </div>
                            {errors.rating && (
                                <p className="text-sm text-red-600 mt-1">
                                    {errors.rating.message}
                                </p>
                            )}
                        </div>
                    )}

                    <div>
                        <label className="block text-sm font-semibold text-gray-800 mb-2">
                            {experienceLabel}
                        </label>
                        <textarea
                            {...register('comment')}
                            rows={4}
                            placeholder={placeholder}
                            className="w-full rounded-md border border-gray-300 p-3 text-sm resize-none"
                            disabled={!isLoaded || isSubmitting}
                        />
                        {errors.comment && (
                            <p className="text-sm text-red-600 mt-1">
                                {errors.comment.message}
                            </p>
                        )}
                        <div className="text-xs text-gray-500 mt-1">
                            Max {type === 'vendor' ? '2000' : '1000'} characters
                        </div>
                    </div>

                    <div className="flex justify-end space-x-3">
                        <button
                            type="button"
                            className="px-4 py-2 text-sm font-medium text-black bg-gray-50 rounded-md hover:bg-gray-100 transition-colors border border-gray-200"
                            onClick={onClose}
                            disabled={!isLoaded || isSubmitting}
                        >
                            Cancel
                        </button>
                        <Button
                            type="submit"
                            text={isSubmitting
                                ? (type === 'vendor' ? "Submitting..." : "Posting...")
                                : (type === 'vendor' ? "Submit Review" : "Post Comment")
                            }
                            disabled={!isLoaded || isSubmitting}
                        />
                    </div>
                </form>
            </div>
        </div>
    );
}
