import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { CanoeSection } from './CanoeSection';
import { GallerySection } from './GallerySection';
import { HomeHero } from './HomeHero';
import { MenuPreview } from './MenuPreview';
import { MorningsSection } from './MorningsSection';
import { PillarsBand } from './PillarsBand';
import { ReviewsSection } from './ReviewsSection';
import { StorySection } from './StorySection';
import { VisitSection } from './VisitSection';

export default function Home() {
  useDocumentTitle({ en: 'Seasalt Bistro — Fresh seafood in Unawatuna', ru: 'Seasalt Bistro — свежие морепродукты в Унаватуне' });
  const revealRef = useScrollReveal<HTMLDivElement>();

  return (
    // display: contents — the wrapper only scopes the scroll reveal, it adds no box
    <div ref={revealRef} style={{ display: 'contents' }}>
      <HomeHero />
      <StorySection />
      <CanoeSection />
      <MenuPreview />
      <PillarsBand />
      <MorningsSection />
      <GallerySection />
      <ReviewsSection />
      <VisitSection />
    </div>
  );
}
