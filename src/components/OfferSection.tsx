import {useEffect, useState} from 'react';
import {BookOpen, Check, Clock, Lock, Mail, ShieldCheck} from 'lucide-react';
import {
  CHECKOUT_URL,
  INITIAL_COUNTDOWN_SECONDS,
  MEDIA_ASSETS,
  OFFER_BENEFITS,
} from '../data/salesData';
import {formatCountdown, getCheckoutTarget} from '../utils/salesHelpers';
import {ResilientImage} from './ResilientImage';

function WhatsAppIcon({className = 'h-4 w-4'}: {className?: string}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .14 5.34.14 11.91c0 2.1.55 4.15 1.59 5.96L0 24l6.31-1.65a11.88 11.88 0 0 0 5.75 1.47h.01c6.57 0 11.92-5.35 11.92-11.91a11.86 11.86 0 0 0-3.47-8.43Zm-8.46 18.33h-.01a9.88 9.88 0 0 1-5.04-1.38l-.36-.21-3.75.98 1-3.65-.24-.37a9.87 9.87 0 0 1-1.51-5.27c0-5.46 4.44-9.9 9.91-9.9a9.84 9.84 0 0 1 7 2.9 9.83 9.83 0 0 1 2.9 7c0 5.47-4.44 9.9-9.9 9.9Zm5.43-7.42c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z" />
    </svg>
  );
}

export function OfferSection() {
  const [countdownSeconds, setCountdownSeconds] = useState(
    INITIAL_COUNTDOWN_SECONDS
  );

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setCountdownSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(intervalId);
  }, []);

  const formattedCountdown = formatCountdown(countdownSeconds);
  const checkoutTarget = getCheckoutTarget(
    typeof window !== 'undefined' && window.self !== window.top
  );

  return (
    <section id="oferta" className="bg-[#070709] py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center sm:mb-10">
          <p className="text-xs font-semibold text-[#E5AF60] sm:text-sm">
            Livro da Capa Preta de São Cipriano · Condição Liberada
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold leading-tight text-[#F5F2EB] sm:text-4xl lg:text-[2.75rem] [text-wrap:balance]">
            Receba sua edição digital completa agora
          </h2>
        </div>

        <div className="mx-auto max-w-5xl overflow-hidden border border-[#E5AF60]/50 bg-[#14110B]">
          <div className="flex items-center justify-between gap-2 bg-[#E5AF60] px-4 py-3 text-[#0A0A0D] sm:px-6">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider">
              <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
              Condição expira em
            </span>
            <span
              data-testid="offer-countdown"
              aria-live="off"
              className="bg-[#0A0A0D] px-3 py-1 text-sm font-extrabold tracking-wider text-[#F9CB81] tabular-nums sm:text-base"
            >
              {formattedCountdown}
            </span>
          </div>

          <div className="grid items-stretch lg:grid-cols-12">
            <div className="flex items-center justify-center bg-[#060607] p-0 sm:p-2 lg:col-span-6 lg:border-r lg:border-white/10">
              <ResilientImage
                src={MEDIA_ASSETS.offerMockup}
                alt={MEDIA_ASSETS.offerMockupAlt}
                fallbackTitle="Livro da Capa Preta"
                className="block h-auto w-full object-contain"
              />
            </div>

            <div className="flex flex-col justify-between p-5 sm:p-8 lg:col-span-6">
              <div>
                <p className="text-xs font-semibold text-[#E5AF60]">
                  Acesso Liberado Agora · Edição Digital Completa
                </p>
                <h3 className="mt-1 font-display text-2xl font-semibold text-[#F5F2EB] sm:text-3xl">
                  Livro da Capa Preta de São Cipriano
                </h3>

                <ul className="mt-5 space-y-2.5 text-sm text-[#F5F2EB]/90">
                  {OFFER_BENEFITS.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#E5AF60]"
                        aria-hidden="true"
                      />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-white/10 pt-5">
                <p className="text-xs text-[#A19E99] line-through tabular-nums sm:text-sm">
                  De R$ 97,00
                </p>
                <div className="mt-1 flex items-baseline gap-2.5">
                  <span className="font-display text-4xl font-bold text-[#F5F2EB] lining-nums tabular-nums sm:text-5xl">
                    R$ 19,90
                  </span>
                  <span className="text-xs font-medium text-[#A19E99] sm:text-sm">
                    Pagamento único
                  </span>
                </div>

                <a
                  href={CHECKOUT_URL}
                  target={checkoutTarget}
                  rel="noopener noreferrer"
                  className="mt-5 flex min-h-[54px] w-full items-center justify-center gap-2 bg-[#E5AF60] px-5 py-4 text-center text-[13px] font-extrabold uppercase leading-tight tracking-wide text-[#0A0A0D] transition-colors duration-150 hover:bg-[#CE9C59] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F2EB] sm:text-sm"
                >
                  <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Quero Receber Agora por R$ 19,90</span>
                </a>

                <div className="mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-xs text-[#A19E99]">
                  <span className="inline-flex items-center gap-1.5">
                    <Lock className="h-3.5 w-3.5 text-[#E5AF60]" aria-hidden="true" />
                    Compra sigilosa
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#E5AF60]" aria-hidden="true" />
                    7 dias de garantia
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-[#E5AF60]/40 bg-[#1F180D] p-5 sm:p-6">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="max-w-xl">
                <p className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wide text-white sm:text-sm">
                  <Lock className="h-4 w-4 shrink-0 text-[#E5AF60]" aria-hidden="true" />
                  Envio 100% sigiloso e imediato
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#F5F2EB]">
                  O livro completo é enviado imediatamente pelo seu{' '}
                  <span className="inline-flex items-center gap-1 font-bold text-white">
                    <WhatsAppIcon className="h-4 w-4 shrink-0 text-[#22C55E]" />
                    WhatsApp
                  </span>{' '}
                  e pelo seu{' '}
                  <span className="inline-flex items-center gap-1 font-bold text-white">
                    <Mail
                      className="h-4 w-4 shrink-0 text-[#E5AF60]"
                      aria-hidden="true"
                    />
                    E-mail
                  </span>
                  , com total discrição na entrega e na fatura.
                </p>
              </div>

              <div className="grid shrink-0 grid-cols-2 gap-2.5 sm:w-[300px]">
                <div className="flex items-center gap-2.5 border border-white/15 bg-[#0A0A0D] px-3 py-2.5">
                  <WhatsAppIcon className="h-5 w-5 shrink-0 text-[#22C55E]" />
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-white">WhatsApp</p>
                    <p className="text-[11px] text-[#A19E99]">Envio na hora</p>
                  </div>
                </div>
                <div className="flex items-center gap-2.5 border border-white/15 bg-[#0A0A0D] px-3 py-2.5">
                  <Mail
                    className="h-5 w-5 shrink-0 text-[#E5AF60]"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-white">E-mail</p>
                    <p className="text-[11px] text-[#A19E99]">Acesso imediato</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
