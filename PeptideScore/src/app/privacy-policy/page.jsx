import FooterTop from "@/components/ui/FooterTop";

export default function PrivacyPolicy() {
  return (
    <>
      <section className="relative bg-white w-full ">
        <div className="container bg-zinc-50 mx-auto p-4">
        
          <div className="flex flex-wrap items-stretch -mx-4 justify-center">
            <div className="w-[80%]  bg-[white] border-1 rounded-md border-[#96969665] my-10">
              <div className="main relative rounded-[8px] grid gap-6 justify-center items-center h-full  sm:px-10 px-5 py-5">
                <div className="relative z-10 grid gap-[20px]">
                  <h1 className="font-inter text-3xl font-bold text-zinc-900 ">
                    PeptideScore Privacy Policy
                  </h1>
                  <p className="font-inter  text-xl font-semibold text-zinc-900 sm:text-start ">
                    What information we collect
                  </p>
                  <p className="font-inter text-zinc-700">
                    When you create an account on the PeptideScore website, we
                    collect:
                  </p>
                  <ul className="grid gap-[20px] list-disc pl-5  text-zinc-700 ">
                    <li>Your email address</li>
                    <li>Information you provide about test requests</li>
                    <li>Your preferences for content update notifications</li>
                  </ul>
                </div>
                 <div className="relative z-10 grid gap-[20px]">
                 
                  <p className="font-inter  text-xl font-semibold text-zinc-900 sm:text-start">
                   How we use your information
                  </p>
                  <p className="font-inter text-zinc-700 ">
                   We use this information to:
                  </p>
                  <ul className="grid gap-[20px] list-disc pl-5  text-zinc-700">
                    <li>Create and manage your account</li>
                    <li>Process your test requests</li>
                    <li>Send you content updates based on your preferences</li>
                  </ul>
                </div>
                 <div className="relative z-10 grid gap-[20px]">
                 
                  <p className="font-inter  text-xl font-semibold text-zinc-900 sm:text-start ">
                 Account deletion
                  </p>
                  <p className="font-inter text-zinc-700 ">
                 You can delete your account at any time directly on <a className="text-blue-400" href="#">the PeptideScore website</a>(requires being logged in). When you delete your account:
                  </p>
                  <ul className="grid gap-[20px] list-disc pl-5  text-zinc-700">
                    <li>All information we hold about you will be permanently deleted</li>
                    <li>This deletion cannot be undone</li>
                  
                  </ul>
                  <a className="text-blue-400" href="#">Read more on data deletion.</a>
                </div>
                 <div className="relative z-10 grid gap-[20px]">
                 
                  <p className="font-inter  text-xl font-semibold text-zinc-900 sm:text-start">
                 Third-party services
                  </p>
                   <p className="text-lg font-medium text-zinc-900 ">
                User identification
                  </p>
                  <p className="font-inter text-zinc-700 ">
                We use Clerk to manage user identification. This allows you to:
                  </p>
                  <ul className="grid gap-[20px] list-disc pl-5  text-zinc-700">
                    <li>Log in using social media accounts for your convenience</li>
                    <li>When you use social login features, you are subject to that platform's privacy policies</li>
                    <li>PeptideScore does not control how these platforms use your data</li>
                  </ul>
                  <p className="font-inter text-zinc-700 ">
                 Their privacy policy is available at<a className="text-blue-400" href="#"> privacy-policy</a>. Clerk sets cookies when signing in or signing up for a PeptideScore account. This cannot be disabled. 
                  </p>
                   <p className="font-inter text-zinc-700 ">
            These cookies are required for Clerk to function and to access your PeptideScore account, and should not be blocked. They do not store any personally identifiable information.
                  </p>
                </div>
                 <div className="relative z-10 grid gap-[20px]">
                 <p className="text-lg font-medium text-zinc-900 mb-2 ">
              Website analytics
                  </p>
                  <p className="font-inter text-zinc-700 ">
              We use a cookieless analytics service that:
                  </p>
                  <ul className="grid gap-[20px] list-disc pl-5  text-zinc-700">
                    <li>Does not track you across different devices</li>
                    <li>Does not follow you to other websites</li>
                    <li>Only collects anonymous usage data to help us improve our website</li>
                  </ul>
                  </div>
                    <div className="relative z-10 grid gap-[20px]">
                 
                  <p className="font-inter  text-xl font-semibold text-zinc-900 sm:text-start">
                  Data sharing
                  </p>
                  <p className="font-inter text-zinc-700 ">
                 PeptideScore never sells customer data.
                  </p>
                   <p className="font-inter text-zinc-700 ">
                 We will not share your information with third parties except:
                  </p>
                  <ul className="grid gap-[20px] list-disc pl-5  text-zinc-700">
                    <li>When required by law</li>
                    <li>With service providers who help us operate our website (like Clerk), for the exclusive purpose of delivering the agreed service.</li>
                   
                  </ul>
                </div>
                 <div className="relative z-10 grid gap-[20px]">
                 
                  <p className="font-inter  text-xl font-semibold text-zinc-900 sm:text-start">
         Changes to this policy
                  </p>
                  <p className="font-inter text-zinc-700 ">
               If we update this policy, we will notify you by:
                  </p>
                  
                  <ul className="grid gap-[20px] list-disc pl-5  text-zinc-700">
                    <li>Posting the new policy on our website</li>
                    <li>Sending an email to the address associated with your account</li>
                   
                  </ul>
                </div>
                   <div className="relative z-10 grid gap-[20px]">
                 
                  <p className="font-inter  text-xl font-semibold text-zinc-900 sm:text-start">
        Contact us
                  </p>
                  <p className="font-inter text-zinc-700 ">
           If you have questions about this privacy policy, please contact us at <span className="text-blue-400">privacy@peptideScore.com.</span> 
                  </p>
                
                  <p className=" pt-6 border-t border-zinc-200 text-sm text-zinc-500">Last updated: May 6, 2025</p>
                </div>
              </div>
            </div>
           
            </div>
          </div>

      </section>
      <FooterTop/>
    </>
  );
}
