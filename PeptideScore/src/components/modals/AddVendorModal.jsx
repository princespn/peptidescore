import React, { useState } from 'react';
import { toast } from 'sonner';
import { urlSchema } from '@/components/validations/url.scheme'
import { X, Loader2 } from 'lucide-react';
import apiService from '@/lib/api';
import { slugify } from '@/lib/slugify';

export default function AddVendorModal({ onClose }) {
    const [url, setUrl] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleAddVendor = async () => {
        setError("");
        const validation = urlSchema.safeParse(url);

        if (!validation.success) {
            setError("Please enter a valid domain or subdomain");
            return;
        }

        setLoading(true);
        try {
            const response = await apiService.addVendor(url);
            if (response.success) {
                onClose();
                toast.success(response.message);
                window.location.href = `/vendors/${slugify(response.data?.name)}`;
            }

        } catch (err) {
            console.error(err);
            const message = err?.message || "Failed to add vendor. Try again.";
            toast.error(message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-50">
            <div className="bg-white rounded-xl shadow-lg w-[450px]">
                {/* Header */}
                <div className="flex justify-between items-center p-4 border-b">
                    <h2 className="text-lg font-semibold">Add vendor</h2>
                    <button
                        onClick={onClose}
                        className="flex items-center justify-center text-blue-500 hover:text-blue-700 border border-blue-500 rounded-full w-[35px] h-[35px] cursor-pointer"
                    >
                        <X className="w-4 h-4" />
                    </button>
                </div>

                {/* Body */}
                <div className="p-6">
                    <h5 className="text-base font-medium mb-2">Can't find a vendor?</h5>
                    <p className="text-sm text-gray-600 mb-4 text-[14px]">
                        It might not be listed yet. Add it and be the first to write a review.
                    </p>
                    <input
                        type="text"
                        placeholder="domain.com"
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                        className={`w-full border border-gray-500 rounded-full px-4 py-2 focus:outline-none focus:ring-2 ${error ? "border-red-500 focus:ring-red-500" : "focus:ring-blue-500"}`}
                    />
                    {error && <p className="text-red-500 text-[13px] mt-2">{error}</p>}
                </div>

                {/* Footer */}
                <div className="p-4 border-t flex justify-end">
                    <button
                        onClick={handleAddVendor}
                        disabled={loading}
                        className={`bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-full font-medium flex items-center justify-center ${loading ? "opacity-70 cursor-not-allowed" : ""
                            }`}
                    >
                        {loading ? <Loader2 className="animate-spin w-6 h-6 text-white" /> : "Add vendor"}
                    </button>
                </div>
            </div>
        </div>
    );
}
