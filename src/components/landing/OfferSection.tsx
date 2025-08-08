"use client";

import { Button } from "@/components/ui/button";
import { Check, Lock, ArrowRight } from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";

const includedItems = [
  "Mais de 70 receitas testadas e validadas, entre sabores tradicionais, os diferentões, alcoólicos e com frutas!",
  "Precificação",
  "UMA video aula introdutória",
  "Validade dos brigadeiros",
  "Erros mais comuns",
  "Como identificar o ponto correto do brigadeiro",
  "Itens necessários",
  "Como enrolar o brigadeiro",
  "Melhores marcas",
  "Dicas de fotos e vídeos",
  "Como fazer R$2.500,00 por mês",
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
      <div className="container grid items-center justify-center gap-12 px-4 md:px-6 lg:grid-cols-2 lg:gap-16">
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
            src="https://i.imgur.com/t637Cmu.png"
            width={400}
            height={500}
            alt="Capa do E-book Dossiê do Brigadeiro"
            className="rounded-xl shadow-2xl transform -rotate-3 hover:rotate-0 transition-transform duration-300"
            data-ai-hint="ebook cover brigadeiro"
          />
          <motion.div 
            className="w-full max-w-sm bg-white rounded-3xl shadow-2xl p-1 border-2 border-primary/20 relative overflow-hidden"
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <div className="absolute top-0 right-0 bg-destructive text-destructive-foreground font-bold text-lg px-6 py-2 rounded-bl-2xl shadow-lg z-10">
              80% OFF
            </div>
            <div className="bg-gradient-to-br from-background via-white to-background rounded-[22px] p-6 text-center space-y-4">
               <p className="font-bold text-red-600 text-xl">De <span className="line-through">R$97</span> por apenas:</p>
                <p className="font-headline text-primary text-7xl">
                    R$19,90
                </p>
                <p className="font-semibold text-primary/80 text-lg -mt-2 uppercase tracking-wider">Pagamento Único</p>
                <Button onClick={handleScroll} size="lg" className="w-full bg-cta text-white hover:bg-cta/90 shadow-lg font-bold text-lg md:text-xl py-7 rounded-full transition-transform hover:scale-105 group whitespace-nowrap h-auto relative">
                  <span className="text-center w-full px-8">GARANTIR MEU DESCONTO AGORA!</span>
                  <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform absolute right-4" />
                </Button>
                <p className="text-sm text-muted-foreground font-medium">Oferta por tempo limitado!</p>
                <div className="flex justify-center items-center gap-4 pt-2">
                    <div className="flex items-center gap-1.5 text-blue-600">
                        <Lock className="w-5 h-5"/>
                        <span className="text-sm font-medium">Compra 100% Segura</span>
                    </div>
                </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
