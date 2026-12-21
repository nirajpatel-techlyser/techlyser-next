import {
  Gauge,
  MessageCircle,
  HeartHandshake,
  MousePointerClick,
  Smartphone,
  PencilLine,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

export interface Benefit {
  id: number;
  title: string;
  description: string;
  icon: LucideIcon;
}

export const benefits: Benefit[] = [
  {
    id: 1,
    title: "A website that brings enquiries",
    description:
      "Visitors should quickly see what you offer and how to contact you. We design clear pages and calls to action so more people reach out.",
    icon: MousePointerClick,
  },
  {
    id: 2,
    title: "Fast on phones and computers",
    description:
      "Slow pages lose customers. We build websites that load quickly on mobile and desktop, which also helps your site show up in search.",
    icon: Gauge,
  },
  {
    id: 3,
    title: "Easy for you to update",
    description:
      "Change text, photos, or products without waiting for a developer. We set the site up so your team can manage everyday updates.",
    icon: PencilLine,
  },
  {
    id: 4,
    title: "Works well on every screen",
    description:
      "Most people will open your website on a phone. Layout, buttons, and forms stay easy to use on mobile, tablet, and desktop.",
    icon: Smartphone,
  },
  {
    id: 5,
    title: "A clear plan before we start",
    description:
      "You get the scope, timeline, and next steps in plain language. You know what will be built, what it costs, and when it will be ready.",
    icon: MessageCircle,
  },
  {
    id: 6,
    title: "Support after the website goes live",
    description:
      "Launch is not the end. We help with fixes, updates, and improvements so the website keeps working as your business grows.",
    icon: HeartHandshake,
  },
];
