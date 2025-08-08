"use client";

import { Button } from "@/components/ui/button";
import { Check, Lock, ArrowRight, Star } from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";

const includedItems = [
  "Mais de 70 receitas testadas e validadas",
  "Aulas sobre precificação e vendas",
  "Videoaula sobre o ponto perfeito",
  "Técnicas de validade e conservação",
  "Dicas para evitar os erros mais comuns",
  "Guia de melhores marcas e utensílios",
];

export function OfferSection() {
  const handleScroll = () => {
    const element = document.getElementById('purchase-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="purchase-section" className="w-full py-12 md:py-24 bg-accent">
      <div className="container grid items-center justify-center gap-12 px-4 md:px-6 lg:grid-cols-2 lg:gap-24">
        <div className="space-y-8">
          <div className="space-y-3">
            <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm text-primary font-medium">Tudo que você precisa</div>
            <h2 className="text-3xl font-bold tracking-tighter text-primary md:text-4xl/tight">
              O que você vai receber ao garantir seu acesso?
            </h2>
            <p className="text-muted-foreground text-lg">
              Um guia completo para você criar brigadeiros incríveis e transformar sua paixão em um negócio lucrativo.
            </p>
          </div>
          <ul className="space-y-4">
            {includedItems.map((item, index) => (
              <li key={index} className="flex items-start">
                <Check className="w-5 h-5 mr-3 mt-1 text-cta flex-shrink-0" />
                <span className="text-muted-foreground font-medium text-base">{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col items-center gap-8">
          <Image
            src="https://i.imgur.com/t637Cmu.png"
            width={400}
            height={500}
            alt="Capa do E-book Dossiê do Brigadeiro"
            className="rounded-xl shadow-2xl transform -rotate-3 hover:rotate-0 transition-transform duration-300"
            data-ai-hint="ebook cover brigadeiro"
          />
          <motion.div 
            className="w-full max-w-sm bg-white rounded-3xl shadow-2xl p-2 border border-primary/10"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <div className="bg-background rounded-[22px] p-6 text-center space-y-4">
              <div className="flex justify-center">
                <div className="flex items-center gap-0.5">
                  <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                </div>
              </div>
              <p className="font-semibold text-primary/80">OFERTA ESPECIAL POR TEMPO LIMITADO</p>
              
              <div className="flex items-baseline justify-center gap-2">
                <p className="font-bold text-destructive/80 text-2xl line-through">R$97</p>
                <p className="font-headline text-primary text-6xl">R$19,90</p>
              </div>

              <p className="font-semibold text-muted-foreground -mt-2">Pagamento Único</p>
              
              <Button onClick={handleScroll} size="lg" className="w-full bg-cta text-white hover:bg-cta/90 shadow-lg font-bold text-lg md:text-xl py-7 rounded-full transition-transform hover:scale-105 group whitespace-nowrap h-auto relative">
                <span className="text-center w-full px-4">QUERO MEU ACESSO IMEDIATO</span>
                <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform absolute right-5" />
              </Button>
              
              <div className="flex justify-center items-center gap-2 pt-2">
                  <Lock className="w-4 h-4 text-blue-600/80"/>
                  <span className="text-sm font-medium text-blue-600/80">Compra 100% Segura</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
