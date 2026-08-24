import { Star } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { VENUE } from '@/lib/venue'

const reviews = [
  {
    name: 'Amit Patil',
    text: 'We hosted our daughter’s wedding here. The hall is spacious, the catering was excellent, and the staff handled everything smoothly. Highly recommended in Kolhapur.',
  },
  {
    name: 'Sneha Kulkarni',
    text: 'Beautiful decoration and a very cooperative management team. Parking was convenient for all our guests. Great value for a mid-size function.',
  },
  {
    name: 'Rahul Deshmukh',
    text: 'Booked it for a cultural program. Clean, well-maintained, and the in-house arrangements saved us a lot of coordination. Will book again.',
  },
]

export function Testimonials() {
  return (
    <section id="reviews" className="scroll-mt-20 bg-secondary/60 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
              Reviews
            </p>
            <h2 className="mt-3 text-balance font-serif text-3xl text-foreground sm:text-4xl">
              Loved by families across Kolhapur
            </h2>
          </div>
          <Button
            render={
              <a
                href={VENUE.mapsReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
              />
            }
            nativeButton={false}
            variant="outline"
            className="border-border bg-card text-foreground hover:border-gold"
          >
            View on Google Maps
          </Button>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {reviews.map((review) => (
            <figure
              key={review.name}
              className="flex flex-col rounded-xl border border-border bg-card p-6"
            >
              <div className="flex gap-1" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-gold text-gold"
                    aria-hidden="true"
                  />
                ))}
              </div>
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-card-foreground">
                “{review.text}”
              </blockquote>
              <figcaption className="mt-5 text-sm font-semibold text-foreground">
                {review.name}
                <span className="block text-xs font-normal text-muted-foreground">
                  Verified Google Review
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
