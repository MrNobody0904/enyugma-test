import { AboutSection } from './AboutSection';
import { ProShowsSection } from './ProShowsSection';
import { EventsDirectory } from './EventsPreviewSection';
import { ScheduleTimelineSection } from './SchedulePreviewSection';
import { WorkshopsSpotlightSection } from './WorkshopsSpotlightSection';
import { PassesSection } from './PassesSection';
import { SponsorsSection } from './SponsorsSection';
import { GallerySection } from './GallerySection';
import { TeamSection } from './TeamSection';
import { AmbassadorSection } from './AmbassadorSection';
import { FaqSection } from './FaqSection';
import { ReachSection } from './ReachSection';
import { ContactSummarySection } from './ContactSection';

export default function HomeBelowFold() {
  return (
    <>
      <AboutSection />
      <ProShowsSection />
      <EventsDirectory previewLimit={6} />
      <ScheduleTimelineSection compact />
      <WorkshopsSpotlightSection />
      <PassesSection />
      <SponsorsSection compact />
      <GallerySection compact />
      <TeamSection compact />
      <AmbassadorSection />
      <FaqSection compact />
      <ReachSection />
      <ContactSummarySection />
    </>
  );
}
