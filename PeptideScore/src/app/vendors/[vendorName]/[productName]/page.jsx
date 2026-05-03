
import Link from "next/link";
import apiService from "@/lib/api";
// import { recentTestsDetailsTableConfig } from "@/config/tableConfigs";
// import DataTable from "@/components/ui/DataTable";
import FooterTop from "@/components/ui/FooterTop";
import ReviewForm from "@/components/reviews/ReviewFormVendors";
import ClaimButton from "@/components/vendors/ClaimButton";
import { unslugify } from "@/lib/slugify";
import VerifiedButton from "@/components/vendors/VerifiedButton";
import DomainButton from "@/components/vendors/DomainButton";
import ReviewModalClient from "@/components/modals/ReviewModalClient";
import EditProfileDescription from "@/components/vendors/EditProfileDescription";
import { handleFormatDate } from "@/lib/formatDate";
import ProductResultsTable from "@/components/vendor-product-table/ProductResultsTable";
import ForceReviewsSuffix from "@/components/vendors/ForceReviewUrl";
import { getRatingInfo } from "@/lib/utils"


// Helper: Format test data for display
const formatTestData = (test, decodedProductName, decodedVendorName) => ({
  testDate: handleFormatDate(test.testDate),
  certificate: test.certificate || "View",
  testScore: test.testScore || 0,
  label: test.label || "",
  tested: test.tested || "",
  difference: test.difference || "",
  purity: test.purity || "",
  batchId: test.batchId || "",
  container: test.container || "",
  testedAt: test.testedAt || "",
  sentBy: test.sentBy || "",
  identifier: test.identifier || "",
  productName: test.productName || decodedProductName,
  vendorName: test.vendorName || decodedVendorName,
});

// Helper: Create default vendor data structure
const createDefaultVendorData = (decodedVendorName) => ({
  id: "",
  name: decodedVendorName,
  rating: 3.5,
  description: "",
  count: 1,
  location: "Unknown",
  vendorDomain: "",
  createdAt: new Date(),
  updatedAt: new Date(),
  status: "unclaimed",
});

