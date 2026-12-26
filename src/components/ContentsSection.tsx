import {CHAPTERS, MEDIA_ASSETS, READING_OPTIONS} from '../data/salesData';
import {ResilientImage} from './ResilientImage';

export function ContentsSection() {
  return (
    <section
      id="conteudo"
      className="border-b border-white/10 bg-[#070709] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h2 className="font-display text-3xl font-semibold leading-tight text-[#F5F2EB] sm:text-4xl lg:text-[2.75rem] [text-wrap:balance]">
            O que você encontra dentro do Livro da Capa Preta
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#A19E99]">
            Uma edição estruturada por temas para consulta rápida no dia a dia.
          </p>
        </div>

        <div className="mt-10 grid items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="divide-y divide-white/10 border-t border-b border-white/10 lg:col-span-7">
            {CHAPTERS.map((chapter) => (
              <div
                key={chapter.code}
                className="grid gap-1.5 py-5 sm:grid-cols-12 sm:items-baseline sm:gap-4 sm:py-6"
              >
                <span className="font-display text-2xl font-bold text-[#E5AF60] tabular-nums sm:col-span-2 lg:col-span-1">
                  {chapter.code}.
                </span>
                <div className="sm:col-span-10 lg:col-span-11">
                  <h3 className="text-base font-semibold text-[#F5F2EB] sm:text-lg">
                    {chapter.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#A19E99] sm:text-[15px]">
                    {chapter.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-center lg:col-span-5">
            <div className="w-full max-w-[380px] overflow-hidden border border-[#E5AF60]/30 bg-[#111115] lg:h-full lg:max-w-none">
              <ResilientImage
                src={MEDIA_ASSETS.leatherBook}
                alt={MEDIA_ASSETS.leatherBookAlt}
                fallbackTitle="Edição Capa Preta"
                className="block h-full w-full object-cover"
              />
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-10">
          <div className="max-w-2xl">
            <h3 className="font-display text-2xl font-semibold text-[#F5F2EB] sm:text-3xl">
              Acesse do jeito que for mais confortável para você
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#A19E99] sm:text-base">
              O arquivo foi formatado para manter leitura nítida em qualquer
              tela.
            </p>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {READING_OPTIONS.map((option, idx) => (
              <div
                key={option.id}
                className="border border-white/10 bg-[#111115] p-5"
              >
                <span className="text-xs font-semibold text-[#E5AF60] tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <h4 className="mt-2 text-[15px] font-semibold leading-snug text-[#F5F2EB]">
                  {option.title}
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-[#A19E99]">
                  {option.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
