"use client";

import FooterTop from "@/components/ui/FooterTop";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactSchema } from "@/components/validations/contact.schema";
import ContactComponent from "@/components/layout/ContactComponent";
import apiService from "@/lib/api";
import { toast } from "sonner";
import { scrollToTopSmooth } from "@/lib/utils"
import { useEffect } from "react";
export default function ContactPage() {
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        reset,
    } = useForm({
        resolver: zodResolver(contactSchema),
        defaultValues: {
            name: "",
            email: "",
            about: "",
            message: ""
        }
    });

        useEffect(() => {
        scrollToTopSmooth()
    })

    const onSubmit = async (data) => {
        try {
            const response = await apiService.sendContactData(data);
            if (response.successful) {
                toast.success("We've received your form. We'll contact you as soon as possible.");
            } else {
                toast.error("An error occurred");
                console.error("An error occurred");
            }

            reset();
        } catch (err) {
            toast.error("Something went wrong");
            console.error(err);
        }
    };


    return (
        <>
            <ContactComponent
                handleSubmit={handleSubmit}
                onSubmit={onSubmit}
                register={register}
                errors={errors}
                isLoading={isSubmitting}
            />
            <FooterTop />
        </>
    );
}