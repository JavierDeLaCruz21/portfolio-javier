import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { profile } from '../data/profile.js';
import Reveal from './Reveal.jsx';
import SectionTitle from './SectionTitle.jsx';

// Convierte el teléfono local dominicano (10 dígitos) en un enlace tel: con código de país.
function buildPhoneHref(phone) {
  const digits = phone.replace(/\D/g, '');

  if (digits.length === 10) return `tel:+1${digits}`;
  if (digits.length === 11 && digits.startsWith('1')) return `tel:+${digits}`;
  return `tel:+${digits}`;
}

// Copia texto al portapapeles con respaldo para navegadores sin Clipboard API.
async function copyToClipboard(text) {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch (error) {
    // Continúa con el método de respaldo.
  }

  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();

  try {
    return document.execCommand('copy');
  } catch (error) {
    return false;
  } finally {
    document.body.removeChild(textarea);
  }
}

const ACTION_CLASS =
  'inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 transition duration-200 hover:-translate-y-0.5 hover:border-accent/60 hover:text-sky-700 dark:border-night-line dark:bg-night-soft/60 dark:text-ink dark:hover:border-accent/60 dark:hover:text-accent';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const copiedTimer = useRef(null);

  useEffect(() => () => clearTimeout(copiedTimer.current), []);

  const handleCopyEmail = async () => {
    const success = await copyToClipboard(profile.email);
    if (!success) return;

    setCopied(true);
    clearTimeout(copiedTimer.current);
    copiedTimer.current = setTimeout(() => setCopied(false), 2200);
  };

  const contactCards = [
    {
      // La tarjeta ya no es un enlace: se escribe o se copia el correo con los botones.
      label: 'Email',
      value: profile.email,
      Icon: Mail,
      breakAll: true,
      actions: [
        {
          label: 'Conversemos',
          href: `mailto:${profile.email}`,
          Icon: Mail,
        },
        {
          id: 'copy-email',
          label: 'Copiar',
          title: 'Copiar correo electrónico',
          copiedLabel: '¡Copiado!',
          copy: true,
          Icon: Copy,
          copiedIcon: Check,
        },
      ],
    },
    {
      // Teléfono y WhatsApp comparten el mismo número: una sola tarjeta con dos acciones.
      label: 'Teléfono y WhatsApp',
      value: profile.phone,
      Icon: Phone,
      actions: [
        {
          label: 'Llamar',
          href: buildPhoneHref(profile.phone),
          Icon: Phone,
        },
        ...(profile.socials.whatsapp
          ? [
              {
                label: 'WhatsApp',
                href: profile.socials.whatsapp,
                Icon: MessageCircle,
                external: true,
              },
            ]
          : []),
      ],
    },
    {
      label: 'Ubicación',
      value: profile.location,
      Icon: MapPin,
    },
  ];

  return (
    <section
      id="contacto"
      className="section scroll-mt-20 border-t border-slate-200/70 bg-slate-50/70 dark:border-night-line/60 dark:bg-night-soft/30"
    >
      <div className="container-x">
        <Reveal>
          <SectionTitle eyebrow="06" title="Contacto" />
        </Reveal>

        <Reveal delay={80}>
          <p className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-slate-600 dark:text-ink-muted sm:text-lg">
            ¿Tienes un proyecto en mente, una oportunidad laboral o necesitas apoyo con soporte
            técnico? Me encantará conversar contigo. Escríbeme por el medio que prefieras.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {contactCards.map((card, index) => {
            const { Icon, actions } = card;
            const isLink = Boolean(card.href);
            const Wrapper = isLink ? 'a' : 'div';

            // Los enlaces externos se abren en otra pestaña y usan rel="noreferrer".
            const linkProps = isLink
              ? {
                  href: card.href,
                  ...(card.external ? { target: '_blank', rel: 'noreferrer' } : {}),
                }
              : {};

            return (
              <Reveal key={card.label} delay={index * 80} className="h-full">
                <Wrapper
                  {...linkProps}
                  className={`group relative flex h-full flex-col rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition duration-300 dark:border-night-line/70 dark:bg-night-card/50 sm:p-6 ${
                    isLink
                      ? 'hover:-translate-y-1 hover:border-accent/50 hover:shadow-xl hover:shadow-accent/10 dark:hover:border-accent/40'
                      : ''
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-sky-700 dark:text-accent">
                      <Icon size={21} strokeWidth={1.9} aria-hidden="true" />
                    </span>

                    {isLink && (
                      <ArrowUpRight
                        size={17}
                        strokeWidth={2}
                        aria-hidden="true"
                        className="text-slate-400 transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-sky-700 dark:text-ink-muted/60 dark:group-hover:text-accent"
                      />
                    )}
                  </div>

                  <p className="mt-5 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-slate-500 dark:text-ink-muted">
                    {card.label}
                  </p>
                  <p
                    className={`mt-1.5 text-sm font-medium leading-relaxed text-slate-900 dark:text-ink ${
                      card.breakAll ? 'break-all' : 'break-words'
                    }`}
                  >
                    {card.value}
                  </p>

                  {actions?.length > 0 && (
                    <div className="mt-auto flex flex-wrap gap-2 pt-5">
                      {actions.map((action) => {
                        if (action.copy) {
                          const CopyIcon = copied ? action.copiedIcon : action.Icon;

                          return (
                            <button
                              key={action.id}
                              type="button"
                              onClick={handleCopyEmail}
                              title={action.title}
                              aria-label={action.title}
                              className={`${ACTION_CLASS} ${
                                copied
                                  ? 'border-accent/60 text-sky-700 dark:border-accent/60 dark:text-accent'
                                  : ''
                              }`}
                            >
                              <CopyIcon size={15} strokeWidth={2} aria-hidden="true" />
                              {copied ? action.copiedLabel : action.label}
                            </button>
                          );
                        }

                        const ActionIcon = action.Icon;

                        return (
                          <a
                            key={action.label}
                            href={action.href}
                            {...(action.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                            className={ACTION_CLASS}
                          >
                            <ActionIcon size={15} strokeWidth={2} aria-hidden="true" />
                            {action.label}
                          </a>
                        );
                      })}
                    </div>
                  )}

                  {/* Aviso para lectores de pantalla al copiar el correo */}
                  <span role="status" aria-live="polite" className="sr-only">
                    {copied ? 'Correo copiado al portapapeles' : ''}
                  </span>
                </Wrapper>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
