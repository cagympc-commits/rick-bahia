import {Check, ShieldCheck} from 'lucide-react';
import {ABOUT_COPY, MEDIA_ASSETS} from '../data/salesData';
import {ResilientImage} from './ResilientImage';

export function AboutSection() {
  return (
    <section
      id="sobre"
      className="border-b border-white/10 bg-[#070709] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h2 className="font-display text-3xl font-semibold leading-tight text-[#F5F2EB] sm:text-4xl lg:text-[2.75rem] [text-wrap:balance]">
            {ABOUT_COPY.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#A19E99]">
            {ABOUT_COPY.subtitle}
          </p>
        </div>

        <div className="mt-8 grid items-stretch gap-8 border border-[#E5AF60]/30 bg-[#14110B] p-6 sm:p-10 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col justify-center space-y-5 lg:col-span-8">
            <div className="space-y-4">
              {ABOUT_COPY.paragraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-[15px] leading-relaxed text-[#F5F2EB]/90 sm:text-base"
                >
                  {paragraph}
                </p>
              ))}

              <p className="py-1 font-display text-2xl font-bold leading-snug text-white sm:text-3xl [text-wrap:balance]">
                {ABOUT_COPY.punchline}
              </p>

              <p className="text-[15px] leading-relaxed text-[#F5F2EB]/90 sm:text-base">
                {ABOUT_COPY.closingParagraph}
              </p>
            </div>

            <div className="border border-[#E5AF60]/55 bg-[#1F180D] p-5 sm:p-6">
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#E5AF60]">
                <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                {ABOUT_COPY.secrecyTitle}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-white sm:text-[15px]">
                {ABOUT_COPY.secrecyNotice}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-center lg:col-span-4">
            <div className="w-full max-w-[300px] overflow-hidden border border-[#E5AF60]/35 bg-[#0A0A0D] lg:max-w-none">
              <ResilientImage
                src={MEDIA_ASSETS.capaPretaCover}
                alt={MEDIA_ASSETS.capaPretaCoverAlt}
                fallbackTitle="Livro da Capa Preta"
                className="block h-auto w-full object-contain"
              />
            </div>
          </div>

          <ul className="grid gap-3 border-t border-white/10 pt-5 sm:grid-cols-3 lg:col-span-12">
            {ABOUT_COPY.highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 border border-white/10 bg-[#0A0A0D] p-3.5 text-sm font-medium leading-snug text-[#F5F2EB]"
              >
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#E5AF60]"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
