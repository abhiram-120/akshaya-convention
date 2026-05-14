export type VenueChoice = "AkshayaConvention" | "AkshayaGrand";

export interface EnquiryInput {
  name: string;
  email: string;
  phone: string;
  eventDate: string;
  venueChoice: VenueChoice;
  message: string;
}

export interface Enquiry extends EnquiryInput {
  id: number;
  submittedAt: string;
}

export interface SubmitResult {
  ok?: number;
  err?: string;
}

export type EventType = "wedding" | "engagement" | "birthday" | "corporate";

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  eventType: EventType;
  venue: VenueChoice;
}

export interface Amenity {
  icon: string;
  label: string;
  description: string;
}

export interface Review {
  name: string;
  role: string;
  text: string;
  rating: number;
  venue: VenueChoice;
}

export interface FAQ {
  question: string;
  answer: string;
}
