// contexts/ReviewModalContext.tsx
'use client';
import { createContext, useContext, useState } from 'react';
import ReviewModal from '@/components/modals/ReviewModal';


const ReviewModalContext = createContext(undefined);

export function ReviewModalProvider({ children }) {
    const [isOpen, setIsOpen] = useState(false);
    const [targetId, setTargetId] = useState(null);
    const [type, setType] = useState('vendor');

    const openReviewModal = (id, modalType = 'vendor') => {
        setTargetId(id);
        setType(modalType);
        setIsOpen(true);
    };

    const closeReviewModal = () => {
        setIsOpen(false);
        setTargetId(null);
        setType('vendor');
    };

    return (
        <ReviewModalContext.Provider value={{ openReviewModal, closeReviewModal }}>
            {children}
            {isOpen && targetId && (
                <ReviewModal
                    targetId={targetId}
                    type={type}
                    onClose={closeReviewModal}
                />
            )}
        </ReviewModalContext.Provider>
    );
}

export const useReviewModal = () => {
    const context = useContext(ReviewModalContext);
    if (context === undefined) {
        throw new Error('useReviewModal must be used within a ReviewModalProvider');
    }
    return context;
};