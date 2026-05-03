import { RefreshRouteOnSave } from "@/lib/payloadcms";
import apiService from "@/lib/api";
import WhatIsPeptidePreview from "@/components/preview/what-is-peptide/WhatIsPeptidePreview";

export default async function WhatIsPeptidePagePreview() {

    const contentResponse = await apiService.getPeptidePage()
    const initialData = contentResponse?.data || null;

    return (
        <>
            <RefreshRouteOnSave initialData={initialData} collection="content" />
            <WhatIsPeptidePreview initialData={initialData} />
        </>
    );
}
