// Saves enquiries from the contact and tailor-made forms.
// Replace the body with a DB insert and/or an email provider (Resend, SES, SendGrid...).
export async function saveEnquiry(enquiry) {
  console.log("[enquiry]", JSON.stringify(enquiry, null, 2));
  return { id: crypto.randomUUID() };
}
