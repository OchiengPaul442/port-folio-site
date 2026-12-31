import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { Project } from '@/lib/projects';

interface ProjectCardProps {
  project: Project;
  featured?: boolean;
  eager?: boolean;
}

export function ProjectCard({ project, featured = false, eager = false }: ProjectCardProps) {
  const { slug, title, subtitle, image, status, stack } = project;

  return (
    <article className="group relative">
      <div className="relative aspect-video overflow-hidden rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-secondary)]">
        {image ? (
          <Image
            src={image}
            alt=""
            fill
            loading={eager ? 'eager' : 'lazy'}
            fetchPriority={eager ? 'high' : 'auto'}
            className="object-cover object-top motion-safe:transition-transform motion-safe:duration-300 group-hover:scale-[1.02]"
            sizes={featured
              ? '(max-width: 639px) calc(100vw - 48px), (max-width: 1072px) calc(50vw - 36px), 500px'
              : '(max-width: 639px) calc(100vw - 48px), (max-width: 1023px) calc(50vw - 36px), 325px'}
          />
        ) : (
          <div className="flex h-full flex-col justify-end p-5" aria-hidden="true">
            <span className="text-2xl font-semibold tracking-tight">{title}</span>
            <span className="mt-2 font-mono text-xs text-[var(--color-text-secondary)]">
              {stack.slice(0, 3).join(' · ')}
            </span>
          </div>
        )}
      </div>
      <div className="mt-4 flex items-center gap-3">
        <h3 className="text-xl font-semibold tracking-tight">
          <Link
            href={`/work/${slug}`}
            prefetch={false}
            className="transition-colors after:absolute after:inset-0 after:rounded-lg group-hover:text-[var(--color-accent)] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-[var(--color-accent)]"
          >
            {title}<span className="sr-only"> case study</span>
          </Link>
        </h3>
        {status !== 'shipped' && (
          <span className="text-sm capitalize text-[var(--color-text-secondary)]">
            {status.replaceAll('-', ' ')}
          </span>
        )}
        <ArrowUpRight aria-hidden="true" className="ml-auto h-5 w-5 shrink-0 text-[var(--color-accent)] motion-safe:transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </div>
      <p className="mt-1 text-base leading-6 text-[var(--color-text-secondary)]">{subtitle}</p>
    </article>
  );
}
