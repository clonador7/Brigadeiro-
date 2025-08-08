import { HeroSection } from '@/components/landing/HeroSection';
import { SocialProof } from '@/components/landing/SocialProof';
import { ForWhom } from '@/components/landing/ForWhom';
import { BonusSection } from '@/components/landing/BonusSection';
import { FlavorsGallery } from '@/components/landing/FlavorsGallery';
import { MediaProof } from '@/components/landing/MediaProof';
import { ProductGallery } from '@/components/landing/ProductGallery';
import { OfferSection } from '@/components/landing/OfferSection';
import { GuaranteeSection } from '@/components/landing/GuaranteeSection';
import { AboutExpert } from '@/components/landing/AboutExpert';
import { Faq } from '@/components/landing/Faq';
import { FinalCta } from '@/components/landing/FinalCta';
import { SocialProofPopup } from '@/components/landing/SocialProofPopup';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground overflow-x-hidden">
      <main className="flex-1">
        <HeroSection />
        <SocialProof />
        <ForWhom />
        <BonusSection />
        <FlavorsGallery />
        <MediaProof />
        <ProductGallery />
        <OfferSection />
        <GuaranteeSection />
        <AboutExpert />
        <Faq />
        <FinalCta />
      </main>
      <SocialProofPopup />
    </div>
  );
}
