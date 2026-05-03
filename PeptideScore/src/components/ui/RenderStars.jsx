import React from 'react'
import { Star } from 'lucide-react';
export default function RenderStars(rating) {
    return (

        <div className="flex">
            {[1, 2, 3, 4, 5].map((star) => (
                <Star
                    key={star}
                    className={`h-4 w-4 ${star <= rating ? 'text-yellow-500 fill-yellow-500' : 'text-gray-300'}`}
                />
            ))}
        </div>
    );
};

