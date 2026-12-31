import type { Metadata } from "next";
import Link from "next/link";
import { ProjectCard } from "@/components/ProjectCard";
import { getFeaturedProjects } from "@/lib/projects";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { GitHubStats } from "@/components/GitHubStats";
import { JsonLd } from "@/components/seo/JsonLd";
import { profilePageStructuredData } from "@/lib/seo";
import { SITE_HOME_URL } from "@/lib/site";
import { nowContent } from "@/lib/now";

export const metadata: Metadata = {
  alternates: { canonical: SITE_HOME_URL },
};

export default function Home() {
  const featuredProjects = getFeaturedProjects();
  const leadProjects = featuredProjects.slice(0, 2);
  const otherProjects = featuredProjects.slice(2);

  return (
    <>
      <section aria-labelledby="intro" className="px-6">
        <div className="mx-auto max-w-5xl">
          <div className="grid items-center gap-8 py-14 sm:py-20 md:grid-cols-2 md:gap-6 lg:py-24">
            <h1
              id="intro"
              className="reveal-up text-[clamp(4.25rem,11vw,7.5rem)] leading-[0.94] tracking-[-0.055em]"
            >
              <span className="block font-light">Paul</span>{" "}
              <span className="block font-bold text-[var(--color-accent)]">
                Ochieng.
              </span>
            </h1>
            <div>
              <p className="text-xl font-medium leading-snug tracking-tight lg:text-2xl">
                Software engineer in Kampala, Uganda.
              </p>
              <p className="mt-4 max-w-[46ch] text-base leading-relaxed text-[var(--color-text-secondary)] lg:text-lg">
                I built the web app for Uganda’s Mobility ATLAS. I also maintain
                AirQo Nexus, where people can compare air quality across African
                cities.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3 text-sm font-semibold">
                <Link
                  href="/work"
                  className="group inline-flex items-center gap-3 rounded-md bg-[var(--color-accent)] px-5 py-3 text-[var(--color-accent-text)]"
                >
                  View my work
                  <ArrowRight className="h-4 w-4 motion-safe:transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </Link>
                <Link
                  href="/contact"
                  prefetch={false}
                  className="py-3 underline decoration-[var(--color-text-tertiary)] underline-offset-4 hover:text-[var(--color-accent)]"
                >
                  Get in touch
                </Link>
              </div>
            </div>
          </div>
          <Link
            href="/now"
            className="group flex items-center gap-4 border-y border-[var(--color-border)] py-5 text-sm sm:gap-8"
          >
            <span className="section-label">Now</span>
            <span className="text-[var(--color-text-secondary)] group-hover:text-[var(--color-text-primary)]">
              {nowContent.homeNowLine}
            </span>
            <ArrowUpRight className="ml-auto h-4 w-4 shrink-0 text-[var(--color-text-secondary)] group-hover:text-[var(--color-accent)]" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="px-6 py-14 sm:py-20" aria-labelledby="selected-work">
        <div className="mx-auto max-w-5xl">
          <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
            <h2 id="selected-work" className="text-3xl font-semibold tracking-tight">
              Selected work
            </h2>
            <Link href="/work" className="inline-flex items-center gap-2 py-2 text-sm font-medium text-[var(--color-accent)] hover:underline">
              All projects <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2">
            {leadProjects.map((project, index) => (
              <ProjectCard key={project.slug} project={project} featured eager={index === 0} />
            ))}
          </div>
          <ul className="mt-10 divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
            {otherProjects.map((project) => (
              <li key={project.slug} className="group relative grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 py-5 md:grid-cols-[15rem_1fr_auto]">
                <Link
                  href={`/work/${project.slug}`}
                  prefetch={false}
                  className="text-lg font-semibold tracking-tight after:absolute after:inset-0 group-hover:text-[var(--color-accent)]"
                >
                  {project.title}<span className="sr-only"> case study</span>
                </Link>
                <span className="col-start-1 text-sm leading-6 text-[var(--color-text-secondary)] md:col-start-auto md:text-base">
                  {project.subtitle}
                </span>
                <ArrowUpRight className="col-start-2 row-start-1 h-5 w-5 text-[var(--color-text-tertiary)] group-hover:text-[var(--color-accent)] md:col-start-auto md:row-start-auto" aria-hidden="true" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="px-6 pb-16 sm:pb-20" aria-labelledby="engineering">
        <div className="mx-auto grid max-w-5xl gap-5 md:grid-cols-[15rem_1fr] md:gap-6">
          <h2 id="engineering" className="text-3xl font-semibold tracking-tight">
            Engineering
          </h2>
          <div className="max-w-2xl text-base leading-7 text-[var(--color-text-secondary)]">
            <p>
              I work in React, Next.js, Angular and TypeScript on the web, and Python
              and PostgreSQL on the server. At AirQo, I helped make the site
              available in more than 40 languages and worked on keeping it
              fast on slow connections.
            </p>
            <p className="mt-4">
              I also build tools for developers and researchers. My projects
              include{" "}
              <Link href="/work/nexcode" className="text-[var(--color-text-primary)] underline underline-offset-4 hover:text-[var(--color-accent)]">
                NexCode
              </Link>
              , a coding assistant for VS Code, and{" "}
              <Link href="/work/aeris-aq" className="text-[var(--color-text-primary)] underline underline-offset-4 hover:text-[var(--color-accent)]">
                AERIS-AQ
              </Link>
              , an AI agent for analysing air quality data.
            </p>
          </div>
        </div>
      </section>

      <section className="px-6" aria-labelledby="github-activity">
        <div className="mx-auto max-w-5xl border-t border-[var(--color-border)] py-14 sm:py-20">
          <GitHubStats />
        </div>
      </section>
      <JsonLd data={profilePageStructuredData} />
    </>
  );
}
