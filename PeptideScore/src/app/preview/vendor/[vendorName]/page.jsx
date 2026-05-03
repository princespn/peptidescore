// src/preview/vendor/[email]/page.jsx

import { RefreshRouteOnSave } from "@/lib/payloadcms";
import apiService from "@/lib/api";
import VendorPostPreview from "@/components/preview/vendors/VendorPostPreview";

export default async function BlogPostPreviewPage({ params }) {
  const { vendorName } = await params;

  const vendorsResponse = await apiService.getVendorByVendorName(vendorName, {
    draft: true,
  });
  const initialData = vendorsResponse?.data || null;

  return (
    <>
      <RefreshRouteOnSave initialData={initialData} collection="vendors" />
      <VendorPostPreview initialData={initialData} />
    </>
  );
}
