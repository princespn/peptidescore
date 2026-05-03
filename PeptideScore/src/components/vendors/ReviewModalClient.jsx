'use client'
import React from 'react'
import { useReviewModal } from '@/contexts/ReviewModalContext'
import { Pencil } from 'lucide-react'

export default function ReviewModalClient({ vendorId }) {
    const { openReviewModal } = useReviewModal();
    return (
        <button
            className={'flex items-center justify-center gap-1 bg-blue-500 border-2 rounded-full border-blue-500 p-2 text-white w-[180px] h-[45px] cursor-pointer text-[14px]'}
            onClick={() => openReviewModal(vendorId)}
        >
            Write a review
            <Pencil className='w-4 h-4' />
        </button>
    )
}
