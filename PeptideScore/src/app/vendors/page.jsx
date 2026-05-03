"use client";
import InfiniteScroll from "react-infinite-scroll-component";
import { VendorSkeleton } from "@/components/skeletons/VendorSkeleton";
import { notFound } from "next/navigation";
import { useState, useEffect } from "react";
import NavigationBanner from "@/components/layout/NavigationBanner";
import DataTable from "@/components/ui/DataTable";
import {
  vendorsTableConfig,
} from "@/config/tableConfigs";
import Link from "next/link";
import FooterTop from "@/components/ui/FooterTop";
import Button from "@/components/Button";
import apiService from "@/lib/api";
import AddNewVendor from '@/components/vendors/AddNewVendor'
import { handleFormatDate } from "@/lib/formatDate";
import { toast } from "sonner";

export default function VendorsPage() {
  const [vendorsData, setVendorsData] = useState([]);
  const [search, setSearch] = useState("");
  useEffect(() => {
    fetchData();
  },[]);
  const fetchData = async ()=>{
    try {
      const res = await apiService.getVendors();
      if (res.success && res.data) {
        // Transform backend vendor data to match table format
        const mappedData = res.data.map((vendor) => ({
          name: vendor.name || '',
          logo: "🔬", // Static logo for all vendors
          ratingRange: {
            from: vendor.products.max >= 7 ? "A" : vendor.products.max >= 6 ? "B" : vendor.products.max >= 5 ? "C" : vendor.products.max >= 4 ? "D" : vendor.products.count == 0 ? "X" : "E",
            to: vendor.products.min >= 7 ? "A" : vendor.products.min >= 6 ? "B" : vendor.products.min >= 5 ? "C" : vendor.products.min >= 4 ? "D" : vendor.products.count == 0 ? "X" : "E"
          }, // Static rating range A to D for all vendors
          products: vendor.products, // Placeholder since backend doesn't have products count
          oldest: vendor.products?.oldest? handleFormatDate(vendor.products?.oldest) : "No date",
          mostRecent: vendor.products?.mostRecent? handleFormatDate(vendor.products?.mostRecent) : "No date"
        }));
        setVendorsData(mappedData);
      } else {
        notFound();
      }
    } catch (error) {
      console.error('Error fetching backend vendor data:', error);
      toast.error('Error fetching backend vendor data');
      notFound();
    } 
  }
  const transformedData = vendorsData.map(vendor => ({
    name: vendor.name,
    logo: vendor.logo,
    ratingRange: vendor.ratingRange,
    products: vendor.products?.products || 0,
    count: vendor.products?.count || 0,
    avg: vendor.products?.avg || 0,
    min: vendor.products?.min || 0,
    max: vendor.products?.max || 0,
    oldest: vendor.oldest,
    mostRecent: vendor.mostRecent
  }));

  const filterData = transformedData.filter(vendor =>
    vendor.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <div className="max-w-7xl mx-auto ">
        <NavigationBanner />
        <DataTable
          search={search}
          setSearch={setSearch}
          title={vendorsTableConfig.title}
          columns={vendorsTableConfig.columns}
          data={filterData}
          tableType="vendors"
        />
      </div>
      <section className="relative bg-white w-full ">
        <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-12 ">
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
                    <button className={`bg-[#2563eb] hover:bg-[#1976D2] py-2 px-6 rounded-full gap-2.5 font-inter text-[18px] cursor-pointer text-white w-fit disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors`}>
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
                    <Link href={"/free-sample-test"} className={`bg-transparent border border-[#2563eb] hover:underline py-2 px-6 rounded-full gap-2.5 font-inter text-[18px] cursor-pointer text-[#2563eb] w-fit disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors`}>
                      Test My Sample
                    </Link>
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
