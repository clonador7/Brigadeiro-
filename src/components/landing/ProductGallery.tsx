"use client";

import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const images = [
  { src: "https://placehold.co/600x400.png", alt: "Brigadeiros in molds", hint: "gourmet brigadeiro box" },
  { src: "https://placehold.co/600x400.png", alt: "Colorful brigadeiros", hint: "assorted brigadeiros" },
  { src: "https://placehold.co/600x400.png", alt: "Chocolate brigadeiro being rolled", hint: "chocolate brigadeiro roll" },
  { src: "https://placehold.co/600x400.png", alt: "Gourmet brigadeiro presentation", hint: "brigadeiro platter" },
  { src: "https://placehold.co/600x400.png", alt: "Detailed brigadeiro", hint: "decorated brigadeiro" },
];

export function ProductGallery() {
  return (
    <section className="w-full py-12 md:py-24 bg-background">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tighter text-primary sm:text-5xl">Apresentação que vende 🧁</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed">
            Inspire-se com apresentações que vão deixar seus clientes com água na boca.
          </p>
        </div>
        <Carousel className="w-full max-w-4xl mx-auto" opts={{ loop: true }}>
          <CarouselContent>
            {images.map((image, index) => (
              <CarouselItem key={index}>
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={600}
                  height={400}
                  className="w-full rounded-3xl object-cover aspect-video"
                  data-ai-hint={image.hint}
                />
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="ml-14" />
          <CarouselNext className="mr-14" />
        </Carousel>
      </div>
    </section>
  );
}
