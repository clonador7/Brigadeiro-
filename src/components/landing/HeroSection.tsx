"use client";

import { Button } from "@/components/ui/button";
import Image from "next/image";
import { CakeSlice, Sparkles, Heart } from "lucide-react";

export function HeroSection() {
  return (
    <section className="w-full py-20 md:py-28 lg:py-32 bg-gradient-to-b from-background to-accent/50 relative overflow-hidden">
      <CakeSlice className="absolute top-1/4 left-5 md:left-10 w-16 h-16 text-primary/10 transform -rotate-12 opacity-50" />
      <Heart className="absolute bottom-1/4 right-5 md:right-10 w-20 h-20 text-primary/10 transform rotate-12 opacity-50 fill-current" />
      <Sparkles className="absolute top-10 right-1/4 w-12 h-12 text-primary/20 opacity-50" />
      
      <div className="container px-4 md:px-6 text-center relative z-10">
        <div className="flex flex-col items-center space-y-6">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl lg:text-6xl/snug text-primary max-w-4xl">
            Cansada de desperdiçar ingredientes tentando acertar o ponto perfeito do brigadeiro?
          </h1>
          <p className="max-w-[700px] text-muted-foreground md:text-xl">
            Descubra os segredos para o brigadeiro gourmet ideal com 70+ receitas, aulas de precificação e videoaulas!
          </p>
          <div className="bg-white/50 backdrop-blur-sm py-4 px-8 rounded-3xl border-2 border-dashed border-white inline-block mt-4">
             <h2 className="text-4xl md:text-5xl font-headline text-primary">O Brigadeiro Perfeito!</h2>
          </div>
          <div className="w-full max-w-sm pt-4">
            <Button size="lg" className="w-full bg-cta text-white hover:bg-cta/90 shadow-lg font-bold text-lg py-7 rounded-full">
              QUERO APROVEITAR O DESCONTO!
            </Button>
          </div>
          <div className="flex justify-center items-center gap-2 sm:gap-4 pt-8 w-full max-w-2xl mx-auto">
              <Image src="https://i.imgur.com/s4187P2.png" alt="Brigadeiros gourmet" width={150} height={150} className="rounded-full object-cover shadow-lg w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40" data-ai-hint="gourmet brigadeiro" />
              <Image src="https://placehold.co/200x200.png" alt="Morangos com chocolate" width={200} height={200} className="rounded-full object-cover shadow-lg transform -translate-y-4 w-28 h-28 sm:w-40 sm:h-40 md:w-48 md:h-48" data-ai-hint="strawberries chocolate" />
              <Image src="https://placehold.co/150x150.png" alt="Textura de Chocolate" width={150} height={150} className="rounded-full object-cover shadow-lg w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40" data-ai-hint="chocolate texture" />
          </div>
        </div>
      </div>
    </section>
  );
}
