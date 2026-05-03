"use client"
import AddNewVendor from "@/components/vendors/AddNewVendor";
import apiService from "@/lib/api";
import { formatNumber } from "@/lib/formatNumber";
import { useEffect, useState } from "react";
export default function NavigationBanner({
  title = "Vendors",
  subtitle = null,
  highlightedLinks = ["sample submissions", "requests for investigation"],
  description = "Relying on public {link1} and {link2}, as well as our own research, PeptideScore has procured a total of 1,371 samples from 60 vendors. These samples are then tested for purity and quantity in commercial labs.",
  layout = "horizontal", // "horizontal" or "vertical"
  isLargeTitle = false // for multi-line large titles like "We test peptides to make sovereign health safer."
}) {

const [count, setCount] = useState({
    samples: 0,
    vendors: 0,
    products: 0
  });

  // 🔹 fetch once on mount
  useEffect(() => {
    apiService
      .getCounts()
      .then((response) => {
        if (response && response.success) {
          setCount(response.data); // ✅ updates state → triggers re-render
        }
      })
      .catch((error) => {
        console.error("Error fetching counts: ", error);
      });
  }, []);

  const renderDescription = () => {
    if (description.includes('{link1}') || description.includes('{link2}')) {
      return (
        <p className={`font-normal font-inter leading-relaxed  text-black ${layout === "vertical"
          ? "text-base md:text-md lg:text-md"
          : "text-lg md:text-md lg:text-md"
          }`}>
          Relying on public{" "}
          <span className="text-blue-600 font-medium cursor-pointer hover:text-blue-700">
            {highlightedLinks[0]}
          </span>
          {" "}and{" "}
          <span className="text-blue-600 font-medium cursor-pointer hover:text-blue-700">
            {highlightedLinks[1]}
          </span>
          , as well as our own research, PeptideScore has procured a total of {formatNumber(count.samples)} samples from {formatNumber(count.vendors)} vendors. These samples are then tested for purity and quantity in commercial labs.
        </p>
      );
    } else {
      return (
        <p className={`font-normal font-inter leading-relaxed text-black ${layout === "vertical"
          ? "text-base md:text-lg lg:text-xl"
          : "text-lg md:text-xl lg:text-xl"
          }`}>
          {description}
        </p>
      );
    }
  };

  if (layout === "vertical") {
    return (
      <section className="w-full bg-white py-12 md:py-16 lg:pb-10 lg:pt-0">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="border-t-2 border-black mb-8 md:mb-12"></div>

          <div className="space-y-6 md:space-y-2 w-[58%]">
            {subtitle && (
              <p className="text-lg md:text-xl font-normal font-inter text-black">
                {subtitle}
              </p>
            )}

            <h1 className={`font-bold  text-black leading-tight ${isLargeTitle
              ? "text-4xl md:text-5xl lg:text-5xl"
              : "text-4xl md:text-5xl lg:text-4xl"
              }`}>
              {title}
            </h1>

            <div className="max-w-4xl">
              {renderDescription()}
            </div>
          </div>

          <div className="border-t-2 border-black mt-8 md:mt-12"></div>
        </div>
      </section>
    );
  }

  // Default horizontal layout
  return (
    <section className="w-full bg-white py-12 md:py-16 lg:py-0">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-0 ">
        <div className="border-t-2 border-black mb-8 md:mb-12"></div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
          <div className="lg:col-span-4">
            <h1 className="text-3xl md:text-4xl lg:text-4xl font-bold text-black">
              {title}
            </h1>
            {title !== "Products" && <AddNewVendor className="flex items-start justify-start mt-2" />}

          </div>

          <div className="lg:col-span-8">
            {renderDescription()}
          </div>
        </div>

        <div className="border-t-2 border-black mt-8 md:mt-12"></div>
      </div>
    </section>
  );
}
