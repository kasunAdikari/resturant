'use client'

import { useState } from 'react'
import { Check } from 'lucide-react'

export function ReservationForm() {
  const [submitted, setSubmitted] = useState(false)

  const fieldClass =
    'w-full rounded-md border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none'

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center rounded-lg border border-primary/40 bg-secondary p-10 text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
          <Check className="h-6 w-6" />
        </span>
        <h3 className="mt-5 font-serif text-2xl">Request received</h3>
        <p className="mt-2 max-w-sm text-sm text-muted-foreground">
          Thank you. Our team will confirm your table by email shortly. We can’t
          wait to host you at the fire.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-6 text-sm text-primary underline-offset-4 hover:underline"
        >
          Make another request
        </button>
      </div>
    )
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        setSubmitted(true)
      }}
      className="grid gap-4 rounded-lg border border-border/60 bg-card p-6 md:p-8"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm text-foreground/80">
            Name
          </label>
          <input id="name" name="name" required placeholder="Jamie Rivera" className={fieldClass} />
        </div>
        <div>
          <label htmlFor="phone" className="mb-1.5 block text-sm text-foreground/80">
            Phone
          </label>
          <input id="phone" name="phone" type="tel" required placeholder="(555) 000-0000" className={fieldClass} />
        </div>
      </div>

      <div>
        <label htmlFor="email" className="mb-1.5 block text-sm text-foreground/80">
          Email
        </label>
        <input id="email" name="email" type="email" required placeholder="you@email.com" className={fieldClass} />
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label htmlFor="date" className="mb-1.5 block text-sm text-foreground/80">
            Date
          </label>
          <input id="date" name="date" type="date" required className={fieldClass} />
        </div>
        <div>
          <label htmlFor="time" className="mb-1.5 block text-sm text-foreground/80">
            Time
          </label>
          <input id="time" name="time" type="time" required className={fieldClass} />
        </div>
        <div>
          <label htmlFor="guests" className="mb-1.5 block text-sm text-foreground/80">
            Guests
          </label>
          <select id="guests" name="guests" className={fieldClass} defaultValue="2">
            {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
              <option key={n} value={n}>
                {n} {n === 1 ? 'guest' : 'guests'}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="notes" className="mb-1.5 block text-sm text-foreground/80">
          Special requests <span className="text-muted-foreground">(optional)</span>
        </label>
        <textarea id="notes" name="notes" rows={3} placeholder="Dietary needs, celebrations, seating preferences…" className={fieldClass} />
      </div>

      <button
        type="submit"
        className="mt-2 inline-flex items-center justify-center rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
      >
        Request Reservation
      </button>
    </form>
  )
}
