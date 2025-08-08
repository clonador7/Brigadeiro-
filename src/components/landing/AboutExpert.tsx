"use client";

import Image from "next/image";

export function AboutExpert() {
  return (
    <section className="w-full py-12 md:py-24 bg-accent">
      <div className="container px-4 md:px-6">
        <div className="grid gap-10 md:grid-cols-2 md:gap-16 items-center">
          <div className="order-2 md:order-1">
            <h2 className="font-headline text-4xl text-primary mb-4">Olá, eu sou a Bruna!</h2>
            <div className="space-y-4 text-muted-foreground text-lg">
                <p>
                Sou confeiteira, apaixonada por criar doces que contam histórias. Minha jornada com brigadeiros começou na cozinha de casa e hoje se transformou em uma comunidade com mais de <strong>250 mil seguidores</strong>.
                </p>
                <p>
                Já ajudei mais de <strong>7 mil alunas</strong> a aprimorarem suas técnicas e a construírem seus próprios negócios de sucesso. Criei o Dossiê do Brigadeiro para compartilhar com você todos os segredos que aprendi, de forma simples e prática.
                </p>
                <p>
                Vamos juntas transformar sua paixão em uma fonte de renda e alegria! 💖
                </p>
            </div>
          </div>
          <div className="order-1 md:order-2 flex justify-center">
             <Image
                src="https://i.imgur.com/O77hyIZ.jpeg"
                width={500}
                height={500}
                alt="Foto da Confeiteira"
                className="rounded-full object-cover aspect-square w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 shadow-2xl border-4 border-white"
                data-ai-hint="confectioner woman smiling"
             />
          </div>
        </div>
      </div>
    </section>
  );
}
