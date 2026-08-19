import type { Metadata } from 'next'
import { menu } from '@/lib/data'
import { ServicesGrid } from '@/components/services-grid'
import { ReservationForm } from '@/components/reservation-form'

export const metadata: Metadata = {
  title: 'Food & Services — Ember & Oak',
  description:
    'Explore the wood-fired menu at Ember & Oak, plus dine-in, private events, catering and delivery. Reserve your table online.',
}

export default function MenuPage() {
  return (
    <main>
      <section className="border-b border-border/60">
        <div className="mx-auto max-w-6xl px-5 pb-14 pt-32 md:pt-40">
          <p className="mb-4 text-xs uppercase tracking-[0.25em] text-primary">
            Food &amp; Services
          </p>
          <h1 className="max-w-3xl text-balance font-serif text-5xl leading-[0.95] tracking-tight md:text-7xl">
            Everything from the fire
          </h1>
          <p className="mt-6 max-w-xl text-pretty leading-relaxed text-muted-foreground">
            A seasonal menu that shifts with the harvest, and the many ways we
            bring it to your table — whether you’re dining in, hosting, or
            taking the fire home.
          </p>
        </div>
      </section>

      {/* Menu */}
      <section className="mx-auto max-w-6xl px-5 py-20 md:py-24">
        <div className="space-y-16">
          {menu.map((section) => (
            <div key={section.title}>
              <div className="mb-8 flex items-baseline gap-4 border-b border-border/60 pb-4">
                <h2 className="font-serif text-2xl md:text-3xl">{section.title}</h2>
                <p className="text-sm text-muted-foreground">{section.note}</p>
              </div>
              <ul className="grid gap-x-12 gap-y-6 md:grid-cols-2">
                {section.items.map((item) => (
                  <li key={item.name} className="flex items-baseline gap-4">
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline justify-between gap-3">
                        <h3 className="font-medium text-foreground">{item.name}</h3>
                        <span className="font-serif text-primary">${item.price}</span>
                      </div>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="border-t border-border/60 bg-card/40">
        <div className="mx-auto max-w-6xl px-5 py-20 md:py-24">
          <div className="mb-10 max-w-xl">
            <p className="mb-3 text-xs uppercase tracking-[0.25em] text-primary">
              Services
            </p>
            <h2 className="text-balance font-serif text-3xl leading-tight tracking-tight md:text-4xl">
              More than a table
            </h2>
            <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
              However you like to gather, we’ll bring the warmth of the kitchen
              to you.
            </p>
          </div>
          <ServicesGrid />
        </div>
      </section>

      {/* Reservation */}
      <section id="reserve" className="scroll-mt-24">
        <div className="mx-auto max-w-6xl px-5 py-20 md:py-24">
          <div className="grid gap-12 md:grid-cols-2">
            <div>
              <p className="mb-3 text-xs uppercase tracking-[0.25em] text-primary">
                Reservations
              </p>
              <h2 className="text-balance font-serif text-3xl leading-tight tracking-tight md:text-5xl">
                Book your table
              </h2>
              <p className="mt-5 max-w-md text-pretty leading-relaxed text-muted-foreground">
                Tell us when you’d like to join us and we’ll take care of the
                rest. For parties larger than ten, or private events, mention it
                in your note and our events team will reach out.
              </p>
              <dl className="mt-8 space-y-4 text-sm">
                <div className="flex justify-between border-b border-border/60 pb-3">
                  <dt className="text-muted-foreground">Hours</dt>
                  <dd className="text-foreground">Tue–Sun · 5pm–11pm</dd>
                </div>
                <div className="flex justify-between border-b border-border/60 pb-3">
                  <dt className="text-muted-foreground">Phone</dt>
                  <dd className="text-foreground">(555) 019-8842</dd>
                </div>
                <div className="flex justify-between border-b border-border/60 pb-3">
                  <dt className="text-muted-foreground">Address</dt>
                  <dd className="text-foreground">128 Kiln Street</dd>
                </div>
              </dl>
            </div>
            <ReservationForm />
          </div>
        </div>
      </section>
    </main>
  )
}
