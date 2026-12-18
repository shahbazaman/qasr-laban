'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { CheckCircle2, Star, X } from 'lucide-react';
import { PillButton } from '@/components/ui/PillButton';

export function FeedbackModal() {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [outlet, setOutlet] = useState('');
  const [rating, setRating] = useState(5);
  const [message, setMessage] = useState('');
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const close = () => {
    setOpen(false);
    window.setTimeout(() => triggerRef.current?.focus(), 20);
  };

  useEffect(() => {
    if (!open) return;
    document.body.classList.add('overflow-hidden');
    const t = window.setTimeout(() => closeRef.current?.focus(), 30);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(t);
      document.body.classList.remove('overflow-hidden');
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setErrorMsg('');

    try {
      const res = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, outlet, rating, message }),
      });
      const data = (await res.json()) as { ok?: boolean; message?: string };
      if (!res.ok || !data.ok) {
        setStatus('error');
        setErrorMsg(data.message || 'Please check your input and try again.');
        return;
      }
      setStatus('success');
    } catch {
      setStatus('error');
      setErrorMsg('Unable to submit feedback right now. Please try again.');
    }
  };

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => {
          setStatus('idle');
          setErrorMsg('');
          setOpen(true);
        }}
        className="inline-flex h-11 items-center justify-center rounded-full border border-brand px-6 text-[14px] font-semibold text-brand transition-colors hover:bg-brand hover:text-white"
      >
        Share Your Feedback
      </button>

      {open &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Share your feedback"
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#041e4d]/50 p-4 backdrop-blur-sm"
          >
          <div className="relative max-h-[90vh] w-full max-w-[520px] overflow-y-auto rounded-3xl border border-brand/25 bg-white p-6 text-brand shadow-2xl md:p-8">
            <button
              ref={closeRef}
              type="button"
              onClick={close}
              aria-label="Close feedback modal"
              className="absolute top-5 right-5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-brand/25 text-brand hover:bg-brand hover:text-white"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            {status === 'success' ? (
              <div className="py-8 text-center" role="status" aria-live="polite">
                <CheckCircle2 className="mx-auto h-12 w-12 text-success" aria-hidden="true" />
                <h2 className="font-display-cond mt-4 text-3xl text-brand">Thank You!</h2>
                <p className="mt-2 text-sm text-brand/85">
                  Your feedback has been recorded in this demo backend. We appreciate you writing in.
                </p>
                <button
                  type="button"
                  onClick={close}
                  className="mt-6 rounded-full bg-brand px-6 py-2.5 text-sm font-semibold text-white hover:bg-brand-deep"
                >
                  Done
                </button>
              </div>
            ) : (
              <>
                <h2 className="font-display-cond pr-10 text-3xl text-brand">Share Your Feedback</h2>
                <p className="mt-1 text-sm text-brand/75">
                  Tell us about your recent dessert visit or menu wish list.
                </p>

                <form onSubmit={onSubmit} className="mt-6 space-y-4">
                  {status === 'error' && errorMsg && (
                    <p
                      role="alert"
                      className="rounded-xl border border-danger/30 bg-danger-bg px-4 py-2.5 text-xs font-semibold text-danger-deep"
                    >
                      {errorMsg}
                    </p>
                  )}

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <label
                      htmlFor="feedback-name"
                      className="block text-xs font-bold tracking-[0.06em] uppercase"
                    >
                      Name *
                      <input
                        id="feedback-name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="mt-1.5 h-11 w-full rounded-xl border border-brand/30 px-3.5 text-sm font-normal normal-case focus:border-brand focus:outline-none"
                      />
                    </label>
                    <label
                      htmlFor="feedback-email"
                      className="block text-xs font-bold tracking-[0.06em] uppercase"
                    >
                      Email *
                      <input
                        id="feedback-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="mt-1.5 h-11 w-full rounded-xl border border-brand/30 px-3.5 text-sm font-normal normal-case focus:border-brand focus:outline-none"
                      />
                    </label>
                  </div>

                  <label
                    htmlFor="feedback-outlet"
                    className="block text-xs font-bold tracking-[0.06em] uppercase"
                  >
                    Outlet Visited (optional)
                    <input
                      id="feedback-outlet"
                      name="outlet"
                      type="text"
                      value={outlet}
                      onChange={(e) => setOutlet(e.target.value)}
                      placeholder="e.g. Indiranagar, Bengaluru"
                      className="mt-1.5 h-11 w-full rounded-xl border border-brand/30 px-3.5 text-sm font-normal normal-case focus:border-brand focus:outline-none"
                    />
                  </label>

                  <div>
                    <p className="text-xs font-bold tracking-[0.06em] uppercase">Rating</p>
                    <div className="mt-1.5 flex gap-1.5">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <button
                          key={n}
                          type="button"
                          onClick={() => setRating(n)}
                          aria-label={`Rate ${n} stars`}
                          className="rounded-lg p-1.5 hover:bg-brand-soft"
                        >
                          <Star
                            className={`h-5 w-5 ${
                              n <= rating ? 'fill-brand text-brand' : 'text-brand/25'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  <label
                    htmlFor="feedback-message"
                    className="block text-xs font-bold tracking-[0.06em] uppercase"
                  >
                    Message *
                    <textarea
                      id="feedback-message"
                      name="message"
                      rows={4}
                      required
                      minLength={10}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-brand/30 p-3.5 text-sm font-normal normal-case focus:border-brand focus:outline-none"
                    />
                  </label>

                  <PillButton type="submit" variant="blue" disabled={status === 'submitting'}>
                    {status === 'submitting' ? 'Sending…' : 'Send Feedback'}
                  </PillButton>
                </form>
              </>
            )}
          </div>
          </div>,
          document.body
        )}
    </>
  );
}
