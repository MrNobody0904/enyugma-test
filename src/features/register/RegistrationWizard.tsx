import { useEffect, useState } from 'react';
import { useFieldArray, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowLeft, ArrowRight, CheckCircle2, CreditCard, Download, Plus, Trash2 } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { SAMPLE_EVENTS } from '../../content/events';
import { PASSES } from '../../content/passes';
import { submitRegistration, type RegistrationReceipt } from '../../lib/api';
import { generateQrSvgDataUrl } from '../../lib/qr';
import { TicketStub } from '../../components/motifs/TicketStub';
import { PosterButton } from '../../components/ui/PosterButton';

const registrationSchema = z.object({
  fullName: z.string().min(2, 'Enter your full name (min 2 characters).'),
  email: z.string().email('Enter a valid email address.'),
  phone: z
    .string()
    .regex(/^[0-9+\-\s]{10,15}$/, 'Enter a valid 10–15 digit phone number.'),
  college: z.string().min(2, 'Enter your college / institution name.'),
  city: z.string().min(2, 'Enter your city.'),
  passId: z.string().min(1, 'Select a festival pass.'),
  selectedEvents: z.array(z.string()).min(1, 'Select at least one sample event.'),
  teamName: z.string().optional(),
  teamMembers: z.array(
    z.object({
      name: z.string().min(2, 'Member name required'),
      email: z.string().email('Valid email required'),
    }),
  ),
  accommodationNeeded: z.boolean(),
});

type RegistrationFormValues = z.infer<typeof registrationSchema>;

const STEPS = ['1. Details', '2. Events & Pass', '3. Team Members', '4. Review & Pay'] as const;

