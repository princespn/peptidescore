"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { toast } from "sonner";

import Button from "@/components/Button";
import RichTextRenderer from "@/components/richText/RichTextRenderer";
import NavigationBanner from "@/components/layout/NavigationBanner";
import FooterTop from "@/components/ui/FooterTop";
import apiService from "@/lib/api.js";

export default function AIAndDataUsePage() {
    const [aiDataPage, setAIDataPage] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    /** =====================
     * FETCH DATA
     * ===================== */
    const fetchAIDataPage = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);

            const response = await apiService.getAIDataPage();
            if (response?.success) {
                setAIDataPage(response.data);
            } else {
                toast.error("No AI & Data Use page data found.");
                throw new Error("No AI & Data Use page data found.");
            }
        } catch (err) {
            const message = err?.message || "Failed to load AI & Data Use page.";
            setError(message);
            toast.error(message);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchAIDataPage();
    }, []);

    /** =====================
     * RETRY HANDLER
     * ===================== */
    const handleRetry = () => {
        fetchAIDataPage();
    };

    /** =====================
     * LOADING & ERROR STATES
     * ===================== */
    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen text-gray-500 text-lg">
                Loading AI & Data information...
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen space-y-4">
                <p className="text-red-500 text-lg font-medium">{error}</p>
                <Button onClick={handleRetry} label="Retry" />
            </div>
        );
    }

    if (!aiDataPage) return null;

    const content = aiDataPage;

    /** =====================
     * PAGE RENDER
     * ===================== */
    return (
        <div className="min-h-screen max-w-7xl mx-auto">
            <NavigationBanner />

            {/* ======= HEADER ======= */}
            <section className="relative overflow-hidden py-20 px-4">
                <div className="text-center space-y-6">
                    <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-900 to-cyan-700 bg-clip-text text-transparent">
                        AI & Data Use in PeptideScore
                    </h1>
                    <div className="max-w-3xl mx-auto text-lg text-gray-600 leading-relaxed">
                        {content.intro ? (
                            <RichTextRenderer data={content.introai} />
                        ) : (
                            <p>
                                PeptideScore integrates Artificial Intelligence to accelerate the
                                understanding, scoring, and prediction of peptide behavior.
                            </p>
                        )}
                    </div>
                </div>
            </section>

            {/* ======= HOW WE USE AI ======= */}
            <section className="py-16 px-4 bg-gray-50">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 className="text-3xl font-bold mb-4">
                            How AI Enhances Peptide Research
                        </h2>
                        {content.aiApplications ? (
                            <RichTextRenderer data={content.aiApplications} />
                        ) : (
                            <p className="text-gray-500">
                                From structure prediction to activity scoring, AI helps identify
                                key peptide properties faster and with higher precision.
                            </p>
                        )}
                    </div>
                    {content.aiImageUrl && (
                        <Image
                            src={content.aiImageUrl.url ?? ""}
                            alt="AI data visualization"
                            width={500}
                            height={300}
                            className="rounded-xl shadow-md object-cover"
                        />
                    )}
                </div>
            </section>

            {/* ======= DATA PIPELINE ======= */}
            <section className="py-16 px-4">
                <h2 className="text-3xl font-bold mb-6 text-center">
                    Data Processing & Validation
                </h2>
                <div className="max-w-3xl mx-auto text-gray-700 leading-relaxed space-y-6">
                    {content.dataPipeline ? (
                        <RichTextRenderer data={content.dataPipeline} />
                    ) : (
                        <p className="text-gray-500 text-center">
                            Our pipeline combines data from experiments, public repositories,
                            and predictive models — all validated to ensure reproducibility.
                        </p>
                    )}
                </div>
                {content.dataPipelineImageUrl && (
                    <div className="text-center mt-10">
                        <Image
                            src={content.dataPipelineImageUrl.url ?? ""}
                            alt="Data flow diagram"
                            width={600}
                            height={350}
                            className="rounded-lg shadow-lg object-cover mx-auto"
                        />
                    </div>
                )}
            </section>

            {/* ======= PREDICTIVE MODELING ======= */}
            <section className="py-16 px-4 bg-gray-50">
                <h2 className="text-3xl font-bold mb-6 text-center">
                    Predictive Modeling & Scoring
                </h2>
                <div className="max-w-3xl mx-auto space-y-6 text-gray-700 leading-relaxed">
                    {content.predictiveModels ? (
                        <RichTextRenderer data={content.predictiveModels} />
                    ) : (
                        <p className="text-gray-500 text-center">
                            PeptideScore’s models assign predictive confidence scores to each
                            peptide, enabling faster discovery and more reliable validation.
                        </p>
                    )}
                </div>
            </section>

            {/* ======= CTA SECTION ======= */}
            <section className="py-20 px-4 bg-blue-600 rounded-3xl mx-4 mt-8">
                <div className="text-center space-y-8">
                    <h2 className="text-4xl font-bold text-white">
                        Ready to Explore AI-Powered Insights?
                    </h2>
                    <p className="text-xl text-blue-100 leading-relaxed">
                        <strong className="text-white">Join PeptideScore</strong> and access
                        advanced analytics, machine learning predictions, and peptide
                        scoring powered by data intelligence.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link
                            href="/register"
                            className="inline-flex items-center gap-3 bg-white text-blue-600 font-bold px-8 py-4 rounded-2xl shadow-lg hover:shadow-xl transition-all"
                        >
                            Join PeptideScore
                        </Link>
                        <Link
                            href="/datasets"
                            className="inline-flex items-center gap-3 text-white font-semibold px-6 py-4 rounded-2xl border-2 border-white/30 hover:border-white/60 transition-all"
                        >
                            Explore Datasets
                        </Link>
                    </div>
                </div>
            </section>

            <FooterTop />
        </div>
    );
}
