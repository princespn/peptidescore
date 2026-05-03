// components/preview/AboutPagePreview.jsx
"use client";
import RichTextRenderer from "@/components/richText/RichTextRenderer";
import NavigationBanner from "@/components/layout/NavigationBanner";
import FooterTop from "@/components/ui/FooterTop";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useLivePreview } from "@payloadcms/live-preview-react";

export default function WhatIsPeptidePreview({ initialData }) {
    const [WhatIsPeptidePreview , setWhatIsPeptidePreview ] = useState(null);

    const { data: liveData } = useLivePreview({
        initialData: initialData,
        serverURL: process.env.NEXT_PUBLIC_PAYLOAD_URL || "http://localhost:4000",
        depth: 2,
        collection: "content",
    });
    useEffect(() => {
        if (liveData) {
            setWhatIsPeptidePreview(liveData);
        }
    }, [liveData]);



    // Loading skeleton

    return (
        <>
            {WhatIsPeptidePreview ? (
                <div className="min-h-screen max-w-7xl mx-auto">
                    <NavigationBanner />

                    {/* HERO SECTION */}
                    <section className="relative overflow-hidden py-20 px-4">
                        <div className="text-center space-y-6">
                            <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-gray-900 to-blue-900 bg-clip-text text-transparent">
                                What is a Peptide?
                            </h1>
                            <div className="max-w-3xl mx-auto text-lg text-gray-600 leading-relaxed">
                                {WhatIsPeptidePreview.intro && <RichTextRenderer data={WhatIsPeptidePreview.intro} />}
                            </div>
                        </div>
                    </section>

                    {/* DEFINITION SECTION */}
                    <section className="py-16 px-4 bg-gray-50">
                        <div className="grid md:grid-cols-2 gap-12 items-center">
                            <div>
                                <h2 className="text-3xl font-bold mb-4">Definition & Biology</h2>
                                {WhatIsPeptidePreview.definition ? (
                                    <RichTextRenderer data={WhatIsPeptidePreview.definition} />
                                ) : (
                                    <p className="text-gray-500">No definition available.</p>
                                )}
                            </div>
                            {WhatIsPeptidePreview.definitionImageUrl && (
                                <Image
                                    src={WhatIsPeptidePreview.definitionImageUrl.url ?? null}
                                    alt="Peptide illustration"
                                    width={500}
                                    height={300}
                                    className="rounded-xl shadow-md object-cover"
                                />
                            )}
                        </div>
                    </section>

                    {/* FUNCTIONS SECTION */}
                    <section className="py-16 px-4">
                        <h2 className="text-3xl font-bold mb-6 text-center">Functions & Applications</h2>
                        <div className="max-w-3xl mx-auto text-gray-700 leading-relaxed space-y-6">
                            {WhatIsPeptidePreview.functions ? (
                                <RichTextRenderer data={WhatIsPeptidePreview.functions} />
                            ) : (
                                <p className="text-gray-500 text-center">
                                    No function data available at the moment.
                                </p>
                            )}
                        </div>
                    </section>

                    {/* MEASUREMENT SECTION */}
                    <section className="py-16 px-4 bg-gray-50">
                        <h2 className="text-3xl font-bold mb-6 text-center">Measurement & Analysis</h2>
                        <div className="space-y-8">
                            {WhatIsPeptidePreview.methods ? (
                                <RichTextRenderer data={WhatIsPeptidePreview.methods} />
                            ) : (
                                <p className="text-gray-500 text-center">
                                    No measurement information available.
                                </p>
                            )}

                            {WhatIsPeptidePreview.imageMethodsUrl && (
                                <div className="text-center">
                                    <Image
                                        src={WhatIsPeptidePreview.imageMethodsUrl.url ?? null}
                                        alt="Mass spec / spectral library"
                                        width={600}
                                        height={350}
                                        className="rounded-lg shadow-lg object-cover"
                                    />
                                </div>
                            )}
                        </div>
                    </section>

                    {/* WHY PEPTIDESCORE SECTION */}
                    <section className="py-16 px-4">
                        <h2 className="text-3xl font-bold mb-6 text-center">Why PeptideScore?</h2>
                        <div className="max-w-3xl mx-auto text-gray-700 leading-relaxed space-y-6">
                            {WhatIsPeptidePreview.whyPeptideScore ? (
                                <RichTextRenderer data={WhatIsPeptidePreview.whyPeptideScore} />
                            ) : (
                                <p className="text-gray-500 text-center">
                                    Information about PeptideScore coming soon.
                                </p>
                            )}
                        </div>
                    </section>

                    {/* CTA SECTION */}
                    <section className="py-20 px-4 bg-blue-600 rounded-3xl mx-4">
                        <div className="text-center space-y-8">
                            <h2 className="text-4xl font-bold text-white">Ready to Dig Deeper?</h2>
                            <p className="text-xl text-blue-100 leading-relaxed">
                                <strong className="text-white">Register now</strong> to explore full datasets,
                                scoring metrics, and experimental comparisons.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link
                                    href="/register"
                                    className="inline-flex items-center gap-3 bg-white text-blue-600 font-bold px-8 py-4 rounded-2xl shadow-lg hover:shadow-xl transition-all"
                                >
                                    Join PeptideScore
                                </Link>
                                <Link
                                    href="/methodology"
                                    className="inline-flex items-center gap-3 text-white font-semibold px-6 py-4 rounded-2xl border-2 border-white/30 hover:border-white/60 transition-all"
                                >
                                    View Methodology
                                </Link>
                            </div>
                        </div>
                    </section>

                    <FooterTop />
                </div>

            ) : (
                <div className="text-center py-20">
                    <p className="text-gray-600">No about page WhatIsPeptidePreview available.</p>
                </div>
            )}
        </>
    );
}