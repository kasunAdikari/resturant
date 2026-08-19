import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'About — Ember & Oak',
  description:
    'The story behind Ember & Oak — a wood-fired neighborhood kitchen built on fire, seasonality and generous hospitality.',
}

const values = [
  {
    title: 'Fire first',
    text: 'Every dish meets oak or applewood. Smoke and char aren’t seasonings here — they’re the foundation.',
  },
  {
    title: 'Seasonal & local',
    text: 'We build the menu around the week’s harvest, working with growers within a day’s drive.',
  },
  {
    title: 'Generous hospitality',
    text: 'A meal is a gathering. We measure success by how it feels to sit at our tables, not how quickly you leave.',
  },
]

const stats = [
  { value: '2014', label: 'Year we lit the oven' },
  { value: '60', label: 'Seats around the fire' },
  { value: '18', label: 'Local farm partners' },
]

export default function AboutPage() {
  return (
    <main>
      <section className="border-b border-border/60">
        <div className="mx-auto max-w-6xl px-5 pb-14 pt-32 md:pt-40">
          <p className="mb-4 text-xs uppercase tracking-[0.25em] text-primary">
            Our Story
          </p>
          <h1 className="max-w-4xl text-balance font-serif text-5xl leading-[0.95] tracking-tight md:text-7xl">
            Built on fire, patience and good company
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 md:py-20">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div className="relative aspect-[4/5] overflow-hidden rounded-lg">
            <Image
              src="/images/about-kitchen.png"
              alt="A chef working beside the wood-fired oven at Ember & Oak"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="space-y-5 text-pretty leading-relaxed text-muted-foreground">
            <p>
              Ember &amp; Oak started in a small corner kitchen with one
              wood-fired oven and a stubborn conviction: that food cooked over
              live fire simply tastes more alive. What began as weekend supper
              clubs for friends grew into the room you see today.
            </p>
            <p>
              Our chef, Marlowe Vance, trained across coastal kitchens before
              coming home to open a place that felt less like a restaurant and
              more like a long table at a friend’s house — one where the fire is
              always going and no one is rushed.
            </p>
            <p>
              A decade on, the oven still anchors everything. We shape the menu
              around what our farmers bring us each week, pour natural wines we
              genuinely love, and treat every guest like they’ve been invited,
              not seated.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-border/60 bg-card/40">
        <div className="mx-auto grid max-w-6xl gap-px overflow-hidden md:grid-cols-3">
          {stats.map((stat) => (
            <div key={stat.label} className="px-5 py-12 text-center md:py-16">
              <p className="font-serif text-5xl text-primary md:text-6xl">{stat.value}</p>
              <p className="mt-3 text-sm uppercase tracking-widest text-muted-foreground">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 md:py-24">
        <h2 className="max-w-xl text-balance font-serif text-3xl leading-tight tracking-tight md:text-4xl">
          What we care about
        </h2>
        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {values.map((value) => (
            <div key={value.title}>
              <span className="block h-px w-10 bg-primary" />
              <h3 className="mt-5 font-serif text-2xl">{value.title}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{value.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-24">
        <div className="rounded-xl border border-primary/30 bg-secondary px-6 py-16 text-center md:py-20">
          <h2 className="mx-auto max-w-2xl text-balance font-serif text-3xl leading-tight tracking-tight md:text-4xl">
            Come sit at our table
          </h2>
          <p className="mx-auto mt-4 max-w-md text-pretty text-muted-foreground">
            We’d love to cook for you. Reserve a table or explore what’s on the
            fire this season.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/menu#reserve"
              className="inline-flex items-center justify-center rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              Book a Table
            </Link>
            <Link
              href="/menu"
              className="inline-flex items-center justify-center rounded-full border border-border px-7 py-3.5 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              View the Menu
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
