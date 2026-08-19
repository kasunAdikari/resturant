import Image from 'next/image'
import Link from 'next/link'

export function Hero() {
  return (
    <section className="relative min-h-[88vh] w-full overflow-hidden">
      <Image
        src="/images/hero-dining.png"
        alt="The warm, candlelit dining room at Ember & Oak"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/30" />

      <div className="relative mx-auto flex min-h-[88vh] max-w-6xl flex-col justify-end px-5 pb-14 pt-28 md:pb-20">
        <p className="mb-4 flex items-center gap-3 text-xs uppercase tracking-[0.25em] text-primary">
          <span className="h-px w-8 bg-primary" />
          Wood-Fired Kitchen · Est. 2014
        </p>
        <h1 className="max-w-4xl text-balance font-serif text-5xl leading-[0.95] tracking-tight sm:text-6xl md:text-8xl">
          Cooked over
          <span className="italic text-primary"> open fire.</span>
        </h1>
        <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
          Seasonal plates, natural wine and unhurried hospitality — served in a
          room built around the glow of the coals.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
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
  )
}
