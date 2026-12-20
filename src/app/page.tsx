import { buildPageMetadata } from '@/lib/seo';
import { SITE } from '@/data/site';
import { PalaceHero } from '@/components/sections/PalaceHero';
import { RibbonTicker } from '@/components/sections/RibbonTicker';
import { CraftTimeline } from '@/components/sections/CraftTimeline';
import { SignatureRail } from '@/components/sections/SignatureRail';
import { FlavourFinder } from '@/components/sections/FlavourFinder';
import { EditorialBento } from '@/components/sections/EditorialBento';
import { KondottyFlagship } from '@/components/sections/KondottyFlagship';
import { VloggerVoices } from '@/components/sections/VloggerVoices';
import { JournalTeaser } from '@/components/sections/JournalTeaser';
import { LedgerFaq } from '@/components/sections/LedgerFaq';
import { AtelierFooter } from '@/components/layout/AtelierFooter';

export const metadata = buildPageMetadata({
  title: `${SITE.name} — Egyptian-Inspired Dessert Lounges in Kerala & Tamil Nadu`,
  description: SITE.description,
  path: '/',
});

export default function HomePage() {
  return (
    <>
      <PalaceHero />
      <RibbonTicker />
      <CraftTimeline />
      <SignatureRail />
      <FlavourFinder />
      <EditorialBento />
      <KondottyFlagship />
      <VloggerVoices />
      <JournalTeaser />
      <LedgerFaq />
      <AtelierFooter />
    </>
  );
}
