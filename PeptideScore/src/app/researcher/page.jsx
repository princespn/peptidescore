"use client";
import { useState } from "react";
import envelope from "@/../public/assets/envelope-vial.png";
import Image from "next/image";
// import SignInPage from "@/components/auth/Signup";
import FooterTop from "@/components/ui/FooterTop";
import Button from "@/components/Button";

export default function FreeSampleTestPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-0">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 pb-16">
        <div className="lg:col-span-2">
          <div className="space-y-8 pt-8 border-t-2 border-zinc-800">
            <h1 className="text-4xl font-semibold font-inter" id="how-it-works">
              Full Data Access: Researcher Exclusive
            </h1>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white">
              {/* Left: Database Access */}
              <div className="p-6 bg-gray-100 border-t-2 border-zinc-800">
                <h2 className="text-xl mb-2 text-gray-900">
                  Unlimited Database Access
                </h2>
                <p className="text-md text-gray-600 mb-4">
                  Complete access to PeptideScore&apos;s comprehensive database of
                  peptide tests from leading vendors worldwide.
                </p>
                <Image
                  src="/assets/signup/database-preview.png"
                  alt="Database Access Table Preview"
                  width={500}
                  height={300}
                  className="w-[100%]"
                />
              </div>

              {/* Right: All Documents */}
              <div className="p-6 bg-gray-100 border-t-2 border-zinc-800">
                <h2 className="text-xl mb-2 text-gray-900">All Documents</h2>
                <p className="text-md text-gray-600 mb-4">
                  Download all available test documents, including COAs, purity
                  reports, and analytical data files.
                </p>
                <Image
                  src="/assets/signup/documents-preview.png"
                  alt="Database Access Table Preview"
                  width={500}
                  height={300}
                  className="w-[100%]"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 gap-6 bg-white">
              {/* Left: Database Access */}
              <div className="p-6 bg-gray-100 border-t-2 border-zinc-800">
                <h2 className="text-xl mb-2 text-gray-900">
                  Detailed Test Information
                </h2>
                <p className="text-md text-gray-600 mb-4">
                  Access comprehensive HPLC data, purity tests, and detailed
                  analytical reports for each sample.
                </p>
                <Image
                  src="/assets/signup/hplc-preview.png"
                  alt="Database Access Table Preview"
                  width={500}
                  height={300}
                  className="w-[100%]"
                />
              </div>
            </div>
          </div>
        </div>
        <div className="lg:col-span-1">
          <div className="sticky top-6 w-[95%] border-t-2 border-zinc-600 bg-gray-100 grid justify-center align-middle"
            id="sample-test-form">
            <div className="flex flex-col md:flex-row gap-8 max-w-6xl mx-auto">
              <div className="max-w-2xl mx-auto">
                <div className="my-8 px-10">
                  <h2 className="text-3xl font-bold mb-6 text-[#00aaff] font-inter px-8">
                    Researcher Access Request
                  </h2>
                  <p className="text-zinc-800 pb-8 md:hidden font-inter">
                    Tell me more about{" "}
                    <a href="#how-it-works" className="text-blue-500 hover:underline">
                      how this works →
                    </a>
                  </p>
                  <p className="text-zinc-800 text-sm mb-6 px-8">
                    Please sign in or sign up to request{" "}
                    <span className="font-bold">Full Data Access</span>,
                    exclusively available to researchers.
                  </p>
                  {/* <div className="sm:w-[380px] w-[100%] mx-auto shadow-2xl">
                    <SignInPage isEmbedded={true} />
                  </div> */}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <FooterTop />
    </div>
  );
}
