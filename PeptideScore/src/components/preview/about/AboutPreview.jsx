// components/preview/AboutPagePreview.jsx
"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Button from "@/components/Button";
import RichTextRenderer from "@/components/richText/RichTextRenderer";
import FooterTop from "@/components/ui/FooterTop";
import { useLivePreview } from "@payloadcms/live-preview-react";

export default function AboutPagePreview({ initialData }) {
  const [about, setAboutPage] = useState(initialData);

  const { data: liveData } = useLivePreview({
    initialData: initialData,
    serverURL: process.env.NEXT_PUBLIC_PAYLOAD_URL || "http://localhost:4000",
    depth: 2,
    collection: "content",
  });

  useEffect(() => {
    if (liveData) {
      setAboutPage(liveData);
    }
  }, [liveData]);

  if (!about)
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading about page...
      </div>
    );

  return (
    <>
      {about ? (
        <>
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
                      <RichTextRenderer data={about.approach} />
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
                {about.teamMembers && about.teamMembers.length > 0 &&
                  about.teamMembers.map((member) => (
                    <div className="w-full sm:w-full md:w-6/12 lg:w-4/12 px-4 mb-4 grid justify-center"
                      key={member.id}>
                      <div className="max-w-sm rounded overflow-hidden shadow-lg h-full">
                        <Image
                          alt={member.name}
                          className="h-[auto] w-[100%]"
                          width={400}
                          height={400}
                          src={member.image?.url || "/placeholder-team.jpg"}
                          priority
                        />
                        <div className="px-6 py-4">
                          <div className="font-bold text-xl mb-2">{member.name}</div>
                          <p className="text-gray-700 text-base">
                            {member.role}
                            <br />
                            {member.bio}
                          </p>
                          {member.linkedin && (
                            <div>
                              <Link href={member.linkedin} target="_blank">
                                <Image
                                  alt="LinkedIn"
                                  className="h-[auto] w-[10%] mt-3"
                                  src="/assets/linkedin.svg"
                                  width={20}
                                  height={20}
                                  priority
                                />
                              </Link>
                            </div>
                          )}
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
                      {about.backers?.title}
                    </h1>
                    <h1 className="font-inter font-semibold text-[#2C2E3E] sm:text-[32px] text-[32px] sm:leading-[34px] leading-[30px] tracking-normal sm:text-start">
                      {about.backers?.leader}
                    </h1>
                    {about.backers?.leaderProfile && (
                      <Link href={about.backers.leaderProfile} target="_blank">
                        <Image
                          alt="Twitter"
                          className="h-[auto] w-[10%]"
                          src="/assets/th.webp"
                          width={30}
                          height={30}
                          priority
                        />
                      </Link>
                    )}
                  </div>
                </div>

                <div className="w-full sm:w-full md:w-6/12 lg:w-4/12 px-4 mb-4 grid justify-center">
                  <p
                    className="font-inter font-normal text-[#2C2E3E] text-[18px] leading-normal tracking-normal sm:text-start whitespace-pre-line"
                  >
                    {about.backers?.description}
                  </p>
                </div>
              </div>
            </div>
          </section>
          <section className="relative bg-white w-full">
            <div className="container max-w-7xl bg-black mx-auto p-4">
              <div className="flex flex-wrap items-stretch -mx-4 ">
                <div className="w-full lg:w-6/12 md:w-6/12 sm:w-full px-4">
                  <div className="main relative rounded-[8px] grid gap-6 justify-center items-center h-full py-[10%] sm:px-10 px-5">
                    <div className="relative z-10 grid gap-[20px]">
                      <h1 className="font-inter font-semibold text-[#ffffff] sm:text-[52px] text-[32px] sm:leading-[74px] leading-[30px] tracking-normal sm:text-start">
                        {about.ctaSection?.title || "Pitch In"}
                      </h1>
                      <p className="font-inter font-bold text-[#ffffff] sm:text-[24px] text-[15px] leading-normal tracking-normal text-start ">
                        {about.ctaSection?.description}
                      </p>
                      <div className="mt-5">
                        <Link href={about.ctaSection?.buttonLink || "/free-sample-test"} >
                          <Button text={about.ctaSection?.buttonText || "Get Started"} />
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

          <div className="fixed bottom-4 right-4 bg-blue-500 text-white px-4 py-2 rounded-lg shadow-lg z-50">
            <p>
              <strong>Preview Mode:</strong> Changes will be reflected automatically
            </p>
            <p>
              <strong>Status:</strong> {about?._status || "published"}
            </p>
          </div>
        </>
      ) : (
        <div className="text-center py-20">
          <p className="text-gray-600">No about page content available.</p>
        </div>
      )}
    </>
  );
}