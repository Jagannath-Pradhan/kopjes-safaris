"use client";

import Container from "@/components/ui/Container";

export default function Error({ reset }) {
  return (
    <Container className="py-40 text-center">
      <h1 className="text-4xl font-extrabold sm:text-6xl">Something went wrong.</h1>
      <p className="mx-auto mt-6 max-w-md text-lg text-muted">We could not load this page. Try again in a moment.</p>
      <button onClick={reset} className="mt-8 rounded-full bg-night px-8 py-3 font-semibold text-stone hover:bg-acacia">
        Try again
      </button>
    </Container>
  );
}
