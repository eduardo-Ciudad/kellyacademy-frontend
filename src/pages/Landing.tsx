import { lazy, Suspense } from 'react';
import { useLandingLayout } from '@/components/landing/hooks/useLandingLayout';
import { DEFAULT_META_DESCRIPTION, usePageMeta } from '@/lib/usePageMeta';

const LandingDesktop = lazy(() => import('@/components/landing/LandingDesktop'));
const LandingMobile = lazy(() => import('@/components/landing/mobile/LandingMobile'));

export default function Landing() {
  usePageMeta({
    title: 'Kelly Academy — Correção de redação do ENEM com IA',
    description: DEFAULT_META_DESCRIPTION,
    path: '/',
  });

  const layout = useLandingLayout();

  return (
    <Suspense fallback={<div className="min-h-screen bg-[#04051a]" />}>
      {layout === 'mobile' ? <LandingMobile /> : <LandingDesktop />}
    </Suspense>
  );
}
