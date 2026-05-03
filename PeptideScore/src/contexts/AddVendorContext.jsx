'use client';
import { createContext, useContext, useState } from 'react';
import AddVendorModal from '@/components/modals/AddVendorModal';

const AddVendorContext = createContext();

export function AddVendorProvider({ children }) {
    const [isOpen, setIsOpen] = useState(false);


    const openVendorModal = () => {
        setIsOpen(true);
    };

    const closeAddVendorModal = () => {
        setIsOpen(false);

    };

    return (
        <AddVendorContext.Provider value={{ openVendorModal, closeAddVendorModal }}>
            {children}
            {isOpen && <AddVendorModal  onClose={closeAddVendorModal} />}
        </AddVendorContext.Provider>
    );
}

export const useAddVendorModal = () => useContext(AddVendorContext);
