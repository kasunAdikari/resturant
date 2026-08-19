import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { featuredDishes } from '@/lib/data'

export function Featured() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20 md:py-28">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="mb-3 text-xs uppercase tracking-[0.25em] text-primary">
            Signatures
          </p>
          <h2 className="max-w-xl text-balance font-serif text-3xl leading-tight tracking-tight md:text-5xl">
            Plates the fire is known for
          </h2>
        </div>
        <Link
          href="/menu"
          className="group inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-primary"
        >
          Full menu
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {featuredDishes.map((dish) => (
          <article
            key={dish.name}
            className="group overflow-hidden rounded-lg border border-border/60 bg-card transition-colors hover:border-primary/50"
          >
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src={dish.image || '/placeholder.svg'}
                alt={dish.name}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-6">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-serif text-xl">{dish.name}</h3>
                <span className="font-serif text-lg text-primary">${dish.price}</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {dish.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
