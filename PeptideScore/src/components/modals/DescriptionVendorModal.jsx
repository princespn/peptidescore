import React from 'react'
import { X, Loader2 } from "lucide-react";
export default function DescriptionVendorModal({ setOpen, description, setDescription, handleSave, loading }) {
    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-md w-full p-6">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-xl font-semibold">Edit Vendor Description</h3>
                    <button
                        onClick={() => setOpen(false)}
                        className="flex items-center justify-center text-blue-500 hover:text-blue-700 border border-blue-500 rounded-full w-[35px] h-[35px] cursor-pointer"
                    >
                        <X className="w-4 h-4" />
                    </button>
                </div>

                <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Write a short bio about your business..."
                    className="w-full rounded-md border border-gray-300 p-3 text-sm min-h-[150px] mb-4"
                />

                <div className="flex justify-end space-x-3">
                    <button
                        onClick={() => setOpen(false)}
                        className="px-4 py-2 text-sm font-medium  text-black bg-gray-50 rounded-md hover:bg-gray-100 transition-colors border border-gray-200"
                    >
                        Cancel
                    </button>

                    <button
                        onClick={handleSave}
                        disabled={loading}
                        className={`bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-md font-medium flex items-center justify-center ${loading ? "opacity-70 cursor-not-allowed" : ""
                            }`}
                    >
                        {loading ? <Loader2 className="animate-spin w-6 h-6 text-white" /> : "Save"}
                    </button>
                </div>
            </div>
        </div>
    )
}
