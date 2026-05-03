"use client";
import { useEffect, useState, useCallback } from "react";
import DataTable from "@/components/ui/DataTable";
import {
  productDetailsTableConfig2,
  recentTestsDetailsTableConfig2,
} from "@/config/tableConfigs";
import ProductDesc from "@/components/productDetails/ProductDesc";
import TopVendors from "@/components/productDetails/TopVendors";
import TakeAction from "@/components/productDetails/TakeAction";
import FooterTop from "@/app/footer-top/page";
import { useLivePreview } from "@payloadcms/live-preview-react";
import { handleFormatDate } from "@/lib/formatDate";
import apiService from "@/lib/api";

export default function VendorPreview({ initialData }) {
  const [vendorData, setVendorData] = useState(initialData);
  const [backendProducts, setBackendProducts] = useState([]);

  // Hook of live preview
  const { data: liveData } = useLivePreview({
    initialData: initialData,
    serverURL: process.env.NEXT_PUBLIC_PAYLOAD_URL,
    depth: 2,
    collection: "vendors",
  });
  const handleGetProducts = useCallback(async () => {
    try {
      const productResponse = await apiService.getProducts();
      setBackendProducts(productResponse.data || []);
    } catch (error) {
      console.error("Error fetching backend product data:", error);
    }
  }, []);

  useEffect(() => {
    if (liveData) {
      setVendorData(liveData);
      handleGetProducts();
    }
  }, [liveData]);

  if (!vendorData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading vendor data...
      </div>
    );
  }

  const vendorTableData =
    backendProducts.map((product, index) => {
      const productRating = product?.rating || product?.avg || 0;

      return {
        name: product?.name || "",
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
        count: product?.count || 0,
        avg: product?.avg || 0,
        min: product?.min || 0,
        max: product?.max || 0,
        oldest: handleFormatDate(product?.oldest),
        mostRecent: handleFormatDate(product?.latest),
      };
    }) || [];

  const latestTestDate = vendorData?.to
    ? new Date(vendorData.to).toISOString().split("T")[0]
    : "N/A";

  const oldestTestDate = vendorData?.from
    ? new Date(vendorData.from).toISOString().split("T")[0]
    : "N/A";

  const vendorScoreSummary = {
    avg: vendorData?.avg || 0,
    min: vendorData?.min || 0,
    max: vendorData?.max || 0,
  };

  const getScoreColor = (score) => {
    if (score >= 7) return "bg-green-500 text-white";
    if (score >= 6 && score <= 6.9) return "bg-[#73C82C] text-white";
    if (score >= 5 && score <= 5.9) return "bg-yellow-500 text-white";
    if (score >= 3 && score <= 4.9) return "bg-red-500 text-white";
    return "bg-red-600 text-white";
  };

  const recentVendorTests =
    vendorData?.recentTests?.map((test) => ({
      testDate: handleFormatDate(test?.testDate),
      certificate: test?.certificate || "View",
      testScore: test?.testScore || 0,
      label: test?.label || "",
      tested: test?.tested || "",
      difference: test?.difference || "",
      purity: test?.purity || "",
      batchId: test?.batchId || "",
      container: test?.container || "",
      testedAt: test?.testedAt || "",
      sentBy: test?.sentBy || "",
      identifier: test?.identifier || "",
      productName: test?.productName || "",
      vendorName: test?.vendorName || "",
    })) || [];

  return (
    <article>
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-0 font-inter">
        <div className="">
          <div className="relative">
            <div className="w-full flex flex-wrap md:flex-nowrap items-stretch">
              <ProductDesc
                vendorName={
                  vendorData?.name || vendorData?.vendorName || "Unknown Vendor"
                }
                description={vendorData?.description || ""}
                samplesTested={vendorData?.totalProductsTested}
                products={vendorData?.products?.length || 0}
                logo="🔬"
                type="vendor details"
              />

              <TopVendors
                vendorName={
                  vendorData?.name || vendorData?.vendorName || "Unknown Vendor"
                }
                samplesTested={vendorData?.count || 0}
                products={backendProducts.length || 0}
                latestDate={latestTestDate}
                type="vendor details"
              />

              <TakeAction type="vendor details" />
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
          vendorContext={vendorData?.name || vendorData?.vendorName}
        />
      </div>

      <div className="container max-w-7xl mx-auto py-0 font-inter">
        <div className="border-t-2 border-black py-6 flex flex-col md:flex-row gap-x-0 md:gap-x-0 justify-between items-start md:items-center">
          <h2 className="text-2xl font-semibold text-black">
            Most recent {vendorData?.name || vendorData?.vendorName} tests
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
                    {vendorData?.count || 0}
                  </span>
                </div>
                <h3 className="text-sm font-semibold text-black mr-4">tests</h3>
                <div className="px-4 bg-[#999999] rounded-full">
                  <span className="text-sm font-semibold text-white">
                    {vendorData?.products?.length || 0}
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
                    className={`test-score py-1 px-2 rounded-[80px] ${getScoreColor(vendorScoreSummary.avg)}`}
                  >
                    {vendorScoreSummary.avg}
                  </span>
                  <span className="text-sm font-medium text-[#666666]">
                    MIN
                  </span>
                  <span
                    className={`test-score py-1 px-2 rounded-[80px] ${getScoreColor(vendorScoreSummary.min)}`}
                  >
                    {vendorScoreSummary.min}
                  </span>
                  <span className="text-sm font-medium text-[#666666]">
                    MAX
                  </span>
                  <span
                    className={`test-score py-1 px-2 rounded-[80px] ${getScoreColor(vendorScoreSummary.max)}`}
                  >
                    {vendorScoreSummary.max}
                  </span>
                </div>
              </div>
            </div>
            <div className="border-t border-black pt-6 sm:col-span-3">
              <div className="flex flex-wrap items-center gap-4">
                <h3 className="text-sm font-semibold text-black">First</h3>
                <div className="flex items-center gap-2">
                  <span className="px-4 py-1 bg-[#999999] rounded-3xl text-sm font-semibold text-white">
                    {oldestTestDate}
                  </span>
                </div>
                <h3 className="text-sm font-semibold text-black">Last</h3>
                <div className="flex items-center gap-2">
                  <span className="px-4 py-1 bg-[#999999] rounded-3xl text-sm font-semibold text-white">
                    {latestTestDate}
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
        />

        <div className="px-4 sm:px-6 lg:px-8 mt-6 lg:mb-28 md:mb-16 mb-10 font-inter">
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
      </div>

      <FooterTop />

      <div className="fixed bottom-4 right-4 bg-blue-500 text-white px-4 py-2 rounded-lg shadow-lg z-50">
        <p>
          <strong>Preview Mode:</strong> Changes will be reflected automatically
        </p>
        <p>
          <strong>Status:</strong> {vendorData?._status || "published"}
        </p>
      </div>
    </article>
  );
}
