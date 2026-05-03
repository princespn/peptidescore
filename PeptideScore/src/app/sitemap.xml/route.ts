import apiService from "@/lib/api";
export async function GET() {
  try {
    const productsRes = await apiService.getProducts();
    const products = productsRes?.data || [];

    const vendorsRes = await apiService.getVendors();
    const vendors = vendorsRes?.data || [];

    const productUrls = products
      .map(
        (p: { name: string; _id: string; updatedAt?: string }) => `
        <url>
          <loc>https://www.peptidescore.com/products/${encodeURIComponent(
            p.name.toLowerCase().replace(/\s+/g, "-")
          )}</loc>
          <lastmod>${new Date(
            p.updatedAt || new Date()
          ).toISOString()}</lastmod>
          <changefreq>weekly</changefreq>
          <priority>0.8</priority>
        </url>
      `
      )
      .join("");

    const vendorUrls = vendors
      .map(
        (v: { name: string; id: string; updatedAt?: string }) => `
        <url>
          <loc>https://www.peptidescore.com/vendors/${encodeURIComponent(
            v.name.toLowerCase().replace(/\s+/g, "-")
          )}</loc>
          <lastmod>${new Date(
            v.updatedAt || new Date()
          ).toISOString()}</lastmod>
          <changefreq>weekly</changefreq>
          <priority>0.8</priority>
        </url>
      `
      )
      .join("");

    const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
    <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
      <url>
          <loc>https://www.peptidescore.com/</loc>
          <lastmod>${new Date().toISOString()}</lastmod>
          <changefreq>weekly</changefreq>
          <priority>1.0</priority>
      </url>
      <url>
          <loc>https://www.peptidescore.com/vendors</loc>
          <changefreq>weekly</changefreq>
          <priority>0.9</priority>
      </url>
      <url>
          <loc>https://www.peptidescore.com/products</loc>
          <changefreq>weekly</changefreq>
          <priority>0.9</priority>
      </url>
      ${productUrls}
      ${vendorUrls}
    </urlset>`;

    return new Response(sitemapXml, {
      headers: {
        "Content-Type": "application/xml",
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=3600",
      },
    });
  } catch (error) {
    console.error("Error generating sitemap:", error);
    return new Response("Error generating sitemap", { status: 500 });
  }
}
