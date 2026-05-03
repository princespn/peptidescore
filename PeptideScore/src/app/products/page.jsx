"use client";

import { useState, useEffect } from "react";
import DataTable from "@/components/ui/DataTable";
import { productsTableConfig } from "@/config/tableConfigs";
import NavigationBanner from "@/components/layout/NavigationBanner";
import FooterTop from "@/components/ui/FooterTop";
import Button from "@/components/Button";
import apiService from "@/lib/api";
import { formatNumber } from "@/lib/formatNumber";
import { handleFormatDate } from "@/lib/formatDate";

export default function ProductsPage() {
  const [productsData, setProductsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [counts, setCounts] = useState({ vendors: 0, products: 0, samples: 0, tests: 0 });

  useEffect(() => {
    fetchProducts();
    fetchCounts();

  }, []);

  const fetchCounts = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await apiService.getCounts();
      if (response && response.success) {
        setCounts(response.data);
      } else {
        setError("No counts loaded.");
      }
    } catch (error) {
      setError("Failed to load counts: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await apiService.getProductsWithVendors();

      if (response.success && response.data) {
        // Map backend data to frontend table format
        const mappedData = response.data.map((product) => ({
          name: product.name,
          vendors: product.vendors.length, // Placeholder for vendors count
          count: product.count, //TODO REVIEW THIS VALUE
          avg: product.count > 0 ? product.sum / product.count : 0,
          min: product.min,
          max: product.max,
          latest: handleFormatDate(product.latest) || "No date",
        }));

        setProductsData(mappedData);
      } else {
        setError("No products found or invalid response format");
      }
    } catch (error) {
      setError(`Failed to load products: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

 
  if (loading) {
    return (
      <>
        <div className="max-w-7xl mx-auto ">
          <NavigationBanner
            title="Products"
            description={`To promote safety in the peptides market, PeptideScore is conducting an aggressive program of testing, procuring a total of ${counts.samples} samples from 10 vendors across 15 products and having them checked for purity and quantity in commercial labs.`}
          />
          <div className="flex justify-center items-center py-20">
            <div className="text-lg text-gray-600">Loading products...</div>
          </div>
        </div>
      </>
    );
  }

  if (error) {
    return (
      <>
        <div className="max-w-7xl mx-auto ">
          <NavigationBanner
            title="Products"
            description={`To promote safety in the peptides market, PeptideScore is conducting an aggressive program of testing, procuring a total of ${counts.samples} samples from ${counts.vendors} vendors across ${counts.products} products and having them checked for purity and quantity in commercial labs.`}
          />
          <div className="flex flex-col justify-center items-center py-20">
            <div className="text-lg text-red-600 mb-4">{error}</div>
            <Button text="Retry" type="secondary" onClick={fetchProducts} />
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <div className="max-w-7xl mx-auto ">
        <NavigationBanner
          title="Products"
          description={`To promote safety in the peptides market, PeptideScore is conducting an aggressive program of testing, procuring a total of ${formatNumber(counts.samples)} samples from ${formatNumber(counts.vendors)} vendors across ${formatNumber(counts.products)} products and having them checked for purity and quantity in commercial labs.`}
        />
        <div
          className={
            productsData.length > 15 ? "max-h-[1000px] overflow-y-auto" : ""
          }
        >
          <DataTable
            title={productsTableConfig.title}
            columns={productsTableConfig.columns}
            data={productsData}
            tableType="products"
          />
        </div>
      </div>
      <section className="relative bg-white w-full ">
        <div className="container max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-12 ">
          <hr />
          <div className="grid grid-cols-12 items-stretch  py-10">
            <div className="md:col-span-6 sm:col-span-7 col-span-12">
              <div className="main relative rounded-[8px]   justify-center items-center h-full  ">
                <div className=" grid grid-cols-12 ">
                  <div className="md:col-span-5 col-span-12">
                    <h1 className=" font-semibold text-[#282b3f] sm:text-[24px] text-[32px] sm:leading-[40px] leading-[30px] tracking-normal sm:text-start">
                      Missing a Vendor?
                    </h1>
                  </div>
                  <div className=" grid gap-[14px] md:col-span-7 col-span-12 md:mt-0 mt-8">
                    <p className="font-inter font-normal text-gray-500 text-[18px] leading-normal tracking-normal sm:text-start">
                      We welcome suggestions for vendors and products to test.
                    </p>
                    <button className={`bg-[#2563eb]  hover:bg-[#1976D2] py-2 px-6 rounded-full gap-2.5 font-inter text-[18px] cursor-pointer text-white w-fit disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors`}>
                      Suggest Product or Vendor on Reddit
                    </button>
                    {/* <Button text="Suggest Product or Vendor on Reddit" /> */}
                  </div>
                </div>
              </div>
            </div>
            <div className="md:col-span-5  sm:col-span-7 col-span-12 md:mt-0 mt-8">
              <div className="main relative rounded-[8px] grid  justify-center items-center h-full  ">
                <div className="relative z-10 grid md:flex gap-[30px]">
                  <div className="flex md:justify-center align-middle items-center">
                    <p className="font-inter font-normal text-gray-500 text-[18px] leading-normal tracking-normal md:text-start">
                      OR
                    </p>
                  </div>
                  <div className="grid gap-[14px]">
                    <p className="font-inter font-normal text-gray-500  text-[18px] leading-normal tracking-normal sm:text-start">
                      Do you have a vial of a product that's not in this list?
                      PeptideScore will test it for free.
                    </p>
                    <button className={`bg-transparent border border-[#2563eb] hover:underline py-2 px-6 rounded-full gap-2.5 font-inter text-[18px] cursor-pointer text-[#2563eb] w-fit disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors`}>
                      Test My Sample
                    </button>
                    {/* <Button text="Test My Sample" /> */}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <FooterTop />
    </>
  );
}
