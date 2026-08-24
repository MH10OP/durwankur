import Image from 'next/image'
import { HeartHandshake, Landmark, PartyPopper, Utensils } from 'lucide-react'

const services = [
  {
    icon: HeartHandshake,
    title: 'Weddings & Receptions',
    desc: 'Grand mandap setups, spacious seating, and full-service hospitality for your big day.',
    image: '/gallery/wedding-stage.png',
    alt: 'Wedding stage with floral backdrop and ornate throne chairs',
  },
  {
    icon: PartyPopper,
    title: 'Engagement & Birthday Parties',
    desc: 'Flexible decor and catering to make every milestone feel special.',
    image: '/gallery/birthday-princess.png',
    alt: 'Princess-theme first birthday setup with balloon arches',
  },
  {
    icon: Landmark,
    title: 'Religious & Cultural Events',
    desc: 'A serene, well-appointed space for pujas, naming ceremonies, and community celebrations.',
    image: '/gallery/floral-swing.png',
    alt: 'Crescent-moon floral swing decor for a naming ceremony',
  },
  {
    icon: Utensils,
    title: 'Dining & Catering',
    desc: 'Elegant table settings and buffet arrangements to serve every guest with care.',
    image: '/gallery/dining-purple.png',
    alt: 'Round-table dining with white chair covers and purple sashes',
  },
]

export function Services() {
  return (
    <section
      id="services"
      className="scroll-mt-20 bg-secondary/60 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
            Services Offered
          </p>
          <h2 className="mt-3 text-balance font-serif text-3xl text-foreground sm:text-4xl">
            One versatile venue for every occasion
          </h2>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {services.map((service) => (
            <article
              key={service.title}
              className="group overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:border-gold"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src={service.image || '/placeholder.svg'}
                  alt={service.alt}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, 50vw"
                />
                <span className="absolute left-4 top-4 flex h-11 w-11 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-md">
                  <service.icon className="h-6 w-6" />
                </span>
              </div>
              <div className="p-6">
                <h3 className="font-serif text-xl text-card-foreground">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {service.desc}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
