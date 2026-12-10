"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import StackingCards, {
  StackingCardItem,
} from "@/components/ui/stacking-cards";
import { useEffect } from "react";
import { CustomLabsVector, InfraVector, TrainingVector } from "@/assets";

const cards = [
  {
    bgColor: "bg-[#f2efe4] shadow",
    title: "AI-Powered Learning & Talent Acceleration",
    description:
      "Train your team with interactive, on-demand courses built around current tools and business practices. Our platform combines hands-on modules, practitioner-led sessions, and progress tracking for teams upskilling at scale.",
    image: TrainingVector,
  },
  {
    bgColor: "bg-[#f2efe4] shadow",
    title: "AI Solutions & Innovation Consulting",
    description:
      "Build, prototype, and test solutions in a safe, scalable cloud environment with Custom Labs. Design custom labs, set parameters, and run real-world simulations without infrastructure overhead.",
    image: CustomLabsVector,
  },
  {
    bgColor: "bg-[#f2efe4] shadow",
    title: "Cloud-Native AI Labs & Dev Environments",
    description:
      "Use managed cloud infrastructure to deploy, scale, and run your enterprise applications reliably. Our platform handles availability, security, and performance so your team can focus on delivery rather than IT setup.",
    image: InfraVector,
  },
];

export default function WhatWeOffer() {
  const [container, setContainer] = useState(null);

  useEffect(() => {
    setContainer(window);
  }, []);

  return (
    <div className="container mx-auto my-20">
      <h2 className=" text-center text-5xl -mb-10">What we offer</h2>
      <StackingCards
        totalCards={cards.length}
        scrollOptions={{ container: container }}
      >
        {cards.map(({ bgColor, description, image, title }, index) => {
          return (
            <StackingCardItem key={index} index={index} className="h-[700px]">
              <div
                className={cn(
                  bgColor,
                  "h-[80%] border border-gray-200/50 sm:h-[70%] flex-col sm:flex-row aspect-video px-8 py-10 flex w-11/12 rounded-3xl mx-auto relative",
                  index === 1 && "lg:flex-row-reverse",
                )}
              >
                <div className="flex-1 flex flex-col justify-center">
                  <h3 className="font-bold text-2xl mb-5">{title}</h3>
                  <p>{description}</p>
                </div>

                <div className="w-full sm:w-1/2 rounded-xl aspect-video relative overflow-hidden">
                  <img
                    src={image?.src || image}
                    alt={title}
                    className=" h-full w-full object-center"
                  />
                </div>
              </div>
            </StackingCardItem>
          );
        })}
      </StackingCards>
    </div>
  );
}
