import envelope from "@/../public/assets/envelope-vial.png";
import Image from "next/image";
import FooterTop from "@/components/ui/FooterTop";
import { SignIn } from "@clerk/nextjs";
// import SignInPage from "@/components/auth/Signup";
import { currentUser } from "@clerk/nextjs/server";
import SampleTextForm from "./sample-test-form";

export default async function FreeSampleTestPage() {
  const user = await currentUser();

  return (
    <div className=" mx-auto max-w-7xl pt-0 sm:overflow-visible overflow-hidden">
      <div className="px-5 grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2">
          <div
            className="sticky top-6 border-t-2 border-zinc-600"
            id="sample-test-form"
          >
            <div className="flex flex-col md:flex-row gap-8 max-w-6xl mx-auto">
              {!user ? <div className="">
                <div className="my-8">
                  <h2 className="text-2xl font-bold mb-6 font-inter">
                    Free Peptide Sample Testing
                  </h2>
                  <p className="text-zinc-800 pb-8 md:hidden font-inter">
                    Tell me more about{" "}
                    <a
                      href="#how-it-works"
                      className="text-blue-500 hover:underline"
                    >
                      how this works →
                    </a>
                  </p>
                  <p className="text-zinc-800 text-sm">
                    Please sign in or sign up to submit a sample test request.
                  </p>
                </div>
                <div className=" sm:w-[380px] w-[290px] md:mx-auto">
                  {/* <SignInPage isEmbedded={true} /> */}
                  <SignIn />

                </div>
              </div> :
                <div className="w-full pt-5">
                  <SampleTextForm />
                </div>
              }
            </div>
          </div>
        </div>
        <div className="space-y-8 pt-8 border-t-2 border-zinc-800">
          <h1 className="text-4xl font-semibold font-inter" id="how-it-works">
            Send In a Sample for Free Testing
          </h1>
          <div className="py-6 border-t-2 border-zinc-600">
            <h3 className="text-lg font-medium mb-3 font-inter">
              How It Works
            </h3>
            <p className="text-gray-600 font-inter">
              Ship one vial to our facility in Texas, safely packed in a padded
              envelope, and we will test it at a commercial lab.
            </p>
            <Image
              alt="envelope"
              width={352}
              height={320}
              className="px-4 w-full h-full"
              src={envelope}
              priority
            />
            <p className="text-gray-600 mb-4 font-inter">
              We will{" "}
              <strong>
                <span className="text-red-500">not</span> return the sample
              </strong>
              , as it gets consumed in the analysis.
            </p>
            <p className="text-gray-600 mb-4 font-inter">
              No vial to spare? No problem:{" "}
              <a
                href="https://www.reddit.com/r/saferpeptides/comments/1l2k6y1/which_vendors_should_finnrick_test_next/"
                className="text-blue-500 hover:underline"
              >
                suggest a product or vendor on Reddit
              </a>{" "}
              instead.
            </p>
            <h3 className="text-lg font-medium mb-3 font-inter">
              What You Get
            </h3>
            <p className="text-gray-600 mb-4 font-inter">
              You will receive a copy of the certificate of analysis before it
              gets published here on the PeptideScore web site.
            </p>
            <h3 className="text-lg font-medium mb-3 font-inter">
              What We Test
            </h3>
            <p className="text-gray-600 mb-4 font-inter">
              PeptideScore accepts most common, single peptides, in lyophilized
              powder form.
            </p>
            <p className="text-gray-600 mb-4 font-inter">
              For now we{" "}
              <strong>
                don't accept peptide{" "}
                <span className="text-red-500">blends</span>
              </strong>
              , or other form factors:
            </p>
            <ul className="pl-6 mb-4 font-inter">
              <li>
                <span className="text-[16px] font-bold text-red-500 mr-2">
                  ×
                </span>{" "}
                Tablets, capsules
              </li>
              <li>
                <span className="text-[16px] font-bold text-red-500 mr-2">
                  ×
                </span>{" "}
                Sprays, liquids, or gels
              </li>
              <li>
                <span className="text-[16px] font-bold text-red-500 mr-2">
                  ×
                </span>{" "}
                Reconstituted peptides
              </li>
            </ul>
            <p className="text-gray-600 mb-4 font-inter">
              We currently only accept shipments <strong>from the USA</strong>.
              🇺🇸
            </p>
            <p className="text-zinc-800 md:hidden">
              Ready to send us a sample?{" "}
              <a
                href="#sample-test-form"
                className="text-blue-500 hover:underline"
              >
                Register it now! →
              </a>
            </p>
          </div>
        </div>
      </div>

      <FooterTop />
    </div>
  );
}
