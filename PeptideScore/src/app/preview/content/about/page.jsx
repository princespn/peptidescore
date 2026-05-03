import { RefreshRouteOnSave } from "@/lib/payloadcms";
import apiService from "@/lib/api";
import AboutPage from "@/components/preview/about/AboutPreview";

export default async function AboutPagePreview() {

  const contentResponse = await apiService.getAboutPage()
  const initialData = contentResponse?.data || null;

  return (
    <>
      <RefreshRouteOnSave initialData={initialData} collection="content" />
      <AboutPage initialData={initialData} />
    </>
  );
}
