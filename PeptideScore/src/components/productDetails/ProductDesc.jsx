import VerifiedButton from "@/components/vendors/VerifiedButton";
import DomainButton from '@/components/vendors/DomainButton';
import ReviewModalClient from '@/components/modals/ReviewModalClient'
import EditProfileDescription from "@/components/vendors/EditProfileDescription"
import Image from "next/image";
export default function ProductDesc({
  vendorId,
  type = "",
  logo = "",
  title = "Vendors",
  description = "",
  vendorName = "",
  samples = 0,
  vendorsLength = 0,
  vendorFrom = "00-00-0000",
  vendorTo = "00-00-0000",
  purityFrom = 0,
  purityTo = 0,
  diverge = 0,
  verified,
  vendorDomain
}) {
  return (
    <div className="w-full md:w-[640px] pt-10 border-t-2 border-black">
      {type === "vendor details" ? (
        <div className="flex flex-col md:flex-row items-start gap-6 font-inter">
          <div className="w-20 h-20 shrink-0 flex items-center justify-center border-t-2 border-b-2 border-[#cccccc]">
            {logo && (logo.includes('.') || logo.startsWith('http') || logo.startsWith('/')) ? (
              <Image
                className="w-20 h-20 object-contain"
                src={logo}
                alt="Vendor Logo"
              />
            ) : logo ? (
              <span className="text-4xl">{logo}</span>
            ) : (
              <Image
                className="w-20 h-20 object-contain"
                src="/globe.svg"
                alt="Default Logo"
              />
            )}
          </div>
          <div className="flex-1">
            <h1 className="flex items-center justify-start gap-2 text-4xl lg:text-2xl font-semibold text-black">
              {vendorName} Reviews
              {verified && (
                <VerifiedButton />
              )}
            </h1>
            <div className="mt-3">
              <div className="flex items-start justify-start flex-col gap-3 text-[14px] text-gray-800 pb-3">
                {description === ""
                  ? <p>No description available for this vendor. Please check back later for more details.</p>
                  : <p>{description}</p>} <EditProfileDescription vendorId={vendorId} currentDescription={description} />
              </div>
              <div className="flex items-center justify-start gap-3 mb-2">
                <ReviewModalClient targetId={vendorName} type="vendor" />
                {vendorDomain !== '' && vendorDomain !== null ? (
                  <DomainButton link={vendorDomain} />
                ) : null}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex items-start gap-6">
          <div className="flex-1">
            <h1 className="text-2xl md:text-4xl font-semibold text-black">
              {title}{" "}
              <span className="text-sm text-zinc-500 ml-2">
                (GLP-1 and GIP antagonist)
              </span>
            </h1>
            <div className="mt-8">
              {description && (
                <p className="pb-4 text-gray-700">
                  {description}
                </p>
              )}
              <p className="pb-6">
                We've tested{" "}
                <strong>
                  {samples} samples of {title}
                </strong>{" "}
                sourced from {vendorsLength} vendors between {vendorFrom} and{" "}
                {vendorTo}. Purity varies from {purityFrom}% to {purityTo}%, and
                quantity can diverge by up to +/-
                {diverge}% vs advertised value.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
