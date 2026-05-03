
import { RefreshRouteOnSave } from "@/lib/payloadcms";
import apiService from "@/lib/api";
import FAQPreview from "@/components/preview/faq/FAQPreview";


export default async function FAQPagePreview() {

  const contentResponse = await apiService.getFAQPage()
  const initialData = contentResponse?.data || null;

  return (
    <>
      <RefreshRouteOnSave initialData={initialData} collection="content" />
      <FAQPreview initialData={initialData} />
    </>
  );
}

