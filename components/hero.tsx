import Image from 'next/image'
import { Phone, CalendarCheck, Users, UtensilsCrossed, Sparkles, Car } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { VENUE } from '@/lib/venue'

const badges = [
  { icon: Users, label: '500+ Guest Capacity' },
  { icon: UtensilsCrossed, label: 'Full In-House Catering' },
  { icon: Sparkles, label: 'Complete Decor Services' },
  { icon: Car, label: 'On-Site Parking' },
]

export function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <Image
          src="/durwankur-bhavan.png"
          alt="Exterior of Durwankur Sanskrutik Bhavan multipurpose hall in Kolhapur"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/85 via-primary/70 to-[#3a0d13]/90" />
      </div>

      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-36">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/60 bg-black/20 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-gold">
            Kolhapur, Maharashtra
          </span>
          <h1 className="mt-5 text-balance font-serif text-4xl leading-tight text-primary-foreground sm:text-5xl lg:text-6xl">
            Create Unforgettable Memories at Durwankur Sanskrutik Bhavan
          </h1>
          <p className="mt-5 max-w-xl text-pretty text-lg leading-relaxed text-primary-foreground/85">
            Kolhapur&apos;s premier mid-size venue for weddings, receptions, and
            special events.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button
              render={<a href="#contact" />}
              nativeButton={false}
              size="lg"
              className="h-12 px-6 text-base bg-gold text-gold-foreground hover:bg-gold/90"
            >
              <CalendarCheck className="h-5 w-5" />
              Check Date Availability
            </Button>
            <Button
              render={<a href={VENUE.phoneHref} />}
              nativeButton={false}
              size="lg"
              variant="outline"
              className="h-12 px-6 text-base border-primary-foreground/40 bg-transparent text-primary-foreground hover:bg-primary-foreground/10"
            >
              <Phone className="h-5 w-5" />
              Call Venue ({VENUE.phoneDisplay})
            </Button>
          </div>

          <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {badges.map((badge) => (
              <li
                key={badge.label}
                className="flex flex-col items-start gap-2 rounded-lg border border-primary-foreground/15 bg-black/20 p-3 backdrop-blur-sm"
              >
                <badge.icon className="h-5 w-5 text-gold" />
                <span className="text-sm font-medium leading-snug text-primary-foreground">
                  {badge.label}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
