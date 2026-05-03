import { RefreshRouteOnSave } from "@/lib/payloadcms";
import apiService from "@/lib/api";
import FeaturesPage from "@/components/preview/features/FeaturesPreview";

export default async function FeaturesPagePreview() {

    const contentResponse = await apiService.getFeaturesPage()
    const initialData = contentResponse?.data || null;

    return (
        <>
            <RefreshRouteOnSave initialData={initialData} collection="content" />
            <FeaturesPage initialData={initialData} />
        </>
    );
}
