import {useRef, useState} from 'react';
import {BookOpen, Play} from 'lucide-react';
import {BOOK_SPECS, CHECKOUT_URL, MEDIA_ASSETS} from '../data/salesData';
import {getCheckoutTarget} from '../utils/salesHelpers';

export function HeroSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasStarted, setHasStarted] = useState(false);

  const checkoutTarget = getCheckoutTarget(
    typeof window !== 'undefined' && window.self !== window.top
  );

  const handleStartVideo = () => {
    setHasStarted(true);
    const video = videoRef.current;
    if (video) {
      video.play().catch(() => {
        // Fallback: native controls are revealed so the user can start playback manually.
      });
    }
  };

  return (
    <section
      id="topo"
      className="border-b border-white/10 bg-[#070709] py-7 sm:py-10 lg:py-12"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="mx-auto max-w-3xl font-display text-[clamp(2rem,4.2vw,3.4rem)] font-bold leading-[1.08] text-[#F5F2EB] [text-wrap:balance]">
            O Livro de São Cipriano completo na sua mão.
          </h1>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#A19E99] sm:text-base">
            Um relato rápido sobre o respeito e a força do Livro da Capa Preta
            de São Cipriano.
          </p>
        </div>

        <div className="relative mx-auto mt-6 w-full max-w-[420px] overflow-hidden border border-[#E5AF60]/45 bg-black sm:mt-7 sm:max-w-[520px] md:max-w-[600px] lg:max-w-[680px] xl:max-w-[720px]">
          <video
            ref={videoRef}
            controls={hasStarted}
            playsInline
            preload="metadata"
            poster={MEDIA_ASSETS.videoPoster}
            onPlay={() => setHasStarted(true)}
            className="block aspect-square w-full bg-black object-contain"
          >
            <source src={MEDIA_ASSETS.videoUrl} type="video/mp4" />
            Seu navegador não conseguiu reproduzir este vídeo.
          </video>

          {!hasStarted && (
            <button
              type="button"
              onClick={handleStartVideo}
              aria-label="Reproduzir vídeo com som"
              className="group absolute inset-0 flex flex-col items-center justify-center bg-black/35 transition-colors duration-150 hover:bg-black/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#E5AF60]"
            >
              <span className="flex h-16 w-16 items-center justify-center border border-[#E5AF60] bg-[#E5AF60] text-[#0A0A0D] transition-transform duration-150 group-hover:scale-105 sm:h-20 sm:w-20">
                <Play className="ml-1 h-7 w-7 fill-current sm:h-8 sm:w-8" aria-hidden="true" />
              </span>
              <span className="mt-4 bg-[#0A0A0D]/85 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#F5F2EB] border border-[#E5AF60]/50">
                Toque para assistir com som
              </span>
            </button>
          )}
        </div>

        <p className="mt-3 text-center text-xs text-[#A19E99]">
          Toque no vídeo para reproduzir com som.
        </p>

        <div className="mt-6 flex flex-col items-center">
          <a
            href={CHECKOUT_URL}
            target={checkoutTarget}
            rel="noopener noreferrer"
            className="inline-flex min-h-[54px] w-full shrink-0 items-center justify-center gap-2.5 whitespace-nowrap bg-[#E5AF60] px-8 py-3.5 text-sm font-extrabold uppercase tracking-wide text-[#0A0A0D] transition-colors duration-150 hover:bg-[#CE9C59] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F2EB] sm:w-auto sm:min-w-[340px]"
          >
            <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Quero Receber Agora por R$ 19,90</span>
          </a>

          <p className="mt-4 text-center text-xs text-[#A19E99] sm:text-sm">
            Envio sigiloso no WhatsApp e E-mail
          </p>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3 border-t border-white/10 pt-6 sm:mt-10 sm:grid-cols-4 sm:gap-4 sm:pt-7">
          {BOOK_SPECS.map((spec) => (
            <div
              key={spec.label}
              className="border border-white/10 bg-[#111115] px-4 py-3.5 text-center"
            >
              <p className="text-xs text-[#A19E99]">{spec.label}</p>
              <p className="mt-1 font-display text-xl font-semibold text-[#F5F2EB] lining-nums tabular-nums sm:text-2xl">
                {spec.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
