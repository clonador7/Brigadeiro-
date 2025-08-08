"use client";

import { Card } from "@/components/ui/card";
import Image from "next/image";
import { PlayCircle } from "lucide-react";
import { ScallopedDivider } from "./ScallopedDivider";

export function MediaProof() {
  return (
    <section className="bg-primary text-primary-foreground">
      <ScallopedDivider colorClassName="text-white" />
      <div className="container px-4 md:px-6 py-12 md:py-24">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            Até na TV um dos nossos brigadeiros já apareceu!
          </h2>
          <p className="mt-4 md:text-xl">
            A qualidade e a criatividade das nossas receitas são reconhecidas.
          </p>
          <Card className="mt-8 rounded-3xl shadow-xl overflow-hidden group border-4 border-primary-foreground/50">
            <div className="relative">
              <Image
                src="https://placehold.co/800x450.png"
                width={800}
                height={450}
                alt="TV program feature"
                className="w-full object-cover"
                data-ai-hint="tv show kitchen"
              />
              <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                <PlayCircle className="w-20 h-20 text-white/80 group-hover:text-white group-hover:scale-110 transition-transform" />
              </div>
            </div>
          </Card>
        </div>
      </div>
      <ScallopedDivider colorClassName="text-primary" flip />
    </section>
  );
}
