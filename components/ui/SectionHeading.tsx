export function SectionHeading({
  eyebrow,
  title,
  desc,
  action,
  center = false,
}: {
  eyebrow?: string;
  title: string;
  desc?: string;
  action?: React.ReactNode;
  center?: boolean;
}) {
  return (
    <div
      className={`mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between ${
        center ? "sm:flex-col sm:items-center sm:text-center" : ""
      }`}
    >
      <div className={center ? "flex flex-col items-center" : ""}>
        {eyebrow && (
          <p className="mb-3 text-[13px] font-semibold uppercase tracking-[0.08em] text-ink-400">
            {eyebrow}
          </p>
        )}
        <h2 className="text-h2 text-ink text-balance">{title}</h2>
        {desc && (
          <p className={`mt-3 text-[17px] leading-relaxed text-ink-600 ${center ? "max-w-xl" : "max-w-2xl"}`}>
            {desc}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
