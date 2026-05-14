import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type SubmitResult = {
    __kind__: "ok";
    ok: bigint;
} | {
    __kind__: "err";
    err: string;
};
export interface EnquiryInput {
    name: string;
    venueChoice: VenueChoice;
    email: string;
    message: string;
    phone: string;
    eventDate: string;
}
export interface Enquiry {
    id: bigint;
    name: string;
    createdAt: bigint;
    venueChoice: VenueChoice;
    email: string;
    message: string;
    phone: string;
    eventDate: string;
}
export enum VenueChoice {
    AkshayaConvention = "AkshayaConvention",
    AkshayaGrand = "AkshayaGrand"
}
export interface backendInterface {
    getAllEnquiries(): Promise<Array<Enquiry>>;
    getEnquiryById(id: bigint): Promise<Enquiry | null>;
    submitEnquiry(input: EnquiryInput): Promise<SubmitResult>;
}
