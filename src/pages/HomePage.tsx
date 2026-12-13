import { lazy, Suspense } from 'react';
import { HeroSection } from '../components/sections/HeroSection';

const HomeBelowFold = lazy(() => import('../components/sections/HomeBelowFold'));

export default function HomePage() {
  return (
    <div>
      <HeroSection />
      <Suspense fallback={<div className="min-h-screen bg-cream" aria-hidden="true" />}>
        <HomeBelowFold />
      </Suspense>
    </div>
  );
}
