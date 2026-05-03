import Link from "next/link";
import ClaimButton from "../vendors/ClaimButton";

export default function TakeAction({ type = "vendor details", vendor }) {
  return (
    <div className="w-full md:w-[367px] py-6 border-t-2 border-black">
      <div className="flex flex-col">
        <h2 className="text-sm font-semibold text-black uppercase">
          Take Action
        </h2>
        <div className="mt-6 flex flex-col gap-4">
          <div className="relative">
            {type === "vendor details" && (
              <ClaimButton vendor={vendor} />
            )}
            {/* <button className="flex items-center space-x-2 px-3 py-1 rounded-full transition-colors bg-blue-600 text-white hover:bg-blue-700 w-[11.62rem]">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                height="20px"
                viewBox="0 -960 960 960"
                width="20px"
                fill="currentColor"
              >
                <path d="M480-492Zm-.21 396Q450-96 429-117.15T408-168h144q0 30-21.21 51t-51 21ZM732-432v-111H624v-66h108v-111h72v111h108v66H804v111h-72ZM192-216v-72h48v-240q0-87 53.5-153T432-763v-53q0-20 14-34t34-14q20 0 34 14t14 34v53q23 5 44.5 13.5T614-728q-12.81 12.73-23.06 27.73-10.25 15-17.94 32.27-20-13-43.5-20.5T480-696q-70 0-119 49t-49 119v240h336v-108q17 11 34.5 18.5T720-365v77h48v72H192Z"></path>
              </svg>
              <span>Get notified</span>
            </button> */}
          </div>
          {type === "vendor details" ? (
            <a
              className="btn-secondary w-auto self-start px-3 py-1 border-2 border-[#2563eb] text-[#2563eb] inline-flex gap-[0.625rem] rounded-[9999px]"
              href="/free-sample-test?i=vp"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                height="21px"
                viewBox="0 -960 960 960"
                width="18px"
                fill="#2663ec"
              >
                <path d="M480-80q-83 0-141.5-58.5T280-280v-360q-33 0-56.5-23.5T200-720v-80q0-33 23.5-56.5T280-880h400q33 0 56.5 23.5T760-800v80q0 33-23.5 56.5T680-640v360q0 83-58.5 141.5T480-80ZM280-720h400v-80H280v80Zm200 560q50 0 85-35t35-85H480v-80h120v-80H480v-80h120v-120H360v360q0 50 35 85t85 35ZM280-720v-80 80Z"></path>
              </svg>
              <span className="font-semibold text-sm">Test My Sample</span>
            </a>
          ) : (
            <a
              className="btn-secondary w-auto self-start px-3 py-1 inline-flex items-center gap-2 border border-[#2663ec] text-[#2663ec] rounded-full hover:bg-blue-50 transition-colors"
              href="https://www.reddit.com/r/saferpeptides/comments/1l2k6y1/which_vendors_should_finnrick_test_next/"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                height="21px"
                viewBox="0 -960 960 960"
                width="18px"
                fill="#2663ec"
              >
                <path d="M480-80q-26 0-47-12.5T400-126q-33 0-56.5-23.5T320-206v-142q-59-39-94.5-103T190-590q0-121 84.5-205.5T480-880q121 0 205.5 84.5T770-590q0 77-35.5 140T640-348v142q0 33-23.5 56.5T560-126q-12 21-33 33.5T480-80Zm-80-126h160v-36H400v36Zm0-76h160v-38H400v38Zm-8-118h58v-108l-88-88 42-42 76 76 76-76 42 42-88 88v108h58q54-26 88-76.5T690-590q0-88-61-149t-149-61q-88 0-149 61t-61 149q0 63 34 113.5t88 76.5Zm88-162Zm0-38Z"></path>
              </svg>
              <span className="text-sm font-semibold">Suggest A Vendor</span>
            </a>
          )}
          <div className="flex flex-col gap-2">
            <Link
              className="btn-secondary w-auto self-start px-3 py-1 inline-flex items-center gap-2 border border-[#2663ec] text-[#2663ec] rounded-full hover:bg-blue-50 transition-colors"
              href="/researcher"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                height="21px"
                viewBox="0 -960 960 960"
                width="21px"
                fill="#2663ec"
              >
                <path d="M240-80q-33 0-56.5-23.5T160-160v-400q0-33 23.5-56.5T240-640h40v-80q0-83 58.5-141.5T480-920q83 0 141.5 58.5T680-720v80h40q33 0 56.5 23.5T800-560v400q0 33-23.5 56.5T720-80H240Zm0-80h480v-400H240v400Zm240-120q33 0 56.5-23.5T560-360q0-33-23.5-56.5T480-440q-33 0-56.5 23.5T400-360q0 33 23.5 56.5T480-280ZM360-640h240v-80q0-50-35-85t-85-35q-50 0-85 35t-35 85v80ZM240-160v-400 400Z"></path>
              </svg>
              <span className="text-sm font-semibold">Researcher</span>
            </Link>
            <p className="text-xs text-zinc-500">
              Request <strong>Full Data Access</strong> to the PeptideScore database
              of peptide tests.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
