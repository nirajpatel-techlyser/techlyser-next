import { Mail, Phone, MapPin, Clock, MessageCircle } from "lucide-react";

import { Button } from "@/components/ui";
import { contactInfo } from "@/data/contact";

export default function ContactInfo() {
  return (
    <div className="h-fit rounded-3xl border border-white/10 bg-background p-8 text-hero-fg">
      <h3 className="text-2xl font-bold text-white">Get In Touch</h3>

      <p className="mt-3 text-slate-400">
        We&apos;d love to hear about your project. Reach out using any of the
        methods below.
      </p>

      <div className="mt-8 space-y-6">
        <div className="flex items-start gap-4">
          <Mail className="mt-1 h-5 w-5 text-primary" />

          <div>
            <p className="font-semibold text-white">Email</p>
            <p className="text-slate-400">{contactInfo.email}</p>
          </div>
        </div>

        <div className="flex items-start gap-4">
          <Phone className="mt-1 h-5 w-5 text-primary" />

          <div>
            <p className="font-semibold text-white">Phone</p>
            <p className="text-slate-400">{contactInfo.phone}</p>
          </div>
        </div>

        <div className="flex items-start gap-4">
          <MapPin className="mt-1 h-5 w-5 text-primary" />

          <div>
            <p className="font-semibold text-white">Location</p>
            <p className="text-slate-400">{contactInfo.location}</p>
          </div>
        </div>

        <div className="flex items-start gap-4">
          <Clock className="mt-1 h-5 w-5 text-primary" />

          <div>
            <p className="font-semibold text-white">Response Time</p>
            <p className="text-slate-400">{contactInfo.response}</p>
          </div>
        </div>
      </div>

      <Button
        href={contactInfo.whatsapp}
        variant="outline"
        className="mt-10 w-full border-white/20 bg-transparent text-white hover:bg-white/10"
      >
        <MessageCircle className="mr-2 h-5 w-5" />
        Chat on WhatsApp
      </Button>
    </div>
  );
}
