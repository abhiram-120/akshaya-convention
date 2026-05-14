import { Layout } from "@/components/Layout";
import { AmenityCard } from "@/components/ui/AmenityCard";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { useEnquiryForm } from "@/hooks/use-enquiry-form";
import type { EventType, VenueChoice } from "@/types";
import {
  Bed,
  Briefcase,
  Building2,
  Cake,
  Calendar,
  Camera,
  Car,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Heart,
  Mail,
  MapPin,
  MessageSquare,
  Music,
  Phone,
  Star,
  User,
  Users,
  UtensilsCrossed,
  Wind,
  Zap,
} from "lucide-react";
import { useRef, useState } from "react";

// ── Splash / Intro ──────────────────────────────────────────────────────────
function SplashScreen({ onDone }: { onDone: () => void }) {
  return (
    <div
      className="fixed inset-0 z-[100] bg-background flex flex-col items-center justify-center animate-fade-in"
      onAnimationEnd={() => setTimeout(onDone, 3500)}
    >
      <div className="flex flex-col items-center gap-4">
        <div className="w-24 h-24 rounded-full bg-primary/15 border-2 border-primary/40 flex items-center justify-center shadow-luxury-lg animate-scale-in">
          <span className="font-display text-5xl text-primary font-bold">
            A
          </span>
        </div>
        <div className="text-center animate-slide-up delay-300">
          <h1 className="font-display text-4xl md:text-5xl text-foreground font-semibold tracking-wide">
            Akshaya
          </h1>
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-primary mt-1">
            Convention Center
          </p>
        </div>
        <div className="mt-4 flex gap-1 animate-fade-in delay-500">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-2 h-2 rounded-full bg-primary/60"
              style={{ animationDelay: `${i * 0.3}s` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Hero ─────────────────────────────────────────────────────────────────────
function Hero() {
  const scrollToVenues = () =>
    document.getElementById("venues")?.scrollIntoView({ behavior: "smooth" });
  const scrollToContact = () =>
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="top"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background"
    >
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/generated/hero-convention.dim_1200x800.jpg"
          alt="Akshaya Convention Center Grand Ballroom"
          className="w-full h-full object-cover opacity-25"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/30 to-background/90" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 pt-24 pb-16 text-center">
        <p className="font-mono text-xs tracking-[0.25em] uppercase text-primary mb-5 animate-fade-in">
          Welcome to
        </p>
        <h1 className="font-display text-5xl md:text-7xl font-semibold text-foreground leading-none mb-4 animate-slide-up delay-100">
          Akshaya
          <br />
          <span className="text-gold-gradient">Convention</span>
        </h1>
        <p className="font-display text-xl md:text-2xl text-muted-foreground italic mb-6 animate-slide-up delay-200">
          Where Every Celebration Becomes a Legacy
        </p>
        <p className="font-body text-base text-muted-foreground max-w-lg mx-auto mb-10 animate-slide-up delay-300">
          Two iconic venues — Akshaya Convention & Akshaya Grand — crafted for
          weddings, engagements, corporate events, and life's grandest moments.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center animate-slide-up delay-400">
          <button
            type="button"
            data-ocid="hero.explore_button"
            onClick={scrollToVenues}
            className="px-8 py-4 bg-primary text-primary-foreground rounded-full font-body font-medium text-base hover:bg-primary/90 transition-elegant shadow-luxury-md"
          >
            Explore Venues
          </button>
          <button
            type="button"
            data-ocid="hero.book_button"
            onClick={scrollToContact}
            className="px-8 py-4 border border-primary/50 text-primary rounded-full font-body font-medium text-base hover:bg-primary/10 transition-elegant"
          >
            Book an Event
          </button>
        </div>

        {/* Scroll indicator */}
        <div className="mt-16 flex justify-center animate-fade-in delay-500">
          <button
            type="button"
            onClick={scrollToVenues}
            aria-label="Scroll down"
            className="text-muted-foreground hover:text-primary transition-quick flex flex-col items-center gap-1"
          >
            <span className="font-mono text-[10px] tracking-widest uppercase">
              Discover
            </span>
            <ChevronDown className="w-5 h-5 animate-bounce" />
          </button>
        </div>
      </div>
    </section>
  );
}

// ── Venue Cards ───────────────────────────────────────────────────────────────
function VenueSection() {
  const scrollToContact = () =>
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });

  const venues = [
    {
      id: "AkshayaConvention" as VenueChoice,
      name: "Akshaya Convention",
      tagline: "The Grand Ballroom",
      description:
        "An opulent space for up to 1000 guests. Soaring ceilings, crystal chandeliers, and premium décor for weddings and large celebrations.",
      capacity: "Up to 1,000 guests",
      style: "Banquet, Ceremony & Reception",
      image: "/assets/generated/hero-convention.dim_1200x800.jpg",
      mapsLink: "https://maps.app.goo.gl/x5fG4yUQRa5AZ5GM7",
      accentColor: "text-primary",
      features: [
        "Crystal chandeliers",
        "Marble flooring",
        "Bridal suite",
        "5-star catering",
      ],
    },
    {
      id: "AkshayaGrand" as VenueChoice,
      name: "Akshaya Grand",
      tagline: "The Imperial Hall",
      description:
        "Refined elegance for 300–500 guests. Perfect for corporate galas, engagements, and intimate luxury events with state-of-the-art AV.",
      capacity: "300–500 guests",
      style: "Conference, Gala & Engagement",
      image: "/assets/generated/venue-corporate.dim_800x600.jpg",
      mapsLink: "https://maps.app.goo.gl/x5fG4yUQRa5AZ5GM7",
      accentColor: "text-accent",
      features: [
        "LED stage lighting",
        "AV system",
        "Executive lounge",
        "Gourmet dining",
      ],
    },
  ];

  return (
    <section id="venues" className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4">
        <SectionTitle
          eyebrow="Our Venues"
          title="Two Iconic Spaces"
          subtitle="Choose the perfect backdrop for your most cherished event."
          centered
          className="mb-12"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {venues.map((venue, idx) => (
            <div
              key={venue.id}
              data-ocid={`venue.card.${idx + 1}`}
              className="group rounded-2xl bg-card border border-border/40 overflow-hidden hover:border-primary/40 transition-elegant shadow-luxury-sm hover:shadow-luxury-md"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={venue.image}
                  alt={venue.name}
                  className="w-full h-full object-cover transition-elegant duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card/90 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-4">
                  <span className="font-mono text-[10px] tracking-widest uppercase text-primary bg-card/80 px-3 py-1 rounded-full">
                    {venue.style}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <p className="font-mono text-[10px] tracking-widest uppercase text-muted-foreground mb-1">
                  {venue.name}
                </p>
                <h3 className="font-display text-2xl font-semibold text-foreground mb-3">
                  {venue.tagline}
                </h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed mb-4">
                  {venue.description}
                </p>
                <div className="flex items-center gap-2 text-xs text-muted-foreground mb-5">
                  <Users className="w-3.5 h-3.5 text-primary" />
                  <span>{venue.capacity}</span>
                </div>
                <ul className="grid grid-cols-2 gap-1.5 mb-6">
                  {venue.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-center gap-1.5 text-xs text-muted-foreground"
                    >
                      <div className="w-1 h-1 rounded-full bg-primary" />
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="flex gap-2">
                  <button
                    type="button"
                    data-ocid={`venue.book_button.${idx + 1}`}
                    onClick={scrollToContact}
                    className="flex-1 py-3 bg-primary text-primary-foreground rounded-full font-body text-sm font-medium hover:bg-primary/90 transition-elegant text-center"
                  >
                    Book Now
                  </button>
                  <a
                    href={venue.mapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-ocid={`venue.maps_link.${idx + 1}`}
                    className="flex items-center gap-1.5 px-4 py-3 border border-border/60 rounded-full font-body text-xs text-muted-foreground hover:border-primary/50 hover:text-primary transition-elegant"
                  >
                    <MapPin className="w-3.5 h-3.5" />
                    <span>360° View</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Photo Gallery ─────────────────────────────────────────────────────────────
const EVENT_TABS: { id: EventType; label: string; icon: typeof Heart }[] = [
  { id: "wedding", label: "Weddings", icon: Heart },
  { id: "engagement", label: "Engagements", icon: Music },
  { id: "birthday", label: "Birthdays", icon: Cake },
  { id: "corporate", label: "Corporate", icon: Briefcase },
];

const GALLERY_ITEMS = [
  {
    id: "g1",
    src: "/assets/generated/hero-convention.dim_1200x800.jpg",
    alt: "Wedding ceremony in the Grand Ballroom",
    eventType: "wedding" as EventType,
    venue: "AkshayaConvention" as VenueChoice,
  },
  {
    id: "g2",
    src: "/assets/generated/venue-wedding.dim_800x600.jpg",
    alt: "Garden wedding reception",
    eventType: "wedding" as EventType,
    venue: "AkshayaConvention" as VenueChoice,
  },
  {
    id: "g3",
    src: "/assets/generated/venue-corporate.dim_800x600.jpg",
    alt: "Corporate gala at Akshaya Grand",
    eventType: "corporate" as EventType,
    venue: "AkshayaGrand" as VenueChoice,
  },
  {
    id: "g4",
    src: "/assets/generated/building-exterior.dim_1200x700.jpg",
    alt: "Akshaya Convention exterior",
    eventType: "engagement" as EventType,
    venue: "AkshayaConvention" as VenueChoice,
  },
  {
    id: "g5",
    src: "/assets/generated/venue-wedding.dim_800x600.jpg",
    alt: "Floral engagement setup",
    eventType: "engagement" as EventType,
    venue: "AkshayaGrand" as VenueChoice,
  },
  {
    id: "g6",
    src: "/assets/generated/hero-convention.dim_1200x800.jpg",
    alt: "Birthday celebration hall",
    eventType: "birthday" as EventType,
    venue: "AkshayaConvention" as VenueChoice,
  },
  {
    id: "g7",
    src: "/assets/generated/venue-corporate.dim_800x600.jpg",
    alt: "Corporate seminar setup",
    eventType: "corporate" as EventType,
    venue: "AkshayaGrand" as VenueChoice,
  },
  {
    id: "g8",
    src: "/assets/generated/building-exterior.dim_1200x700.jpg",
    alt: "Grand entrance decorated for a birthday",
    eventType: "birthday" as EventType,
    venue: "AkshayaGrand" as VenueChoice,
  },
];

function GallerySection() {
  const [activeTab, setActiveTab] = useState<EventType>("wedding");
  const filtered = GALLERY_ITEMS.filter((g) => g.eventType === activeTab);

  return (
    <section id="gallery" className="py-20 bg-muted/10">
      <div className="max-w-6xl mx-auto px-4">
        <SectionTitle
          eyebrow="Gallery"
          title="Events That Inspire"
          subtitle="A glimpse of the memories crafted within our walls."
          centered
          className="mb-10"
        />

        {/* Tabs */}
        <div className="flex overflow-x-auto gap-2 pb-2 mb-8 scrollbar-none">
          {EVENT_TABS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              data-ocid={`gallery.${id}_tab`}
              onClick={() => setActiveTab(id)}
              className={`flex items-center gap-1.5 px-5 py-2.5 rounded-full font-body text-sm whitespace-nowrap transition-elegant flex-shrink-0 ${
                activeTab === id
                  ? "bg-primary text-primary-foreground shadow-luxury-sm"
                  : "border border-border/40 text-muted-foreground hover:border-primary/40 hover:text-primary"
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {filtered.map((item, i) => (
            <div
              key={item.id}
              data-ocid={`gallery.item.${i + 1}`}
              className="relative rounded-xl overflow-hidden aspect-square group cursor-pointer"
            >
              <img
                src={item.src}
                alt={item.alt}
                className="w-full h-full object-cover transition-elegant duration-700 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-elegant flex items-end p-3">
                <p className="text-xs text-foreground font-body truncate">
                  {item.alt}
                </p>
              </div>
            </div>
          ))}
          {filtered.length === 0 && (
            <div
              className="col-span-full text-center py-12 text-muted-foreground font-body text-sm"
              data-ocid="gallery.empty_state"
            >
              <Camera className="w-10 h-10 mx-auto mb-3 opacity-40" />
              More photos coming soon.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

// ── Amenities ────────────────────────────────────────────────────────────────
const AMENITIES = [
  {
    icon: Car,
    label: "Ample Parking",
    description: "Dedicated parking for 200+ vehicles",
  },
  {
    icon: Wind,
    label: "Air Conditioning",
    description: "Full climate control throughout",
  },
  {
    icon: UtensilsCrossed,
    label: "Dining Hall",
    description: "In-house catering & multi-cuisine",
  },
  {
    icon: Zap,
    label: "Generator Backup",
    description: "24/7 power backup guaranteed",
  },
  {
    icon: Bed,
    label: "Guest Rooms",
    description: "On-site accommodation available",
  },
  {
    icon: Camera,
    label: "Photo Support",
    description: "In-house photography coordination",
  },
  {
    icon: Music,
    label: "Decoration",
    description: "Full décor & floral arrangements",
  },
  {
    icon: Building2,
    label: "AV Systems",
    description: "State-of-the-art sound & lighting",
  },
];

function AmenitiesSection() {
  return (
    <section id="amenities" className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4">
        <SectionTitle
          eyebrow="Facilities"
          title="All You Need, Under One Roof"
          subtitle="We handle every detail so you can focus on celebrating."
          className="mb-12"
        />
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {AMENITIES.map(({ icon, label, description }, _i) => (
            <AmenityCard
              key={label}
              icon={icon}
              label={label}
              description={description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Reviews ──────────────────────────────────────────────────────────────────
const REVIEWS = [
  {
    name: "Priya Sharma",
    role: "Bride",
    venue: "Akshaya Convention",
    rating: 5,
    text: "Absolutely magical! Every detail was perfect. Our wedding looked like a fairy tale, and the staff went above and beyond. Highly recommend!",
  },
  {
    name: "Rajesh Gupta",
    role: "Corporate Event Manager",
    venue: "Akshaya Grand",
    rating: 5,
    text: "We hosted our annual gala here and it exceeded all expectations. Professional setup, excellent AV, and the catering was outstanding.",
  },
  {
    name: "Ananya Reddy",
    role: "Mother of the Bride",
    venue: "Akshaya Convention",
    rating: 5,
    text: "From décor to food to parking, everything was seamless. The team is so cooperative and made our daughter's wedding day unforgettable.",
  },
  {
    name: "Mohammed Ali",
    role: "Birthday Host",
    venue: "Akshaya Grand",
    rating: 5,
    text: "Celebrated my 50th birthday here. The venue was stunning, the food was delicious, and the decoration team was creative and prompt.",
  },
];

function ReviewsSection() {
  return (
    <section id="reviews" className="py-20 bg-muted/10">
      <div className="max-w-6xl mx-auto px-4">
        <SectionTitle
          eyebrow="Testimonials"
          title="Words from Our Guests"
          centered
          className="mb-12"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {REVIEWS.map((review, i) => (
            <div
              key={review.name}
              data-ocid={`review.item.${i + 1}`}
              className="bg-card border border-border/40 rounded-2xl p-6 hover:border-primary/30 transition-elegant"
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: review.rating }, (_, j) => (
                  <Star
                    key={`${review.name}-star-${j + 1}`}
                    className="w-3.5 h-3.5 fill-primary text-primary"
                  />
                ))}
              </div>
              <p className="font-body text-sm text-foreground leading-relaxed mb-4 italic">
                &ldquo;{review.text}&rdquo;
              </p>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-primary/15 border border-primary/30 flex items-center justify-center">
                  <span className="font-display text-primary text-xs font-bold">
                    {review.name[0]}
                  </span>
                </div>
                <div>
                  <p className="font-body text-xs font-medium text-foreground">
                    {review.name}
                  </p>
                  <p className="font-mono text-[10px] text-muted-foreground">
                    {review.role} · {review.venue}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── About ─────────────────────────────────────────────────────────────────────
function AboutSection() {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div>
          <SectionTitle
            eyebrow="About Us"
            title="A Legacy of Grand Celebrations"
            className="mb-6"
          />
          <p className="font-body text-sm text-muted-foreground leading-relaxed mb-4">
            Akshaya Convention Center has been Kakinada's most trusted
            destination for grand events for over a decade. Our name — derived
            from the Sanskrit word for "indestructible" — reflects our
            commitment to creating everlasting memories.
          </p>
          <p className="font-body text-sm text-muted-foreground leading-relaxed mb-4">
            With two distinct venues, Akshaya Convention and Akshaya Grand, we
            cater to events of every scale — from intimate engagements to large
            weddings with a thousand guests. Our in-house team manages décor,
            catering, AV, and every last detail.
          </p>
          <div className="flex gap-8 mt-8">
            {[
              { value: "10+", label: "Years of Excellence" },
              { value: "5000+", label: "Events Hosted" },
              { value: "50000+", label: "Happy Guests" },
            ].map((s) => (
              <div key={s.label}>
                <p className="font-display text-3xl font-semibold text-primary">
                  {s.value}
                </p>
                <p className="font-mono text-[10px] text-muted-foreground uppercase tracking-wider mt-1">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>
        <div className="relative rounded-2xl overflow-hidden aspect-video">
          <img
            src="/assets/generated/building-exterior.dim_1200x700.jpg"
            alt="Akshaya Convention Center exterior"
            className="w-full h-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
        </div>
      </div>
    </section>
  );
}

// ── Nearby Landmarks ──────────────────────────────────────────────────────────
const LANDMARKS = [
  { name: "RTA Office", distance: "~100 m", time: "1 min" },
  { name: "Atmiya Hospital", distance: "~300 m", time: "2 min" },
  { name: "JNTU Kakinada", distance: "~1 km", time: "5 min" },
  { name: "82° East SRMT Mall & INOX", distance: "~2 km", time: "8 min" },
  { name: "APSRTC Bus Stand", distance: "~2 km", time: "8 min" },
  {
    name: "Kakinada Town Railway Station",
    distance: "~2.5 km",
    time: "10 min",
  },
  { name: "Kakinada Beach & NTR Beach", distance: "~5.5 km", time: "15 min" },
  { name: "Rajahmundry Airport (RJA)", distance: "~48 km", time: "~1 hr" },
];

// ── FAQ ───────────────────────────────────────────────────────────────────────
const FAQS = [
  {
    question: "What is the capacity of Akshaya Convention?",
    answer:
      "Akshaya Convention can accommodate up to 1,000 guests in banquet-style seating, or up to 1,200 in theatre-style arrangement.",
  },
  {
    question: "Do you provide in-house catering?",
    answer:
      "Yes, we offer comprehensive in-house catering with multi-cuisine menus. We can also accommodate external caterers with prior approval.",
  },
  {
    question: "Is parking available?",
    answer:
      "Yes, we have dedicated parking for over 200 vehicles with valet service available on request.",
  },
  {
    question: "Are rooms available for out-of-town guests?",
    answer:
      "Yes, we have on-site rooms available and can also arrange accommodation at partner hotels nearby.",
  },
  {
    question: "How far in advance should I book?",
    answer:
      "We recommend booking at least 3–6 months in advance for large events like weddings. However, we also accommodate last-minute bookings based on availability.",
  },
  {
    question: "Do you support decoration and floral arrangements?",
    answer:
      "Absolutely. Our in-house decoration team handles everything from floral arrangements to themed décor, stage setup, and lighting.",
  },
];

function FAQSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  return (
    <section id="faq" className="py-20 bg-muted/10">
      <div className="max-w-3xl mx-auto px-4">
        <SectionTitle
          eyebrow="FAQ"
          title="Frequently Asked Questions"
          centered
          className="mb-10"
        />
        <div className="space-y-3">
          {FAQS.map((faq, i) => (
            <div
              key={faq.question}
              data-ocid={`faq.item.${i + 1}`}
              className="bg-card border border-border/40 rounded-xl overflow-hidden transition-elegant hover:border-primary/30"
            >
              <button
                type="button"
                data-ocid={`faq.toggle.${i + 1}`}
                onClick={() => setOpenIdx(openIdx === i ? null : i)}
                className="w-full flex items-center justify-between px-5 py-4 text-left"
              >
                <span className="font-body text-sm font-medium text-foreground pr-4">
                  {faq.question}
                </span>
                {openIdx === i ? (
                  <ChevronUp className="w-4 h-4 text-primary flex-shrink-0" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                )}
              </button>
              {openIdx === i && (
                <div className="px-5 pb-4 border-t border-border/20">
                  <p className="font-body text-sm text-muted-foreground leading-relaxed pt-3">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Map + Landmarks ───────────────────────────────────────────────────────────
function MapSection() {
  return (
    <section id="map" className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4">
        <SectionTitle
          eyebrow="Location"
          title="Find Us"
          subtitle="Conveniently located at NFCL Rd, Vakalapudi, Kakinada."
          className="mb-10"
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {/* Map embed */}
          <div
            className="md:col-span-2 rounded-2xl overflow-hidden border border-border/40 shadow-luxury-md"
            style={{ height: 320 }}
          >
            <iframe
              title="Akshaya Convention Center Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3815.0!2d82.2500!3d16.9816!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a3827b3c73f5b23%3A0xa0bef3c9b3b8c5b8!2sAkshaya%20Function%20Hall!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{
                border: 0,
                filter: "invert(90%) hue-rotate(180deg) brightness(0.85)",
              }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          {/* Landmarks */}
          <div>
            <h3 className="font-display text-base font-semibold text-foreground mb-4">
              Nearby Landmarks
            </h3>
            <ul className="space-y-3">
              {LANDMARKS.map((lm) => (
                <li key={lm.name} className="flex gap-3 items-start">
                  <MapPin className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-body text-xs text-foreground">
                      {lm.name}
                    </p>
                    <p className="font-mono text-[10px] text-muted-foreground">
                      {lm.distance} · ~{lm.time}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
            <a
              href="https://maps.app.goo.gl/x5fG4yUQRa5AZ5GM7"
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="map.360_view_link"
              className="mt-6 flex items-center gap-2 text-primary font-body text-sm hover:underline"
            >
              <Camera className="w-4 h-4" />
              View 360° on Google Maps
              <ChevronRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Contact / Enquiry Form ─────────────────────────────────────────────────────
function ContactSection() {
  const {
    values,
    errors,
    isSubmitting,
    submitStatus,
    handleChange,
    reset,
    submit,
  } = useEnquiryForm();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await submit(async (input) => {
      // In production this calls actor.submitEnquiry(input)
      await new Promise((res) => setTimeout(res, 1200));
      console.log("Enquiry submitted:", input);
    });
  };

  return (
    <section id="contact" className="py-20 bg-muted/10">
      <div className="max-w-3xl mx-auto px-4">
        <SectionTitle
          eyebrow="Contact"
          title="Plan Your Event"
          subtitle="Fill in your details and our team will get back to you within 24 hours."
          centered
          className="mb-10"
        />

        {submitStatus === "success" ? (
          <div
            data-ocid="contact.success_state"
            className="bg-card border border-primary/30 rounded-2xl p-10 text-center"
          >
            <div className="w-16 h-16 rounded-full bg-primary/15 border border-primary/30 flex items-center justify-center mx-auto mb-4">
              <Star className="w-7 h-7 text-primary" />
            </div>
            <h3 className="font-display text-xl font-semibold text-foreground mb-2">
              Enquiry Received!
            </h3>
            <p className="font-body text-sm text-muted-foreground mb-6">
              Thank you for reaching out. Our team will contact you within 24
              hours to discuss your event requirements.
            </p>
            <button
              type="button"
              data-ocid="contact.submit_another_button"
              onClick={reset}
              className="px-6 py-3 border border-primary/40 text-primary rounded-full font-body text-sm hover:bg-primary/10 transition-elegant"
            >
              Submit Another Enquiry
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="bg-card border border-border/40 rounded-2xl p-6 md:p-8 space-y-5"
          >
            {/* Venue */}
            <div>
              <label
                htmlFor="contact-venue"
                className="font-mono text-[10px] tracking-widest uppercase text-muted-foreground block mb-2"
              >
                Select Venue
              </label>
              <div className="grid grid-cols-2 gap-3">
                {(["AkshayaConvention", "AkshayaGrand"] as VenueChoice[]).map(
                  (v) => (
                    <button
                      key={v}
                      type="button"
                      data-ocid={`contact.venue_${v.toLowerCase()}_button`}
                      onClick={() => handleChange("venueChoice", v)}
                      className={`py-3 rounded-xl border font-body text-sm transition-elegant ${
                        values.venueChoice === v
                          ? "border-primary bg-primary/10 text-primary"
                          : "border-border/40 text-muted-foreground hover:border-primary/30"
                      }`}
                    >
                      {v === "AkshayaConvention"
                        ? "Akshaya Convention"
                        : "Akshaya Grand"}
                    </button>
                  ),
                )}
              </div>
            </div>

            {/* Name & Phone */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="font-mono text-[10px] tracking-widest uppercase text-muted-foreground block mb-2"
                >
                  Full Name *
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    id="contact-name"
                    data-ocid="contact.name_input"
                    type="text"
                    value={values.name}
                    onChange={(e) => handleChange("name", e.target.value)}
                    placeholder="Ravi Kumar"
                    className={`w-full pl-10 pr-4 py-3 bg-background border rounded-xl font-body text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-primary transition-quick ${
                      errors.name
                        ? "border-destructive"
                        : "border-border/40 focus:border-primary"
                    }`}
                  />
                </div>
                {errors.name && (
                  <p
                    data-ocid="contact.name.field_error"
                    className="text-destructive text-xs mt-1"
                  >
                    {errors.name}
                  </p>
                )}
              </div>
              <div>
                <label
                  htmlFor="contact-phone"
                  className="font-mono text-[10px] tracking-widest uppercase text-muted-foreground block mb-2"
                >
                  Phone Number *
                </label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    id="contact-phone"
                    data-ocid="contact.phone_input"
                    type="tel"
                    value={values.phone}
                    onChange={(e) => handleChange("phone", e.target.value)}
                    placeholder="+91 98765 43210"
                    className={`w-full pl-10 pr-4 py-3 bg-background border rounded-xl font-body text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-primary transition-quick ${
                      errors.phone
                        ? "border-destructive"
                        : "border-border/40 focus:border-primary"
                    }`}
                  />
                </div>
                {errors.phone && (
                  <p
                    data-ocid="contact.phone.field_error"
                    className="text-destructive text-xs mt-1"
                  >
                    {errors.phone}
                  </p>
                )}
              </div>
            </div>

            {/* Email & Date */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="contact-email"
                  className="font-mono text-[10px] tracking-widest uppercase text-muted-foreground block mb-2"
                >
                  Email (optional)
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    id="contact-email"
                    data-ocid="contact.email_input"
                    type="email"
                    value={values.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    placeholder="ravi@example.com"
                    className={`w-full pl-10 pr-4 py-3 bg-background border rounded-xl font-body text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-primary transition-quick ${
                      errors.email
                        ? "border-destructive"
                        : "border-border/40 focus:border-primary"
                    }`}
                  />
                </div>
                {errors.email && (
                  <p
                    data-ocid="contact.email.field_error"
                    className="text-destructive text-xs mt-1"
                  >
                    {errors.email}
                  </p>
                )}
              </div>
              <div>
                <label
                  htmlFor="contact-date"
                  className="font-mono text-[10px] tracking-widest uppercase text-muted-foreground block mb-2"
                >
                  Event Date *
                </label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    id="contact-date"
                    data-ocid="contact.date_input"
                    type="date"
                    value={values.eventDate}
                    onChange={(e) => handleChange("eventDate", e.target.value)}
                    min={new Date().toISOString().split("T")[0]}
                    className={`w-full pl-10 pr-4 py-3 bg-background border rounded-xl font-body text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-primary transition-quick ${
                      errors.eventDate
                        ? "border-destructive"
                        : "border-border/40 focus:border-primary"
                    }`}
                  />
                </div>
                {errors.eventDate && (
                  <p
                    data-ocid="contact.date.field_error"
                    className="text-destructive text-xs mt-1"
                  >
                    {errors.eventDate}
                  </p>
                )}
              </div>
            </div>

            {/* Message */}
            <div>
              <label
                htmlFor="contact-message"
                className="font-mono text-[10px] tracking-widest uppercase text-muted-foreground block mb-2"
              >
                Message (optional)
              </label>
              <div className="relative">
                <MessageSquare className="absolute left-3 top-3.5 w-4 h-4 text-muted-foreground" />
                <textarea
                  id="contact-message"
                  data-ocid="contact.message_textarea"
                  value={values.message}
                  onChange={(e) => handleChange("message", e.target.value)}
                  placeholder="Tell us about your event — expected guests, preferences, or any questions..."
                  rows={4}
                  className="w-full pl-10 pr-4 py-3 bg-background border border-border/40 rounded-xl font-body text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-quick resize-none"
                />
              </div>
            </div>

            <button
              type="submit"
              data-ocid="contact.submit_button"
              disabled={isSubmitting}
              className="w-full py-4 bg-primary text-primary-foreground rounded-full font-body font-medium text-base hover:bg-primary/90 transition-elegant shadow-luxury-sm disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isSubmitting ? "Sending Enquiry..." : "Send Enquiry"}
            </button>

            {submitStatus === "error" && (
              <p
                data-ocid="contact.error_state"
                className="text-destructive text-sm text-center"
              >
                Something went wrong. Please try again or call us directly.
              </p>
            )}
          </form>
        )}
      </div>
    </section>
  );
}

// ── Catering & Food ───────────────────────────────────────────────────────────
function CateringSection() {
  const items = [
    {
      title: "Multi-Cuisine Buffet",
      desc: "South Indian, North Indian, Chinese, Continental spreads tailored to your theme.",
    },
    {
      title: "Live Counters",
      desc: "Dosa, pasta, chaat, dessert stations — engage your guests with live cooking.",
    },
    {
      title: "Custom Menus",
      desc: "Bespoke menus designed around dietary preferences, regional cuisines, and seasonal ingredients.",
    },
    {
      title: "Dessert & Beverages",
      desc: "Signature dessert tables, mocktail bars, and traditional sweet platters.",
    },
  ];
  return (
    <section id="catering" className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4">
        <SectionTitle
          eyebrow="Food & Catering"
          title="A Feast to Remember"
          subtitle="Our expert culinary team crafts every menu with care and creativity."
          className="mb-12"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {items.map((item, i) => (
            <div
              key={item.title}
              data-ocid={`catering.item.${i + 1}`}
              className="p-6 bg-card border border-border/40 rounded-2xl hover:border-primary/30 transition-elegant"
            >
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <UtensilsCrossed className="w-4 h-4 text-primary" />
              </div>
              <h3 className="font-display text-base font-semibold text-foreground mb-2">
                {item.title}
              </h3>
              <p className="font-body text-sm text-muted-foreground leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Main Page ────────────────────────────────────────────────────────────────
export default function LandingPage() {
  const [splashDone, setSplashDone] = useState(false);

  return (
    <>
      {!splashDone && <SplashScreen onDone={() => setSplashDone(true)} />}
      <div className={splashDone ? "animate-fade-in" : "opacity-0"}>
        <Layout>
          <Hero />
          <VenueSection />
          <GallerySection />
          <AmenitiesSection />
          <CateringSection />
          <ReviewsSection />
          <AboutSection />
          <MapSection />
          <FAQSection />
          <ContactSection />
        </Layout>
      </div>
    </>
  );
}
