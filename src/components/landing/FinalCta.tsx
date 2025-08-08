"use client";

import { Button } from "@/components/ui/button";
import { ScallopedDivider } from "./ScallopedDivider";

export function FinalCta() {
  const handleScroll = () => {
    const element = document.getElementById('purchase-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="w-full bg-accent">
      <ScallopedDivider colorClassName="text-background" />
      <div className="container px-4 md:px-6 py-12 md:py-24">
        <div className="mx-auto max-w-3xl text-center space-y-6">
          <h2 className="text-3xl font-bold tracking-tighter text-primary sm:text-4xl md:text-5xl">
            Pronta para criar os brigadeiros mais incríveis da sua vida?
          </h2>
          <p className="text-muted-foreground md:text-xl">
            Não perca a chance de transformar sua paixão em um negócio de sucesso. O desconto é por tempo limitado!
          </p>
          <div className="w-full max-w-md mx-auto pt-4">
            <Button size="lg" className="w-full bg-cta text-white hover:bg-cta/90 shadow-lg font-bold text-xl py-8 rounded-full" onClick={handleScroll}>
              Quero aproveitar o desconto!
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
