// components/ReviewModalClient.tsx
'use client'
import React from 'react'
import { useReviewModal } from '@/contexts/ReviewModalContext'
import { Pencil } from 'lucide-react'

export default function ReviewModalClient({
    targetId,
    type,
    className = 'flex items-center justify-center gap-2 bg-blue-500 border-2 rounded-full border-blue-500 p-2 text-white w-[180px] h-[45px] cursor-pointer text-[14px]',
    text = 'Write a review'
}) {
    const { openReviewModal } = useReviewModal();

    return (
        <button
            className={className}
            onClick={() => openReviewModal(targetId, type)}
        >
            {type === 'blog' ? 'Leave a comment' : text}
            <Pencil className='w-4 h-4' />
        </button>
    );
}