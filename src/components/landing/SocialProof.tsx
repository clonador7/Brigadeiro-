"use client";

import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";

const testimonials = [
  {
    image: "https://i.imgur.com/KA3VH4E.png",
    hint: "chat message review"
  },
  {
    image: "https://i.imgur.com/vU33b2N.png",
    hint: "chat message feedback"
  },
  {
    image: "https://i.imgur.com/f9j5PYx.png",
    hint: "chat message testimonial"
  },
  {
    image: "https://i.imgur.com/SOi6a2a.png",
    hint: "positive review"
  },
];

export function SocialProof() {
  return (
    <section className="w-full py-12 md:py-24 bg-background">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <h2 className="text-3xl font-bold tracking-tighter text-primary sm:text-5xl">Veja o que as alunas estão falando! 🍫✨</h2>
        </div>
        <div className="mx-auto grid max-w-5xl items-start gap-6 py-12 grid-cols-1 sm:grid-cols-2 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="bg-white border-none rounded-2xl shadow-lg transform hover:scale-105 transition-transform duration-300 overflow-hidden">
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
          ))}
        </div>
      </div>
    </section>
  );
}
