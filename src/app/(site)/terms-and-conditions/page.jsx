import LegalPage from "@/components/sections/LegalPage";
import { legal } from "@/lib/data/legal";

export const metadata = {
  title: legal.terms.title,
  description: "Booking, payment, cancellation and safety terms for Kopje Safaris trips.",
};

export default function TermsPage() {
  return <LegalPage doc={legal.terms} />;
}