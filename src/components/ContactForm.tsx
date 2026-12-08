'use client';

import { useRef, useState, type FormEvent } from 'react';
import { useLanguage } from '../lang';

type FormStatus = 'idle' | 'sending' | 'success' | 'error';

export default function ContactForm() {
  const { t } = useLanguage();
  const [status, setStatus] = useState<FormStatus>('idle');
  const submitting = useRef(false);
  const isSending = status === 'sending';

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;
    const form = event.currentTarget;
    submitting.current = true;
    setStatus('sending');
    try {
      const { default: emailjs } = await import('@emailjs/browser');
      await emailjs.sendForm('service_h7hihel', 'template_y2xlwup', form, 'B6gmlc6A1UqcmfJTn');
      form.reset();
      setStatus('success');
    } catch {
      setStatus('error');
    } finally {
      submitting.current = false;
    }
  }

  return (
    <form className="contact-form space-y-5" onSubmit={handleSubmit} aria-label={t.contact.formLabel} aria-busy={isSending}>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="form-field">
          <label className="form-label" htmlFor="contact-name">{t.contact.name}</label>
          <input className="form-input" id="contact-name" name="name" type="text" autoComplete="name" dir="auto" placeholder={t.contact.namePlaceholder} required readOnly={isSending} />
        </div>
        <div className="form-field">
          <label className="form-label" htmlFor="contact-email">{t.contact.emailLabel}</label>
          <input className="form-input" id="contact-email" name="email" type="email" autoComplete="email" dir="ltr" placeholder={t.contact.emailPlaceholder} required readOnly={isSending} />
        </div>
      </div>
      <div className="form-field">
        <label className="form-label" htmlFor="contact-message">{t.contact.message}</label>
        <textarea className="form-input resize-y" id="contact-message" name="message" rows={5} dir="auto" placeholder={t.contact.messagePlaceholder} required readOnly={isSending} />
      </div>
      <button className="button button-primary w-full" type="submit" disabled={isSending}>
        {isSending ? t.contact.sending : t.contact.send}
      </button>
      <p className="form-feedback" data-status={status} role={status === 'error' ? 'alert' : 'status'} aria-atomic="true">
        {status === 'success' && t.contact.success}
        {status === 'error' && t.contact.error}
      </p>
    </form>
  );
}
