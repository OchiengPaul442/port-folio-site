import { getAllProjects } from '@/lib/projects';
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from '@/lib/site';
import { isIndexableProjectSlug } from '@/lib/sitemap-utils';

export const dynamic = 'force-static';

export function GET() {
  const studies = getAllProjects()
    .filter(({ slug }) => isIndexableProjectSlug(slug))
    .map(({ title, slug, subtitle }) => `- [${title}](${SITE_URL}/work/${slug}) — ${subtitle}`);

  const content = [
    `# ${SITE_NAME}`,
    '',
    `> ${SITE_DESCRIPTION}`,
    '',
    '## Portfolio',
    '',
    `- [Home](${SITE_URL}) — Selected projects and GitHub activity`,
    `- [Work](${SITE_URL}/work) — Project archive and open-source contributions`,
    `- [About](${SITE_URL}/about) — Background and experience`,
    `- [Now](${SITE_URL}/now) — Current projects and priorities`,
    `- [Engineering](${SITE_URL}/engineering) — Engineering profile and public work`,
    `- [Contact](${SITE_URL}/contact) — Contact options and enquiries`,
    '',
    '## Case studies',
    '',
    ...studies,
    '',
  ];

  return new Response(content.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'X-Robots-Tag': 'noindex' },
  });
}
