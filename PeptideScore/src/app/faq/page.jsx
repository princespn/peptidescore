"use client";

import React, { useState, useEffect, useCallback } from "react";
import { toast } from "sonner";

import Button from "@/components/Button";
import RichTextRenderer from "@/components/richText/RichTextRenderer";
import NavigationBanner from "@/components/layout/NavigationBanner";
import FooterTop from "@/components/ui/FooterTop";
import apiService from "@/lib/api.js";

// Icon components for expand/collapse
const ChevronDown = ({ className = "w-5 h-5" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
    </svg>
);

const ChevronUp = ({ className = "w-5 h-5" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
    </svg>
);

export default function FAQPage() {
    const [faqPage, setFaqPage] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [openIndex, setOpenIndex] = useState(null);
    const [searchTerm, setSearchTerm] = useState("");

    /** =====================
     * FETCH DATA
     * ===================== */
    const fetchFAQPage = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);

            const response = await apiService.getFAQPage();
            if (response?.success) {
                setFaqPage(response.data);
            } else {
                throw new Error("No FAQ page data found.");
            }
        } catch (err) {
            const message = err?.message || "Failed to load FAQ page.";
            setError(message);
            toast.error(message);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchFAQPage();
    }, [fetchFAQPage]);

    /** =====================
     * FAQ INTERACTION
     * ===================== */
    const toggleFAQ = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    const openAllFAQs = () => {
        if (faqPage?.faqList) {
            setOpenIndex(faqPage.faqList.length - 1); // Open last one to show all can be opened
        }
    };

    const closeAllFAQs = () => {
        setOpenIndex(null);
    };

    /** =====================
     * SEARCH FUNCTIONALITY
     * ===================== */
    const filteredFAQs = faqPage?.faqList?.filter(item =>
        item.question?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        JSON.stringify(item.answer)?.toLowerCase().includes(searchTerm.toLowerCase())
    ) || [];

    /** =====================
     * RETRY HANDLER
     * ===================== */
    const handleRetry = () => {
        fetchFAQPage();
    };

    /** =====================
     * LOADING STATE
     * ===================== */
    if (loading) {
        return (
            <div className="min-h-screen bg-white">
                <NavigationBanner />
                <div className="flex items-center justify-center max-w-7xl mx-auto px-4 py-20">
                    <div className="text-center space-y-4">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                        <p className="text-gray-600 text-lg">Loading FAQ information...</p>
                    </div>
                </div>
                <FooterTop />
            </div>
        );
    }

    /** =====================
     * ERROR STATE
     * ===================== */
    if (error) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
                <NavigationBanner />
                <div className="flex flex-col items-center justify-center max-w-7xl mx-auto px-4 py-20">
                    <div className="text-center space-y-3">
                        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto">
                            <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <p className="text-red-600 text-lg font-medium max-w-md">{error}</p>
                    </div>
                    <Button
                        onClick={handleRetry}
                        label="Try Again"
                        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3"
                    />
                </div>
                <FooterTop />
            </div>
        );
    }

    if (!faqPage) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
                <NavigationBanner />
                <div className="flex items-center justify-center min-h-[60vh]">
                    <p className="text-gray-500 text-lg">No FAQ page data available.</p>
                </div>
                <FooterTop />
            </div>
        );
    }

    const {
        titleFaqs,
        subtitle,
        faqList = [],
        ctaSectionFAQ
    } = faqPage;

    /** =====================
     * PAGE RENDER
     * ===================== */
    return (
        <div className="min-h-screen bg-white max-w-7xl mx-auto">
            <NavigationBanner />

            {/* ======= HEADER ======= */}
            <section className="text-center py-16 px-4 bg-[#F7F7F7]">
                <div className="max-w-4xl mx-auto space-y-6">
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-blue-900 to-cyan-700 bg-clip-text text-transparent">
                        {titleFaqs || "Frequently Asked Questions"}
                    </h1>
                    <p className="text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
                        {subtitle || "Find quick answers to the most common questions."}
                    </p>
                </div>
            </section>

            {/* ======= SEARCH & CONTROLS ======= */}
            <section className="py-8 px-4 bg-white border-b">
                <div className="max-w-4xl mx-auto">
                    <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
                        {/* Search Bar */}
                        <div className="flex-1 w-full sm:max-w-md">
                            <div className="relative">
                                <input
                                    type="text"
                                    placeholder="Search questions or answers..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="w-full px-4 py-3 pl-10 border border-gray-300 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                />
                                <svg
                                    className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                            </div>
                        </div>

                        {/* Controls */}
                        {faqList.length > 0 && (
                            <div className="flex gap-2">
                                <button
                                    onClick={openAllFAQs}
                                    className="px-4 py-2 text-sm text-blue-600 hover:text-blue-700 font-medium transition-colors"
                                >
                                    Expand All
                                </button>
                                <button
                                    onClick={closeAllFAQs}
                                    className="px-4 py-2 text-sm text-gray-600 hover:text-gray-700 font-medium transition-colors"
                                >
                                    Collapse All
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </section>

            {/* ======= FAQ LIST ======= */}
            <section className="py-12 px-4">
                <div className="max-w-4xl mx-auto">
                    {searchTerm && (
                        <div className="mb-6 text-center">
                            <p className="text-gray-600">
                                {filteredFAQs.length > 0
                                    ? `Found ${filteredFAQs.length} matching question${filteredFAQs.length === 1 ? '' : 's'}`
                                    : "No matching questions found"
                                }
                            </p>
                        </div>
                    )}

                    <div className="space-y-4">
                        {(searchTerm ? filteredFAQs : faqList).length > 0 ? (
                            (searchTerm ? filteredFAQs : faqList).map((item, index) => (
                                <div
                                    key={item.id || index}
                                    className="border border-gray-200 rounded-2xl shadow-sm hover:shadow-md transition-all duration-200 bg-white overflow-hidden"
                                >
                                    <button
                                        className="flex justify-between items-center w-full text-left p-6 hover:bg-gray-50 transition-colors"
                                        onClick={() => toggleFAQ(index)}
                                    >
                                        <h3 className="text-lg md:text-xl font-semibold text-gray-800 pr-4">
                                            {item.question}
                                        </h3>
                                        <div className="flex-shrink-0">
                                            {openIndex === index ? (
                                                <ChevronUp className="text-blue-600" />
                                            ) : (
                                                <ChevronDown className="text-gray-500" />
                                            )}
                                        </div>
                                    </button>

                                    {openIndex === index && (
                                        <div className="px-6 pb-6 border-t border-gray-100 pt-4">
                                            <div className="text-gray-600 leading-relaxed prose prose-lg max-w-none">
                                                {item.answer ? (
                                                    <RichTextRenderer data={item.answer} />
                                                ) : (
                                                    <p className="text-gray-500 italic">No answer provided yet.</p>
                                                )}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            ))
                        ) : (
                            <div className="text-center py-12">
                                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>
                                <p className="text-gray-500 text-lg">
                                    {searchTerm ? "No questions match your search." : "No FAQ items available yet."}
                                </p>
                                {searchTerm && (
                                    <button
                                        onClick={() => setSearchTerm("")}
                                        className="mt-2 text-blue-600 hover:text-blue-700 font-medium"
                                    >
                                        Clear search
                                    </button>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </section>

            {/* ======= CTA SECTION ======= */}

            {ctaSectionFAQ && (
                <section className="relative py-20 bg-[#f7f7f7]">
                    <div className="max-w-6xl mx-auto px-4">
                        <div className="relative bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 rounded-3xl shadow-2xl overflow-hidden">
                            {/* Background Pattern */}
                            <div className="absolute inset-0 opacity-10">
                                <div className="absolute inset-0" style={{
                                    backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
                                    backgroundSize: '40px 40px'
                                }}></div>
                            </div>

                            <div className="relative py-16 px-8 text-center">
                                <div className="max-w-3xl mx-auto space-y-8">
                                    <h2 className="text-3xl md:text-4xl font-bold text-white">
                                        {ctaSectionFAQ.ctaText || "Still have questions?"}
                                    </h2>

                                    {ctaSectionFAQ.ctaDescription && (
                                        <p className="text-xl text-blue-100 leading-relaxed max-w-2xl mx-auto">
                                            {ctaSectionFAQ.ctaDescription}
                                        </p>
                                    )}
                                    {ctaSectionFAQ.ctaButtonUrl && (
                                        <a
                                            href={ctaSectionFAQ.ctaButtonUrl}
                                            className="inline-block bg-white text-blue-600 font-bold px-8 py-4 rounded-2xl shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200"
                                        >
                                            {ctaSectionFAQ.ctaButtonLabel || "Contact Us"}
                                        </a>
                                    )}

                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            )}

            <FooterTop />
        </div>
    );
}