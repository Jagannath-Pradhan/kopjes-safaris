import SafeImage from "@/components/ui/SafeImage";

export default function ActivityCard({ activity, className = "", sizes = "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 80vw" }) {
  return (
    <article className={`relative min-h-96 overflow-hidden rounded-2xl bg-night text-stone ${className}`}>
      <SafeImage src={activity.image} alt="" fill sizes={sizes} className="object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-night/95 via-night/45 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-6">
        <h3 className="text-2xl font-bold">{activity.name}</h3>
        <p className="mt-2 text-stone/85">{activity.tagline}</p>
        <p className="mt-3 text-sm text-stone/70">
          {activity.duration}. Effort: {activity.intensity.toLowerCase()}.
        </p>
      </div>
    </article>
  );
}
