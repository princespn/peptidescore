"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Button from "@/components/Button";
import Banner from "@/components/ui/Banner";
import questionicon from "@/../public/assets/question.svg";
import Link from "next/link";
import apiService from "@/lib/api";
import { slugify } from "@/lib/slugify";
import BlogList from "@/components/layout/BlogPost";
import RichTextRenderer from "@/components/richText/RichTextRenderer";
import { useLivePreview } from "@payloadcms/live-preview-react";


export default function HomePage({ initialData }) {
    const [home, setHomePage] = useState(null);
    const [productsData, setProductsData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Hook of live preview
    const { data: liveData } = useLivePreview({
        initialData: initialData,
        serverURL: process.env.NEXT_PUBLIC_PAYLOAD_URL,
        depth: 2,
        collection: "content",
    });

    useEffect(() => {
        fetchProductsWithRatings();
        if (liveData) {
            setHomePage(liveData);
        }
    }, []);

    const fetchProductsWithRatings = async () => {
        try {
            setLoading(true);
            setError(null);
            const productsResponse = await apiService.getProducts();
            if (!productsResponse.success || !productsResponse.data) {
                setError("Failed to load products data");
                return;
            }
            const firstSixProducts = productsResponse.data.slice(0, 6);
            const vendorsResponse = await apiService.getVendors();

            if (!vendorsResponse.success || !vendorsResponse.data) {
                setError("Failed to load vendors data");
                return;
            }

            const allVendors = vendorsResponse.data;
            const productsWithVendors = firstSixProducts.map((product, index) => {
                const startIndex = index * 10;
                const endIndex = startIndex + 10;

                const productVendors = allVendors
                    .slice(startIndex, endIndex)
                    .map(vendor => ({
                        vendorName: vendor.name,
                        rating: vendor.rating || 0
                    }));
                return {
                    name: product.name,
                    vendors: productVendors,
                    vendorLine: `See more ${product.name} vendors`
                };
            });
            setProductsData(productsWithVendors);

        } catch (error) {
            setError("Failed to load data. Please try again.");
        } finally {
            setLoading(false);
        }
    };


    if (error) {
        return (
            <>
                <div className="max-w-7xl mx-auto ">
                    <div className="flex flex-col justify-center items-center py-20">
                        <div className="text-lg text-red-600 mb-4">{error}</div>
                        <Button text="Retry" type="secondary" onClick={handleRetry} />
                    </div>
                </div>
            </>
        );
    }

    if (loading) {
        return (
            <>
                <div className="max-w-7xl mx-auto ">
                    <div className="flex justify-center items-center py-20">
                        <div className="text-lg text-gray-600">Loading home page...</div>
                    </div>
                </div>
            </>
        );
    }

    return (
        <>
            <section className="bg-white py-2">
                <div className="mx-auto max-w-7xl px-5 md:px-0  border-b-2 border-[black] pb-3">
                    <div className="flex flex-wrap items-center text-lg text-gray-600 text-start gap-2">
                        <RichTextRenderer
                            data={home?.homepage?.headline}
                            className="mt-4 text-lg text-gray-900 text-start inline"
                        />

                        <a
                            href={home?.homepage?.ctaButton?.link}
                            className="text-blue-600 hover:underline font-semibold"
                            onClick={(e) => {
                                e.preventDefault();
                                document.getElementById('top-ratings').scrollIntoView({
                                    behavior: 'smooth'
                                });
                            }}
                        >
                            {home?.homepage?.ctaButton?.text}
                        </a>
                    </div>
                </div>
            </section>

            <section className="bg-[#F7F7F7]">
                <div className=" mx-auto w-full px-4 sm:px-6 lg:px-8 max-w-7xl py-[5%] md:py-[2%]">
                    <div className="main">
                        <div className="heading flex justify-center align-middle items-center">
                            <h2 className="text-[#000000] font-inter font-semibold text-[45px] leading-none tracking-normal text-center">
                                {home?.topProductsSection?.title}
                            </h2>
                        </div>
                        <div className="flex flex-wrap items-stretch -mx-4 mt-10">
                            {loading ? (
                                <div className="w-full text-center py-8">
                                    <p className="text-gray-600">Loading product ratings...</p>
                                </div>
                            ) : error ? (
                                <div className="w-full text-center py-8">
                                    <p className="text-gray-600">{error}</p>
                                </div>
                            ) : (
                                productsData.map((item, index) => {
                                    return (
                                        <div
                                            key={index}
                                            className="w-full sm:w-full md:w-1/2 lg:w-1/3 px-4 mb-6 flex"
                                        >
                                            <div className="rounded-lg border border-gray-300 bg-[#FFFFFF] shadow-[0px_2px_8px_0px_rgba(52,111,207,0.11)] p-4 flex flex-col gap-[13px] w-full">
                                                <div className="header flex justify-between relative">
                                                    <Link
                                                        href={`/products/${encodeURIComponent(item.name)}`}
                                                        className="font-inter font-semibold text-[24px] leading-none tracking-normal text-[#333333] hover:text-blue-600 hover:underline cursor-pointer"
                                                    >
                                                        {item.name}
                                                    </Link>
                                                    <div className="relative group">
                                                        <Image
                                                            alt="questionicon"
                                                            width={20}
                                                            height={20}
                                                            className="w-[20px] h-[20px] cursor-pointer"
                                                            src={questionicon}
                                                            priority
                                                        />
                                                        <div className="absolute hidden group-hover:block z-50 w-[250px] sm:w-[270px] bg-black text-white p-4 rounded-lg shadow-lg top-[-200px]  right-0 mt-2">
                                                            <p className="text-sm leading-snug">
                                                                These <strong>PeptideScore Ratings</strong> are
                                                                calculated from the test scores of Tirzepatide
                                                                samples sourced from each vendor, and factor:
                                                            </p>
                                                            <ul className="mt-2 list-disc list-inside text-sm space-y-1">
                                                                <li className="text-[#c8c6c6]">
                                                                    {" "}
                                                                    The average of all test scores
                                                                </li>
                                                                <li className="text-[#c8c6c6]">
                                                                    The worst-rated test
                                                                </li>
                                                                <li className="text-[#c8c6c6]">
                                                                    The total number of tests
                                                                </li>
                                                            </ul>
                                                            <p className="mt-2 text-sm">
                                                                <strong>Top vendors</strong> are those with a{" "}
                                                                <strong>confident rating</strong>, based on a
                                                                higher number of samples tested.
                                                            </p>
                                                            <p className="mt-2 text-sm">
                                                                The ratings are updated when new tests are added
                                                                to the PeptideScore database.
                                                            </p>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="">
                                                    <hr className="text-[#333333] bg-[#333333]" />
                                                </div>
                                                {item.vendors && item.vendors.length > 0 ? (
                                                    item.vendors.map((vendor, vendorIndex) => {
                                                        console.log(`Rendering vendor ${vendorIndex} for ${item.name}:`, vendor);
                                                        let ratingCategory, bgColor, textColor, ratingText;

                                                        if (vendor.rating >= 7) {
                                                            ratingCategory = "A";
                                                            bgColor = "#13C55D";
                                                            ratingText = "GREAT";
                                                        } else if (vendor.rating >= 6) {
                                                            ratingCategory = "B";
                                                            bgColor = "#73C82C";
                                                            ratingText = "GOOD";
                                                        } else if (vendor.rating >= 5) {
                                                            ratingCategory = "C";
                                                            bgColor = "#DFB426";
                                                            ratingText = "OKAY";
                                                        } else if (vendor.rating >= 4) {
                                                            ratingCategory = "D";
                                                            bgColor = "#F47216";
                                                            ratingText = "POOR";
                                                        } else {
                                                            ratingCategory = "E";
                                                            bgColor = "#FF6456";
                                                            ratingText = "BAD";
                                                        }

                                                        return (
                                                            <div key={vendorIndex}>
                                                                <div className="main flex justify-between items-center align-middle pb-3">
                                                                    <div className="flex gap-[5px]">
                                                                        <p className="bg-[#333333] w-[20px] h-[20px] text-[white] flex justify-center align-middle items-center">
                                                                            {vendorIndex + 1}
                                                                        </p>
                                                                        <Link
                                                                            href={`/vendors/${slugify(
                                                                                vendor.vendorName
                                                                            )}/${slugify(item.name)}`}
                                                                            className="font-sans font-semibold text-[14px] leading-[21px] tracking-normal align-middle hover:text-blue-600 hover:underline cursor-pointer"
                                                                        >
                                                                            {vendor.vendorName.length > 25
                                                                                ? `${vendor.vendorName.substring(0, 25)}...`
                                                                                : vendor.vendorName}
                                                                        </Link>
                                                                    </div>

                                                                    <div className="flex relative">
                                                                        <div
                                                                            className={`absolute left-0 top-0 rounded-full border border-white w-[32px] h-[32px]`}
                                                                            style={{ backgroundColor: bgColor }}
                                                                        >
                                                                            <h6 className="text-[#FFFFFF] font-font1 font-semibold text-[18px] leading-[18px] tracking-[0.54px] text-center align-middle opacity-100 mt-1.5">
                                                                                {ratingCategory}
                                                                            </h6>
                                                                        </div>
                                                                        <div
                                                                            className={`rounded-full pt-[7px] pb-[6px] pl-[25px] w-[100] h-auto opacity-100`}
                                                                            style={{ backgroundColor: bgColor }}
                                                                        >
                                                                            <p className="font-font1 font-medium text-[14px] leading-[18px] tracking-[0.54px] text-center align-middle text-[#FFFFFF]">
                                                                                {ratingText}
                                                                            </p>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                                <div className="">
                                                                    {vendorIndex !== item.vendors.length - 1 && (
                                                                        <hr className="text-[#E5E7EB]" />
                                                                    )}
                                                                </div>
                                                            </div>
                                                        );
                                                    })
                                                ) : (
                                                    <p>No vendors found for this product.</p>
                                                )}
                                                <div className="opacity-100 rounded-full border border-[#2563EB] py-[5px] px-[13px] max-w-[73%]">
                                                    <Link
                                                        href={`/products/${encodeURIComponent(item.name)}`}
                                                        className="font-font1 font-medium not-italic text-[14px] leading-[20px] tracking-normal align-middle text-[#2563EB] hover:underline"
                                                    >
                                                        {item.vendorLine}
                                                    </Link>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })
                            )}
                        </div>
                    </div>
                </div>
            </section>
            {/* Full Data Access Section */}
            <section className="w-full bg-white py-12 md:py-28">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
                    <div className="text-center space-y-6 md:space-y-8">
                        {/* Title */}
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-inter text-zinc-800">
                            {home?.dataAccessSection?.title}
                        </h2>

                        {/* Description */}
                        <div className="max-w-3xl mx-auto">
                            <RichTextRenderer data={home?.dataAccessSection?.description} className={"text-base md:text-lg font-inter leading-normal text-neutral-600"} />
                        </div>

                        {/* Button */}
                        <a href={home?.dataAccessSection?.buttonLink} className="pt-4">
                            <Button text={home?.dataAccessSection?.buttonText} className="md:px-[4.5rem] px-12" />
                        </a>
                    </div>
                </div>
            </section>
            <section id="top-ratings" className="w-full bg-neutral-100 py-12 md:py-28">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
                    <div className="text-center mb-8 md:mb-14">
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold font-inter text-black md:mb-7 mb-5">
                            {home?.coreFunctionalitySection?.title}
                        </h2>
                        <p className="text-sm md:text-xl font-normal font-inter leading-relaxed text-[#2C2E3E] max-w-4xl mx-auto">
                            {home?.coreFunctionalitySection?.description}
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                        {home?.coreFunctionalitySection.features && home?.coreFunctionalitySection?.features.length > 0 && home?.coreFunctionalitySection?.features.map((feature) => (
                            <div className="bg-white rounded-lg shadow-[0px_2px_8px_0px_rgba(52,111,207,0.11)] outline outline-gray-200 p-5 flex flex-col justify-center items-center gap-6 h-72" key={feature?.id}>
                                <div className="w-16 h-16 rounded-full flex items-center justify-center mt-1">
                                    <div className="w-full h-full">
                                        <Image
                                            src={feature.icon.url}
                                            alt={feature.icon.alt}
                                            width={32}
                                            height={32}
                                            className="w-full h-full object-contain"
                                        />
                                    </div>
                                </div>
                                <div className="flex flex-col justify-center items-center md:gap-3 gap-2">
                                    <h3 className="text-black text-2xl font-semibold font-inter">
                                        {feature?.title}
                                    </h3>
                                    <p className="text-center text-neutral-500 text-base font-normal font-inter leading-snug">
                                        {feature?.description}
                                    </p>
                                </div>
                                <div className="text-center text-sky-500 text-lg font-medium font-inter leading-loose cursor-pointer hover:text-sky-600 transition-colors -mt-1">
                                    <Link href={feature.linkUrl}>{feature.linkText}</Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Video Section */}
            <section className="w-full bg-gradient-to-l from-teal-100 to-rose-200 py-12 md:py-16 lg:py-24">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
                        {/* Left Content */}
                        <div className="lg:col-span-5 space-y-6 lg:space-y-8 text-center lg:text-left">
                            <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold font-inter text-black leading-tight lg:leading-[55px]">
                                {home?.videoSection?.title}
                            </h3>

                            {/* <div className="lg:hidden order-1">
                <VideoPlayer />
              </div> */}
                        </div>

                        {/* Right Content */}
                        <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
                            <p className="text-base sm:text-lg lg:text-xl font-normal font-inter md:leading-7 leading-6 text-slate-800">
                                {home?.videoSection?.description}
                            </p>

                            <div className="flex justify-center lg:justify-start">
                                <a href={home?.videoSection?.buttonLink}>
                                    <Button text={home?.videoSection?.buttonText} className="md:px-14 px-10" />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <Banner />
            <BlogList />

            <div className="fixed bottom-4 right-4 bg-blue-500 text-white px-4 py-2 rounded-lg shadow-lg z-50">
                <p>
                    <strong>Preview Mode:</strong> Changes will be reflected automatically
                </p>
                <p>
                    <strong>Status:</strong> {home?._status || "published"}
                </p>
            </div>
        </>
    );
}
