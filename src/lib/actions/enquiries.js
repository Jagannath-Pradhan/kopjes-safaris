"use server";

import { saveEnquiry } from "@/lib/repositories/enquiries";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function submitEnquiry(_prevState, formData) {
  // Honeypot: real visitors never fill this in.
  if (formData.get("company")) return { status: "success", errors: {}, message: "Thank you." };

  const data = {
    type: String(formData.get("type") ?? "contact"),
    name: String(formData.get("name") ?? "").trim(),
    email: String(formData.get("email") ?? "").trim(),
    phone: String(formData.get("phone") ?? "").trim(),
    travellers: String(formData.get("travellers") ?? "").trim(),
    month: String(formData.get("month") ?? "").trim(),
    destination: String(formData.get("destination") ?? "").trim(),
    budget: String(formData.get("budget") ?? "").trim(),
    interests: formData.getAll("interests").map(String),
    message: String(formData.get("message") ?? "").trim(),
  };

  const errors = {};
  if (data.name.length < 2) errors.name = "Enter your name.";
  if (!emailPattern.test(data.email)) errors.email = "Enter a valid email address, such as name@example.com.";
  if (data.message.length < 10) errors.message = "Tell us a little about your trip (at least 10 characters).";

  if (Object.keys(errors).length) {
    return { status: "error", errors, message: "Fix the highlighted fields and send again." };
  }

  await saveEnquiry({ ...data, createdAt: new Date().toISOString() });
  return {
    status: "success",
    errors: {},
    message: "Thanks, we have your enquiry. A safari planner will reply within one working day.",
  };
}
