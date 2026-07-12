import type { ReactNode } from "react";

export function Section({
  eyebrow,
  title,
  children,
  className = "",
  center = false,
}: {
  eyebrow?: string;
  title?: string;
  children: ReactNode;
  className?: string;
  center?: boolean;
}) {
  return (
    <section className={`mx-auto max-w-7xl px-6 md:px-10 py-24 md:py-32 ${className}`}>
      {(eyebrow || title) && (
        <div className={`mb-14 md:mb-20 ${center ? "text-center max-w-3xl mx-auto" : "max-w-3xl"}`}>
          {eyebrow && <p className="eyebrow mb-6">{eyebrow}</p>}
          {title && <h2 className="text-4xl md:text-5xl leading-[1.05]">{title}</h2>}
        </div>
      )}
      {children}
    </section>
  );
}

export function GoldRule() {
  return <span className="rule-gold" aria-hidden />;
}
