'use client';
import { useEffect, useState } from "react";
import { Fingerprint } from 'lucide-react';
import ClaimValidationModal from "../modals/ClaimValidationModal";

export default function ClaimButton({ vendor }) {

  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    if (vendor?.status === "claimed") {
      setVisible(false)
    }
  }, [vendor?.status])

  const onClaim = async () => {
    setLoading(true)
    setIsOpen(true);
  };

  return (
    <>
      {visible && (
        <button
          disabled={loading}
          onClick={onClaim}
          className="flex items-center justify-center gap-2 px-3 py-1 mb-1 rounded-full transition-colors bg-blue-600 text-white hover:bg-blue-700 w-[11.62rem]
               ring-2 ring-blue-500 ring-offset-2 ring-offset-white"
        >
          <Fingerprint className="w-4 h-4" />
          {loading ? "Claiming..." : "Claim this profile"}
        </button>
      )}
      {isOpen && (
        <ClaimValidationModal
          vendor={vendor}
          onClose={() => {
            setIsOpen(false);
            setLoading(false);
          }}
          onFinish={() => setLoading(false)}
        />
      )}
    </>
  );
}
