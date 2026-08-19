import Link from 'next/link'
import { Hero } from '@/components/home/hero'
import { Featured } from '@/components/home/featured'
import { AboutTeaser } from '@/components/home/about-teaser'

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Featured />
      <AboutTeaser />

      <section className="mx-auto max-w-6xl px-5 pb-24">
        <div className="relative overflow-hidden rounded-xl border border-primary/30 bg-secondary px-6 py-16 text-center md:py-20">
          <p className="text-xs uppercase tracking-[0.25em] text-primary">
            Join us tonight
          </p>
          <h2 className="mx-auto mt-4 max-w-2xl text-balance font-serif text-3xl leading-tight tracking-tight md:text-5xl">
            The fire is lit. Your table is waiting.
          </h2>
          <p className="mx-auto mt-4 max-w-md text-pretty text-muted-foreground">
            Reservations open thirty days ahead. Walk-ins are always welcome at
            the bar.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/menu#reserve"
              className="inline-flex items-center justify-center rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              Reserve a Table
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center justify-center rounded-full border border-border px-7 py-3.5 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              About Ember &amp; Oak
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
