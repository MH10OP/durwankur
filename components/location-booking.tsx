import { MapPin, Phone } from 'lucide-react'
import { BookingForm } from '@/components/booking-form'
import { WhatsappIcon } from '@/components/whatsapp-float'
import { VENUE, whatsappLink } from '@/lib/venue'

export function LocationBooking() {
  return (
    <section id="contact" className="scroll-mt-20 bg-background py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
            Location &amp; Booking
          </p>
          <h2 className="mt-3 text-balance font-serif text-3xl text-foreground sm:text-4xl">
            Visit us or reserve your date today
          </h2>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <div className="flex flex-col gap-6">
            <div className="overflow-hidden rounded-2xl border border-border">
              <iframe
                title="Map showing Durwankur Sanskrutik Bhavan location in Kolhapur"
                src={VENUE.mapsEmbedUrl}
                className="h-72 w-full sm:h-80"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="rounded-2xl border border-border bg-card p-6">
              <h3 className="font-serif text-xl text-card-foreground">
                Contact Information
              </h3>
              <ul className="mt-4 space-y-4 text-sm">
                <li className="flex gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <span className="leading-relaxed text-muted-foreground">
                    {VENUE.addressLine}
                  </span>
                </li>
                <li className="flex gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <a
                    href={VENUE.phoneHref}
                    className="font-medium text-foreground hover:text-primary"
                  >
                    {VENUE.phoneDisplay}
                  </a>
                </li>
              </ul>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-md bg-[#25D366] px-4 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              >
                <WhatsappIcon className="h-5 w-5" />
                Chat on WhatsApp
              </a>
            </div>
          </div>

          <BookingForm />
        </div>
      </div>
    </section>
  )
}
