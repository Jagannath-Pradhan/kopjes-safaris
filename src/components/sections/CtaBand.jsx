import Parallax from "@/components/ui/Parallax";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { IMG } from "@/lib/data/images";

export default function CtaBand({
  title = "Tell us what you want to see. We will build the trip around it.",
  text = "Share your dates, your group and what matters most. A planner replies within one working day with a route and a price.",
  image = IMG.giraffe,
}) {
  return (
    <Parallax src={image} overlay="bg-night/65" className="text-stone" sizes="100vw">
      <Container className="py-24 sm:py-32">
        <h2 className="max-w-3xl text-3xl font-bold sm:text-5xl">{title}</h2>
        <p className="mt-5 max-w-xl text-lg text-stone/85">{text}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="/tailor-made">Start a tailor-made trip</Button>
          <Button href="/contact" variant="outline">
            Contact us
          </Button>
        </div>
      </Container>
    </Parallax>
  );
}
