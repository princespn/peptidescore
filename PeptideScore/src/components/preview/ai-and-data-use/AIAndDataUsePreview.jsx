// components/preview/AboutPagePreview.jsx
"use client";
import RichTextRenderer from "@/components/richText/RichTextRenderer";
import NavigationBanner from "@/components/layout/NavigationBanner";
import FooterTop from "@/components/ui/FooterTop";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useLivePreview } from "@payloadcms/live-preview-react";

export default function AIAndDataUsePreview({ initialData }) {
     const [aiDataPage, setAIDataPage] = useState(null);

    const { data: liveData } = useLivePreview({
        initialData: initialData,
        serverURL: process.env.NEXT_PUBLIC_PAYLOAD_URL || "http://localhost:4000",
        depth: 2,
        collection: "content",
    });
    
    useEffect(() => {
        if (liveData) {
            setAIDataPage(liveData);
        }
    }, [liveData]);



    // Loading skeleton

    return (
        <>
            {aiDataPage ? (
                <div className="min-h-screen max-w-7xl mx-auto">
                    <NavigationBanner />

                    {/* ======= HEADER ======= */}
                    <section className="relative overflow-hidden py-20 px-4">
                        <div className="text-center space-y-6">
                            <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-900 to-cyan-700 bg-clip-text text-transparent">
                                AI & Data Use in PeptideScore
                            </h1>
                            <div className="max-w-3xl mx-auto text-lg text-gray-600 leading-relaxed">
                                {aiDataPage.introai ? (
                                    <RichTextRenderer data={aiDataPage.introai} />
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
                                {aiDataPage.aiApplications ? (
                                    <RichTextRenderer data={aiDataPage.aiApplications} />
                                ) : (
                                    <p className="text-gray-500">
                                        From structure prediction to activity scoring, AI helps identify
                                        key peptide properties faster and with higher precision.
                                    </p>
                                )}
                            </div>
                            {aiDataPage.aiImageUrl && (
                                <Image
                                    src={aiDataPage.aiImageUrl.url ?? ""}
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
                            {aiDataPage.dataPipeline ? (
                                <RichTextRenderer data={aiDataPage.dataPipeline} />
                            ) : (
                                <p className="text-gray-500 text-center">
                                    Our pipeline combines data from experiments, public repositories,
                                    and predictive models — all validated to ensure reproducibility.
                                </p>
                            )}
                        </div>
                        {aiDataPage.dataPipelineImageUrl && (
                            <div className="text-center mt-10">
                                <Image
                                    src={aiDataPage.dataPipelineImageUrl.url ?? ""}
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
                            {aiDataPage.predictiveModels ? (
                                <RichTextRenderer data={aiDataPage.predictiveModels} />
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
            ) : (
                <div className="text-center py-20">
                    <p className="text-gray-600">No about page liveData available.</p>
                </div>
            )}
        </>
    );
}