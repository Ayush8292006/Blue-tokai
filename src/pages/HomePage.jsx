import React from 'react';
import PageTransition from '../components/PageTransition';
import HeroSection from '../sections/HeroSection';
import ValuesMarquee from '../sections/ValuesMarquee';
import FarmToCupSection from '../sections/FarmToCupSection';
import RoastersShelfSection from '../sections/RoastersShelfSection';
import KnowYourFarmSection from '../sections/KnowYourFarmSection';
import OurStorySection from '../sections/OurStorySection';
import BrewAtHomeSection from '../sections/BrewAtHomeSection';
import VisitUsSection from '../sections/VisitUsSection';
import {
  WholesaleSection,
  GiftingAndSubscriptionsSection,
  AppLoyaltyStrip,
} from '../sections/WholesaleAndMoreSections';

export default function HomePage() {
  return (
    <PageTransition>
      <main>
        <HeroSection />
        <ValuesMarquee />
        <FarmToCupSection />
        <RoastersShelfSection />
        <KnowYourFarmSection />
        <OurStorySection />
        <BrewAtHomeSection />
        <VisitUsSection />
        <WholesaleSection />
        <GiftingAndSubscriptionsSection />
        <AppLoyaltyStrip />
      </main>
    </PageTransition>
  );
}
