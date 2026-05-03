// components/blog/BlogComments.tsx
'use client';
import ReviewSection from "../reviews/ReviewFormVendors";
export default function BlogComments({ title, targetId, type, comments }) {


    return (
        <ReviewSection title={title} targetId={targetId} type={type} comments={comments} />
    );
}