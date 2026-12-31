import Image from 'next/image';

interface ProjectVisualProps {
  title: string;
  image: string;
}

export function ProjectVisual({ title, image }: ProjectVisualProps) {
  return (
    <div className="relative aspect-video overflow-hidden rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-secondary)]">
      <Image
        src={image}
        alt={`${title} project preview`}
        fill
        preload
        className="object-cover object-top"
        sizes="(max-width: 944px) calc(100vw - 48px), 896px"
      />
    </div>
  );
}
