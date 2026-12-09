import Container from "@/components/ui/Container";
import PageHero from "@/components/ui/PageHero";
import EnquiryForm from "@/components/forms/EnquiryForm";
import { site } from "@/config/site";
import { getDestinations } from "@/lib/repositories/destinations";
import { IMG } from "@/lib/data/images";

export const metadata = {
  title: "Contact us",
  description: "Talk to a safari planner in Nairobi by email, phone or the enquiry form.",
};

export default async function ContactPage({ searchParams }) {
  const { trip } = await searchParams;
  const destinations = await getDestinations();
  const c = site.contact;

  return (
    <>
      <PageHero title="Talk to a planner" intro="We reply to every message within one working day." image={IMG.savanna} />
      <Container className="grid gap-14 py-16 sm:py-24 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
        {/* <address className="not-italic"> */}
        <address className="not-italic self-start lg:sticky lg:top-24">
          <h2 className="text-3xl font-bold">Our Nairobi office</h2>
          <dl className="mt-8 space-y-6">
            <div><dt className="text-sm text-muted">Email</dt><dd className="mt-1 text-lg font-semibold"><a href={`mailto:${c.email}`} className="underline decoration-gold decoration-2 underline-offset-4">{c.email}</a></dd></div>
            <div><dt className="text-sm text-muted">Phone and WhatsApp</dt><dd className="mt-1 text-lg font-semibold"><a href={`tel:${c.phone.replace(/\s/g, "")}`}>{c.phone}</a></dd></div>
            <div><dt className="text-sm text-muted">Visit</dt><dd className="mt-1 text-lg font-semibold">{c.address}</dd></div>
            <div><dt className="text-sm text-muted">Hours</dt><dd className="mt-1 text-lg font-semibold">{c.hours}</dd></div>
          </dl>
        </address>
        <div>
          <h2 className="mb-8 text-3xl font-bold">Send an enquiry</h2>
          <EnquiryForm type="contact" destinations={destinations} defaultMessage={trip ? `I am interested in the "${trip}" itinerary. ` : ""} />
        </div>
      </Container>
    </>
  );
}
