import Parallax from "./Parallax";
import Container from "./Container";

export default function PageHero({ title, intro, image, alt = "", children }) {
  return (
    <Parallax
      src={image}
      alt={alt}
      priority
      overlay="bg-gradient-to-t from-night/90 via-night/55 to-night/40"
      className="text-stone"
    >
      <Container className="flex min-h-[52svh] flex-col justify-end pb-12 pt-32 sm:pb-16">
        <h1 className="max-w-4xl text-4xl font-extrabold leading-[1.05] sm:text-6xl lg:text-7xl">{title}</h1>
        {intro && <p className="mt-5 max-w-2xl text-lg text-stone/85 sm:text-xl">{intro}</p>}
        {children}
      </Container>
    </Parallax>
  );
}
