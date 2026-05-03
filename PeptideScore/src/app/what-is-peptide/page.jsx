"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { toast } from "sonner";

import Button from "@/components/Button";
import RichTextRenderer from "@/components/richText/RichTextRenderer";
import NavigationBanner from "@/components/layout/NavigationBanner";
import FooterTop from "@/components/ui/FooterTop";
import apiService from "@/lib/api"

export default function WhatIsPeptidePage() {
  const [peptidePageData, setPeptidePageData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  /** =====================
   * FETCH DATA
   * ===================== */
  const fetchPeptidePageData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await apiService.getPeptidePage();
      if (response?.success) {
        setPeptidePageData(response.data);
      } else {
        toast.error("No Peptide page data found.")
        throw new Error("No Peptide page data found.");
      }
    } catch (err) {
      const message = err?.message || "Failed to load Peptide page.";
      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPeptidePageData();
  }, []);

  /** =====================
   * RETRY
   * ===================== */
  const handleRetry = () => {
    fetchPeptidePageData();
  };

  /** =====================
   * RENDER STATES
   * ===================== */
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen text-gray-500 text-lg">
        Loading Peptide information...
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

  if (!peptidePageData) return null;

  const content = peptidePageData;
  return (
    <div className="min-h-screen max-w-7xl mx-auto">
      <NavigationBanner />

      <section className="relative overflow-hidden py-20 px-4">
        <div className="text-center space-y-6">
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-gray-900 to-blue-900 bg-clip-text text-transparent">
            What is a Peptide?
          </h1>
          <div className="max-w-3xl mx-auto text-lg text-gray-600 leading-relaxed">
            {content.intro && <RichTextRenderer data={content.intro} />}
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-gray-50">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-4">Definition & Biology</h2>
            {content.definition ? (
              <RichTextRenderer data={content.definition} />
            ) : (
              <p className="text-gray-500">No definition available.</p>
            )}
          </div>
          {content.definitionImageUrl && (
            <Image
              src={content.definitionImageUrl.url ?? null}
              alt="Peptide illustration"
              width={500}
              height={300}
              className="rounded-xl shadow-md object-cover"
            />
          )}
        </div>
      </section>

      <section className="py-16 px-4">
        <h2 className="text-3xl font-bold mb-6 text-center">Functions & Applications</h2>
        <div className="max-w-3xl mx-auto text-gray-700 leading-relaxed space-y-6">
          {content.functions ? (
            <RichTextRenderer data={content.functions} />
          ) : (
            <p className="text-gray-500 text-center">
              No function data available at the moment.
            </p>
          )}
        </div>
      </section>

      <section className="py-16 px-4 bg-gray-50">
        <h2 className="text-3xl font-bold mb-6 text-center">Measurement & Analysis</h2>
        <div className="space-y-8">
          {content.methods ? (
            <RichTextRenderer data={content.methods} />
          ) : (
            <p className="text-gray-500 text-center">
              No measurement information available.
            </p>
          )}

          {content.imageMethodsUrl && (
            <div className="text-center">
              <Image
                src={content.imageMethodsUrl.url ?? null}
                alt="Mass spec / spectral library"
                width={600}
                height={350}
                className="rounded-lg shadow-lg object-cover"
              />
            </div>
          )}
        </div>
      </section>

      <section className="py-16 px-4">
        <h2 className="text-3xl font-bold mb-6 text-center">Why PeptideScore?</h2>
        <div className="max-w-3xl mx-auto text-gray-700 leading-relaxed space-y-6">
          {content.whyPeptideScore ? (
            <RichTextRenderer data={content.whyPeptideScore} />
          ) : (
            <p className="text-gray-500 text-center">
              Information about PeptideScore coming soon.
            </p>
          )}
        </div>
      </section>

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
  );
}
