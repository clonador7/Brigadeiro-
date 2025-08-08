"use client";

import { Card, CardContent } from "@/components/ui/card";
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

const testimonials = [
  {
    image: "https://i.imgur.com/NLY6Vy9.png",
    hint: "chat message testimonial"
  },
  {
    image: "https://i.imgur.com/cskmH3T.png",
    hint: "chat message feedback"
  },
  {
    image: "https://i.imgur.com/ftu0Cbt.png",
    hint: "chat message testimonial"
  },
  {
    image: "https://i.imgur.com/klJB4Hx.png",
    hint: "chat message review"
  },
];

export function SocialProof() {
  const plugin = React.useRef(
    Autoplay({ delay: 2500, stopOnInteraction: true })
  )

  return (
    <section className="w-full py-12 md:py-24 bg-background">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <h2 className="text-3xl font-bold tracking-tighter text-primary sm:text-5xl">Veja o que as alunas estão falando! 🍫✨</h2>
        </div>
        <div className="py-12">
            <Carousel 
              className="w-full max-w-xl mx-auto" 
              opts={{ loop: true, align: "start" }}
              plugins={[plugin.current]}
              onMouseEnter={plugin.current.stop}
              onMouseLeave={plugin.current.reset}
            >
              <CarouselContent>
                {testimonials.map((testimonial, index) => (
                  <CarouselItem key={index} className="sm:basis-1/2">
                    <div className="p-1">
                      <Card className="bg-white border-none rounded-2xl shadow-lg transform hover:scale-105 transition-transform duration-300 overflow-hidden">
                        <CardContent className="p-0">
                          <Image
                            src={testimonial.image}
                            width={400}
                            height={200}
                            alt={`Testimonial ${index + 1}`}
                            className="rounded-2xl object-cover w-full h-auto"
                            data-ai-hint={testimonial.hint}
                          />
                        </CardContent>
                      </Card>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious />
              <CarouselNext />
            </Carousel>
        </div>
      </div>
    </section>
  );
}
