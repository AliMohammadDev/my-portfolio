'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import { personalData } from '../data';
import { useLanguage } from '../lang';

function WhatsAppIcon({ size = 22 }: { size?: number }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" width={size} height={size}>
          <path d="M20.52 3.48A11.91 11.91 0 0 0 12.06 0C5.52 0 .18 5.34.18 11.88c0 2.1.54 4.14 1.62 5.94L0 24l6.36-1.68a11.8 11.8 0 0 0 5.7 1.44h.06c6.54 0 11.88-5.34 11.88-11.88 0-3.18-1.26-6.18-3.48-8.4Zm-8.46 18.3h-.06a9.9 9.9 0 0 1-5.04-1.38l-.36-.18-3.78 1.02 1.02-3.66-.24-.36a9.8 9.8 0 0 1-1.5-5.22c0-5.46 4.44-9.9 9.9-9.9 2.64 0 5.1 1.02 6.96 2.88a9.8 9.8 0 0 1 2.88 6.96c0 5.46-4.44 9.9-9.9 9.9Zm5.46-7.38c-.3-.18-1.8-.9-2.1-1.02-.3-.12-.48-.18-.72.18-.18.3-.72 1.02-.9 1.2-.18.18-.3.24-.6.06-.3-.18-1.26-.48-2.4-1.56-.9-.78-1.5-1.74-1.68-2.04-.18-.3 0-.42.12-.6.12-.12.3-.3.42-.48.12-.18.18-.3.3-.48.12-.18.06-.36 0-.54-.06-.18-.72-1.74-.96-2.34-.24-.6-.54-.54-.72-.54h-.6c-.18 0-.48.06-.72.3-.24.24-.96.96-.96 2.34s.96 2.7 1.08 2.88c.12.18 1.92 2.94 4.68 4.14.66.3 1.2.48 1.62.6.66.18 1.26.18 1.74.12.54-.06 1.8-.72 2.04-1.44.24-.72.24-1.32.18-1.44-.06-.12-.24-.18-.54-.36Z" />
        </svg>
  );
}

export default function WhatsAppWidget() {
  const { locale, t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const widget = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const textarea = useRef<HTMLTextAreaElement>(null);
  const whatsappUrl = `https://wa.me/${personalData.phone.replace(/\D/g, '')}?text=${encodeURIComponent(message.trim())}`;

  function close() {
    setIsOpen(false);
    trigger.current?.focus();
  }

  useEffect(() => {
    if (!isOpen) return;
    textarea.current?.focus({ preventScroll: true });
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        trigger.current?.focus();
      }
    };
    const onOutsideClick = (event: PointerEvent) => {
      if (!widget.current?.contains(event.target as Node)) setIsOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onOutsideClick);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onOutsideClick);
    };
  }, [isOpen]);

  return (
    <div ref={widget} className="whatsapp-widget">
      <AnimatePresence>
        {isOpen && (
          <motion.section id="whatsapp-panel" role="dialog" aria-labelledby="whatsapp-heading" aria-describedby="whatsapp-description"
            className="whatsapp-panel" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }} transition={{ duration: 0.18 }}>
            <header className="whatsapp-header">
              <h2 id="whatsapp-heading"><WhatsAppIcon />{t.whatsapp.title}</h2>
              <button type="button" className="whatsapp-close" onClick={close} aria-label={t.whatsapp.close}>
                <X size={21} aria-hidden="true" />
              </button>
            </header>
            <div className="whatsapp-body">
              <p id="whatsapp-description">{t.whatsapp.description}</p>
              <label className="sr-only" htmlFor="whatsapp-message">{t.whatsapp.messageLabel}</label>
              <textarea ref={textarea} id="whatsapp-message" className="form-input whatsapp-message" rows={4}
                dir={locale === 'ar' ? 'rtl' : 'ltr'} placeholder={t.whatsapp.placeholder} value={message} onChange={(event) => setMessage(event.target.value)} />
              <a className="button button-primary whatsapp-send" href={whatsappUrl} target="_blank" rel="noopener noreferrer"
                aria-label={t.whatsapp.sendLabel}>
                <WhatsAppIcon size={20} />{t.whatsapp.send}
              </a>
            </div>
          </motion.section>
        )}
      </AnimatePresence>
      <button ref={trigger} type="button" className="whatsapp-button" onClick={() => setIsOpen((open) => !open)}
        aria-label={isOpen ? t.whatsapp.close : t.common.whatsapp} title={t.common.whatsappTitle}
        aria-expanded={isOpen} aria-controls="whatsapp-panel" aria-haspopup="dialog">
        <WhatsAppIcon size={27} />
      </button>
    </div>
  );
}
