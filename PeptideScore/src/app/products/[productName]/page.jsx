import { notFound } from "next/navigation";
import DataTable from "@/components/ui/DataTable";
import {
  productDetailsTableConfig,
  recentTestsDetailsTableConfig,
} from "@/config/tableConfigs";

import ProductDesc from "@/components/productDetails/ProductDesc";
import TopVendors from "@/components/productDetails/TopVendors";
import TakeAction from "@/components/productDetails/TakeAction";
import FooterTop from "@/components/ui/FooterTop";
import apiService from "@/lib/api";
import { handleFormatDate } from "@/lib/formatDate";

export default async function ProductDetailPage({ params }) {
  // Await params in Next.js 15+
  const resolvedParams = await params;
  const { productName } = resolvedParams;
  const decodedProductName = decodeURIComponent(productName);

  // Fetch product data from backend
  let responseData = null;
  let responseDataProducts = null;
  let responseDataVendors = [];
  try {
    const response = await apiService.getProductsWithVendorsById(decodedProductName)
    if (response.success) {
      responseData = response.data;
      responseDataProducts = responseData.product;
      responseDataVendors = responseData.vendors;
    } else {

      notFound();
    }
  } catch (error) {
    console.error('Error fetching backend product data:', error);
  }

  // If product not found in backend, show 404
  if (!responseData) {
    notFound();
  }

  // Create product structure from backend data
  const product = {
    name: responseDataProducts.name,
    description: responseDataProducts.description || '',
    samples: responseDataProducts.count || 0,
    vendorLine: `See vendors for ${responseDataProducts.name}`,
    purityFrom: 0,
    purityTo: 100,
    diverge: 0,
    logo: "🔬"
  };

  // Fetch recent product tests from backend
  let recentProductTests = [];
  try {
    const testsResponse = await apiService.getRecentProductTests(10);
    recentProductTests = (testsResponse.data || []).map(test => ({
      testDate: handleFormatDate(test.testDate) || "No date",
      name: test.vendorName || '', // On product page, show vendor name in the name column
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
      productName: test.productName || '', // Add product name for consistency
      vendorName: test.vendorName || '' // Add vendor name for reference
    }));
  } catch (error) {
    console.error('Error fetching recent product tests:', error);
  }

  const getEarliestFromDate = (vendors) => {
    return vendors.reduce((earliest, vendor) => {
      const vendorFrom = handleFormatDate(new Date(vendor.from));
      return !earliest || vendorFrom < earliest ? vendorFrom : earliest;
    }, null);
  };

  const getLatestToDate = (vendors) => {
    return vendors.reduce((latest, vendor) => {
      const vendorTo = handleFormatDate(new Date(vendor.latest));
      return !latest || vendorTo > latest ? vendorTo : latest;
    }, null);
  };


  const earliestFrom = handleFormatDate(getEarliestFromDate(responseDataVendors));
  const latestTo = handleFormatDate(getLatestToDate(responseDataVendors));
  // Transform vendor data for the table - use only backend data
  const vendorTableData = responseDataVendors.map((vendor, index) => {
    const vendorName = vendor.name || '';
    const vendorRating = vendor.count * 1 > 0 ? vendor.sum / vendor.count : 0;

    return {
      name: vendorName,
      logo: product.logo,
      rating: {
        rating:
          vendorRating >= 7
            ? "A"
            : vendorRating >= 6
              ? "B"
              : vendorRating >= 5
                ? "C"
                : vendorRating >= 4
                  ? "D"
                  : "E",
        label:
          vendorRating >= 7
            ? "GREAT"
            : vendorRating >= 6
              ? "GOOD"
              : vendorRating >= 5
                ? "OKAY"
                : vendorRating >= 4
                  ? "POOR"
                  : "BAD",
      },
      count: vendor.count || 0,
      avg: vendor.count * 1 > 0 ? vendor.sum / vendor.count : 0,
      min: vendor.min || 0,
      max: vendor.max || 0,
      oldest: vendor.oldest ? new Date(vendor.oldest).toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      }) : "",
      mostRecent: vendor.latest ? new Date(vendor.latest).toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      }) : "",
    };
  });

  return (
    <>
      <div className="container max-w-7xl mx-auto  px-4 sm:px-6 lg:px-8 py-0 font-inter">
        <div className="">
          <div className="relative">
            <div className="w-full flex flex-wrap md:flex-nowrap items-stretch">
              <ProductDesc
                title={product.name}
                description={product.description}
                samples={product.samples}
                vendorsLength={responseDataVendors.length}
                vendorFrom={earliestFrom}
                vendorTo={latestTo}
                purityFrom={product.purityFrom}
                purityTo={product.purityTo}
                diverge={product.diverge}
              />

              <TopVendors title={product.name} vendors={responseDataVendors} />

              <TakeAction />
            </div>
          </div>
        </div>
      </div>

      <div className="container max-w-7xl  mx-auto px-4 sm:px-6 lg:px-8 py-0 font-inter">
        <div className="border-t-2 border-black py-6">
          <h2 className="text-2xl font-semibold text-black">Vendors</h2>
        </div>
      </div>

      <div className="container max-w-7xl  mx-auto py-0 font-inter">
        <DataTable
          title={productDetailsTableConfig.title}
          columns={productDetailsTableConfig.columns}
          data={vendorTableData}
          tableType="productDetails"
        />
      </div>

      <div className="container max-w-7xl mx-auto py-0 font-inter">
        <div className="border-t-2 border-black py-6 flex flex-col md:flex-row gap-x-0 md:gap-x-0 justify-between items-start md:items-center">
          <h2 className="text-2xl font-semibold text-black">
            Most recent tests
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

        <DataTable
          title={recentTestsDetailsTableConfig.title}
          columns={recentTestsDetailsTableConfig.columns}
          data={recentProductTests}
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
    </>
  );
}
