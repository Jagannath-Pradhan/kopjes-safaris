import LegalPage from "@/components/sections/LegalPage";
import { legal } from "@/lib/data/legal";

export const metadata = {
  title: legal.privacy.title,
  description: "What personal information Kopje Safaris collects, why, and the rights you have over it.",
};

export default function PrivacyPolicyPage() {
  return <LegalPage doc={legal.privacy} />;
}