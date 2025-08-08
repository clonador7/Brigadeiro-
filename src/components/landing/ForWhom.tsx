"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScallopedDivider } from "./ScallopedDivider";
import { Heart, Rocket, Award } from "lucide-react";

const benefits = [
  {
    icon: <Heart className="w-10 h-10 text-primary" />,
    title: "Quer surpreender seus clientes",
    description: "Inove nos sabores e na apresentação, criando doces que encantam e fidelizam.",
  },
  {
    icon: <Award className="w-10 h-10 text-primary" />,
    title: "Entregar doces de qualidade",
    description: "Aprenda a técnica do ponto perfeito e use ingredientes de forma inteligente para um resultado premium.",
  },
  {
    icon: <Rocket className="w-10 h-10 text-primary" />,
    title: "Aumentar os lucros com criatividade",
    description: "Descubra como precificar seus brigadeiros e use a criatividade para se destacar no mercado.",
  },
];

export function ForWhom() {
  return (
    <section className="w-full bg-accent">
      <ScallopedDivider colorClassName="text-background" flip />
      <div className="container px-4 md:px-6 py-12 md:py-24">
        <div className="grid gap-8 lg:grid-cols-3">
          {benefits.map((benefit, index) => (
            <Card key={index} className="bg-background/60 border-white border-2 rounded-3xl shadow-lg text-center p-6 flex flex-col items-center">
              <CardHeader className="items-center">
                {benefit.icon}
                <CardTitle className="text-primary text-2xl pt-4">{benefit.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{benefit.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
