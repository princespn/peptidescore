"use client";

import Image from "next/image";

const ArrowTop = "/assets/arrow-top.svg";

const Banner = () => {
  return (
    <div className="lg:py-14 md:py-8 py-6 max-w-7xl lg:mx-auto mx-6 flex lg:flex-row flex-col justify-between items-center lg:my-24 md:my-20 my-12 banner-back rounded-xl lg:pl-[4.5rem] md:pl-8 pl-6 lg:pr-12 md:pr-8 pr-6 lg:gap-0 gap-8">
      <div className="lg:w-[600px]">
        <p className="md:text-[40px] text-[32px] font-semibold font-inter text-white">
          Just To Be Clear
        </p>
        <p className="md:text-[16px] text-[14px] font-normal font-inter text-white md:mt-4 mt-3">
          This web site is provided for educational and informational purposes
          only and does not constitute medical advice or professional services.
          The information provided is not intended to diagnose, treat, cure, or
          prevent a health problem or disease, and those seeking personal
          medical advice should consult with a licensed physician.
        </p>
      </div>
      <div className="flex lg:flex-row flex-col lg:gap-[4.5rem] gap-9 lg:h-[156px] items-center">
        <div className="lg:w-[166px] w-[90px] h-full flex justify-end items-end lg:-mb-14 lg:rotate-0 rotate-90 lg:mt-0 md:mt-7 mt-5 mb-5">
          <Image
            alt="Arrow Top"
            width={166}
            height={46}
            className="ml-4 sm:ml-0 w-auto"
            src={ArrowTop}
            priority
          />
        </div>
        <a href="/free-sample-test">
        <button className="h-fit text-[20px] font-medium font-inter text-white w-[201px] py-3 px-2.5 rounded-lg border-[1.5px] border-white cursor-pointer">
          Register Now
        </button>
        </a>
      </div>
    </div>
  );
};

export default Banner;
