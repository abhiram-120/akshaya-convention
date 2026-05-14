import type { backendInterface } from "../backend";
import { VenueChoice } from "../backend";

export const mockBackend: backendInterface = {
  getAllEnquiries: async () => [
    {
      id: BigInt(1),
      name: "Priya Sharma",
      createdAt: BigInt(Date.now()),
      venueChoice: VenueChoice.AkshayaConvention,
      email: "priya@example.com",
      message: "Looking to book for a wedding in December",
      phone: "+91 98765 43210",
      eventDate: "2026-12-15",
    },
  ],
  getEnquiryById: async (_id: bigint) => ({
    id: BigInt(1),
    name: "Priya Sharma",
    createdAt: BigInt(Date.now()),
    venueChoice: VenueChoice.AkshayaConvention,
    email: "priya@example.com",
    message: "Looking to book for a wedding in December",
    phone: "+91 98765 43210",
    eventDate: "2026-12-15",
  }),
  submitEnquiry: async (_input) => ({
    __kind__: "ok" as const,
    ok: BigInt(2),
  }),
};
