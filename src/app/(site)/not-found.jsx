import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <Container className="py-40 text-center">
      <h1 className="text-5xl font-extrabold sm:text-7xl">This trail has gone cold.</h1>
      <p className="mx-auto mt-6 max-w-md text-lg text-muted">The page you wanted does not exist or has moved.</p>
      <div className="mt-8 flex justify-center gap-3">
        <Button href="/" variant="dark">Back to home</Button>
        <Button href="/destinations" variant="outline">Browse destinations</Button>
      </div>
    </Container>
  );
}
