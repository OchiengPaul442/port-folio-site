import type { Metadata } from 'next';
import { ProjectCard } from '@/components/ProjectCard';
import { JsonLd } from '@/components/seo/JsonLd';
import { FLAGSHIP_PROJECT_SLUGS, getAllProjects, getFlagshipProjects } from '@/lib/projects';
import { SITE_URL } from '@/lib/site';
import { isIndexableProjectSlug } from '@/lib/sitemap-utils';
import { workBreadcrumbs, pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  path: '/work',
  title: 'Software Projects and Case Studies | Paul Ochieng',
  description:
    'Explore Paul Ochieng’s case studies, including Uganda’s Mobility ATLAS, AirQo’s air quality tools, PICSA Apps and offline Android projects.',
});

export default function WorkPage() {
  const flagshipProjects = getFlagshipProjects();
  const flagshipSlugs = new Set<string>(FLAGSHIP_PROJECT_SLUGS);
  const additionalProjects = getAllProjects().filter((project) => !flagshipSlugs.has(project.slug));

  const indexableProjects = [...flagshipProjects, ...additionalProjects].filter(({ slug }) =>
    isIndexableProjectSlug(slug),
  );

  return (
    <>
      <section className="px-6 pb-20 pt-16">
        <div className="mx-auto max-w-5xl">
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            Projects and case studies
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[var(--color-text-secondary)]">
            I’ve worked on electric transport in Uganda, air quality across Africa
            and tools for farmers and researchers. Each case study covers my role
            and the decisions behind the software.
          </p>
          <nav className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-[var(--color-accent)]" aria-label="On this page">
            <a className="hover:underline" href="#flagship-work">Selected work</a>
            <a className="hover:underline" href="#additional-work">More projects</a>
            <a className="hover:underline" href="#open-source">Open source</a>
          </nav>

          {[
            { id: 'flagship-work', title: 'Selected work', projects: flagshipProjects },
            { id: 'additional-work', title: 'More projects', projects: additionalProjects },
          ].map(({ id, title, projects }) => (
            <section key={id} className="mt-14 border-t border-[var(--color-border)] pt-9" aria-labelledby={`${id}-heading`} id={id}>
              <h2 id={`${id}-heading`} className="text-3xl font-semibold tracking-tight">
                {title}
              </h2>
              <div className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                {projects.map((project, index) => (
                  <ProjectCard key={project.slug} project={project} eager={id === 'flagship-work' && index === 0} />
                ))}
              </div>
            </section>
          ))}

          <section className="mt-24 border-t border-[var(--color-border)] pt-12" aria-labelledby="open-source">
            <h2 id="open-source" className="text-3xl font-semibold tracking-tight">
              Open source
            </h2>
            <div className="mt-7 grid gap-6 sm:grid-cols-3">
              {[
                { name: 'AirQo frontend', description: 'Multilingual web experiences for air-quality information across African communities.', href: 'https://github.com/airqo-platform/AirQo-frontend' },
                { name: 'AirQo API', description: 'Content and data services behind AirQo\'s public-facing products.', href: 'https://github.com/airqo-platform/AirQo-api' },
                { name: 'PICSA Apps', description: 'Open-source tools supporting climate services and agricultural extension.', href: 'https://github.com/e-picsa/picsa-apps' },
              ].map((project) => (
                <a key={project.href} href={project.href} target="_blank" rel="noopener noreferrer" className="card group flex h-full flex-col">
                  <h3 className="font-semibold text-[var(--color-text-primary)]">{project.name}</h3>
                  <p className="mt-2 text-sm leading-6 text-[var(--color-text-secondary)]">{project.description}</p>
                  <span className="mt-5 text-sm font-semibold text-[var(--color-accent)] transition-transform duration-200 group-hover:translate-x-1">View on GitHub <span aria-hidden="true">→</span></span>
                </a>
              ))}
            </div>
          </section>
        </div>
      </section>

      <JsonLd data={workBreadcrumbs()} />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          '@id': `${SITE_URL}/work#collection`,
          name: 'Software Projects and Case Studies by Paul Ochieng Levi',
          url: `${SITE_URL}/work`,
          isPartOf: { '@id': `${SITE_URL}/#website` },
          mainEntity: {
            '@type': 'ItemList',
            itemListOrder: 'https://schema.org/ItemListOrderAscending',
            numberOfItems: indexableProjects.length,
            itemListElement: indexableProjects.map((project, index) => ({
              '@type': 'ListItem',
              position: index + 1,
              name: project.title,
              url: `${SITE_URL}/work/${project.slug}`,
            })),
          },
        }}
      />
    </>
  );
}
