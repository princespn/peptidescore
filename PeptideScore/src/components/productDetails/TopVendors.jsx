"use client";
import { VendorRatingRange } from "@/components/ui/VendorRating";
export default function TopVendors({
  type = "vendor details",
  title = "Vendors",
  vendorName = "",
  samplesTested = "",
  products = "",
  latestDate = "",
  vendors = [],
  vendorProducts = []
}) {
  const currentDate = new Date().toISOString().split("T")[0];
  const topVendors = [...vendors]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 3);

  return (
    <div className="w-full md:w-[416px] mx-6 md:pt-6 mb-4 pt-0 pb-6 md:pb-6 md:border-t-2 md:border-black font-inter">
      {type === "vendor details" ? (
        <div className="p-4 bg-gray-50 rounded-lg outline-offset-[-1px] outline-gray-200 flex flex-col justify-start items-start gap-4 w-full sm:w-96">
          <div className="relative self-stretch flex justify-between items-start">
            <div className="flex-1 text-black text-sm font-bold uppercase leading-tight tracking-tight">
              PeptideScore Vendor Profile
            </div>
            <div className="absolute right-0 top-0 text-gray-500 font-semibold text-sm">
              <div className="inline-flex items-center">
                <span></span>
                <div className="group relative inline-block ml-2">
                  <button
                    type="button"
                    aria-label="Information"
                    className="text-gray-400 hover:text-gray-500 focus:outline-none cursor-pointer"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth="1.5"
                      stroke="currentColor"
                      className="h-5 w-5 ml-1"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 5.25h.008v.008H12v-.008Z"
                      ></path>
                    </svg>
                  </button>
                  <div className="absolute z-10 hidden group-hover:block w-80 p-4 mt-1 text-[10px] text-left text-white bg-gray-800 border border-gray-600 rounded-lg shadow-lg font-inter">
                    <p className="mb-3 font-medium text-[14px]">
                      These Peptide Score Ratings are calculated from the test
                      scores of samples sourced from {vendorName}, and factor:
                    </p>
                    <ul className="mb-3 space-y-1 list-disc list-inside text-[14px]">
                      <li>The average of all test scores</li>
                      <li>The worst-rated test</li>
                      <li>The total number of tests</li>
                    </ul>
                    <p className="text-[14px]">
                      The ratings are updated when new tests are added to the
                      PeptideScore database.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="self-stretch h-px bg-black w-full"></div>
          <div className="self-stretch flex justify-start items-start gap-4 w-full">
            <div className="inline-flex flex-col items-start">
              <VendorRatingRange products={vendorProducts} />
            </div>
            <div className="flex-1 flex flex-col justify-start items-start gap-4">
              <div className="self-stretch text-black text-xl font-semibold leading-tight tracking-tight">
                {vendorName}
              </div>
              {/* <div className="self-stretch text-black text-sm font-normal leading-tight tracking-tight">
                Tracking {products} products
              </div>
              <div className="self-stretch text-black text-sm font-normal leading-tight tracking-tight">
                {samplesTested} total samples tested
              </div>
              <div className="self-stretch text-gray-500 text-sm font-normal leading-tight tracking-tight">
                Last test {latestDate}
              </div> */}
            </div>
          </div>
        </div>
      ) : (
        <div className="flex flex-col w-full items-start gap-2 p-4 relative bg-gray-50 rounded-lg border border-gray-200 h-full">
          <div className="relative self-stretch flex justify-between items-start w-full">
            <div className="flex-1 font-semibold text-black text-base uppercase leading-tight tracking-tight">
              PeptideScore Top 3™ - <span className="">{currentDate}</span>
            </div>
            <div className="absolute right-0 top-0 text-gray-500 font-semibold text-sm">
              <div className="inline-flex items-center">
                <span></span>
                <div className="ml-2">
                  <div className="group relative inline-block">
                    <button
                      type="button"
                      aria-label="Information"
                      className="text-gray-400 hover:text-gray-500 focus:outline-none cursor-pointer"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth="1.5"
                        stroke="currentColor"
                        className="h-5 w-5 ml-1"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 5.25h.008v.008H12v-.008Z"
                        ></path>
                      </svg>
                    </button>
                    <div className="absolute z-10 hidden group-hover:block w-80 p-4 mt-1 text-[10px] text-left text-white bg-gray-800 border border-gray-600 rounded-lg shadow-lg font-inter">
                      <p className="mb-3 font-medium text-[14px]">
                        These Peptide Score Ratings are calculated from the test
                        scores of {title} samples sourced from each vendor,
                        and factor:
                      </p>
                      <ul className="mb-3 space-y-1 list-disc list-inside text-[14px]">
                        <li>The average of all test scores</li>
                        <li>The worst-rated test</li>
                        <li>The total number of tests</li>
                      </ul>
                      <p className="text-[14px]">
                        Top vendors are those with a confident rating, based
                        on a higher number of samples tested.
                      </p>
                      <p className="text-[14px] mt-2">
                        The ratings are updated when new tests are added to
                        the PeptideScore database.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="self-stretch w-full h-px bg-black"></div>
          <div className="flex items-center justify-center gap-2 relative self-stretch w-full">
            <div className="relative flex-1 font-semibold text-black text-2xl leading-tight">
              {title}
            </div>
          </div>
          {topVendors.map((vendor, index) => {
            return (
              <>
                <a
                  className="flex items-center gap-2 relative self-stretch w-full cursor-pointer hover:bg-gray-50"
                  href={`/products/${title.toLowerCase()}/${(vendor.name || vendor.vendorName)
                    .toLowerCase()
                    .split(" ")
                    .join("-")}`}
                >
                  <div className="flex flex-col w-5 h-5 items-center justify-center gap-2 px-2 py-2 bg-black">
                    <div className="relative w-fit font-bold text-white text-sm tracking-[0.72px] leading-6 whitespace-nowrap">
                      {index + 1}
                    </div>
                  </div>
                  <div className="flex flex-col items-start justify-center relative flex-1 self-stretch">
                    <div className="relative self-stretch font-semibold text-black text-sm leading-normal">
                      {vendor.name || vendor.vendorName}
                    </div>
                  </div>
                  <div
                    className={`flex flex-col items-start gap-4 relative ${vendor.rating >= 4
                      ? "bg-[#0E8A4A]"
                      : vendor.rating >= 3 && vendor.rating <= 3.9
                        ? "bg-[#73C82C]"
                        : vendor.rating >= 2 && vendor.rating <= 2.9
                          ? "bg-[#FFB800]"
                          : vendor.rating >= 0 && vendor.rating <= 1.9
                            ? "bg-[#F47216]"
                            : ""
                      } rounded-[100px]`}
                  >
                    <div className="relative w-[100px] h-[31px] ">
                      <div className="absolute w-full h-full bg-rating-c rounded-full">
                        <div className="absolute w-[32px] h-[32px] left-0 top-0 rounded-full border border-solid border-white "></div>
                        <div className="absolute left-2.5 top-[7px] text-lg tracking-[0.54px] leading-[18px] font-semibold text-white text-center">
                          {vendor.rating >= 7
                            ? "A"
                            : vendor.rating >= 6
                              ? "B"
                              : vendor.rating >= 5
                                ? "C"
                                : vendor.rating >= 4
                                  ? "D"
                                  : "E"}
                        </div>
                        <div className="relative top-[7px] ml-[25px] font-medium text-white text-[14px] tracking-[0.54px] leading-[18px] text-center whitespace-nowrap">
                          {vendor.rating >= 7
                            ? "GREAT"
                            : vendor.rating >= 6
                              ? "GOOD"
                              : vendor.rating >= 5
                                ? "OKAY"
                                : vendor.rating >= 4
                                  ? "POOR"
                                  : "BAD"}
                        </div>
                      </div>
                    </div>
                  </div>
                </a>
                <div className="self-stretch w-full h-px bg-gray-200"></div>
              </>
            );
          })}
        </div>
      )}
  
    </div>
  );
}