export function RegistrationWizard() {
  const [searchParams] = useSearchParams();
  const initialPass = searchParams.get('pass') || PASSES[2].id;
  const initialEvent = searchParams.get('event');

  const [step, setStep] = useState(0);
  const [mockPaying, setMockPaying] = useState(false);
  const [receipt, setReceipt] = useState<RegistrationReceipt | null>(null);
  const [qrUrl, setQrUrl] = useState<string>('');

  const {
    register,
    control,
    handleSubmit,
    trigger,
    watch,
    setValue,
    formState: { errors },
  } = useForm<RegistrationFormValues>({
    resolver: zodResolver(registrationSchema),
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      college: '',
      city: '',
      passId: PASSES.some((p) => p.id === initialPass) ? initialPass : PASSES[2].id,
      selectedEvents: initialEvent
        ? [initialEvent]
        : [SAMPLE_EVENTS[0].slug],
      teamName: '',
      teamMembers: [],
      accommodationNeeded: false,
    },
    mode: 'onTouched',
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'teamMembers',
  });

  const values = watch();
  const selectedPass = PASSES.find((p) => p.id === values.passId) ?? PASSES[0];

  useEffect(() => {
    if (!receipt) return;
    let active = true;
    generateQrSvgDataUrl(receipt.qrPayload).then((url) => {
      if (active) setQrUrl(url);
    });
    return () => {
      active = false;
    };
  }, [receipt]);

  const nextStep = async () => {
    let valid = true;
    if (step === 0) {
      valid = await trigger(['fullName', 'email', 'phone', 'college', 'city']);
    } else if (step === 1) {
      valid = await trigger(['passId', 'selectedEvents']);
    } else if (step === 2) {
      valid = await trigger(['teamName', 'teamMembers']);
    }
    if (valid) setStep((s) => Math.min(STEPS.length - 1, s + 1));
  };

  const toggleEvent = (slug: string) => {
    const current = values.selectedEvents || [];
    const next = current.includes(slug)
      ? current.filter((x) => x !== slug)
      : [...current, slug];
    setValue('selectedEvents', next, { shouldValidate: true });
  };

  const onSubmit = async (data: RegistrationFormValues) => {
    setMockPaying(true);
    try {
      const res = await submitRegistration(data);
      setReceipt(res);
    } finally {
      setMockPaying(false);
    }
  };

  const downloadTicket = () => {
    if (!receipt || !qrUrl) return;
    const html = `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><title>ENYUGMA Ticket — ${receipt.ticketId}</title></head>
<body style="font-family:sans-serif;background:#D92F24;color:#25211F;padding:32px;">
  <div style="max-width:600px;margin:0 auto;background:#F1DFC0;border:4px solid #25211F;padding:24px;box-shadow:8px 8px 0 #8F1514;">
    <h1 style="margin:0;color:#8F1514;">ENYUGMA — SAMPLE FESTIVAL PASS</h1>
    <p style="font-weight:bold;">WHERE CULTURE MEETS CELEBRATION</p>
    <hr/>
    <p><strong>Ticket ID:</strong> ${receipt.ticketId}</p>
    <p><strong>Attendee:</strong> ${receipt.attendeeName}</p>
    <p><strong>College:</strong> ${receipt.college}</p>
    <p><strong>Pass:</strong> ${receipt.passName}</p>
    <p><strong>Events:</strong> ${receipt.selectedEvents.join(', ')}</p>
    <p><strong>Status:</strong> ${receipt.status} (Mocked API Demo)</p>
    <div style="margin-top:16px;"><img src="${qrUrl}" alt="Ticket QR Code" width="180" height="180"/></div>
  </div>
</body>
</html>`;
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${receipt.ticketId}.html`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  if (receipt) {
    return (
      <div className="mx-auto max-w-3xl">
        <TicketStub
          variant="cream"
          serial={receipt.ticketId}
          stubFooter={<span>STATUS: {receipt.status}</span>}
        >
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <span className="inline-flex items-center gap-1.5 bg-crimson px-3 py-1 text-xs font-bold tracking-widest text-cream uppercase">
                <CheckCircle2 className="h-4 w-4 text-mustard" aria-hidden="true" />
                Registration Recorded (Mock API)
              </span>
              <h2 className="mt-3 font-display text-3xl uppercase text-charcoal">
                {receipt.attendeeName}
              </h2>
              <p className="text-sm font-bold uppercase tracking-wider text-crimson">
                {receipt.passName} · {receipt.college}
              </p>

              <dl className="mt-4 space-y-1.5 text-sm">
                <div>
                  <dt className="inline font-bold uppercase text-xs tracking-wider text-crimson">
                    Ticket ID:{' '}
                  </dt>
                  <dd className="inline font-bold">{receipt.ticketId}</dd>
                </div>
                <div>
                  <dt className="inline font-bold uppercase text-xs tracking-wider text-crimson">
                    Events:{' '}
                  </dt>
                  <dd className="inline font-semibold">{receipt.selectedEvents.join(', ')}</dd>
                </div>
              </dl>
            </div>

            <div className="border-[3px] border-charcoal bg-cream p-3 text-center shrink-0">
              {qrUrl ? (
                <img
                  src={qrUrl}
                  alt={`QR code for ticket ${receipt.ticketId}`}
                  width={160}
                  height={160}
                  className="block"
                />
              ) : (
                <div className="h-40 w-40 flex items-center justify-center text-xs font-bold">
                  Generating QR...
                </div>
              )}
              <span className="mt-1 block text-[10px] font-bold tracking-widest uppercase">
                CLIENT QR PASS
              </span>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <PosterButton onClick={downloadTicket} variant="mustard" size="md">
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Ticket</span>
            </PosterButton>
            <PosterButton
              onClick={() => {
                setReceipt(null);
                setStep(0);
              }}
              variant="cream"
              size="md"
            >
              Register Another
            </PosterButton>
          </div>
        </TicketStub>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl">
      {/* Step indicator */}
      <ol className="mb-8 grid grid-cols-2 sm:grid-cols-4 gap-2.5" aria-label="Registration steps">
        {STEPS.map((label, idx) => {
          const active = idx === step;
          const done = idx < step;
          return (
            <li
              key={label}
              className={`border-[3px] border-charcoal px-3 py-2.5 text-xs font-bold uppercase tracking-wider ${
                active
                  ? 'bg-mustard text-charcoal shadow-[4px_4px_0_var(--charcoal)]'
                  : done
                    ? 'bg-crimson text-cream'
                    : 'bg-cream text-charcoal/80'
              }`}
            >
              {label}
            </li>
          );
        })}
      </ol>

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="border-[3px] border-charcoal paper-surface p-6 sm:p-8 shadow-poster-charcoal"
      >
        {/* Step 0: Attendee Details */}
        {step === 0 && (
          <div className="space-y-4">
            <h2 className="font-display text-2xl uppercase text-crimson">
              Attendee Details (Sample Portal)
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="text-xs font-bold uppercase tracking-wider">Full Name *</span>
                <input
                  {...register('fullName')}
                  className="mt-1 w-full border-2 border-charcoal bg-cream px-3 py-2.5 text-sm font-semibold"
                  placeholder="e.g. Aarav Sharma"
                />
                {errors.fullName && (
                  <p className="mt-1 text-xs font-bold text-crimson">{errors.fullName.message}</p>
                )}
              </label>

              <label className="block">
                <span className="text-xs font-bold uppercase tracking-wider">Email Address *</span>
                <input
                  type="email"
                  {...register('email')}
                  className="mt-1 w-full border-2 border-charcoal bg-cream px-3 py-2.5 text-sm font-semibold"
                  placeholder="you@college.edu"
                />
                {errors.email && (
                  <p className="mt-1 text-xs font-bold text-crimson">{errors.email.message}</p>
                )}
              </label>

              <label className="block">
                <span className="text-xs font-bold uppercase tracking-wider">Phone / WhatsApp *</span>
                <input
                  type="tel"
                  {...register('phone')}
                  className="mt-1 w-full border-2 border-charcoal bg-cream px-3 py-2.5 text-sm font-semibold"
                  placeholder="+91 98765 43210"
                />
                {errors.phone && (
                  <p className="mt-1 text-xs font-bold text-crimson">{errors.phone.message}</p>
                )}
              </label>

              <label className="block">
                <span className="text-xs font-bold uppercase tracking-wider">City *</span>
                <input
                  {...register('city')}
                  className="mt-1 w-full border-2 border-charcoal bg-cream px-3 py-2.5 text-sm font-semibold"
                  placeholder="Your city"
                />
                {errors.city && (
                  <p className="mt-1 text-xs font-bold text-crimson">{errors.city.message}</p>
                )}
              </label>

              <label className="block sm:col-span-2">
                <span className="text-xs font-bold uppercase tracking-wider">
                  College / Institution *
                </span>
                <input
                  {...register('college')}
                  className="mt-1 w-full border-2 border-charcoal bg-cream px-3 py-2.5 text-sm font-semibold"
                  placeholder="Institution name"
                />
                {errors.college && (
                  <p className="mt-1 text-xs font-bold text-crimson">{errors.college.message}</p>
                )}
              </label>
            </div>
          </div>
        )}

        {/* Step 1: Pass & Events */}
        {step === 1 && (
          <div className="space-y-6">
            <div>
              <h2 className="font-display text-2xl uppercase text-crimson mb-3">
                Choose Your Pass
              </h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {PASSES.map((p) => (
                  <label
                    key={p.id}
                    className={`cursor-pointer border-[3px] border-charcoal p-4 flex items-start gap-3 ${
                      values.passId === p.id ? 'bg-mustard' : 'bg-cream hover:bg-mustard/40'
                    }`}
                  >
                    <input
                      type="radio"
                      value={p.id}
                      {...register('passId')}
                      className="mt-1 h-4 w-4 accent-crimson"
                    />
                    <div>
                      <span className="block font-display text-lg uppercase">{p.name}</span>
                      <span className="block text-xs font-bold text-crimson">
                        {p.priceLabel} · {p.validity}
                      </span>
                    </div>
                  </label>
                ))}
              </div>
              {errors.passId && (
                <p className="mt-1 text-xs font-bold text-crimson">{errors.passId.message}</p>
              )}
            </div>

            <div>
              <h3 className="font-display text-xl uppercase text-crimson mb-2">
                Select Sample Events *
              </h3>
              <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {SAMPLE_EVENTS.map((evt) => {
                  const checked = values.selectedEvents.includes(evt.slug);
                  return (
                    <label
                      key={evt.id}
                      className={`cursor-pointer border-2 border-charcoal p-2.5 flex items-center gap-2 text-xs font-bold uppercase ${
                        checked ? 'bg-crimson text-cream' : 'bg-cream text-charcoal'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleEvent(evt.slug)}
                        className="h-4 w-4 accent-mustard"
                      />
                      <span>{evt.title}</span>
                    </label>
                  );
                })}
              </div>
              {errors.selectedEvents && (
                <p className="mt-2 text-xs font-bold text-crimson">
                  {errors.selectedEvents.message}
                </p>
              )}
            </div>
          </div>
        )}

        {/* Step 2: Team Members */}
        {step === 2 && (
          <div className="space-y-4">
            <h2 className="font-display text-2xl uppercase text-crimson">
              Team Details (Optional for Solo)
            </h2>

            <label className="block">
              <span className="text-xs font-bold uppercase tracking-wider">Team Name</span>
              <input
                {...register('teamName')}
                className="mt-1 w-full border-2 border-charcoal bg-cream px-3 py-2.5 text-sm font-semibold"
                placeholder="e.g. Retro Circuits (optional)"
              />
            </label>

            <div className="space-y-3">
              {fields.map((field, index) => (
                <div
                  key={field.id}
                  className="grid gap-3 sm:grid-cols-12 items-end border-2 border-charcoal bg-cream p-3"
                >
                  <label className="sm:col-span-5">
                    <span className="text-[11px] font-bold uppercase">Member {index + 1} Name</span>
                    <input
                      {...register(`teamMembers.${index}.name`)}
                      className="mt-1 w-full border-2 border-charcoal bg-cream px-2.5 py-2 text-sm"
                    />
                  </label>
                  <label className="sm:col-span-5">
                    <span className="text-[11px] font-bold uppercase">Member Email</span>
                    <input
                      type="email"
                      {...register(`teamMembers.${index}.email`)}
                      className="mt-1 w-full border-2 border-charcoal bg-cream px-2.5 py-2 text-sm"
                    />
                  </label>
                  <div className="sm:col-span-2">
                    <button
                      type="button"
                      onClick={() => remove(index)}
                      aria-label={`Remove team member ${index + 1}`}
                      className="w-full border-2 border-charcoal bg-crimson text-cream py-2 px-3 text-xs font-bold uppercase inline-flex items-center justify-center gap-1 min-h-[40px]"
                    >
                      <Trash2 className="h-4 w-4" /> Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => append({ name: '', email: '' })}
              className="inline-flex items-center gap-2 border-2 border-charcoal bg-mustard px-4 py-2 text-xs font-bold uppercase tracking-wider text-charcoal min-h-[44px]"
            >
              <Plus className="h-4 w-4" /> Add Team Member
            </button>

            <label className="mt-4 flex items-center gap-3 border-2 border-charcoal bg-cream p-3 cursor-pointer">
              <input
                type="checkbox"
                {...register('accommodationNeeded')}
                className="h-4 w-4 accent-crimson"
              />
              <span className="text-sm font-bold">
                Request outstation campus hostel / stay information (TBA)
              </span>
            </label>
          </div>
        )}

        {/* Step 3: Summary & Mock Payment */}
        {step === 3 && (
          <div className="space-y-5">
            <h2 className="font-display text-2xl uppercase text-crimson">
              Summary & Mock Payment Screen
            </h2>

            <div className="border-2 border-charcoal bg-cream p-4 space-y-2 text-sm">
              <p>
                <strong>Attendee:</strong> {values.fullName} ({values.email})
              </p>
              <p>
                <strong>College:</strong> {values.college}, {values.city}
              </p>
              <p>
                <strong>Selected Pass:</strong> {selectedPass.name} ({selectedPass.priceLabel})
              </p>
              <p>
                <strong>Events:</strong> {values.selectedEvents.join(', ')}
              </p>
              {values.teamName && (
                <p>
                  <strong>Team:</strong> {values.teamName} ({values.teamMembers.length} extra
                  members)
                </p>
              )}
            </div>

            <div className="border-[3px] border-charcoal bg-crimson text-cream p-5">
              <div className="flex items-center gap-2 text-mustard text-xs font-bold uppercase tracking-widest">
                <CreditCard className="h-4 w-4" aria-hidden="true" />
                MOCK PAYMENT GATEWAY (FRONTEND DEMO)
              </div>
              <p className="mt-2 text-sm text-cream/95">
                No real charge is processed. Clicking Confirm Mock Payment simulates an API call via{' '}
                <code>src/lib/api.ts</code> and issues a downloadable QR ticket.
              </p>
            </div>
          </div>
        )}

        {/* Navigation buttons */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t-2 border-dashed border-charcoal/40 pt-5">
          {step > 0 ? (
            <PosterButton onClick={() => setStep((s) => s - 1)} variant="cream" size="md">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back</span>
            </PosterButton>
          ) : (
            <span />
          )}

          {step < STEPS.length - 1 ? (
            <PosterButton key="next-btn" type="button" onClick={nextStep} variant="mustard" size="md">
              <span>Next Step</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </PosterButton>
          ) : (
            <PosterButton key="submit-btn" type="submit" variant="mustard" size="lg" disabled={mockPaying}>
              {mockPaying ? 'Confirming Mock Payment...' : 'Confirm Mock Payment & Get QR Ticket'}
            </PosterButton>
          )}
        </div>
      </form>
    </div>
  );
}
