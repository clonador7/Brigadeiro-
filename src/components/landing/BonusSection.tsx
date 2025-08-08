"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Image from "next/image";
import { PlayCircle } from "lucide-react";
import { ScallopedDivider } from "./ScallopedDivider";

export function BonusSection() {
  return (
    <section className="w-full bg-white">
      <ScallopedDivider colorClassName="text-accent" />
      <div className="container px-4 md:px-6 py-12 md:py-24">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold tracking-tighter text-primary sm:text-4xl md:text-5xl">
            E ainda tem um Bônus Especial!
          </h2>
          <p className="mt-4 text-muted-foreground md:text-xl">
            Além do dossiê completo, você ganha uma aula em vídeo para aprender todos os segredos de como acertar o ponto perfeito do brigadeiro.
          </p>
          <Card className="mt-8 rounded-3xl shadow-xl overflow-hidden group">
            <div className="relative">
              <Image
                src="https://placehold.co/800x450.png"
                width={800}
                height={450}
                alt="Bonus class thumbnail"
                className="w-full object-cover"
                data-ai-hint="pouring condensed milk"
              />
              <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                <PlayCircle className="w-20 h-20 text-white/80 group-hover:text-white group-hover:scale-110 transition-transform" />
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
