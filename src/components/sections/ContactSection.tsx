import { useState, type FormEvent } from 'react';
import { Mail, Phone, Send } from 'lucide-react';
import { CONTACT_DATA } from '../../content/reach';
import { SECTION_TITLES } from '../../content/site';
import { subscribeNewsletter } from '../../lib/api';
import { PosterButton } from '../ui/PosterButton';
import { SectionHeading } from '../ui/SectionHeading';

export function ContactSummarySection() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'done'>('idle');

  const handleSubscribe = async (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus('loading');
    await subscribeNewsletter(email.trim());
    setStatus('done');
    setEmail('');
  };

  return (
    <section
      id="contact-summary"
      aria-labelledby="contact-summary-heading"
      data-reveal="section"
      className="paper-surface relative py-14 sm:py-20 px-4 sm:px-6"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <SectionHeading
            id="contact-summary-heading"
            eyebrow={SECTION_TITLES.contact.eyebrow}
            title={SECTION_TITLES.contact.title}
            subtitleHi={SECTION_TITLES.contact.subtitleHi}
            tone="on-cream"
          />
          <div className="mb-8">
            <PosterButton to="/contact" variant="mustard" size="md">
              Open Contact Form
            </PosterButton>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7 grid gap-4 sm:grid-cols-2">
            <div className="border-[3px] border-charcoal bg-cream p-5 shadow-poster-sm">
              <p className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.18em] text-crimson uppercase mb-3">
                <Mail className="h-4 w-4" aria-hidden="true" /> Official Desks (TBA)
              </p>
              <ul className="space-y-2.5 text-sm">
                {CONTACT_DATA.emails.map((em) => (
                  <li key={em.label}>
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-crimson">
                      {em.label}
                    </span>
                    <span className="font-semibold text-charcoal break-all">{em.value}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-[3px] border-charcoal bg-cream p-5 shadow-poster-sm">
              <p className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.18em] text-crimson uppercase mb-3">
                <Phone className="h-4 w-4" aria-hidden="true" /> Helplines & Socials (TBA)
              </p>
              <ul className="space-y-2 text-sm mb-4">
                {CONTACT_DATA.phones.map((ph) => (
                  <li key={ph.label}>
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-crimson">
                      {ph.label}
                    </span>
                    <span className="font-semibold text-charcoal">{ph.value}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-2">
                {CONTACT_DATA.socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.url}
                    className="border-2 border-charcoal bg-mustard px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-charcoal hover:bg-gold"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Newsletter Poster Box */}
          <form
            onSubmit={handleSubscribe}
            className="lg:col-span-5 border-[3px] border-charcoal bg-crimson text-cream p-6 shadow-poster-charcoal flex flex-col justify-between"
          >
            <div>
              <span className="inline-block bg-mustard px-2.5 py-0.5 text-[11px] font-bold tracking-[0.18em] text-charcoal uppercase">
                POSTER DISPATCH · NEWSLETTER
              </span>
              <h3 className="mt-3 font-display text-2xl uppercase text-mustard">
                GET LINEUP & PASS ALERTS
              </h3>
              <p className="mt-2 text-sm text-cream/95">
                Receive official date announcements, pro-show reveals, and early-bird release
                bulletins (mocked newsletter endpoint).
              </p>
            </div>

            <div className="mt-5 flex flex-col sm:flex-row gap-2.5">
              <label className="flex-1">
                <span className="sr-only">Email address for newsletter</span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@college.edu"
                  className="w-full border-[3px] border-charcoal bg-cream px-3.5 py-2.5 text-sm font-semibold text-charcoal placeholder:text-charcoal/60 min-h-[48px]"
                />
              </label>
              <PosterButton type="submit" variant="mustard" size="md" disabled={status === 'loading'}>
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>{status === 'loading' ? 'Sending...' : 'Subscribe'}</span>
              </PosterButton>
            </div>

            {status === 'done' && (
              <p className="mt-3 text-xs font-bold uppercase tracking-wider text-mustard" role="status">
                Subscribed (sample mock confirmation). Stay tuned!
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
