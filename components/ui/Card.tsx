import Link from "next/link";

export function Card({
  children,
  className = "",
  style,
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      style={style}
      className={`rounded-3xl bg-ink-50 p-7 transition ${className}`}
    >
      {children}
    </div>
  );
}

export function CardLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`group block rounded-3xl bg-ink-50 p-7 transition hover:bg-ink-100 ${className}`}
    >
      {children}
    </Link>
  );
}
