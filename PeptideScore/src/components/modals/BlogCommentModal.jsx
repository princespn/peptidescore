// components/modals/BlogCommentModal.tsx
"use client"
import { X } from 'lucide-react';
import Button from '@/components/Button';
import { useUser } from '@clerk/nextjs';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { blogCommentSchema } from '../validations/blogComment.scheme';
import apiService from '@/lib/api';
import { toast } from 'sonner';


export default function BlogCommentModal({ blogId, onClose }) {
    const { user, isSignedIn, isLoaded } = useUser();
    const [isSubmitting, setIsSubmitting] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm({
        resolver: zodResolver(blogCommentSchema),
        defaultValues: {
            comment: '',
        },
    });

    const onSubmit = async (data) => {
        if (!isSignedIn) {
            toast.error('You must be signed in to leave a comment');
            return;
        }

        setIsSubmitting(true);

        try {
            const payload = {
                user: user.primaryEmailAddress?.emailAddress || user.username || '',
                comment: data.comment,
                blog: blogId,
            };

            const response = await apiService.createCommentBlog(payload);

            if (response.error) {
                console.error('Error submitting comment:', response.error);
                toast.error('Failed to submit comment. Please try again later');
            } else {
                toast.success('Comment submitted successfully!');
                reset();
                onClose();
                // Opcional: recargar la página o actualizar los comentarios
                window.location.reload();
            }
        } catch (error) {
            console.error('Error submitting comment:', error);
            toast.error('Failed to submit comment. Please try again later');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-black/50 bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-md w-full p-6">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-xl font-semibold">Write a Comment</h3>
                    <button
                        onClick={onClose}
                        className="text-gray-500 hover:text-gray-700"
                        disabled={isSubmitting}
                    >
                        <X size={24} />
                    </button>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div>
                        <label className="block text-sm font-semibold text-gray-800 mb-2">
                            Your comment
                        </label>
                        <textarea
                            {...register('comment')}
                            rows={4}
                            placeholder="Share your thoughts about this blog post..."
                            className="w-full rounded-md border border-gray-300 p-3 text-sm resize-none"
                            disabled={!isLoaded || isSubmitting}
                        />
                        {errors.comment && (
                            <p className="text-sm text-red-600 mt-1">
                                {errors.comment.message}
                            </p>
                        )}
                        <div className="text-xs text-gray-500 mt-1">
                            Max 1000 characters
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
                            text={isSubmitting ? "Posting..." : "Post Comment"}
                            disabled={!isLoaded || isSubmitting}
                        />
                    </div>
                </form>
            </div>
        </div>
    );
}