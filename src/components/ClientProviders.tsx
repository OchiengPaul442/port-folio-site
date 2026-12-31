'use client';

import dynamic from 'next/dynamic';

const Analytics = dynamic(
  () => import('@/components/Analytics').then((m) => m.Analytics),
  { ssr: false },
);

const ClickFeedback = dynamic(
  () => import('@/components/ClickFeedback').then((m) => m.ClickFeedback),
  { ssr: false },
);

const CustomCursor = dynamic(
  () => import('@/components/CustomCursor').then((m) => m.CustomCursor),
  { ssr: false },
);

const ConsentBanner = dynamic(
  () => import('@/components/ConsentBanner').then((m) => m.ConsentBanner),
  { ssr: false },
);

export function ClientProviders() {
  return (
    <>
      <Analytics />
      <ClickFeedback />
      <CustomCursor />
      <ConsentBanner />
    </>
  );
}
