"use client";
import { useState, useEffect } from "react";
import FooterTop from "../../../../footer-top/page";
import { slugify } from "@/lib/slugify";
import apiService from "@/lib/api";
import { SignIn, SignUp } from "@clerk/nextjs";
import Image from "next/image";
// import SignUpModal from "@/components/auth/Signup";

export default function TestCertificatePage({ params }) {
  const { testName, vendorName, slug } = params;
  const [testData, setTestData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showSignInModal, setShowSignInModal] = useState(false);
  const [showSignUpModal, setShowSignUpModal] = useState(false);

  // Extract date from slug (e.g., 20250507-pol-t5-3)
  const dateMatch = slug.match(/^([0-9]{8})/);
  const testDate = dateMatch ? dateMatch[1] : null;

  useEffect(() => {
    const fetchTestData = async () => {
      try {
        const testsResponse = await apiService.getRecentProductTests(50);
        const allTests = testsResponse.data || [];
        
        // Find the test data by matching product name, vendor name, and other criteria
        const foundTestData = allTests.find((test) => {
          // Try to match product name first (new structure), then vendor name (old structure)
          const productNameMatch = (test.productName && slugify(test.productName) === testName) || 
                                  (test.vendorName && slugify(test.vendorName) === testName);
          
          // Try to match vendor name from URL parameter
          const vendorNameMatch = test.vendorName && slugify(test.vendorName) === slugify(decodeURIComponent(vendorName));
          
          // If we have a date and identifier, try to match them for more accuracy
          if (testDate && test.testDate) {
            const testDateFormatted = new Date(test.testDate);
            const year = testDateFormatted.getFullYear();
            const month = String(testDateFormatted.getMonth() + 1).padStart(2, "0");
            const day = String(testDateFormatted.getDate()).padStart(2, "0");
            const testDateSlug = `${year}${month}${day}`;
            
            // Also check if the slug contains the identifier
            const identifierMatch = !test.identifier || slug.toLowerCase().includes(test.identifier.toLowerCase());
            
            return productNameMatch && testDateSlug === testDate && identifierMatch;
          }
          
          // Fallback: match either product name or vendor name
          return productNameMatch;
        }) || allTests.find((test) => {
          // Final fallback: try any combination
          return (test.productName && slugify(test.productName) === testName) || 
                 (test.vendorName && slugify(test.vendorName) === testName);
        });
        
        setTestData(foundTestData);
      } catch (error) {
        console.error('Error fetching test data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchTestData();
  }, [testName, vendorName, slug, testDate]);

  const formatVendorName = (slug) => {
    return slug
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  const formattedVendorName = formatVendorName(vendorName);

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-[#2196F3] mx-auto"></div>
        <p className="mt-4 text-gray-600">Loading...</p>
      </div>
    </div>;
  }

  if (!testData) {
    return <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-2xl font-bold text-gray-900">Test not found</h1>
        <p className="mt-2 text-gray-600">The requested test certificate could not be found.</p>
      </div>
    </div>;
  }

  return (
    <>
      <div className="max-w-7xl mx-auto bg-white py-8 lg:px-8 md:px-6 px-4 text-gray-900 font-sans  items-center">
        {/* Sample & Test Detail Section */}
        <div className="w-full  grid grid-cols-12 gap-6 mx-auto">
          {/* Sample Details */}
          <div className="border-t-2 pt-4 lg:col-span-6 col-span-12">
            <h2 className="font-semibold text-lg">Sample Details</h2>
            <h3 className="text-2xl font-semibold my-2">
              {formattedVendorName}
            </h3>
            <h1 className="text-3xl font-bold ">
              {testData.productName || testData.vendorName}{" "}
              <span className="text-gray-500">{testData.label}</span>
            </h1>
            <p className="text-sm text-gray-500 mt-5">
              One of{" "}
              <span className="text-blue-600 ">
                {testData.totalSamples} samples
              </span>{" "}
              of <span className="text-blue-600 "> {testData.productName || testData.vendorName} </span>{" "}
              PeptideScore has tested from{" "}
              <span className="text-blue-600 ">{formattedVendorName}</span>.
            </p>
            <div className="flex gap-10">
                          <div>
              <p className="mt-5 text-[13px] font-semibold">DATA RECEVIED</p>
              <p className="mt-1">{testData.receivedDate ? new Date(testData.receivedDate).toLocaleDateString('en-GB', {
                day: '2-digit',
                month: 'short',
                year: 'numeric'
              }) : testData.receivedDate}</p>
            </div>
            <div>
              <p className="mt-5 text-[13px] font-semibold">IDENTIFIER</p>
              <p className="mt-1">{testData.identifier}</p>
            </div>
            </div>
          </div>

          {/* Test Details */}
          <div className="border-t-2 pt-4 lg:col-span-3 md:col-span-6 col-span-12">
            <h2 className="font-semibold text-lg">Test Details</h2>
            <div className="mt-5 inline-flex items-center gap-2 font-semibold  px-3 border border-gray-500 py-1 rounded-full text-[14px] ">
              🧪 Commercial Lab Test
            </div>
            <p className="mt-3  text-gray-500 text-[13px] font-semibold">
              TESTED ON:
              <span className="text-gray-950 "> {testData.testDate ? new Date(testData.testDate).toLocaleDateString('en-GB', {
                day: '2-digit',
                month: 'short',
                year: 'numeric'
              }) : testData.testDate}</span>
            </p>
            <p className="mt-3  text-gray-500 text-[13px] font-semibold">
              TESTING LAB:
              <span className="text-gray-950 "> {testData.testedAt}</span>
            </p>

            <button className="mt-4 text-[12px] px-3 py-1 border border-gray-300 rounded-2xl text-gray-400">
              See lab test certificate
            </button>
            <p className="mt-2 text-xs text-gray-600">
              View original lab COA with a free PeptideScore account.
            </p>
          </div>

          {/* Test Score */}
          <div className="border-t-2 pt-4 lg:col-span-3 md:col-span-6 col-span-12">
            <div className="border-1 rounded-xl border-gray-300 bg-gray-100 p-4">
              <h2 className="font-bold border-b pb-2 text-sm mb-3">
                TEST SCORE
              </h2>
              <div className="flex items-center space-x-2">
                <div className="bg-yellow-400 text-white text-2xl font-bold px-10 py-2 rounded-3xl">
                  {testData.testScore}
                </div>
                <span className="text-3xl font-semibold text-gray-700">
                  / 10
                </span>
              </div>
              <ul className="mt-4 space-y-2 text-lg text-gray-800">
                <li className=" font-medium  flex gap-3">
                  {" "}
                  <span className="text-gray-950">
                    <span className="bg-green-200 rounded-2xl px-2 py-1 text-sm text-center me-2">
                      {" "}
                      {testData.purityScore}{" "}
                    </span>{" "}
                    / 4{" "}
                  </span>{" "}
                  Purity
                </li>
                <li className=" font-medium flex gap-3">
                  {" "}
                  <span className="text-gray-950">
                    {" "}
                    <span className="bg-green-200 rounded-2xl px-2 py-1 text-sm text-center me-2">
                      {" "}
                      {testData.quantity}{" "}
                    </span>{" "}
                    / 4{" "}
                  </span>{" "}
                  Quantity
                </li>
                <li className=" font-medium flex gap-3">
                  {" "}
                  <span className="text-gray-950">
                    {" "}
                    <span className="bg-green-200 rounded-2xl px-2 py-1 text-sm text-center me-2">
                      {testData.identifier ? "2.5" : "0"}{" "}
                    </span>{" "}
                    / 2{" "}
                  </span>
                  Identifier
                </li>
              </ul>
            </div>
            <button className="mt-6  bg-blue-600 text-white py-2 px-6 rounded-3xl hover:bg-blue-700 text-md">
              🔗 Share These Results
            </button>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto lg:px-8 md:px-6 px-4 pb-48 pt-10">
        <div className="bg-blue-50 text-center text-blue-900 border border-blue-200 rounded-lg p-4 w-full mx-auto mt-8">
          <p className="font-semibold mb-4">
            The full certificate contains additional information including:
          </p>
          <div className="flex flex-wrap justify-center text-blue-700  mb-2 text-md space-y-1 space-x-6">
            <span className="flex items-center gap-1">
               <Image width={100} height={100}
                src="./assets/signup/check-mark-25.png"
                alt=""
                className="w-[20px]"
              />{" "}
              Purity Analysis
            </span>
            <span className="flex items-center gap-1">
               <Image width={100} height={100}
                src="./assets/signup/check-mark-25.png"
                alt=""
                className="w-[20px]"
              />{" "}
              Quantity Measurements
            </span>
            <span className="flex items-center gap-1">
               <Image width={100} height={100}
                src="./assets/signup/check-mark-25.png"
                alt=""
                className="w-[20px]"
              />{" "}
              Test Calculations
            </span>
            <span className="flex items-center gap-1">
              <Image width={100} height={100}
                src="./assets/signup/check-mark-25.png"
                alt=""
                className="w-[20px]"
              />{" "}
              Lab Details
            </span>
          </div>
          <p className="text-md mt-5">
            Sign in to view the complete test certificate with all results and
            analysis.
          </p>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-md z-20">
        <div className="md:max-w-4xl md:mx-auto md:px-4 px-8 py-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          {/* Left Text */}
          <div>
            <h3 className="font-semibold text-xl text-gray-900">
              Sign In to Unlock Full Certificate
            </h3>
            <ul className="text-md text-gray-600 mt-4 space-y-1">
              <li className="flex gap-2">
                 <Image width={100} height={100}
                  src="/assets/signup/check-mark-25.png"
                  alt=""
                  className="w-[20px]"
                />{" "}
                Detailed test score calculations
              </li>
              <li className="flex gap-2">
                 <Image width={100} height={100}
                  src="/assets/signup/check-mark-25.png"
                  alt=""
                  className="w-[20px]"
                />{" "}
                Original lab testing certificates (COA)
              </li>
            </ul>
          </div>

          {/* Buttons */}
          <div className="flex gap-3">
            <button 
              onClick={() => setShowSignInModal(true)}
              className="bg-blue-600 text-white w-48 py-2 rounded-full text-md hover:bg-blue-700 transition"
            >
              Sign In
            </button>
            <button 
              onClick={() => setShowSignUpModal(true)}
              className="border border-blue-600 text-blue-600 w-48 py-2 rounded-full text-md hover:bg-blue-50 transition"
            >
              Create Account
            </button>
          </div>
        </div>
      </div>

      <FooterTop />

      {/* Sign In Modal */}
      {showSignInModal && (
        <div 
          className="fixed inset-0 flex items-center justify-center z-50"
          style={{
            backgroundColor: 'rgba(0, 0, 0, 0.5)'
          }}
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setShowSignInModal(false);
            }
          }}
        >
          <div className=" p-4" onClick={e => e.stopPropagation()}>
            <SignIn 
              appearance={{
                elements: {
                  formButtonPrimary: "bg-[#2663EC] hover:bg-[#1952d9]",
                  card: "rounded-lg shadow-md",
                  headerTitle: "text-2xl font-bold",
                  headerSubtitle: "text-gray-600",
                  socialButtonsBlockButton: "border border-gray-300 hover:border-gray-400",
                  formFieldInput: "rounded-md border-gray-300",
                  footerActionLink: "text-[#2663EC] hover:text-[#1952d9]"
                }
              }}
              routing="path"
              afterSignInUrl={window.location.pathname}
              signUpUrl="/signup"
            />
          </div>
        </div>
      )}

      {/* Sign Up Modal */}
      {showSignUpModal && (
        <div 
          className="fixed inset-0 flex items-center justify-center z-50"
          style={{
            backgroundColor: 'rgba(0, 0, 0, 0.5)'
          }}
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setShowSignUpModal(false);
            }
          }}
        >
          <div className="p-4" onClick={e => e.stopPropagation()}>
            <SignUp 
              appearance={{
                elements: {
                  formButtonPrimary: "bg-[#2663EC] hover:bg-[#1952d9]",
                  card: "rounded-lg shadow-md",
                  headerTitle: "text-2xl font-bold",
                  headerSubtitle: "text-gray-600",
                  socialButtonsBlockButton: "border border-gray-300 hover:border-gray-400",
                  formFieldInput: "rounded-md border-gray-300",
                  footerActionLink: "text-[#2663EC] hover:text-[#1952d9]"
                }
              }}
              routing="path"
              afterSignUpUrl={window.location.pathname}
              signInUrl="/signin"
            />
          </div>
        </div>
      )}
    </>
  );
}
