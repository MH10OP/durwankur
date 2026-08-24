'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { whatsappLink } from '@/lib/venue'
import { WhatsappIcon } from '@/components/whatsapp-float'

const eventTypes = [
  'Wedding / Reception',
  'Engagement',
  'Birthday Party',
  'Religious / Cultural Event',
  'Corporate Gathering',
  'Other',
]

const fieldClass =
  'w-full rounded-md border border-border bg-background px-3 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-gold focus:ring-2 focus:ring-gold/30'

export function BookingForm() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    date: '',
    type: eventTypes[0],
    guests: '',
    message: '',
  })

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const msg =
      `Hi, I want to inquire about booking Durwankur Bhavan for an event.\n\n` +
      `Name: ${form.name || '-'}\n` +
      `Phone: ${form.phone || '-'}\n` +
      `Event Date: ${form.date || '-'}\n` +
      `Event Type: ${form.type}\n` +
      `Estimated Guests: ${form.guests || '-'}\n` +
      `Message: ${form.message || '-'}`
    window.open(whatsappLink(msg), '_blank', 'noopener,noreferrer')
  }

  function update(key: keyof typeof form) {
    return (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >,
    ) => setForm((f) => ({ ...f, [key]: e.target.value }))
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-border bg-card p-6 sm:p-8"
    >
      <h3 className="font-serif text-2xl text-card-foreground">
        Booking Inquiry
      </h3>
      <p className="mt-1 text-sm text-muted-foreground">
        Fill in the details and we&apos;ll confirm availability over WhatsApp.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="name" className="text-sm font-medium text-foreground">
            Name
          </label>
          <input
            id="name"
            required
            value={form.name}
            onChange={update('name')}
            className={fieldClass}
            placeholder="Your full name"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="phone" className="text-sm font-medium text-foreground">
            Phone Number
          </label>
          <input
            id="phone"
            type="tel"
            required
            value={form.phone}
            onChange={update('phone')}
            className={fieldClass}
            placeholder="+91 ..."
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="date" className="text-sm font-medium text-foreground">
            Event Date
          </label>
          <input
            id="date"
            type="date"
            value={form.date}
            onChange={update('date')}
            className={fieldClass}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="type" className="text-sm font-medium text-foreground">
            Event Type
          </label>
          <select
            id="type"
            value={form.type}
            onChange={update('type')}
            className={fieldClass}
          >
            {eventTypes.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-1.5 sm:col-span-2">
          <label htmlFor="guests" className="text-sm font-medium text-foreground">
            Estimated Guest Count
          </label>
          <input
            id="guests"
            type="number"
            min="1"
            value={form.guests}
            onChange={update('guests')}
            className={fieldClass}
            placeholder="e.g. 300"
          />
        </div>
        <div className="flex flex-col gap-1.5 sm:col-span-2">
          <label
            htmlFor="message"
            className="text-sm font-medium text-foreground"
          >
            Message
          </label>
          <textarea
            id="message"
            rows={4}
            value={form.message}
            onChange={update('message')}
            className={fieldClass}
            placeholder="Tell us more about your event..."
          />
        </div>
      </div>

      <Button
        type="submit"
        size="lg"
        className="mt-6 w-full bg-[#25D366] text-white hover:bg-[#25D366]/90"
      >
        <WhatsappIcon className="h-5 w-5" />
        Send Inquiry via WhatsApp
      </Button>
    </form>
  )
}
