export function PageHeader({
  title,
  subtitle,
  eyebrow,
  action,
}: {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="pt-8 pb-6 px-4 md:px-8 border-b border-ink-200 bg-white">
      <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div className="min-w-0">
          {eyebrow && (
            <div className="text-[11px] uppercase tracking-widest text-amber-500 font-semibold mb-2">
              {eyebrow}
            </div>
          )}
          <h1 className="font-arabic text-display-md font-bold text-ink-900 tracking-super-tight">
            {title}
          </h1>
          {subtitle && (
            <p className="text-ink-500 mt-2 text-[15px] leading-relaxed max-w-2xl">
              {subtitle}
            </p>
          )}
        </div>
        {action && <div className="shrink-0 flex items-center gap-2">{action}</div>}
      </div>
    </div>
  );
}
