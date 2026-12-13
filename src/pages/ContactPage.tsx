import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useSearchParams } from 'react-router-dom';
import { CheckCircle2, Send } from 'lucide-react';
import { submitContactMessage } from '../lib/api';
import { SECTION_TITLES } from '../content/site';
import { PosterButton } from '../components/ui/PosterButton';
import { SectionHeading } from '../components/ui/SectionHeading';
import { ReachSection } from '../components/sections/ReachSection';
import { ContactSummarySection } from '../components/sections/ContactSection';

const contactSchema = z.object({
  name: z.string().min(2, 'Enter your name.'),
  email: z.string().email('Enter a valid email address.'),
  topic: z.enum(['general', 'sponsor', 'ambassador', 'volunteer', 'hospitality']),
  organization: z.string().optional(),
  message: z.string().min(10, 'Please write at least 10 characters.'),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export default function ContactPage() {
  const [params] = useSearchParams();
  const initialTopic = params.get('topic');
  const validTopic =
    initialTopic === 'sponsor' ||
    initialTopic === 'ambassador' ||
    initialTopic === 'volunteer' ||
    initialTopic === 'hospitality'
      ? initialTopic
      : 'general';

  const [refId, setRefId] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      topic: validTopic,
      organization: '',
      message: '',
    },
  });

  const onSubmit = async (data: ContactFormValues) => {
    const res = await submitContactMessage(data);
    setRefId(res.referenceId);
    reset({ ...data, message: '' });
  };

  return (
    <div>
      <section className="bg-red text-cream border-b-[3px] border-charcoal py-14 px-4 sm:px-6">
        <div className="mx-auto max-w-4xl">
          <SectionHeading
            eyebrow={SECTION_TITLES.contact.eyebrow}
            title="SEND A DISPATCH"
            subtitleHi={SECTION_TITLES.contact.subtitleHi}
            tone="on-red"
          />

          <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="border-[3px] border-charcoal paper-surface text-charcoal p-6 sm:p-8 shadow-poster-charcoal space-y-4"
          >
            {refId && (
              <div
                role="status"
                className="border-2 border-charcoal bg-mustard p-4 flex items-center gap-3 text-sm font-bold"
              >
                <CheckCircle2 className="h-5 w-5 text-crimson shrink-0" />
                <span>
                  Message logged via mocked API! Reference ID: <strong>{refId}</strong>
                </span>
              </div>
            )}

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="text-xs font-bold uppercase tracking-wider">Your Name *</span>
                <input
                  {...register('name')}
                  className="mt-1 w-full border-2 border-charcoal bg-cream px-3 py-2.5 text-sm font-semibold"
                />
                {errors.name && (
                  <p className="mt-1 text-xs font-bold text-crimson">{errors.name.message}</p>
                )}
              </label>

              <label className="block">
                <span className="text-xs font-bold uppercase tracking-wider">Email *</span>
                <input
                  type="email"
                  {...register('email')}
                  className="mt-1 w-full border-2 border-charcoal bg-cream px-3 py-2.5 text-sm font-semibold"
                />
                {errors.email && (
                  <p className="mt-1 text-xs font-bold text-crimson">{errors.email.message}</p>
                )}
              </label>

              <label className="block">
                <span className="text-xs font-bold uppercase tracking-wider">Topic</span>
                <select
                  {...register('topic')}
                  className="mt-1 w-full border-2 border-charcoal bg-cream px-3 py-2.5 text-sm font-bold"
                >
                  <option value="general">General Query</option>
                  <option value="sponsor">Sponsorship Inquiry</option>
                  <option value="ambassador">Campus Ambassador</option>
                  <option value="volunteer">Volunteer Crew</option>
                  <option value="hospitality">Outstation Stay & Reach</option>
                </select>
              </label>

              <label className="block">
                <span className="text-xs font-bold uppercase tracking-wider">
                  College / Brand (Optional)
                </span>
                <input
                  {...register('organization')}
                  className="mt-1 w-full border-2 border-charcoal bg-cream px-3 py-2.5 text-sm font-semibold"
                />
              </label>
            </div>

            <label className="block">
              <span className="text-xs font-bold uppercase tracking-wider">Message *</span>
              <textarea
                rows={4}
                {...register('message')}
                className="mt-1 w-full border-2 border-charcoal bg-cream px-3 py-2.5 text-sm font-semibold"
                placeholder="Write your query, sponsorship proposal, or contingent details..."
              />
              {errors.message && (
                <p className="mt-1 text-xs font-bold text-crimson">{errors.message.message}</p>
              )}
            </label>

            <PosterButton type="submit" variant="mustard" size="lg" disabled={isSubmitting}>
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
            </PosterButton>
          </form>
        </div>
      </section>

      <ContactSummarySection />
      <ReachSection />
    </div>
  );
}
