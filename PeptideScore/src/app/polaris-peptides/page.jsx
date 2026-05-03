import data from '@/jsondata/polaris.json';
import FooterTop from '../footer-top/page';
import Image from 'next/image';
export default function TestResult() {
  const {
    sampleDetails,
    testDetails,
    testScore
  } = data;

  return (
    <>
      <div className=" bg-white py-8 lg:px-18 md:px-10 px-6 text-gray-900 font-sans  items-center">
        {/* Sample & Test Detail Section */}
        <div className="w-full  grid grid-cols-12 gap-6 mx-auto">
          {/* Sample Details */}
          <div className="border-t-2 pt-4 lg:col-span-6 col-span-12">
            <h2 className="font-semibold text-lg">Sample Details</h2>
            <h3 className="text-2xl font-semibold my-2">{sampleDetails.company}</h3>
            <h1 className="text-3xl font-bold ">{sampleDetails.product} <span className="text-gray-500">{sampleDetails.dosage}</span></h1>
            <p className="text-sm text-gray-500 mt-5">
              One of <span className="text-blue-600 ">{sampleDetails.sampleCount} samples</span> of <span className="text-blue-600 "> {sampleDetails.product} </span> PeptideScore has tested from <span className="text-blue-600 ">{sampleDetails.source}</span>.
            </p>
            <div className='flex gap-10'>
              <div>
                <p className="mt-5 text-[13px] font-semibold">DATA RECEVIED</p>
                <p className='mt-1'>{sampleDetails.receivedDate}</p>
              </div>
              <div>
                <p className="mt-5 text-[13px] font-semibold">IDENTIFIER</p>
                <p className='mt-1'>{sampleDetails.receivedDate2}</p>
              </div>
            </div>
          </div>

          {/* Test Details */}
          <div className="border-t-2 pt-4 lg:col-span-3 md:col-span-6 col-span-12">
            <h2 className="font-semibold text-lg">Test Details</h2>
            <div className="mt-5 inline-flex items-center gap-2 font-semibold  px-3 border border-gray-500 py-1 rounded-full text-[14px] ">
              🧪 {testDetails.type}
            </div>
            <p className="mt-3  text-gray-500 text-[13px] font-semibold">
              TESTED ON:<span className="text-gray-950 "> {testDetails.testedOn}</span>
            </p>
            <p className="mt-3  text-gray-500 text-[13px] font-semibold">
              TESTING LAB:<span className="text-gray-950 "> {testDetails.lab}</span>
            </p>

            <button className="mt-4 text-[12px] px-3 py-1 border border-gray-300 rounded-2xl text-gray-400">See lab test certificate</button>
            <p className="mt-2 text-xs text-gray-600">View original lab COA with a free PeptideScore account.</p>
          </div>

          {/* Test Score */}
          <div className="border-t-2 pt-4 lg:col-span-3 md:col-span-6 col-span-12">
            <div className='border-1 rounded-xl border-gray-300 bg-gray-100 p-4'>

              <h2 className="font-bold border-b pb-2 text-sm mb-3">TEST SCORE</h2>
              <div className="flex items-center space-x-2">
                <div className="bg-yellow-400 text-white text-2xl font-bold px-10 py-2 rounded-3xl">{testScore.score}</div>
                <span className="text-3xl font-semibold text-gray-700">/ {testScore.outOf}</span>
              </div>
              <ul className="mt-4 space-y-2 text-lg text-gray-800">
                <li className=" font-medium  flex gap-3"> <span className='text-gray-950'><span className='bg-green-200 rounded-2xl px-2 py-1 text-sm text-center me-2'> {testScore.purity} </span> / 4 </span> Purity</li>
                <li className=" font-medium flex gap-3"> <span className='text-gray-950'> <span className='bg-green-200 rounded-2xl px-2 py-1 text-sm text-center me-2'> {testScore.quantity} </span>  / 4 </span> Quantity</li>
                <li className=" font-medium flex gap-3"> <span className='text-gray-950'> <span className='bg-green-200 rounded-2xl px-2 py-1 text-sm text-center me-2'>{testScore.identifier} </span> / 2  </span>Identifier</li>
              </ul>
            </div>
            <button className="mt-6  bg-blue-600 text-white py-2 px-6 rounded-3xl hover:bg-blue-700 text-md">🔗 Share These Results</button>
          </div>

        </div>
      </div>
      <div className='lg:px-18 md:px-10 px-6 pb-48 pt-10' >
        <div className="bg-blue-50 text-center text-blue-900 border border-blue-200 rounded-lg p-4 w-full mx-auto mt-8">

          <p className="font-semibold mb-4">
            The full certificate contains additional information including:
          </p>
          <div className="flex flex-wrap justify-center text-blue-700  mb-2 text-md space-y-1 space-x-6">
            <span className="flex items-center gap-1">
              <Image width={100} height={100} src="./assets/signup/check-mark-25.png" alt="" className='w-[20px]' /> Purity Analysis
            </span>
            <span className="flex items-center gap-1">
              <Image width={100} height={100} src="./assets/signup/check-mark-25.png" alt="" className='w-[20px]' />  Quantity Measurements
            </span>
            <span className="flex items-center gap-1">
              <Image width={100} height={100} src="./assets/signup/check-mark-25.png" alt="" className='w-[20px]' />  Test Calculations
            </span>
            <span className="flex items-center gap-1">
              <Image width={100} height={100} src="./assets/signup/check-mark-25.png" alt="" className='w-[20px]' />  Lab Details
            </span>
          </div>
          <p className="text-md mt-5">
            Sign in to view the complete test certificate with all results and analysis.
          </p>
        </div>
      </div>


      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-md z-50">
        <div className="md:max-w-4xl md:mx-auto md:px-4 px-8 py-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          {/* Left Text */}
          <div>
            <h3 className="font-semibold text-xl text-gray-900">Sign In to Unlock Full Certificate</h3>
            <ul className="text-md text-gray-600 mt-4 space-y-1 ">
              <li className='flex gap-2'> <Image width={100} height={100} src="./assets/signup/360_F_272796737_1gfclSQF8yzFHZeE2XX5513eOQMV53dw.jpg" alt="" className='w-[20px]' /> Detailed test score calculations</li>
              <li className='flex gap-2'> <Image width={100} height={100} src="./assets/signup/360_F_272796737_1gfclSQF8yzFHZeE2XX5513eOQMV53dw.jpg" alt="" className='w-[20px]' /> Original lab testing certificates (COA)</li>
            </ul>
          </div>

          {/* Buttons */}
          <div className="flex gap-3">
            <button className="bg-blue-600 text-white w-48 py-2 rounded-full text-md hover:bg-blue-700 transition">
              Sign In
            </button>
            <button className="border border-blue-600 text-blue-600 w-48 py-2 rounded-full text-md hover:bg-blue-50 transition">
              Create Account
            </button>
          </div>
        </div>
      </div>

      <FooterTop />

    </>

  );
}