export default async function VendorProductPage({ params }) {
  // Await params in Next.js 15+
  const resolvedParams = await params;
  const { vendorName, productName } = resolvedParams;
  const decodedVendorName = decodeURIComponent(vendorName).replace(/-reviews/g, '');
  const decodedProductName = decodeURIComponent(productName);
  let productResult = []

  try {
    const response = await apiService.getProductTestsByProductAndVendor(vendorName, productName);
    if (response.success) {
      productResult = response.data || [];
    }
  } catch (error) {
    //TODO-> manage with some notification this error
    console.error("Error fetching getProductTestsByProductAndVendor tests:", error);

  }
  let vendorData = createDefaultVendorData(decodedVendorName);
  let productData = null;
  let otherVendors = [];

  try {
    const [vendorRes, productRes, productsWithVendorsRes] = await Promise.all([
      apiService.getVendorByVendorName(unslugify(vendorName)),
      apiService.getProducts(),
      apiService.getProductsWithVendorsById(productName),
    ]);

    vendorData = vendorRes?.data || vendorData;

    productData =
      productRes?.data?.find(
        (p) => p.name.toLowerCase() === decodedProductName.toLowerCase()
      ) || null;

    if (productsWithVendorsRes?.success) {
      otherVendors = productsWithVendorsRes.data?.vendors.slice(0, 3) || [];
    }
  } catch (error) {
    console.error("Error fetching vendor-product data:", error);
  }

  // if (!vendorData || !productData) {
  //   // Create fallback vendor data if vendor doesn't exist but product does
  //   if (!vendorData && productData) {
  //     vendorData = {
  //       name: decodedVendorName,
  //       rating: 3.5, // Default rating
  //       description: `${decodedVendorName} is a peptide vendor offering ${decodedProductName}.`,
  //       count: 1,
  //       location: "Unknown",
  //       website: "",
  //       createdAt: new Date(),
  //       updatedAt: new Date(),
  //     };
  //   } else {
  //     notFound();
  //   }
  // }

  if (!vendorData) {
    notFound();
    // Create fallback vendor data if vendor doesn't exist but product does
  }


  // Calculate rating details
  const rating = vendorData?.rating || 0;
  const ratingInfo = getRatingInfo(rating);

  // Format dates
  let dates = ""
  let lastDate = ""
  let count = 0
  if (productResult.length > 0) {
    const rows = productResult[0]?.results;
    dates = rows.map((r) => (r.date ? new Date(r.date) : null)).filter(Boolean);
    lastDate = dates.length ? new Date(Math.max(...dates.map((d) => d.getTime()))) : null;
    count = productResult[0]?.results.length
  }
  // Fetch product-specific test data from backend
  let productTestData = [];
  try {
    const testsResponse = await apiService.getProductTestsByProduct(decodedProductName);
    productTestData = (testsResponse.data || []).map((test) =>
      formatTestData(test, decodedProductName, decodedVendorName)
    );
  } catch (error) {
    console.error('Error fetching product test data:', error);
  }

  return (
    <>
      {/* <ForceReviewsSuffix vendorName={vendorName} /> */}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-0">
        <div className="space-y-0">
          <div className="mt-0 lg:mt-6">
            <div className="w-full">
              <div className="w-full flex flex-wrap md:flex-nowrap">
                {/* Main Content */}
                <div className="w-full md:w-[640px] pt-0 md:pt-10 border-t-0 border-black">
                  <div className="flex flex-col md:flex-row items-start gap-6">
                    <div className="w-20 h-20 shrink-0">
                      <span className="text-green-600 font-bold text-6xl">
                        🔬
                      </span>
                    </div>
                    <div className="flex-1">
                      <h1 className="text-xl md:text-2xl font-semibold text-black">
                        {decodedVendorName} {vendorData?.status === "claimed" && (
                          <VerifiedButton />
                        )} <br />
                        <span className="text-4xl leading-[44px]">
                          {decodedProductName}
                        </span>
                      </h1>
                      <div className="mt-3">
                        <div className="flex items-start justify-start flex-col gap-3 text-[14px] text-gray-800 pb-3">
                          {vendorData.description === ""
                            ? <p>No description available for this vendor. Please check back later for more details.</p>
                            : <p>{vendorData.description}</p>} <EditProfileDescription vendorId={vendorData.id} currentDescription={vendorData.description} />
                        </div>
                        <div className="flex items-center justify-start gap-3 mb-2">
                          <ReviewModalClient targetId={vendorName} type={'vendor'} />
                          {vendorData.vendorDomain !== '' && vendorData.vendorDomain !== null ? (
                            <DomainButton link={vendorData.vendorDomain} />
                          ) : null}
                        </div>
                      </div>

                      {otherVendors.length > 0 && (
                        <div className="mt-4 border-t border-gray-300 pt-4 pb-8 order-2 md:order-none hidden md:block">
                          <p className="leading-7">
                            Other{" "}
                            <a
                              className="text-blue-600 hover:underline"
                              href={`/products/${decodedProductName}`}
                            >
                              {decodedProductName}
                            </a>{" "}
                            tests from top-rated vendors:
                          </p>
                          <div className="mt-4 text-sm flex flex-wrap gap-2">
                            {otherVendors.map((vendor, index) => {
                              const vendorRatingInfo = getRatingInfo(
                                vendor.sum
                              );

                              return (
                                <div
                                  key={index}
                                  className="inline-flex items-center gap-1.5"
                                >
                                  <a
                                    className="text-blue-600 hover:underline"
                                    href={`/vendors/${encodeURIComponent(
                                      vendor.name
                                    )}-reviews/${encodeURIComponent(decodedProductName)}`}
                                  >
                                    {vendor.name}
                                  </a>
                                  <div
                                    className="w-6 h-6 rounded-full flex items-center justify-center"
                                    style={{
                                      backgroundColor: vendorRatingInfo.color,
                                    }}
                                  >
                                    <span className="text-white text-sm font-semibold">
                                      {vendorRatingInfo.grade}
                                    </span>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Sidebar */}

                <div className="w-full md:w-[672px] md:ml-6">
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-0">
                    <div className="md:col-span-8 pt-0 pb-8 lg:pb-0 lg:pt-10 lg:border-t-0 lg:border-black">
                      <div className="flex flex-col w-full items-start gap-4 p-4 bg-gray-50 rounded-lg border border-solid border-gray-300">
                        <header className="flex items-start justify-between relative self-stretch w-full">
                          <div className="relative flex-1 font-bold text-black text-base uppercase leading-[18px]">
                            Peptide Score™
                          </div>
                          <div className="absolute right-0 top-0 text-gray-500 text-sm font-semibold">
                            <div className="inline-flex items-center">
                              <span></span>
                              <div className="ml-2">
                                <button
                                  type="button"
                                  aria-label="Rating information"
                                  className="group"
                                >
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    strokeWidth="1.5"
                                    stroke="currentColor"
                                    className="h-5 w-5"
                                  >
                                    <path
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 5.25h.008v.008H12v-.008Z"
                                    ></path>
                                  </svg>
                                </button>
                              </div>
                            </div>
                          </div>
                        </header>
                        <div className="relative self-stretch w-full h-px bg-black"></div>
                        <div className="flex items-start gap-4 relative self-stretch w-full">
                          <div className="relative">
                            <div className="relative w-40 h-16 ">
                              <div
                                className="absolute w-full h-full rounded-full"
                                style={{ backgroundColor: ratingInfo.color }}
                              >
                                <div className="absolute w-[65px] h-[65px] left-0 top-0 rounded-full border border-solid border-white "></div>
                                <div className="absolute left-[18px] top-[13px] text-[40px] leading-10 font-semibold text-white text-center">
                                  {ratingInfo.grade}
                                </div>
                                <div className="relative top-[24px] ml-[55px] text-[14px] font-medium text-white text-base tracking-[0.32px] leading-4 text-center whitespace-nowrap">
                                  {ratingInfo.label}
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="flex flex-col items-start gap-1 relative flex-1 grow">
                            <div className="relative self-stretch font-semibold text-black text-xl leading-tight">
                              {decodedVendorName}
                            </div>
                            <div className="relative self-stretch font-semibold text-black text-xl leading-tight">
                              {decodedProductName}
                            </div>
                            <div className="relative self-stretch text-black text-xs font-normal leading-tight">
                              Tested {count || 0} Samples
                            </div>
                            <div className="relative self-stretch text-gray-600 text-xs font-normal leading-tight">
                              Last test {handleFormatDate(lastDate)}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="md:col-span-4 pt-4 lg:pt-10 border-t-0 border-black md:ml-6">
                      <div className="flex flex-col gap-4">
                        <h2 className="text-sm font-bold text-zinc-700 uppercase">
                          Take Action
                        </h2>
                        <div className="relative">
                          <ClaimButton vendor={vendorData} />
                          {/* <button className="flex items-center space-x-2 px-3 py-1 rounded-full transition-colors bg-blue-600 text-white hover:bg-blue-700">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            height="20px"
                            viewBox="0 -960 960 960"
                            width="20px"
                            fill="currentColor"
                          >
                            <path d="M480-492Zm-.21 396Q450-96 429-117.15T408-168h144q0 30-21.21 51t-51 21ZM732-432v-111H624v-66h108v-111h72v111h108v66H804v111h-72ZM192-216v-72h48v-240q0-87 53.5-153T432-763v-53q0-20 14-34t34-14q20 0 34 14t14 34v53q23 5 44.5 13.5T614-728q-12.81 12.73-23.06 27.73-10.25 15-17.94 32.27-20-13-43.5-20.5T480-696q-70 0-119 49t-49 119v240h336v-108q17 11 34.5 18.5T720-365v77h48v72H192Z"></path>
                          </svg>
                          <span>Get notified</span>
                        </button> */}
                        </div>
                        <div className="flex flex-col gap-2">
                          <Link href="/researcher" className="border-2 border-[#2563eb] text-[#2563eb] w-auto self-start px-3 py-1 inline-flex items-center gap-2 rounded-full hover:bg-blue-50 transition-colors cursor-pointer">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              height="21px"
                              viewBox="0 -960 960 960"
                              width="21px"
                              fill="#2663ec"
                            >
                              <path d="M240-80q-33 0-56.5-23.5T160-160v-400q0-33 23.5-56.5T240-640h40v-80q0-83 58.5-141.5T480-920q83 0 141.5 58.5T680-720v80h40q33 0 56.5 23.5T800-560v400q0 33-23.5 56.5T720-80H240Zm0-80h480v-400H240v400Zm240-120q33 0 56.5-23.5T560-360q0-33-23.5-56.5T480-440q-33 0-56.5 23.5T400-360q0 33 23.5 56.5T480-280ZM360-640h240v-80q0-50-35-85t-85-35q-50 0-85 35t-35 85v80ZM240-160v-400 400Z"></path>
                            </svg>
                            <span className="text-sm font-semibold">
                              Researcher
                            </span>
                          </Link>
                          <p className="text-xs text-zinc-500">
                            Request <strong>Full Data Access</strong> to the
                            PeptideScore database of peptide tests.
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="md:col-span-12 border-t border-gray-300 mt-4 pt-4">
                      <div className="flex flex-col md:flex-row justify-between items-start">
                        <div className="md:pr-6 md:w-3/4">
                          <h3 className="font-bold text-zinc-700 text-sm uppercase">
                            Free peptide testing
                          </h3>
                          <p className="mt-2 text-sm text-gray-600 pb-6">
                            Mail in a sample (US only) to get confidence for the
                            specific vials you have, and contribute to identifying
                            unsafe supply chains, so other people can avoid risky
                            and costly mistakes.
                          </p>
                        </div>
                        <div className="mt-4 md:mt-0 md:w-1/4 flex justify-end">
                          <a
                            className="inline-flex items-center gap-2.5 px-3 py-1 border-2 border-[#2563eb] text-[#2563eb] rounded-full whitespace-nowrap text-sm"
                            href="/free-sample-test?i=pvi"
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              height="21"
                              viewBox="0 -960 960 960"
                              width="21"
                              fill="blue"
                            >
                              <path d="M480-80q-83 0-141.5-58.5T280-280v-360q-33 0-56.5-23.5T200-720v-80q0-33 23.5-56.5T280-880h400q33 0 56.5 23.5T760-800v80q0 33-23.5 56.5T680-640v360q0 83-58.5 141.5T480-80ZM280-720h400v-80H280v80Zm200 560q50 0 85-35t35-85H480v-80h120v-80H480v-80h120v-120H360v360q0 50 35 85t85 35Z"></path>
                            </svg>
                            Test My Sample
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12">
            <div className="border-t-2 border-black py-6 flex flex-col md:flex-row gap-x-0 md:gap-x-0 justify-between items-start md:items-center">
              <h2 className="text-2xl font-semibold text-black">
                All {decodedProductName} tests from {decodedVendorName}
              </h2>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0 rounded-full border border-solid border-zinc-400 mt-8 md:mt-0">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  height="24px"
                  viewBox="0 -960 960 960"
                  width="24px"
                  fill="#1f1f1f"
                >
                  <path d="m438-338 226-226-57-57-169 169-84-84-57 57 141 141Zm42 258q-139-35-229.5-159.5T160-516v-244l320-120 320 120v244q0 152-90.5 276.5T480-80Zm0-84q104-33 172-132t68-220v-189l-240-90-240 90v189q0 121 68 220t172 132Zm0-316Z"></path>
                </svg>
                <p className="text-sm font-medium text-black">
                  Samples are tested in commercial labs
                </p>
              </div>
            </div>


            {/* <div className="grid grid-cols-1 sm:grid-cols-8 gap-8">
            <div className="border-t border-black pt-6 sm:col-span-2">
              <div className="flex items-center gap-4">
                <h3 className="text-sm font-semibold text-black">
                  Tests Count
                </h3>
                <div className="px-4 bg-[#999999] rounded-full">
                  <span className="text-sm font-semibold text-white">
                    {vendorData?.count || 0}
                  </span>
                </div>
              </div>
            </div>
            <div className="border-t border-black pt-6 sm:col-span-3">
              <div className="flex flex-wrap items-center gap-4">
                <h3 className="text-sm font-semibold text-black">Scores</h3>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-[#666666]">
                    AVG
                  </span>
                  <span
                    className={`rounded-[9999px] text-white text-stroke-rating-a test-score ${vendorData?.avg >= 7
                      ? "bg-[#0E8A4A]"
                      : vendorData?.avg >= 5
                        ? "bg-[#FFB800]"
                        : vendorData?.avg >= 3
                          ? "bg-[#F47216]"
                          : "bg-[#EF3120]" || 0
                      }`}
                  >
                    {vendorData?.avg || 0}
                  </span>
                  <span className="text-sm font-medium text-[#666666]">
                    MIN
                  </span>
                  <span
                    className={`rounded-[9999px] text-white text-stroke-rating-a test-score ${vendorData?.min >= 7
                      ? "bg-[#0E8A4A]"
                      : vendorData?.min >= 5
                        ? "bg-[#FFB800]"
                        : vendorData?.min >= 3
                          ? "bg-[#F47216]"
                          : "bg-[#EF3120]"
                      }`}
                  >
                    {vendorData?.min || 0}
                  </span>
                  <span className="text-sm font-medium text-[#666666]">
                    MAX
                  </span>
                  <span
                    className={`rounded-[9999px] text-white text-stroke-rating-a test-score ${vendorData?.max >= 7
                      ? "bg-[#0E8A4A]"
                      : vendorData?.max >= 5
                        ? "bg-[#FFB800]"
                        : vendorData?.max >= 3
                          ? "bg-[#F47216]"
                          : "bg-[#EF3120]"
                      }`}
                  >
                    {vendorData?.max || 0}
                  </span>
                </div>
              </div>
            </div>
            <div className="border-t border-black pt-6 sm:col-span-3">
              <div className="flex items-center gap-4">
                <h3 className="text-sm font-semibold text-black">Last</h3>
                <div className="px-4 bg-[#999999] rounded-3xl">
                  <span className="text-sm font-semibold text-white">
                    {handleFormatDate(lastTestDate) === "Invalid Date" ? "No date available" : handleFormatDate(lastTestDate)}
                  </span>
                </div>
                <h3 className="text-sm font-semibold text-black">First</h3>
                <div className="px-4 bg-[#999999] rounded-3xl">
                  <span className="text-sm font-semibold text-white">
                    {handleFormatDate(firstTestDate) === "Invalid Date" ? "No date available" : handleFormatDate(firstTestDate)}
                  </span>
                </div>
              </div>
            </div>
          </div> */}
          </div>
        </div>

        <div className="mt-12">
          {productResult?.length > 0 ? (
            productResult.map((result, index) => (
              <ProductResultsTable key={result.id || index} result={result} />
            ))
          ) : (
            <p className="text-gray-500 italic">No Test Result Added</p>
          )}
        </div>


        {/* <DataTable
        title={recentTestsDetailsTableConfig.title}
        columns={recentTestsDetailsTableConfig.columns}
        data={productTestData}
        tableType="productDetails"
      /> */}
        {vendorData?.name ? (
          <ReviewForm type="vendor" targetId={vendorData.id} />
        ) : (
          <p className="text-center italic text-gray-600 text-sm">Loading vendor information...</p>
        )}
        <FooterTop />
      </div>
    </>

  );
}
