import Link from "next/link";

export default function SectionHeading({ title, intro, href, linkLabel, className = "" }) {
  return (
    <div className={`flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between ${className}`}>
      <div className="max-w-2xl">
        <h2 className="text-3xl font-bold sm:text-4xl lg:text-5xl">{title}</h2>
        {intro && <p className="mt-4 text-lg text-muted">{intro}</p>}
      </div>
      {href && (
        <Link href={href} className="shrink-0 font-semibold underline decoration-gold decoration-2 underline-offset-4 hover:text-acacia">
          {linkLabel}
        </Link>
      )}
    </div>
  );
}
