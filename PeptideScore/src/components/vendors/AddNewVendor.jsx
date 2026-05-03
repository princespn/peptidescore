import React from 'react'
import AddVendorButton from '@/components/vendors/AddVendorButton'

export default function AddNewVendor({ className }) {
    return (
        <div className={`${className} || w-full flex items-center justify-center flex-col`}>
            <h4 className='text-[16px] font-semibold text-gray-900'>Can't find a vendor?</h4>
            <p className='py-2 text-gray-70000 font-light text-[15px]'>It might not be listed on PeptideScore yet. Add it and be the first to write a review.</p>
            <AddVendorButton />
        </div>
    )
}
