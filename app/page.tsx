import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { Amenities } from '@/components/amenities'
import { Services } from '@/components/services'
import { Gallery } from '@/components/gallery'
import { Testimonials } from '@/components/testimonials'
import { LocationBooking } from '@/components/location-booking'
import { SiteFooter } from '@/components/site-footer'
import { WhatsappFloat } from '@/components/whatsapp-float'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Amenities />
        <Services />
        <Gallery />
        <Testimonials />
        <LocationBooking />
      </main>
      <SiteFooter />
      <WhatsappFloat />
    </>
  )
}
