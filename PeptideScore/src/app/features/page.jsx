"use client"
import Button from "@/components/Button";
import RichTextRenderer from "@/components/richText/RichTextRenderer";
import NavigationBanner from "@/components/layout/NavigationBanner";
import FooterTop from "@/components/ui/FooterTop";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import apiService from "@/lib/api";
import { toast } from "sonner";

export default function FeaturesPage() {
  const [features, setFeaturesPage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [hoveredCard, setHoveredCard] = useState(null);

  useEffect(() => {
    fetchFeaturesPage();
  }, []);

  const fetchFeaturesPage = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await apiService.getFeaturesPage();
      if (response && response.success) {
        setFeaturesPage(response.data);
      } else {
        toast.error("No Features page loaded.")
        setError("No Features page loaded.");
      }
    } catch (error) {
      toast.error("Failed to load Features page.")
      setError("Failed to load Features page: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleRetry = () => {
    fetchFeaturesPage();
  };

  // Loading skeleton
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
        <NavigationBanner />
        <div className="max-w-7xl mx-auto px-4 py-20">
          <div className="text-center space-y-6 animate-pulse">
            <div className="h-12 bg-gray-300 rounded-lg w-3/4 mx-auto"></div>
            <div className="h-6 bg-gray-200 rounded w-1/2 mx-auto"></div>
            <div className="grid md:grid-cols-3 gap-8 mt-12">
              {[1, 2, 3].map((i) => (
                <div key={i} className="p-6 bg-white rounded-2xl shadow-sm border border-gray-100">
                  <div className="h-12 w-12 bg-gray-200 rounded-xl mb-4"></div>
                  <div className="h-6 bg-gray-200 rounded mb-3"></div>
                  <div className="space-y-2">
                    <div className="h-4 bg-gray-200 rounded"></div>
                    <div className="h-4 bg-gray-200 rounded w-5/6"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
        <NavigationBanner />
        <div className="max-w-7xl mx-auto px-4 py-20">
          <div className="flex flex-col justify-center items-center text-center space-y-6">
            <div className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center">
              <svg className="w-12 h-12 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Something went wrong</h2>
            <p className="text-lg text-gray-600 max-w-md">{error}</p>
            <Button
              text="Try Again"
              type="primary"
              onClick={handleRetry}
              className="px-8 py-3"
            />
          </div>
        </div>
      </div>
    );
  }

  if (!features) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
        <NavigationBanner />
        <div className="max-w-7xl mx-auto px-4 py-20 text-center">
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-gray-900">No Content Available</h2>
            <p className="text-gray-600">The features page content is not available at the moment.</p>
            <Button
              text="Reload Page"
              type="secondary"
              onClick={handleRetry}
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen  max-w-7xl mx-auto">
      <NavigationBanner />

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 to-purple-600/5"></div>
        <div className="relative max-w-7xl mx-auto px-4 py-20">
          <div className="text-center space-y-8">
            <div className="space-y-6">
              <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-gray-900 to-blue-900 bg-clip-text text-transparent leading-tight">
                {features.title}
              </h1>
              <div className="max-w-3xl mx-auto text-xl text-gray-600 leading-relaxed">
                <RichTextRenderer data={features.descriptionFeatures} />
              </div>
            </div>

            {/* Stats Bar */}
            <div className="flex flex-wrap justify-center gap-8 py-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-500">60+</div>
                <div className="text-sm text-gray-500 font-medium">Vendors Tested</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600">1,371</div>
                <div className="text-sm text-gray-500 font-medium">Samples Analyzed</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600">15</div>
                <div className="text-sm text-gray-500 font-medium">Peptides Covered</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="relative py-20 bg-[#f7f7f7]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8">
            {features.featuresGrid?.map((element, index) => (
              <div
                key={element.id || index}
                className="group relative bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100"
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                {/* Background Gradient Effect */}
                <div className={`absolute inset-0 bg-gradient-to-br from-blue-50 to-purple-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${hoveredCard === index ? 'opacity-100' : ''
                  }`}></div>

                <div className="relative p-8 space-y-6">
                  {/* Icon with Background */}
                  <div className="relative">
                    <div className="absolute inset-0 bg-blue-100 rounded-2xl transform rotate-6 scale-105 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="relative bg-white rounded-xl p-3 shadow-md border border-gray-100 group-hover:scale-110 transition-transform duration-300 inline-flex">
                      {element.icon?.url && (
                        <Image
                          src={element.icon.url}
                          alt={element.icon.alt || element.title}
                          width={48}
                          height={48}
                          className="w-12 h-12"
                        />
                      )}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="space-y-4">
                    <h3 className="text-2xl font-bold text-gray-300 group-hover:text-gray-900 transition-colors duration-300">
                      {element.title}
                    </h3>

                    <div className="text-gray-600 leading-relaxed line-clamp-4 group-hover:line-clamp-none transition-all duration-300">
                      <RichTextRenderer data={element.description} />
                    </div>

                    <Link
                      href={element.linkUrl || "#"}
                      className="inline-flex items-center gap-2 text-blue-600 font-semibold hover:text-blue-700 transition-colors duration-300 group/link"
                    >
                      {element.linkText || "Learn more"}
                      <svg
                        className="w-4 h-4 transform group-hover/link:translate-x-1 transition-transform duration-300"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </Link>
                  </div>
                </div>

                {/* Hover Border Effect */}
                <div className={`absolute inset-0 rounded-3xl border-2 border-transparent bg-gradient-to-r from-blue-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${hoveredCard === index ? 'opacity-100' : ''
                  }`} style={{
                    mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                    WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                    maskComposite: 'exclude',
                    WebkitMaskComposite: 'xor',
                    padding: '2px'
                  }}></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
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
                <h2 className="text-4xl md:text-5xl font-bold text-white">
                  Ready to Dive Deeper?
                </h2>

                <p className="text-xl text-blue-100 leading-relaxed">
                  <strong className="text-white">Register as a researcher</strong> for unlimited, privileged access to
                  the complete PeptideScore testing database. Join our community of trusted researchers.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                  <Link
                    href="/free-sample-test"
                    className="inline-flex items-center gap-3 bg-white text-blue-600 font-bold px-8 py-4 rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                  >
                    Start Your Research
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </Link>

                  <Link
                    href="/methodology"
                    className="inline-flex items-center gap-3 text-white font-semibold px-6 py-4 rounded-2xl border-2 border-white/30 hover:border-white/60 transition-all duration-300"
                  >
                    View Methodology
                  </Link>
                </div>

                <p className="text-sm text-blue-200">
                  Free account required • Full transparency • Professional research tools
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FooterTop />
    </div>
  );
}