import { apiPost } from "../requests/auth";

export interface ContactPayload {
  name: string;
  email: string;
  message: string;
}

export interface ContactResponse {
  success: boolean;
  message: string;
  data: Record<string, unknown>;
}

export const submitContactMessage = (payload: ContactPayload) =>
  apiPost<ContactResponse>("/api/contact", payload);