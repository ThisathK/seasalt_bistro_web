import { usePageMeta } from '../../hooks/usePageMeta';
import { pages } from '../../data/seo';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { CanoeSection } from './CanoeSection';
import { EventsSection } from './EventsSection';
import { FaqSection } from './FaqSection';
import { GallerySection } from './GallerySection';
import { HomeHero } from './HomeHero';
import { MenuPreview } from './MenuPreview';
import { MorningsSection } from './MorningsSection';
import { PillarsBand } from './PillarsBand';
import { ReviewsSection } from './ReviewsSection';
import { Snowfall } from './Snowfall';
import { StorySection } from './StorySection';
import { ToddySection } from './ToddySection';
import { VisitSection } from './VisitSection';

export default function Home() {
  usePageMeta(pages.home);
  const revealRef = useScrollReveal<HTMLDivElement>();

  return (
    // display: contents — the wrapper only scopes the scroll reveal, it adds no box
    <div ref={revealRef} style={{ display: 'contents' }}>
      <Snowfall />
      <HomeHero />
      <StorySection />
      <CanoeSection />
      <MenuPreview />
      <EventsSection />
      <ToddySection />
      <PillarsBand />
      <MorningsSection />
      <GallerySection />
      <ReviewsSection />
      <FaqSection />
      <VisitSection />
    </div>
  );
}
