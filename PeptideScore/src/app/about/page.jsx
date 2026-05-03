"use client"
import Button from "@/components/Button";
import Image from "next/image";
import RichTextRenderer from "@/components/richText/RichTextRenderer";
import In from "@/../public/assets/linkedin.svg";
import th from "@/../public/assets/th.webp";
import NavigationBanner from "@/components/layout/NavigationBanner";
import FooterTop from "@/components/ui/FooterTop";
import Link from "next/link";
import { useEffect, useState } from "react";
import apiService from "@/lib/api";
import { scrollToTopSmooth } from "@/lib/utils";


export default function AboutPage() {
  const [about, setAboutPage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchAboutPage();
  }, []);

  const fetchAboutPage = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await apiService.getAboutPage();
      if (response && response.success) {
        setAboutPage(response.data);
      } else {
        setError("No about page loaded.");
      }
    } catch (error) {
      setError("Failed to load about page: " + error.message);
    } finally {
      scrollToTopSmooth();
      setLoading(false);
    }
  };

  const handleRetry = () => {
    fetchAboutPage();
  };

  if (error) {
    return (
      <>
        <div className="max-w-7xl mx-auto ">
          <NavigationBanner />
          <div className="flex flex-col justify-center items-center py-20">
            <div className="text-lg text-red-600 mb-4">{error}</div>
            <Button text="Retry" type="secondary" onClick={handleRetry} />
          </div>
        </div>
      </>
    );
  }

  if (loading) {
    return (
      <>
        <div className="max-w-7xl mx-auto ">
          <NavigationBanner />
          <div className="flex justify-center items-center py-20">
            <div className="text-lg text-gray-600">Loading about page...</div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>

      {about ? (
        <>
          <section className="relative bg-white w-full ">
            <div className="max-w-7xl mx-auto ">
              <NavigationBanner
                subtitle="About PeptideScore"
                title="We test peptides to make sovereign health safer."
                description="Transparent and accountable supply chains will make supplements, peptides, and other health and wellness products safer for the public."
                layout="vertical"
                isLargeTitle={true}
              />
            </div>
          </section>
          <section className="relative bg-white w-full ">
            <div className="container max-w-7xl mx-auto p-4">
              <div className="flex flex-wrap items-stretch -mx-4 ">
                <div className="w-full sm:w-full md:w-1/2 lg:w-1/2">
                  <div className="main relative rounded-[8px] grid gap-6 justify-center items-center h-full py-[10%] sm:px-10 px-5">
                    <div className="relative z-10 grid gap-[20px]">
                      <h1 className="font-inter font-semibold text-[#2C2E3E] sm:text-[52px] text-[32px] sm:leading-[74px] leading-[30px] tracking-normal sm:text-start">
                        Our Mission
                      </h1>

                      <h2 className="font-inter font-normal text-[#2C2E3E] sm:text-[24px] text-[15px] leading-normal tracking-normal sm:text-start ">
                        {about.title}
                      </h2>
                      {about.missionStatement &&
                        about.missionStatement.split('\n\n')
                          .filter(paragraph => paragraph.trim() !== '')
                          .map((paragraph, index) => (
                            <p
                              key={index}
                              className="font-inter font-normal text-[#2C2E3E] sm:text-[24px] text-[15px] leading-normal tracking-normal sm:text-start"
                            >
                              {paragraph}
                            </p>
                          ))
                      }
                    </div>
                  </div>
                </div>
                <div className="w-full sm:w-full md:w-1/2 lg:w-1/2">
                  <div className="main relative rounded-[8px] grid gap-6 sm:justify-center justify-start sm:items-center text-start h-full py-[10%] sm:px-10 px-5">
                    <div className="relative z-10 grid gap-[20px]">
                      {about.values && about.values.length > 0 &&
                        about.values.map((value) => (
                          <div key={value.id} className="grid gap-5">
                            <h3 className="font-inter font-semibold text-[#2C2E3E] sm:text-[30px] text-[15px] sm:leading-[30px] leading-[15px] tracking-normal sm:text-start">
                              {value.title}
                            </h3>
                            <p className="font-inter font-normal text-[#2C2E3E] sm:text-[20px] text-[10px] leading-normal tracking-normal sm:text-start">
                              {value.description}
                            </p>
                          </div>
                        ))
                      }
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section className="relative bg-white w-full">
            <div className="container max-w-7xl mx-auto p-4">
              <div className="flex flex-wrap items-stretch -mx-4 bg-blue-200">
                <div className="w-full lg:w-8/12 md:w-6/12 sm:w-full px-4">
                  <div className="main relative rounded-[8px] grid gap-6 justify-center items-center h-full py-[10%] sm:px-10 px-5">
                    <div className="relative z-10 grid gap-[20px]">
                      <RichTextRenderer data={about.approach} className={"font-inter font-normal text-[#2C2E3E] sm:text-[24px] text-[15px] leading-normal tracking-normal sm:text-start"} />
                      <div className="mt-5">
                        <a href="/methodology">

                          <Button text="Methodology" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="w-full lg:w-4/12 md:w-6/12 sm:w-full px-4 flex sm:justify-center align-middle items-center">
                  <div className="max-w-sm rounded overflow-hidden shadow-lg bg-white ">
                    <div className="px-6 py-4 grid gap-[25px]">
                      <div className="font-inter font-semibold text-[#2C2E3E] sm:text-[32px] text-[32px] sm:leading-[34px] leading-[30px] tracking-normal sm:text-start">
                        What We Don't Do
                      </div>
                      <p className="font-inter font-normal text-[#2C2E3E] text-[18px] leading-normal tracking-normal sm:text-start">
                        Sell peptides or any other compounds
                      </p>
                      <p className="font-inter font-normal text-[#2C2E3E] text-[18px] leading-normal tracking-normal sm:text-start">
                        Provide medical advice or recommendations
                      </p>
                      <p className="font-inter font-normal text-[#2C2E3E] text-[18px] leading-normal tracking-normal sm:text-start">
                        Publish vendor-supplied testing data
                      </p>
                      <p className="font-inter font-normal text-[#2C2E3E] text-[18px] leading-normal tracking-normal sm:text-start">
                        Accept payment to modify ratings
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section className="relative bg-white w-full">
            <div className="container max-w-7xl mx-auto p-4">
              <div className="flex flex-wrap items-stretch -mx-4">
                {
                  about.teamMembers && about.teamMembers.length > 0 &&
                  about.teamMembers.map((member) => (
                    <div className="w-full sm:w-full md:w-6/12 lg:w-4/12 px-4 mb-4 grid justify-center"
                      key={member.id}>
                      <div className="max-w-sm rounded overflow-hidden shadow-lg h-full">
                        <Image
                          alt="team1"
                          className="h-[auto] w-[100%]"
                          width={member.image.width}
                          height={member.image.height}
                          src={member.image.url}
                          priority
                        />
                        <div className="px-6 py-4">
                          <div className="font-bold text-xl mb-2">{member.name}</div>
                          <p className="text-gray-700 text-base">
                            {member.role}
                            <br />
                            {member.bio}
                          </p>
                          <div>
                            <Image
                              alt="team1"
                              className="h-[auto] w-[10%] mt-3"
                              src={In}
                              priority
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                }
              </div>
            </div>
          </section>
          <section className="relative bg-white w-full mt-10">
            <div className="container max-w-7xl mx-auto p-4">
              <div className="flex flex-wrap items-stretch -mx-4">
                <div className="w-full sm:w-full md:w-6/12 lg:w-4/12 px-4 mb-4 grid justify-center">
                  <div className="relative z-10 grid gap-[20px]">
                    <h1 className="font-inter font-semibold text-[#2C2E3E] sm:text-[52px] text-[32px] sm:leading-[74px] leading-[30px] tracking-normal sm:text-start">
                      {about.backers.title}
                    </h1>
                    <h1 className="font-inter font-semibold text-[#2C2E3E] sm:text-[32px] text-[32px] sm:leading-[34px] leading-[30px] tracking-normal sm:text-start">
                      {about.backers.leader}
                    </h1>
                    <Link href={about.backers.leaderProfile} target="_blank">
                      <Image
                        alt="team1"
                        className="h-[auto] w-[10%]"
                        src={th}
                        priority
                      />
                    </Link>
                  </div>
                </div>

                <div className="w-full sm:w-full md:w-6/12 lg:w-4/12 px-4 mb-4 grid justify-center">
                  <p className="font-inter font-normal text-[#2C2E3E] text-[18px] leading-normal tracking-normal sm:text-start">
                    {about.backers.description}
                  </p>
                </div>
              </div>

            </div>
          </section>
          <section className="relative bg-white w-full">
            <div className="container max-w-7xl bg-black  mx-auto p-4">
              <div className="flex flex-wrap items-stretch -mx-4 ">
                <div className="w-full lg:w-6/12 md:w-6/12 sm:w-full px-4">
                  <div className="main relative rounded-[8px] grid gap-6 justify-center items-center h-full py-[10%] sm:px-10 px-5">
                    <div className="relative z-10 grid gap-[20px]">
                      <h1 className="font-inter font-semibold text-[#ffffff] sm:text-[52px] text-[32px] sm:leading-[74px] leading-[30px] tracking-normal sm:text-start">
                        Pitch In
                      </h1>
                      <p className="font-inter font-bold text-[#ffffff] sm:text-[24px] text-[15px] leading-normal tracking-normal text-start ">
                        Help us make sovereign health safer by sending in a sample
                        for testing to our office in Austin, TX. It's free! (US
                        only.)
                      </p>
                      <div className="mt-5">
                        <Link href={"/free-sample-test"} >
                          <Button text="Get Started" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="w-full lg:w-6/12 md:w-6/12 sm:w-full "></div>
              </div>
            </div>
          </section>
          <FooterTop />
        </>
      ) : (
        <div className="text-center py-20">
          <p className="text-gray-600">No about page content available.</p>
        </div>
      )
      }
    </>
  );
}
