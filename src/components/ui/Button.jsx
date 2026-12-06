import Link from "next/link";

const variants = {
  primary: "bg-gold text-night hover:bg-[#e8b633]",
  dark: "bg-night text-stone hover:bg-acacia",
  outline: "border border-current hover:bg-white/10",
};

export default function Button({ href, variant = "primary", className = "", children, ...props }) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition-colors ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </Link>
  );
}
