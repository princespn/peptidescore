import { RefreshRouteOnSave } from "@/lib/payloadcms";
import apiService from "@/lib/api";
import AIAndDataUsePreview from "@/components/preview/ai-and-data-use/AIAndDataUsePreview"

export default async function AIAndDataUsePagePreview() {
  const contentResponse = await apiService.getAIDataPage();
  const initialData = contentResponse?.data || null;

  return (
    <>
      <RefreshRouteOnSave initialData={initialData} collection="content" />
      <AIAndDataUsePreview initialData={initialData} />
    </>
  );
}
