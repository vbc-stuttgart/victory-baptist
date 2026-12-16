import HeroSection       from '@/components/sections/HeroSection';
import QuickInfoStrip    from '@/components/sections/QuickInfoStrip';
import LocationSection   from '@/components/sections/LocationSection';
import AboutSection      from '@/components/sections/AboutSection';
import ServicesSection   from '@/components/sections/ServicesSection';
import EventsSection     from '@/components/sections/EventsSection';
import BibleVerseSection from '@/components/sections/BibleVerseSection';
import TeamSection       from '@/components/sections/TeamSection';
import ContactSection    from '@/components/sections/ContactSection';
import GiveSection       from '@/components/sections/GiveSection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <QuickInfoStrip />
      <ServicesSection />
      <LocationSection />
      <AboutSection />
      <EventsSection />
      <BibleVerseSection />
      <TeamSection />
      <GiveSection />
      <ContactSection />
    </>
  );
}
