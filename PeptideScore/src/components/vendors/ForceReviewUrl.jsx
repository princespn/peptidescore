"use client";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";

export default function VendorRedirect({ vendorName }) {
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (!pathname) return;

    const cleanVendorName = vendorName.replace(/-reviews$/, "");
    const vendorBase = `/vendors/${cleanVendorName}`;

    if (pathname.startsWith(vendorBase) && !pathname.startsWith(`${vendorBase}-reviews`)) {
      const rest = pathname.slice(vendorBase.length);
      router.replace(`/vendors/${cleanVendorName}-reviews${rest}`);
    }
  }, [pathname, vendorName, router]);

  return null;
}
