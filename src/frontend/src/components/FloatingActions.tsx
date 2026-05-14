import { MessageCircle, Phone } from "lucide-react";

const PHONE = "+919246651930";
const PHONE2 = "+919494840088";
const WHATSAPP_MSG = encodeURIComponent(
  "Hello! I'd like to enquire about booking a venue at Akshaya Convention Center.",
);

export function FloatingActions() {
  return (
    <div
      className="fixed bottom-6 right-4 z-50 flex flex-col gap-3"
      aria-label="Quick contact"
    >
      {/* WhatsApp */}
      <a
        href={`https://wa.me/${PHONE}?text=${WHATSAPP_MSG}`}
        target="_blank"
        rel="noopener noreferrer"
        data-ocid="whatsapp.button"
        aria-label="Chat on WhatsApp"
        className="flex items-center gap-2 bg-[oklch(0.55_0.18_145)] hover:bg-[oklch(0.48_0.18_145)] text-foreground px-4 py-3 rounded-full shadow-luxury-lg transition-elegant font-body text-sm font-medium"
      >
        <MessageCircle className="w-5 h-5" />
        <span className="hidden sm:inline">Book on WhatsApp</span>
        <span className="sm:hidden">WhatsApp</span>
      </a>

      {/* Call — primary number */}
      <a
        href={`tel:${PHONE}`}
        data-ocid="call.button"
        aria-label="Call us directly"
        className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-3 rounded-full shadow-luxury-lg transition-elegant font-body text-sm font-medium"
      >
        <Phone className="w-5 h-5" />
        <span className="hidden sm:inline">Call Now</span>
        <span className="sm:hidden">Call</span>
      </a>
      {/* Call — second number */}
      <a
        href={`tel:${PHONE2}`}
        data-ocid="call2.button"
        aria-label="Call second number"
        className="flex items-center gap-2 bg-card hover:bg-card/80 border border-border/60 text-foreground px-4 py-3 rounded-full shadow-luxury-lg transition-elegant font-body text-sm font-medium"
      >
        <Phone className="w-5 h-5" />
        <span className="hidden sm:inline">94948 40088</span>
        <span className="sm:hidden">Alt. Call</span>
      </a>
    </div>
  );
}
