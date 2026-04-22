export function EmptyState({
  title,
  description,
  action,
  icon,
}: {
  title: string;
  description?: string;
  action?: React.ReactNode;
  icon?: React.ReactNode;
}) {
  return (
    <div className="text-center py-14 px-6 bg-white border border-dashed border-ink-300 rounded-md">
      {icon && (
        <div className="mx-auto mb-3 h-10 w-10 text-amber-500 flex items-center justify-center">
          {icon}
        </div>
      )}
      <h3 className="font-arabic text-[16px] font-bold text-ink-900">{title}</h3>
      {description && (
        <p className="text-[13px] text-ink-500 mt-2 max-w-md mx-auto leading-relaxed">
          {description}
        </p>
      )}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
