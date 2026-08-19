import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { ServicesGrid } from '@/components/services-grid'

export function AboutTeaser() {
  return (
    <section className="border-t border-border/60 bg-card/40">
      <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
            <Image
              src="/images/about-kitchen.png"
              alt="A chef plating beside the wood-fired oven at Ember & Oak"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div>
            <p className="mb-3 text-xs uppercase tracking-[0.25em] text-primary">
              Our Story
            </p>
            <h2 className="text-balance font-serif text-3xl leading-tight tracking-tight md:text-4xl">
              A room built around the coals
            </h2>
            <p className="mt-5 text-pretty leading-relaxed text-muted-foreground">
              Ember &amp; Oak began with a single wood-fired oven and a simple
              belief: fire makes food taste like somewhere. Every plate passes
              over oak and applewood, and every guest leaves a little warmer
              than they arrived.
            </p>
            <Link
              href="/about"
              className="group mt-7 inline-flex items-center gap-1.5 text-sm text-foreground transition-colors hover:text-primary"
            >
              Read our story
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>

        <div className="mt-20">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-serif text-3xl tracking-tight md:text-4xl">
              How we serve you
            </h2>
            <Link
              href="/menu"
              className="text-sm text-muted-foreground transition-colors hover:text-primary"
            >
              Explore food &amp; services
            </Link>
          </div>
          <ServicesGrid />
        </div>
      </div>
    </section>
  )
}
