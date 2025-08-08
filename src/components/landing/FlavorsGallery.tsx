"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";
import { ScallopedDivider } from "./ScallopedDivider";

const flavors = [
  { name: "Açai", image: "https://i.imgur.com/LEWx6pA.png", hint: "acai brigadeiro" },
  { name: "Kiwi", image: "https://i.imgur.com/lM6bG89.png", hint: "kiwi brigadeiro" },
  { name: "Pitaya", image: "https://i.imgur.com/iC2V93s.png", hint: "pitaya brigadeiro" },
];

export function FlavorsGallery() {
  const handleScroll = () => {
    const element = document.getElementById('purchase-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="w-full bg-white">
      <ScallopedDivider colorClassName="text-white" flip />
      <div className="container px-4 md:px-6 py-12 md:py-24">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <h2 className="text-3xl font-bold tracking-tighter text-primary sm:text-5xl">Dezenas de sabores para inovar 🍓</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            O Dossiê inclui desde os sabores clássicos até os mais exóticos, para você surpreender sempre.
          </p>
        </div>
        <div className="mx-auto grid max-w-5xl items-center gap-6 py-12 sm:grid-cols-2 md:grid-cols-3 lg:gap-12">
          {flavors.map((flavor) => (
            <Card key={flavor.name} className="rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
              <CardHeader className="p-0">
                <Image
                  src={flavor.image}
                  width={400}
                  height={400}
                  alt={`Brigadeiro de ${flavor.name}`}
                  className="object-cover aspect-square"
                  data-ai-hint={flavor.hint}
                />
              </CardHeader>
              <CardContent className="p-4 bg-accent">
                <CardTitle className="text-center font-headline text-primary text-3xl">{flavor.name}</CardTitle>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="flex justify-center">
            <Button size="lg" className="w-full max-w-sm bg-cta text-white hover:bg-cta/90 shadow-lg font-bold text-lg py-7 rounded-full" onClick={handleScroll}>
                QUERO GARANTIR MEU DESCONTO
            </Button>
        </div>
      </div>
    </section>
  );
}
