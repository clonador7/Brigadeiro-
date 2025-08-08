"use client";

import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";

const testimonials = [
  {
    image: "https://placehold.co/400x200.png",
    hint: "chat message testimonial"
  },
  {
    image: "https://placehold.co/400x200.png",
    hint: "chat message review"
  },
  {
    image: "https://placehold.co/400x200.png",
    hint: "chat message feedback"
  },
];

export function SocialProof() {
  return (
    <section className="w-full py-12 md:py-24 bg-background">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <h2 className="text-3xl font-bold tracking-tighter text-primary sm:text-5xl">Veja o que as alunas estão falando! 🍫✨</h2>
        </div>
        <div className="mx-auto grid max-w-5xl items-start gap-6 py-12 lg:grid-cols-3 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="bg-gray-900 border-none rounded-2xl shadow-lg transform hover:scale-105 transition-transform duration-300">
              <CardContent className="p-0">
                <Image
                  src={testimonial.image}
                  width={400}
                  height={200}
                  alt={`Testimonial ${index + 1}`}
                  className="rounded-2xl object-cover"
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
