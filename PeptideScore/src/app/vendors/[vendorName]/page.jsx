import { notFound } from "next/navigation";
import DataTable from "@/components/ui/DataTable";
import {
  productDetailsTableConfig2,
  // recentTestsDetailsTableConfig2,
} from "@/config/tableConfigs";

import ProductDesc from "@/components/productDetails/ProductDesc";
import TopVendors from "@/components/productDetails/TopVendors";
import TakeAction from "@/components/productDetails/TakeAction";
import ReviewSection from "@/components/reviews/ReviewFormVendors";
import FooterTop from "@/app/footer-top/page";
import { toast } from "sonner";
import apiService from "@/lib/api";
import { handleFormatDate } from "@/lib/formatDate";
import ForceReviewsSuffix from '@/components/vendors/ForceReviewUrl'

export default async function VendorDetailPage({ params }) {
  // Await params in Next.js 15+
  const resolvedParams = await params;
  const { vendorName } = resolvedParams;

  // Fetch vendor and products associated from backend
  let response = null;
  let backendVendor = null;
  let backendProducts = [];
  try {
    const res = await apiService.getScoreVendorProducts(vendorName);
    if (res.success) {
      response = res.data;
      backendVendor = response.vendor;
      backendProducts = response.products;
    } else {
      notFound();
    }
  } catch (error) {
    console.error('Error fetching backend vendor data:', error);
  }

  // If vendor not found in backend, show 404
  if (!backendVendor) {
    notFound();
  }
  // Create vendor structure from backend data
  const vendor = {
    vendorId: backendVendor.id,
    vendorName: backendVendor.name,
    description: backendVendor.description || '',
    logo: "🔬", // Default logo
    totalSamplesTested: backendVendor.count || 0,
    totalProductsTested: response.total,
    products: backendProducts,
    vendorDomain: backendVendor.vendorDomain || ''
  };

  // Transform backend product data for the table
  const vendorTableData = backendProducts.map((product) => {
    // Use rating if available, otherwise use avg as fallback
    const productRating = product.count > 0 ? product.sum / product.count : 0;

    return {
      name: product.name || '',
      rating: {
        rating:
          productRating >= 7
            ? "A"
            : productRating >= 6
              ? "B"
              : productRating >= 5
                ? "C"
                : productRating >= 4
                  ? "D"
                  : "E",
        label:
          productRating >= 7
            ? "GREAT"
            : productRating >= 6
              ? "GOOD"
              : productRating >= 5
                ? "OKAY"
                : productRating >= 4
                  ? "POOR"
                  : "BAD",
      },
      count: product.count || 0,
      avg: product.count > 0 ? product.sum / product.count : 0,
      min: product.min || 0,
      max: product.max || 0,
      oldest: handleFormatDate(product.oldest) || "No date",
      mostRecent: handleFormatDate(product.latest) || "No date"
    };
  });

  const getLatestTestDate = () => {
    return handleFormatDate(backendVendor.latest) ||
      "No date";
  };

  const getOldestTestDate = () => {
    return handleFormatDate(backendVendor.from) || "No date"
  };

  const getVendorScoreSummary = () => {
    return {
      avg: backendVendor.avg || 0,
      min: backendVendor.min || 0,
      max: backendVendor.max || 0
    };
  };

  const getScoreColor = (score) => {
    if (score >= 7) return "bg-green-500 text-white";
    if (score >= 6 && score <= 6.9) return "bg-[#73C82C] text-white";
    if (score >= 5 && score <= 5.9) return "bg-yellow-500 text-white";
    if (score >= 3 && score <= 4.9) return "bg-red-500 text-white";
    return "bg-red-600 text-white";
  };

  const latestTestDate = getLatestTestDate();

  const oldestTestDate = getOldestTestDate();

  const { avg, min, max } = getVendorScoreSummary();

  // Fetch recent vendor tests from backend
  let recentVendorTests = [];
  try {
    const testsResponse = await apiService.getRecentProductTests(10);
    recentVendorTests = (testsResponse.data || []).map(test => ({
      testDate: handleFormatDate(test.testDate) || "No date",
      certificate: test.certificate || "View",
      testScore: test.testScore || 0,
      label: test.label || '',
      tested: test.tested || '',
      difference: test.difference || '',
      purity: test.purity || '',
      batchId: test.batchId || '',
      container: test.container || '',
      testedAt: test.testedAt || '',
      sentBy: test.sentBy || '',
      identifier: test.identifier || '', // Add identifier for View button
      productName: test.productName || '', // Add product name for ViewButton logic
      vendorName: test.vendorName || '' // Add vendor name for reference
    }));
  } catch (error) {
    console.error('Error fetching recent vendor tests:', error);
  }

  return (
    <>
      {/* <ForceReviewsSuffix vendorName={vendorName} /> */}
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-0 font-inter">
        <div className="">
          <div className="relative">
            <div className="w-full flex flex-wrap md:flex-nowrap items-stretch">
              <ProductDesc
                vendorId={vendor.vendorId}
                vendorName={vendor.vendorName}
                description={vendor.description}
                samplesTested={vendor.totalSamplesTested}
                products={vendor.totalProductsTested}
                logo={vendor.logo}
                type="vendor details"
                verified={backendVendor.status === "claimed" ? true : false}
                vendorDomain={vendor.vendorDomain}
              />

              <TopVendors
                vendorName={vendor.vendorName}
                samplesTested={vendor.totalSamplesTested}
                products={vendor.totalProductsTested}
                latestDate={latestTestDate}
                type="vendor details"
                vendorProducts={backendProducts}
              />

              <TakeAction type="vendor details" vendor={backendVendor} />
            </div>
          </div>
        </div>
      </div>

      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-0 font-inter">
        <div className="border-t-2 border-black py-6">
          <h1 className="text-2xl font-semibold text-black">Products</h1>
        </div>
      </div>

      <div className="container max-w-7xl mx-auto py-0 font-inter">
        <DataTable
          title={productDetailsTableConfig2.title}
          columns={productDetailsTableConfig2.columns}
          data={vendorTableData}
          tableType="productDetails"
          vendorContext={vendor.vendorName}
        />
      </div>

      {/* <div className="container max-w-7xl mx-auto py-0 font-inter">
        <div className="border-t-2 border-black py-6 flex flex-col md:flex-row gap-x-0 md:gap-x-0 justify-between items-start md:items-center">
          <h2 className="text-2xl font-semibold text-black">
            Most recent {vendor.vendorName} tests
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

        <div className="mt-8 mb-4">
          <div className="grid grid-cols-1 sm:grid-cols-8 gap-8">
            <div className="border-t border-black pt-6 sm:col-span-2">
              <div className="flex items-center gap-2">
                <div className="px-4 bg-[#999999] rounded-full">
                  <span className="text-sm font-semibold text-white">
                    {vendor.totalSamplesTested}
                  </span>
                </div>
                <h3 className="text-sm font-semibold text-black mr-4">tests</h3>
                <div className="px-4 bg-[#999999] rounded-full">
                  <span className="text-sm font-semibold text-white">
                    {vendor.totalProductsTested}
                  </span>
                </div>
                <h3 className="text-sm font-semibold text-black">products</h3>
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
                    className={`test-score bg-rating-a ${avg >= 7
                      ? "bg-green-500"
                      : avg >= 6 && avg <= 6.9
                        ? "bg-[#73C82C]"
                        : avg >= 5 && avg <= 5.9
                          ? "bg-yellow-500"
                          : avg >= 3 && avg <= 4.9
                            ? "bg-red-500"
                            : "bg-red-600"
                      } text-stroke-rating-a text-white py-1 px-2 rounded-[80px]`}
                  >
                    {avg}
                  </span>
                  <span className="text-sm font-medium text-[#666666]">
                    MIN
                  </span>
                  <span
                    className={`test-score bg-rating-a ${min >= 7
                      ? "bg-green-500"
                      : min >= 6 && min <= 6.9
                        ? "bg-[#73C82C]"
                        : min >= 5 && min <= 5.9
                          ? "bg-yellow-500"
                          : min >= 3 && min <= 4.9
                            ? "bg-red-500"
                            : "bg-red-600"
                      } text-stroke-rating-a text-white py-1 px-2 rounded-[80px]`}
                  >
                    {min}
                  </span>
                  <span className="text-sm font-medium text-[#666666]">
                    MAX
                  </span>
                  <span
                    className={`test-score bg-rating-a ${max >= 7
                      ? "bg-green-500"
                      : max >= 6 && max <= 6.9
                        ? "bg-[#73C82C]"
                        : max >= 5 && max <= 5.9
                          ? "bg-yellow-500"
                          : max >= 3 && max <= 4.9
                            ? "bg-red-500"
                            : "bg-red-600"
                      } text-stroke-rating-a text-white py-1 px-2 rounded-[80px]`}
                  >
                    {max}
                  </span>
                </div>
              </div>
            </div>
            <div className="border-t border-black pt-6 sm:col-span-3">
              <div className="flex flex-wrap items-center gap-4">
                <h3 className="text-sm font-semibold text-black">First</h3>
                <div className="flex items-center gap-2">
                  <span className="px-4 py-1 bg-[#999999] rounded-3xl text-sm font-semibold text-white">
                    {handleFormatDate(oldestTestDate) === "Invalid Date" ? "No date available" : handleFormatDate(oldestTestDate)}
                  </span>
                </div>
                <h3 className="text-sm font-semibold text-black">Last</h3>
                <div className="flex items-center gap-2">
                  <span className="px-4 py-1 bg-[#999999] rounded-3xl text-sm font-semibold text-white">
                    {handleFormatDate(latestTestDate) === "Invalid Date" ? "No date available" : handleFormatDate(latestTestDate)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <DataTable
          title={recentTestsDetailsTableConfig2.title}
          columns={recentTestsDetailsTableConfig2.columns}
          data={recentVendorTests}
          tableType="productDetails"
        />*/}
      <div className="border-t border-black pt-6  px-4 sm:px-6 lg:px-8 mt-6 lg:mb-28 md:mb-16 mb-10 font-inter">
        <div className="flex w-full align-middle justify-start min-h-52">
          <ReviewSection title={"About this vendor"} targetId={backendVendor.id} type={'vendor'} />
        </div>
      </div>

      {/* <div className="px-4 sm:px-6 lg:px-8 mt-6 lg:mb-28 md:mb-16 mb-10 font-inter">
          <h3 className="text-base font-semibold leading-7 text-gray-900">
            Corrections
          </h3>
          <dl className="mt-2 space-y-1 text-sm text-gray-600">
            <div>
              <dt>17 Apr 2025: NextechLabs</dt>
              <dd className="ml-4">
                Lab A test 27 Feb 2025, lab C test 28 Feb 2025, lab B test 30
                Mar 2025: updated batch claim quantity, label claim was clear,
                erroneously listed 10mg.
              </dd>
            </div>
          </dl>
        </div> 
      {/* </div>  */}

      <FooterTop />
    </>
  );
}
