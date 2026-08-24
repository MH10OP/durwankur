import { VENUE } from '@/lib/venue'

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-primary text-primary-foreground">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div>
          <p className="font-serif text-lg">{VENUE.name}</p>
          <p className="mt-1 text-sm text-primary-foreground/70">
            {VENUE.addressLine}
          </p>
        </div>
        <div className="text-sm text-primary-foreground/70">
          <a href={VENUE.phoneHref} className="hover:text-gold">
            {VENUE.phoneDisplay}
          </a>
          <p className="mt-1">
            © {new Date().getFullYear()} {VENUE.shortName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
