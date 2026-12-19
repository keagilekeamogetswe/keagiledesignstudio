import Link from "next/link";

export function Weave({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className={className} fill="none" stroke="currentColor" strokeWidth="4.2">
      <path d="M2 2H98V98H2Z" />
      <path d="M2 78 78 2M2 59 21 40M2 40 12 30M2 21 30 49M2 2 40 40M21 2 50 30M40 2 59 21M59 2 69 12M2 98 98 2M21 98 98 21M31 88 41 98M41 78 60 98M50 69 79 98M60 59 98 97M69 50 98 79M79 40 98 60M89 30 98 40" />
    </svg>
  );
}

export default function Brand() {
  return (
    <Link href="/" aria-label="Keagile Design Studio home" className="brand">
      <Weave />
      <span>Keagile<small>Design Studio</small></span>
    </Link>
  );
}
