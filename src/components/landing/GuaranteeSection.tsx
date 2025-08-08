"use client";

import { ShieldCheck } from "lucide-react";
import { ScallopedDivider } from "./ScallopedDivider";

export function GuaranteeSection() {
  return (
    <section className="w-full bg-background">
      <ScallopedDivider colorClassName="text-accent" flip />
      <div className="container px-4 md:px-6 py-12 md:py-24">
        <div className="mx-auto max-w-md flex flex-col items-center text-center space-y-6">
          <ShieldCheck className="w-24 h-24 text-yellow-500" />
          <h2 className="text-2xl font-bold text-primary">Garantia de 7 Dias!</h2>
          <p className="text-muted-foreground">
            Você tem 7 dias para explorar todo o conteúdo. Se por qualquer motivo não ficar satisfeita, devolvemos 100% do seu dinheiro. Sem perguntas, sem burocracia. O risco é todo nosso!
          </p>
        </div>
      </div>
    </section>
  );
}
