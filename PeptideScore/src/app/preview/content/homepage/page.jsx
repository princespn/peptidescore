import { RefreshRouteOnSave } from "@/lib/payloadcms";
import apiService from "@/lib/api";
import HomePage from "@/components/preview/home/HomePagePreview";

export default async function HomePagePreview() {

  const contentResponse = await apiService.getHomePage()
  const initialData = contentResponse?.data || null;

  return (
    <>
      <RefreshRouteOnSave initialData={initialData} collection="content" />
      <HomePage initialData={initialData} />
    </>
  );
}
