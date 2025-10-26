export const generateSitemap = () => {
  const baseUrl = "https://mexaclean.com";
  const currentDate = new Date().toISOString().split("T")[0];

  const pages = [
    { url: "/", priority: "1.0", changefreq: "weekly" },
    { url: "/about", priority: "0.8", changefreq: "monthly" },
    { url: "/contact", priority: "0.9", changefreq: "monthly" },
    { url: "/credits", priority: "0.3", changefreq: "yearly" },
    { url: "/bathroom-cleaning", priority: "0.8", changefreq: "monthly" },
    { url: "/kitchen-cleaning", priority: "0.8", changefreq: "monthly" },
    { url: "/bedroom-cleaning", priority: "0.8", changefreq: "monthly" },
    { url: "/all-room-cleaning", priority: "0.8", changefreq: "monthly" },
  ];

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
  .map(
    (page) => `  <url>
    <loc>${baseUrl}${page.url}</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`
  )
  .join("\n")}
</urlset>`;

  return sitemap;
};

export const generateRobotsTxt = () => {
  const baseUrl = "https://mexaclean.com";

  return `User-agent: *
Allow: /
Disallow: /admin/
Disallow: /api/
Disallow: /*.json$

Sitemap: ${baseUrl}/sitemap.xml

# Vancouver BC cleaning services - Mexaclean
# Professional residential cleaning in Lower Mainland & Fraser Valley`;
};
