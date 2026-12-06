import { MONTHS } from "@/lib/utils";

export default function MonthStrip({ best = [] }) {
  return (
    <ol className="grid grid-cols-6 gap-1.5 sm:grid-cols-12" aria-label="Best months to visit">
      {MONTHS.map((m, i) => {
        const on = best.includes(i + 1);
        return (
          <li
            key={m}
            className={`rounded-lg py-2 text-center text-sm font-medium ${on ? "bg-gold text-night" : "bg-sage text-muted"}`}
          >
            {m}
            <span className="sr-only">{on ? ", good time to visit" : ", quieter or wetter"}</span>
          </li>
        );
      })}
    </ol>
  );
}
