import {
  Users,
  Sparkles,
  UtensilsCrossed,
  Car,
  Accessibility,
} from 'lucide-react'

const amenities = [
  {
    icon: Users,
    title: 'Hall Capacity',
    desc: 'Comfortably seats 500+ guests for grand weddings and gatherings.',
  },
  {
    icon: Sparkles,
    title: 'In-House Decoration',
    desc: 'Complete decor and material supply, tailored to your theme.',
  },
  {
    icon: UtensilsCrossed,
    title: 'Food & Catering',
    desc: 'Full in-house food and beverage catering with flexible menus.',
  },
  {
    icon: Car,
    title: 'Dedicated Parking',
    desc: 'Ample on-site parking space for your guests and vendors.',
  },
  {
    icon: Accessibility,
    title: 'Wheelchair Access',
    desc: 'Accessible entry and pathways so every guest is welcome.',
  },
]

export function Amenities() {
  return (
    <section id="about" className="scroll-mt-20 bg-background py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
            Amenities &amp; Specs
          </p>
          <h2 className="mt-3 text-balance font-serif text-3xl text-foreground sm:text-4xl">
            Everything your celebration needs, under one roof
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            From seating and stage to catering and parking, Durwankur Bhavan is
            equipped to host mid-size functions with ease and elegance.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {amenities.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-border bg-card p-6 transition-shadow hover:shadow-md"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <item.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-5 font-serif text-xl text-card-foreground">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
