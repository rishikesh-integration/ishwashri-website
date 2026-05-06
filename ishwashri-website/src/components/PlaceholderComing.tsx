interface PlaceholderComingProps {
  title: string;
  subtitle?: string;
}

export default function PlaceholderComing({ title, subtitle }: PlaceholderComingProps) {
  return (
    <section className="bg-brand-surface min-h-[60vh] flex items-center justify-center">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-brand-navy">{title}</h2>
        {subtitle && (
          <p className="text-brand-muted text-lg mt-4">{subtitle}</p>
        )}
      </div>
    </section>
  );
}
