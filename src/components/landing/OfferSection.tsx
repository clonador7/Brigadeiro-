"use client";

import { Button } from "@/components/ui/button";
import { Check, ShieldCheck } from "lucide-react";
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

const PixIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg width="60" height="20" viewBox="0 0 60 20" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path d="M10.1533 4.88248H5.36291V15.2235H10.1533V12.715H7.66874V11.002H9.92273V8.58017H7.66874V7.09405H10.1533V4.88248Z" fill="#323232"/>
        <path d="M11.5312 4.88248H13.8442L16.993 10.053L20.1418 4.88248H22.4548V15.2235H20.2008V8.12185L17.7162 12.2882H16.2782L13.7936 8.12185V15.2235H11.5312V4.88248Z" fill="#323232"/>
        <path d="M28.0519 4.88248H25.7979V15.2235H30.4137V13.0119H28.0519V4.88248Z" fill="#323232"/>
        <path d="M41.7749 5.05391C40.671 4.94639 39.5395 5.2346 38.6195 5.86759C37.6996 6.50058 37.0545 7.43574 36.8049 8.49841L38.9897 9.0682C39.1145 8.52553 39.4392 8.05929 39.8973 7.7565C40.3554 7.45371 40.9103 7.33613 41.464 7.42377C42.0178 7.51141 42.5284 7.79962 42.8953 8.23261C43.2622 8.6656 43.4603 9.21045 43.4547 9.77472C43.4547 10.7099 42.7963 11.4239 41.5204 11.8304L39.759 12.3802C38.2524 12.8732 37.5147 13.6738 37.5147 14.8991C37.5147 15.6599 37.8286 16.3533 38.3759 16.8351C38.9232 17.317 39.6554 17.5532 40.4022 17.5094C41.3552 17.493 42.2272 17.1065 42.8687 16.4354C43.5102 15.7643 43.8684 14.8874 43.918 13.9723L41.7332 13.4025C41.6139 14.0736 41.1396 14.6163 40.486 14.8197C39.8323 15.0232 39.1352 14.8708 38.6195 14.4234C38.1037 13.976 38.0175 13.3168 38.4035 12.7824C38.5128 12.6206 38.6496 12.4724 38.8093 12.3414L40.6358 11.7916C42.4958 11.2081 43.4547 10.5147 43.4547 9.75472C43.4603 8.82505 43.0821 7.93922 42.4102 7.30623C41.7383 6.67324 40.8359 6.35255 39.9079 6.42391" fill="#323232" transform="translate(0, -1.5)"/>
    </svg>
);


export function OfferSection() {
  return (
    <section className="w-full py-12 md:py-24 bg-accent">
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
            src="https://i.imgur.com/KA3VH4E.png"
            width={400}
            height={500}
            alt="Depoimento de aluna"
            className="rounded-xl shadow-2xl transform -rotate-3 hover:rotate-0 transition-transform duration-300"
            data-ai-hint="chat message review"
          />
          <motion.div 
            className="w-full max-w-sm bg-white rounded-3xl shadow-2xl p-1 border-2 border-primary/20"
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <div className="bg-gradient-to-br from-background via-white to-background rounded-[22px] p-6 text-center space-y-4">
               <p className="font-bold text-primary text-xl">De <span className="line-through">R$97</span> por apenas:</p>
                <p className="font-headline text-primary text-7xl">
                    R$19,90
                </p>
                <p className="font-semibold text-muted-foreground text-lg -mt-2">Pagamento único!</p>
                <Button size="lg" className="w-full bg-cta text-white hover:bg-cta/90 shadow-lg font-bold text-xl py-7 rounded-full transition-transform hover:scale-105">
                  COMPRAR AGORA!
                </Button>
                <div className="flex justify-center items-center gap-4 pt-2">
                    <div className="flex items-center gap-1.5 text-muted-foreground">
                        <ShieldCheck className="w-5 h-5"/>
                        <span className="text-sm font-medium">Pagamento Seguro</span>
                    </div>
                    <PixIcon />
                </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
