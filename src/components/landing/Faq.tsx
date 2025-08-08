"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ScallopedDivider } from "./ScallopedDivider";

const faqs = [
  {
    question: "Como receberei o acesso ao e-book?",
    answer:
      "O acesso é imediato após a confirmação do pagamento. Você receberá um e-mail com todas as instruções para baixar seu Dossiê e acessar a videoaula bônus.",
  },
  {
    question: "Por quanto tempo terei acesso?",
    answer:
      "O acesso ao Dossiê do Brigadeiro é vitalício! Você pode baixar e consultar o material sempre que precisar, sem prazo de validade.",
  },
  {
    question: "E se eu não tiver experiência na cozinha?",
    answer:
      "Não se preocupe! O Dossiê foi pensado tanto para iniciantes quanto para quem já tem experiência. O passo a passo é super detalhado e a aula em vídeo vai te ajudar a pegar o jeito rapidinho.",
  },
  {
    question: "Quais formas de pagamento são aceitas?",
    answer:
      "Aceitamos pagamentos via Cartão de Crédito em até 8x, PIX e Boleto Bancário. O pagamento é 100% seguro.",
  },
  {
    question: "Vou aprender a precificar meus doces?",
    answer:
      "Sim! Um dos módulos do Dossiê é totalmente dedicado à precificação, ensinando você a calcular seus custos e a definir um preço de venda justo e lucrativo.",
  },
];

export function Faq() {
  return (
    <section className="w-full py-12 md:py-24 bg-background">
      <ScallopedDivider colorClassName="text-accent" flip />
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <h2 className="text-3xl font-bold tracking-tighter text-primary sm:text-5xl">
            Perguntas Frequentes
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Ainda tem alguma dúvida? A gente te ajuda!
          </p>
        </div>
        <div className="mx-auto max-w-3xl pt-12">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="mb-4 rounded-2xl border-none overflow-hidden shadow-lg bg-white"
              >
                <AccordionTrigger className="bg-primary text-left text-primary-foreground hover:no-underline p-6 text-lg font-semibold rounded-t-2xl">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="p-6 text-muted-foreground text-base">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
