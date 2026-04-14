import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Contact {
    id: bigint;
    subject: string;
    name: string;
    email: string;
    message: string;
    timestamp: bigint;
}
export interface Application {
    id: bigint;
    name: string;
    role: string;
    coverLetter: string;
    email: string;
    timestamp: bigint;
    phone: string;
}
export interface backendInterface {
    getApplications(): Promise<Array<Application>>;
    getContacts(): Promise<Array<Contact>>;
    submitApplication(name: string, email: string, phone: string, role: string, coverLetter: string): Promise<boolean>;
    submitContact(name: string, email: string, subject: string, message: string): Promise<boolean>;
}
