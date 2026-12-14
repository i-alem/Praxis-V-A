// Generates /sitemap.xml so search engines find every page, including the job pages.
// New jobs in src/data/jobs.js are added automatically.
import { PRAXIS } from '../data/config.js';
import { JOBS } from '../data/jobs.js';

const pages = [
    { path: '/',                 priority: '1.0' },
    { path: '/karriere.html',    priority: '0.8' },
    ...JOBS.map(job => ({ path: `/karriere/${job.slug}.html`, priority: '0.7' })),
    { path: '/impressum.html',   priority: '0.3' },
    { path: '/datenschutz.html', priority: '0.3' },
];

export function GET() {
    const lastmod = new Date().toISOString().slice(0, 10);
    const urls = pages.map(p => `    <url>
        <loc>${PRAXIS.siteUrl}${p.path}</loc>
        <lastmod>${lastmod}</lastmod>
        <priority>${p.priority}</priority>
    </url>`).join('\n');

    return new Response(
        `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`,
        { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
    );
}
