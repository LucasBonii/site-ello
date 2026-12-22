import { HeroSection } from '../components/sections/HeroSection';
import { UniformLinesSection } from '../components/sections/UniformLinesSection';
import { GarmentAnatomySection } from '../components/sections/GarmentAnatomySection';
import { JacketShowcaseSection } from '../components/sections/JacketShowcaseSection';
import { ProcessStorySection } from '../components/sections/ProcessStorySection';
import { FaqSection } from '../components/sections/FaqSection';
import { LocationSection } from '../components/sections/LocationSection';
import { ConversionCtaSection } from '../components/sections/ConversionCtaSection';

export function HomePage() {
  return (
    <>
      <HeroSection />
      <UniformLinesSection />
      <GarmentAnatomySection />
      <JacketShowcaseSection />
      <ProcessStorySection />
      <FaqSection />
      <LocationSection />
      <ConversionCtaSection />
    </>
  );
}
