import Link from 'next/link'
import { MapPin, Phone, Clock } from 'lucide-react'

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 bg-card">
      <div className="mx-auto max-w-6xl px-5 py-14">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-1">
            <Link href="/" className="font-serif text-2xl">
              Ember <span className="text-primary">&amp;</span> Oak
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
              A wood-fired neighborhood kitchen. Seasonal plates, natural wine,
              and unhurried hospitality.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/" className="text-foreground/90 transition-colors hover:text-primary">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/menu" className="text-foreground/90 transition-colors hover:text-primary">
                  Food &amp; Services
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-foreground/90 transition-colors hover:text-primary">
                  About
                </Link>
              </li>
              <li>
                <Link href="/menu#reserve" className="text-foreground/90 transition-colors hover:text-primary">
                  Reservations
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
              Visit
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-foreground/90">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>128 Kiln Street, Riverside District</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>(555) 019-8842</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>Tue–Sun · 5pm–11pm</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
              Stay in touch
            </h3>
            <p className="mt-4 text-sm text-muted-foreground">
              Menu drops and seasonal events, a few times a month.
            </p>
            <form className="mt-4 flex gap-2" action="#">
              <input
                type="email"
                required
                placeholder="you@email.com"
                aria-label="Email address"
                className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
              />
              <button
                type="submit"
                className="shrink-0 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-border/60 pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} Ember &amp; Oak. All rights reserved.</p>
          <p>Crafted with fire, patience, and good company.</p>
        </div>
      </div>
    </footer>
  )
}
