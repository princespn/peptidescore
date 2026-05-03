'use client'
import React from 'react'
import { useAddVendorModal } from '@/contexts/AddVendorContext'

export default function AddVendorButton() {
    const { openVendorModal } = useAddVendorModal();
    return (
        <button
            className='flex items-center justify-center gap-1 bg-white border-2 rounded-full border-blue-500 p-2 text-blue-500 w-[180px] h-[45px] cursor-pointer text-[14px] hover:bg-blue-50 transition-all'
            onClick={() => openVendorModal()}
        >
            <span>Add new vendor</span>
        </button>
    )
}


