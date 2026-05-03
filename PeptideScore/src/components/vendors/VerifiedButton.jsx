import React from 'react'
import { BadgeCheck } from 'lucide-react';
export default function VerifiedButton() {
    return (
        <span className="inline-flex items-center bg-blue-800 text-white rounded-full px-3 py-1 ml-2 text-[14px]">
            <BadgeCheck className="mr-2" size={24} />
            Verified
        </span>
    )
}
