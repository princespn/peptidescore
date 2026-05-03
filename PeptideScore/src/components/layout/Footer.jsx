"use client";

import Image from "next/image";
import Link from "next/link";

const GoogleLogo = "/assets/google.svg";
const TwitterLogo = "/assets/twitter.svg";
const InstagramLogo = "/assets/instagram.svg";
const LinkedinLogo = "/assets/linkedin.svg";

const Footer = () => {
  return (
    <footer className="bg-[#2C3245] md:pt-[60px] pt-12">
      <div className="flex lg:flex-row flex-col justify-between max-w-7xl mx-auto pl-4 lg:pl-4 pr-6 sm:px-6 md:pr-8 md:pl-4">
        <div>
          <div className="flex-shrink-0">
            <Link href="/">
              <h2 className="text-white text-4xl font-bold">PEPTIDESCORE</h2>
              {/* <Image
                alt="Finnrick - Ensuring a Safer and More Transparent Supply Chain"
                width={235}
                height={40}
                className="w-auto"
                src={Logo}
                priority
              /> */}
            </Link>
          </div>
          <p className="text-[16px] font-normal font-inter text-[#F5F5F5] md:mt-9 mt-6">
            One platform. All features. Peptide you can test
          </p>
          <div className="flex gap-3 md:mt-10 mt-6">
            <Link
              href="/"
              className="w-10 h-10 flex justify-center items-center bg-white rounded-[2000px]"
            >
              <Image
                alt="Google-Icon"
                width={16}
                height={18}
                className="w-auto"
                src={GoogleLogo ?? null}

              />
            </Link>

            <Link
              href="/"
              className="w-10 h-10 flex justify-center items-center bg-white rounded-[2000px]"
            >
              <Image
                alt="Twitter-Icon"
                width={16}
                height={18}
                className="w-auto"
                src={TwitterLogo}
                priority
              />
            </Link>

            <Link
              href="/"
              className="w-10 h-10 flex justify-center items-center bg-white rounded-[2000px]"
            >
              <Image
                alt="Instagram-Icon"
                width={16}
                height={18}
                className="w-auto"
                src={InstagramLogo}
                priority
              />
            </Link>

            <Link
              href="/"
              className="w-10 h-10 flex justify-center items-center bg-white rounded-[2000px]"
            >
              <Image
                alt="Linkedin-Icon"
                width={16}
                height={18}
                className="w-auto"
                src={LinkedinLogo}
                priority
              />
            </Link>
          </div>
        </div>

        <div className="flex md:flex-row flex-col justify-between xl:gap-24 lg:gap-16 md:gap-0 gap-6 lg:mt-0 md:mt-14 mt-6">
          <div>
            <p className="md:text-[28px] text-[20px] font-semibold font-inter text-white">
              Links
            </p>

            <div className="md:mt-[26px] mt-[12px] flex flex-col md:gap-6 gap-3">
              <Link
                href="/"
                className="md:text-[16px] text-[14px] font-normal font-inter text-[#F5F5F5]"
              >
                Home
              </Link>

              <Link
                href="/about"
                className="md:text-[16px] text-[14px] font-normal font-inter text-[#F5F5F5]"
              >
                About
              </Link>

              <Link
                href="/features"
                className="md:text-[16px] text-[14px] font-normal font-inter text-[#F5F5F5]"
              >
                Features
              </Link>

              {/* <Link
                href="#"
                className="md:text-[16px] text-[14px] font-normal font-inter text-[#F5F5F5]"
              >
                Plans
              </Link> */}
            </div>
          </div>

          <div>
            <p className="md:text-[28px] text-[20px] font-semibold font-inter text-white">
              Learn
            </p>

            <div className="md:mt-[26px] mt-[12px] flex flex-col md:gap-6 gap-3">
              <Link
                href="/what-is-peptide"
                className="md:text-[16px] text-[14px] font-normal font-inter text-[#F5F5F5]"
              >
                What is a peptide?
              </Link>

              <Link
                href="/methodology"
                className="md:text-[16px] text-[14px] font-normal font-inter text-[#F5F5F5]"
              >
                How It Works
              </Link>

              <Link
                href="/faq"
                className="md:text-[16px] text-[14px] font-normal font-inter text-[#F5F5F5]"
              >
                FAQ
              </Link>
            </div>
          </div>

          <div>
            <p className="md:text-[28px] text-[20px] font-semibold font-inter text-white">
              About
            </p>

            <div className="md:mt-[26px] mt-[12px] flex flex-col md:gap-6 gap-3">
              <Link
                href="/about"
                className="md:text-[16px] text-[14px] font-normal font-inter text-[#F5F5F5]"
              >
                Our Mission
              </Link>

              <Link
                href="/contact"
                className="md:text-[16px] text-[14px] font-normal font-inter text-[#F5F5F5]"
              >
                Contact
              </Link>
            </div>
          </div>

          <div>
            <p className="md:text-[28px] text-[20px] font-semibold font-inter text-white">
              Legal
            </p>

            <div className="md:mt-[26px] mt-[12px] flex flex-col md:gap-6 gap-3">
              <Link
                href="/privacy-policy"
                className="md:text-[16px] text-[14px] font-normal font-inter text-[#F5F5F5]"
              >
                Privacy Policy
              </Link>

              <Link
                href="/terms-of-use"
                className="md:text-[16px] text-[14px] font-normal font-inter text-[#F5F5F5]"
              >
                Terms of Use
              </Link>

              <Link
                href="/ai-and-data-use"
                className="md:text-[16px] text-[14px] font-normal font-inter text-[#F5F5F5]"
              >
                AI & Data Use
              </Link>
            </div>
          </div>
        </div>
      </div>
      <div className="lg:py-8 py-5 lg:mt-20 sm:mt-14 mt-9 border-t border-[#FFFFFF17] text-center">
        <p className="text-[16px] font-normal font-inter text-[#F5F5F5]">
          One platform. PeptidesScore. © 2025 Peptide. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
