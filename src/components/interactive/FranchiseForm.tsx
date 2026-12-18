'use client';

import { useState } from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import { INDIAN_STATES, LOCATION_TYPES } from '@/data/pages';
import { franchiseSchema } from '@/lib/validation';
import { PillButton } from '@/components/ui/PillButton';

type Status = 'idle' | 'submitting' | 'success' | 'error';

export function FranchiseForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [message, setMessage] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredState, setPreferredState] = useState('');
  const [preferredCity, setPreferredCity] = useState('');
  const [hasFnbExperience, setHasFnbExperience] = useState<'yes' | 'no' | ''>('');
  const [handsOnManagement, setHandsOnManagement] = useState<'yes' | 'no' | ''>('');
  const [background, setBackground] = useState('');
  const [hasSpace, setHasSpace] = useState<'yes' | 'no' | ''>('');
  const [carpetArea, setCarpetArea] = useState('');
  const [locationTypes, setLocationTypes] = useState<string[]>([]);
  const [siteAddress, setSiteAddress] = useState('');
  const [declaration, setDeclaration] = useState(false);

  const clearFieldError = (key: string) => {
    setFieldErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const toggleLocationType = (type: string) => {
    clearFieldError('locationTypes');
    setLocationTypes((prev) =>
      prev.includes(type) ? prev.filter((item) => item !== type) : [...prev, type]
    );
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFieldErrors({});
    setMessage('');

    const payload = {
      fullName,
      email,
      phone,
      preferredState,
      preferredCity,
      hasFnbExperience,
      handsOnManagement,
      background,
      hasSpace,
      carpetArea,
      locationTypes,
      siteAddress,
      declaration,
    };

    const parsed = franchiseSchema.safeParse(payload);
    if (!parsed.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] || 'form');
        if (!nextErrors[key]) nextErrors[key] = issue.message;
      }
      setStatus('error');
      setFieldErrors(nextErrors);
      setMessage('Please correct the highlighted fields before submitting.');
      return;
    }

    setStatus('submitting');

    try {
      const res = await fetch('/api/franchise', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parsed.data),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        message?: string;
        referenceId?: string;
        errors?: Record<string, string>;
      };

      if (!res.ok || !data.ok) {
        setStatus('error');
        setFieldErrors(data.errors || {});
        setMessage(data.message || 'Please review the highlighted fields and try again.');
        return;
      }

      setStatus('success');
      setMessage(
        `Thank you! Your franchise enquiry has been logged (Ref: ${data.referenceId}). Our team will reach out within 2 business days.`
      );
    } catch {
      setStatus('error');
      setMessage('Network error submitting enquiry. Please try again in a moment.');
    }
  };

  if (status === 'success') {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-3xl border border-success/30 bg-success-bg p-10 text-center text-success-deep"
      >
        <CheckCircle2 className="mx-auto h-12 w-12 text-success" aria-hidden="true" />
        <h3 className="font-display-cond mt-4 text-4xl text-success-deep">Enquiry Received</h3>
        <p className="mx-auto mt-3 max-w-lg text-[16px] leading-relaxed">{message}</p>
        <button
          type="button"
          onClick={() => {
            setStatus('idle');
            setFullName('');
            setEmail('');
            setPhone('');
            setPreferredState('');
            setPreferredCity('');
            setHasFnbExperience('');
            setHandsOnManagement('');
            setBackground('');
            setHasSpace('');
            setCarpetArea('');
            setLocationTypes([]);
            setSiteAddress('');
            setDeclaration(false);
          }}
          className="mt-7 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white hover:bg-brand-deep"
        >
          Submit Another Enquiry
        </button>
      </div>
    );
  }

  const inputClass =
    'mt-2 h-12 w-full rounded-2xl border border-brand/30 bg-white px-4 text-[15px] text-brand placeholder:text-brand/45 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20';

  const errText = (key: string) =>
    fieldErrors[key] ? (
      <p className="mt-1.5 text-xs font-semibold text-danger">{fieldErrors[key]}</p>
    ) : null;

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-8">
      {status === 'error' && message && (
        <div
          role="alert"
          aria-live="assertive"
          className="flex items-start gap-3 rounded-2xl border border-danger/30 bg-danger-bg p-4 text-sm font-medium text-danger-deep"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-danger" aria-hidden="true" />
          <span>{message}</span>
        </div>
      )}

      {/* Section 01 */}
      <fieldset className="rounded-3xl border border-brand/25 bg-white p-6 md:p-8">
        <legend className="px-2 font-display-cond text-2xl tracking-[0.03em] text-brand md:text-3xl">
          01 · General Information
        </legend>
        <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-2">
          <label htmlFor="franchise-fullName" className="block text-sm font-semibold text-brand">
            Full Name *
            <input
              id="franchise-fullName"
              name="fullName"
              type="text"
              required
              autoComplete="name"
              value={fullName}
              onChange={(e) => {
                clearFieldError('fullName');
                setFullName(e.target.value);
              }}
              placeholder="Your full name"
              className={inputClass}
            />
            {errText('fullName')}
          </label>
          <label htmlFor="franchise-email" className="block text-sm font-semibold text-brand">
            Email Address *
            <input
              id="franchise-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => {
                clearFieldError('email');
                setEmail(e.target.value);
              }}
              placeholder="you@example.com"
              className={inputClass}
            />
            {errText('email')}
          </label>
          <label htmlFor="franchise-phone" className="block text-sm font-semibold text-brand">
            Phone / WhatsApp *
            <input
              id="franchise-phone"
              name="phone"
              type="tel"
              required
              autoComplete="tel"
              value={phone}
              onChange={(e) => {
                clearFieldError('phone');
                setPhone(e.target.value);
              }}
              placeholder="+91 90000 00000"
              className={inputClass}
            />
            {errText('phone')}
          </label>
          <label htmlFor="franchise-state" className="block text-sm font-semibold text-brand">
            Preferred State / Region *
            <select
              id="franchise-state"
              name="preferredState"
              required
              value={preferredState}
              onChange={(e) => {
                clearFieldError('preferredState');
                setPreferredState(e.target.value);
              }}
              className={inputClass}
            >
              <option value="">Select state or region</option>
              {INDIAN_STATES.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
            {errText('preferredState')}
          </label>
          <label
            htmlFor="franchise-city"
            className="block text-sm font-semibold text-brand md:col-span-2"
          >
            Preferred City *
            <input
              id="franchise-city"
              name="preferredCity"
              type="text"
              required
              value={preferredCity}
              onChange={(e) => {
                clearFieldError('preferredCity');
                setPreferredCity(e.target.value);
              }}
              placeholder="e.g. Bengaluru, Mumbai, Kochi"
              className={inputClass}
            />
            {errText('preferredCity')}
          </label>
        </div>
      </fieldset>

      {/* Section 02 */}
      <fieldset className="rounded-3xl border border-brand/25 bg-white p-6 md:p-8">
        <legend className="px-2 font-display-cond text-2xl tracking-[0.03em] text-brand md:text-3xl">
          02 · Business &amp; Work Experience
        </legend>
        <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div>
            <p className="text-sm font-semibold text-brand">Do you have prior F&amp;B experience? *</p>
            <div className="mt-2.5 flex gap-3">
              {(['yes', 'no'] as const).map((opt) => (
                <label
                  key={opt}
                  className={`flex flex-1 cursor-pointer items-center justify-center rounded-full border px-4 py-2.5 text-sm font-semibold uppercase transition-colors ${
                    hasFnbExperience === opt
                      ? 'border-brand bg-brand text-white'
                      : 'border-brand/30 text-brand hover:bg-brand-soft'
                  }`}
                >
                  <input
                    type="radio"
                    name="hasFnbExperience"
                    value={opt}
                    checked={hasFnbExperience === opt}
                    onChange={() => {
                      clearFieldError('hasFnbExperience');
                      setHasFnbExperience(opt);
                    }}
                    className="sr-only"
                  />
                  {opt}
                </label>
              ))}
            </div>
            {errText('hasFnbExperience')}
          </div>

          <div>
            <p className="text-sm font-semibold text-brand">Will you manage the outlet hands-on? *</p>
            <div className="mt-2.5 flex gap-3">
              {(['yes', 'no'] as const).map((opt) => (
                <label
                  key={opt}
                  className={`flex flex-1 cursor-pointer items-center justify-center rounded-full border px-4 py-2.5 text-sm font-semibold uppercase transition-colors ${
                    handsOnManagement === opt
                      ? 'border-brand bg-brand text-white'
                      : 'border-brand/30 text-brand hover:bg-brand-soft'
                  }`}
                >
                  <input
                    type="radio"
                    name="handsOnManagement"
                    value={opt}
                    checked={handsOnManagement === opt}
                    onChange={() => {
                      clearFieldError('handsOnManagement');
                      setHandsOnManagement(opt);
                    }}
                    className="sr-only"
                  />
                  {opt}
                </label>
              ))}
            </div>
            {errText('handsOnManagement')}
          </div>

          <label
            htmlFor="franchise-background"
            className="block text-sm font-semibold text-brand md:col-span-2"
          >
            Brief Business Background
            <textarea
              id="franchise-background"
              name="background"
              rows={3}
              value={background}
              onChange={(e) => setBackground(e.target.value)}
              placeholder="Share any relevant retail, hospitality, or business experience..."
              className="mt-2 w-full rounded-2xl border border-brand/30 bg-white p-4 text-[15px] text-brand placeholder:text-brand/45 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
            />
          </label>
        </div>
      </fieldset>

      {/* Section 03 */}
      <fieldset className="rounded-3xl border border-brand/25 bg-white p-6 md:p-8">
        <legend className="px-2 font-display-cond text-2xl tracking-[0.03em] text-brand md:text-3xl">
          03 · Location Information
        </legend>
        <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div>
            <p className="text-sm font-semibold text-brand">Do you already have a space acquired? *</p>
            <div className="mt-2.5 flex gap-3">
              {(['yes', 'no'] as const).map((opt) => (
                <label
                  key={opt}
                  className={`flex flex-1 cursor-pointer items-center justify-center rounded-full border px-4 py-2.5 text-sm font-semibold uppercase transition-colors ${
                    hasSpace === opt
                      ? 'border-brand bg-brand text-white'
                      : 'border-brand/30 text-brand hover:bg-brand-soft'
                  }`}
                >
                  <input
                    type="radio"
                    name="hasSpace"
                    value={opt}
                    checked={hasSpace === opt}
                    onChange={() => {
                      clearFieldError('hasSpace');
                      setHasSpace(opt);
                    }}
                    className="sr-only"
                  />
                  {opt}
                </label>
              ))}
            </div>
            {errText('hasSpace')}
          </div>

          <label htmlFor="franchise-carpetArea" className="block text-sm font-semibold text-brand">
            Approximate Carpet Area (sq. ft.)
            <input
              id="franchise-carpetArea"
              name="carpetArea"
              type="text"
              value={carpetArea}
              onChange={(e) => setCarpetArea(e.target.value)}
              placeholder="e.g. 450 – 800 sq.ft."
              className={inputClass}
            />
          </label>

          <div className="md:col-span-2">
            <p className="text-sm font-semibold text-brand">Preferred Location Types *</p>
            <div className="mt-2.5 flex flex-wrap gap-2.5">
              {LOCATION_TYPES.map((type) => {
                const checked = locationTypes.includes(type);
                return (
                  <label
                    key={type}
                    className={`cursor-pointer rounded-full border px-4 py-2 text-[13px] font-semibold transition-colors ${
                      checked
                        ? 'border-brand bg-brand text-white'
                        : 'border-brand/30 text-brand hover:bg-brand-soft'
                    }`}
                  >
                    <input
                      id={`franchise-loc-${type.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                      name="locationTypes"
                      type="checkbox"
                      value={type}
                      checked={checked}
                      onChange={() => toggleLocationType(type)}
                      className="sr-only"
                    />
                    {type}
                  </label>
                );
              })}
            </div>
            {errText('locationTypes')}
          </div>

          <label
            htmlFor="franchise-siteAddress"
            className="block text-sm font-semibold text-brand md:col-span-2"
          >
            Proposed Site Address (optional)
            <textarea
              id="franchise-siteAddress"
              name="siteAddress"
              rows={2}
              value={siteAddress}
              onChange={(e) => setSiteAddress(e.target.value)}
              placeholder="Landmark, street, or mall name if shortlisted"
              className="mt-2 w-full rounded-2xl border border-brand/30 bg-white p-4 text-[15px] text-brand placeholder:text-brand/45 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
            />
          </label>
        </div>
      </fieldset>

      {/* Section 04 */}
      <fieldset className="rounded-3xl border border-brand/25 bg-brand-soft/45 p-6 md:p-8">
        <legend className="px-2 font-display-cond text-2xl tracking-[0.03em] text-brand md:text-3xl">
          04 · Declaration
        </legend>
        <label
          htmlFor="franchise-declaration"
          className="mt-2 flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-brand/90"
        >
          <input
            id="franchise-declaration"
            name="declaration"
            type="checkbox"
            checked={declaration}
            onChange={(e) => {
              clearFieldError('declaration');
              setDeclaration(e.target.checked);
            }}
            className="mt-1 h-4 w-4 rounded border-brand text-brand focus:ring-brand"
          />
          <span>
            I confirm that the information provided above is accurate and understand that submitting
            this form does not guarantee franchise allotment. (Demo mock endpoint — no real email or
            payment is triggered.)
          </span>
        </label>
        {errText('declaration')}

        <div className="mt-7">
          <PillButton type="submit" variant="blue" disabled={status === 'submitting'}>
            {status === 'submitting' ? 'Submitting…' : 'Submit Franchise Enquiry'}
          </PillButton>
        </div>
      </fieldset>
    </form>
  );
}
