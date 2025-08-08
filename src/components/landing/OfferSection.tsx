"use client";

import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import Image from "next/image";

const includedItems = [
  "E-book Dossiê do Brigadeiro com 70+ receitas",
  "Aula em vídeo sobre o ponto perfeito",
  "Guia de precificação e custos",
  "Dicas de embalagens e apresentação",
  "Acesso a grupo VIP de alunas",
];

export function OfferSection() {
  return (
    <section className="w-full py-12 md:py-24 bg-accent">
      <div className="container grid items-center justify-center gap-8 px-4 md:px-6 lg:grid-cols-2 lg:gap-16">
        <div className="space-y-6">
          <h2 className="text-3xl font-bold tracking-tighter text-primary md:text-4xl/tight">
            O que você vai receber ao garantir seu acesso?
          </h2>
          <ul className="space-y-3">
            {includedItems.map((item, index) => (
              <li key={index} className="flex items-start">
                <Check className="w-6 h-6 mr-3 mt-1 text-cta flex-shrink-0" />
                <span className="text-muted-foreground font-medium text-lg">{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col items-center gap-6">
          <Image
            src="https://i.imgur.com/lSqS1fd.png"
            width={400}
            height={500}
            alt="E-book Dossiê do Brigadeiro"
            className="rounded-xl shadow-2xl transform -rotate-3 hover:rotate-0 transition-transform duration-300"
            data-ai-hint="ebook cover recipe"
          />
          <div className="w-full max-w-sm bg-white rounded-3xl shadow-2xl p-6 border-4 border-primary/50 transform transition-transform hover:scale-105">
            <div className="text-center space-y-4">
               <p className="font-bold text-primary text-xl">De <span className="line-through">R$97</span> por apenas:</p>
                <p className="font-bold text-primary text-6xl">
                    R$19,90
                </p>
                <p className="font-semibold text-muted-foreground text-lg">Pagamento único!</p>
                <Button size="lg" className="w-full bg-cta text-white hover:bg-cta/90 shadow-lg font-bold text-xl py-7 rounded-full">
                  COMPRAR AGORA!
                </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
