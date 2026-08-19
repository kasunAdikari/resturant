import { services } from '@/lib/data'

export function ServicesGrid() {
  return (
    <div className="grid gap-px overflow-hidden rounded-lg border border-border/60 bg-border/60 sm:grid-cols-2">
      {services.map((service) => (
        <div key={service.title} className="bg-card p-8 transition-colors hover:bg-secondary">
          <span className="block h-px w-10 bg-primary" />
          <h3 className="mt-5 font-serif text-2xl">{service.title}</h3>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            {service.description}
          </p>
          <p className="mt-5 text-xs uppercase tracking-widest text-foreground/70">
            {service.detail}
          </p>
        </div>
      ))}
    </div>
  )
}
