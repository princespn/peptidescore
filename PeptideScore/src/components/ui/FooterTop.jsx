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
        <div className="container max-w-7xl  mx-auto p-4">
          <hr />
          <div className="grid md:grid-cols-2 grid-cols-1  gap-7 pt-8 pb-16 items-end  ">
            <div className="">
              <div className="main rounded-[8px] grid gap-6 justify-center items-center h-full  ">
                <div className=" grid gap-[20px]">
                  <h1 className="font-semibold text-black sm:text-[35px] text-[32px] sm:leading-[74px] leading-[30px] tracking-normal sm:text-start">
                    Just To Be Clear
                  </h1>

                  <p className="font-inter font-normal text-black sm:text-[18px] text-[15px] leading-[25px] tracking-normal sm:text-start ">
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
            <div className="-mb-4 md:mt-0 mt-8">
              <div className="main rounded-[8px] grid gap-6 justify-center items-center h-full  ">
                <div className=" grid gap-[14px]">
                  <p className="font-inter font-normal  text-black sm:text-[18px] text-[15px] leading-[25px] tracking-normal sm:text-start ">
                    The "Peptide Score Ratings" provided on this site reflect the
                    analysis of tests conducted by or on behalf of PeptideScore, and
                    do not constitute an endorsement or recommendation by
                    PeptideScore.
                  </p>
                  <p className="font-inter font-normal  text-black sm:text-[18px] text-[15px] leading-[25px] tracking-normal sm:text-start ">
                    Peptide testing services are available to US residents only.
                  </p>
                  <p className="font-inter font-normal  text-black sm:text-[18px] text-[15px] leading-[25px] tracking-normal sm:text-start ">
                    PeptideScore is not liable for any actions taken by you based on
                    the information provided on this site. Your usage of the
                    information on this web site is subject to our{" "}
                   <Link href={'/terms-of-use'} >  <b>Terms of Use.</b></Link>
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
          <div className="flex flex-wrap items-stretch  pt-8 pb-16">
            <div className="w-full lg:w-8/12 md:w-8/12 sm:w-full">
              <div className="main rounded-[8px] grid gap-6  h-full  ">
                <div className=" grid gap-[20px]">
                  <h1 className="font-semibold text-black sm:text-[35px] text-[32px] sm:leading-[74px] leading-[30px] tracking-normal sm:text-start">
                    Get news and updates from Peptide score
                  </h1>

                  {/* <div className="w-full ">
                    <div className="relative sm:flex grid  gap-3 w-full">
                      <input
                        type="email"
                        className="sm:w-[50%] w-full bg-transparent placeholder:text-slate-400 text-slate-700 text-sm border border-slate-200 rounded-md pl-3 py-2 transition duration-300 ease focus:outline-none focus:border-slate-400 hover:border-slate-300 shadow-sm focus:shadow"
                        placeholder="Your email address"
                      />
                      <Button text="Sign Up" />
                    </div>
                  </div> */}
                  <p className="font-inter font-normal text-gray-500 text-[20px] leading-normal tracking-normal sm:text-start">
                    We respect your privacy and don't sell your email address.
                  </p>
                </div>
              </div>
            </div>
            <div className="w-full lg:w-4/12 md:w-4/12 sm:w-full px-4 flex sm:justify-center align-middle items-center">
              <div className="main rounded-[8px] grid gap-6 justify-center items-center ">
                <div className=" grid gap-[20px]">
                  <h1 className="font-semibold text-black sm:text-[35px] text-[32px] sm:leading-[74px] leading-[30px] tracking-normal sm:text-start">
                    Socialize
                  </h1>

                </div>
                <div className="flex justify-between items-center  gap-3">
                  <Link
                    href="/"
                    className="h-4 w-4 relative"
                  >
                    <Image
                      alt="twitter-logo"
                      fill
                      className="w-auto h-auto"
                      src={twitterlogo}
                      priority
                    />
                  </Link>

                  <Link
                    href="/"
                    className="h-6 w-6 relative"

                  >
                    <Image
                      alt="linkdinlogo"
                      fill
                      className="w-auto h-auto"
                      src={linkdinlogo}
                      priority
                    />
                  </Link>

                  <Link
                    href="/"
                    className="h-6 w-10 relative"

                  >
                    <Image
                      alt="logoyoutub"
                      fill
                      src={logoyoutube}
                      priority
                    />
                  </Link>

                  <Link
                    className="h-6 w-6 relative"
                    href="/"
                  >
                    <Image
                      alt="redditlogo"
                      fill
                      className="w-auto h-auto"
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
