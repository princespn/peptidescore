"use client";
import React, { useState } from "react";
import { useUser } from "@clerk/nextjs";
import { toast } from "sonner";
import { containsBadWords } from "@/lib/badWords"
import DescriptionVendorModal from "@/components/modals/DescriptionVendorModal"
import Note from "@/components/note/Note"
import apiService from "@/lib/api";


export default function EditProfileDescription({ vendorId, currentDescription }) {
    const { isSignedIn } = useUser();

    const [open, setOpen] = useState(false);
    const [description, setDescription] = useState(currentDescription || "");
    const [loading, setLoading] = useState(false);

    const validateDescription = (text) => {
        if (!text || text.trim().length < 10) {
            return "Description must be at least 10 characters long.";
        }
        const foundBadWord = containsBadWords(text);
        if (foundBadWord) {
            return `Contains inappropriate language: "${foundBadWord}"`;
        }
        return null;
    };

    const handleOpenModal = () => {
        if (!isSignedIn) {
            toast.error("You must be logged in to edit the description.");
            return;
        }
        setOpen(true);
    };

    const handleSave = async () => {
        const payload = {
            vendorId,
            description
        }
        const validationError = validateDescription(description);
        if (validationError) {
            toast.warning(`${validationError}`);
            return;
        }

        setLoading(true);
        try {
            const res = await apiService.updateDescription(payload);
            if (!res.success) throw new Error("Failed to update description");
            toast.success("Description updated successfully!");
            setOpen(false);
        } catch (err) {
            console.error(err);
            toast.error(err.message || "Something went wrong.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <div className="text-blue-500 flex items-center gap-1 relative">
                <button className='cursor-pointer' onClick={handleOpenModal} disabled={true}>Change description profile</button>
                <Note />
            </div>

            {open && (
                <DescriptionVendorModal
                    setOpen={setOpen}
                    setDescription={setDescription}
                    handleSave={handleSave}
                    description={description}
                    loading={loading}
                />
            )}
        </>
    );
}