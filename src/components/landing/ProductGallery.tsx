"use client";

import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay"
import * as React from "react"

const images = [
  { src: "https://placehold.co/400x400.png", alt: "Brigadeiros in molds", hint: "gourmet brigadeiro box" },
  { src: "https://placehold.co/400x400.png", alt: "Colorful brigadeiros", hint: "assorted brigadeiros" },
  { src: "https://placehold.co/400x400.png", alt: "Chocolate brigadeiro being rolled", hint: "chocolate brigadeiro roll" },
  { src: "https://placehold.co/400x400.png", alt: "Gourmet brigadeiro presentation", hint: "brigadeiro platter" },
  { src: "https://placehold.co/400x400.png", alt: "Detailed brigadeiro", hint: "decorated brigadeiro" },
];

export function ProductGallery() {
  const plugin = React.useRef(
    Autoplay({ delay: 2000, stopOnInteraction: true })
  )

  return (
    <section className="w-full py-12 md:py-24 bg-background">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tighter text-primary sm:text-5xl">Apresentação que vende 🧁</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed">
            Inspire-se com apresentações que vão deixar seus clientes com água na boca.
          </p>
        </div>
        <Carousel 
          className="w-full max-w-4xl mx-auto" 
          opts={{ loop: true }}
          plugins={[plugin.current]}
          onMouseEnter={plugin.current.stop}
          onMouseLeave={plugin.current.reset}
        >
          <CarouselContent>
            {images.map((image, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                <div className="p-1">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      width={400}
                      height={400}
                      className="w-full h-full rounded-2xl object-cover aspect-square"
                      data-ai-hint={image.hint}
                    />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  );
}
