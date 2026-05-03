import Button from "@/components/Button";
import Image from "next/image";
import Link from "next/link";
import twitterlogo from '@/../public/assets/twitter-logo.png'
import logoyoutube from '@/../public/assets/logo-youtube.png'
import redditlogo from '@/../public/assets/reddit-logo.png'
import linkdinlogo from '@/../public/assets/linkdin-logo.png'
export default function FooterTop() {
  return (
    <>
      <section className="relative bg-white w-full ">
        <div className="container max-w-7xl mx-auto p-4">
          <hr />
          <div className="flex flex-wrap items-stretch -mx-4 ">
            <div className="w-full sm:w-full md:w-1/2 lg:w-1/2">
              <div className="main relative rounded-[8px] grid gap-6 justify-center items-center h-full py-[10%] sm:px-10 px-5">
                <div className="relative z-10 grid gap-[20px]">
                  <h1 className="font-inter font-semibold text-[#2C2E3E] sm:text-[52px] text-[32px] sm:leading-[74px] leading-[30px] tracking-normal sm:text-start">
                    Just To Be Clear
                  </h1>

                  <p className="font-inter font-normal text-[#2C2E3E] sm:text-[24px] text-[15px] leading-normal tracking-normal sm:text-start ">
                    This web site is provided for educational and informational
                    purposes only and does not constitute medical advice or
                    professional services. The information provided is not
                    intended to diagnose, treat, cure, or prevent a health
                    problem or disease, and those seeking personal medical
                    advice should consult with a licensed physician. None of the
                    statements on this site have been evaluated by the FDA or
                    any other regulatory authority.
                  </p>
                </div>
              </div>
            </div>
            <div className="w-full sm:w-full md:w-1/2 lg:w-1/2">
              <div className="main relative rounded-[8px] grid gap-6 justify-center items-center h-full py-[10%] sm:px-10 px-5">
                <div className="relative z-10 grid gap-[20px]">
                  <p className="font-inter font-normal text-[#2C2E3E] sm:text-[24px] text-[15px] leading-normal tracking-normal sm:text-start ">
                    The "Peptide Score" provided on this site reflect the
                    analysis of tests conducted by or on behalf of Finnrick, and
                    do not constitute an endorsement or recommendation by
                    Finnrick.
                  </p>
                  <p className="font-inter font-normal text-[#2C2E3E] sm:text-[24px] text-[15px] leading-normal tracking-normal sm:text-start ">
                    Peptide testing services are available to US residents only.
                  </p>
                  <p className="font-inter font-normal text-[#2C2E3E] sm:text-[24px] text-[15px] leading-normal tracking-normal sm:text-start ">
                    PeptideScore is not liable for any actions taken by you based on
                    the information provided on this site. Your usage of the
                    information on this web site is subject to our{" "}
                    <Link className="cursor-pointer" href={'/terms-of-use'} >  <b>Terms of Use.</b></Link>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      <section className="relative bg-white w-full">
        <div className="container max-w-7xl mx-auto p-4">
          <hr />
          <div className="flex flex-wrap items-stretch -mx-4 ">
            <div className="w-full lg:w-8/12 md:w-8/12 sm:w-full px-4">
              <div className="main relative rounded-[8px] grid gap-6 justify-center items-center h-full py-[10%] sm:px-10 px-5">
                <div className="relative z-10 grid gap-[20px]">
                  <h1 className="font-inter font-semibold text-[#2C2E3E] sm:text-[52px] text-[32px] sm:leading-[74px] leading-[30px] tracking-normal sm:text-start">
                    Get news and updates from Peptide score
                  </h1>

                  <div className="w-full ">
                    <div className="relative sm:flex grid  gap-3 w-full">
                      <input
                        type="email"
                        className="sm:w-[50%] w-full bg-transparent placeholder:text-slate-400 text-slate-700 text-sm border border-slate-200 rounded-md pl-3 py-2 transition duration-300 ease focus:outline-none focus:border-slate-400 hover:border-slate-300 shadow-sm focus:shadow"
                        placeholder="Your email address"
                      />
                      <Button text="Sign Up" />
                    </div>
                  </div>
                  <p className="font-inter font-normal text-[#2C2E3E] text-[20px] leading-normal tracking-normal sm:text-start">
                    We respect your privacy and don't sell your email address.
                  </p>
                </div>
              </div>
            </div>
            <div className="w-full lg:w-4/12 md:w-4/12 sm:w-full px-4 flex sm:justify-center align-middle items-center">
              <div className="main relative rounded-[8px] grid gap-6 justify-center items-center  py-3 ">
                <div className="relative z-10 grid gap-[20px]">
                  <h1 className="font-inter font-semibold text-[#2C2E3E] sm:text-[52px] text-[32px] sm:leading-[74px] leading-[30px] tracking-normal sm:text-start">
                    Socialize
                  </h1>

                </div>
                <div className="flex justify-between items-center gap-3">
                  <Link
                    href="/"
                    className="relative"
                  >
                    <Image
                      alt="twitter-logo"
                      width={40}
                      height={40}
                      className="w-[40px] h-[40px]"
                      src={twitterlogo}
                      priority
                    />
                  </Link>

                  <Link
                    href="/"
                    className="relative"

                  >
                    <Image
                      alt="linkdinlogo"
                      width={40}
                      height={40}
                      className="w-[40px] h-[40px]"
                      src={linkdinlogo}
                      priority
                    />
                  </Link>

                  <Link
                    href="/"
                    className="relative"

                  >
                    <Image
                      alt="logoyoutub"
                      width={40}
                      height={40}
                      className="w-[40px] h-[40px]"
                      src={logoyoutube}
                      priority
                    />
                  </Link>

                  <Link
                    className="relative"
                    href="/"
                  >
                    <Image
                      alt="redditlogo"
                      width={40}
                      height={40}
                      className="w-[40px] h-[40px]"
                      src={redditlogo}
                      priority
                    />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
