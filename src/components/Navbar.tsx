import {BookOpen} from 'lucide-react';

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#070709]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-center px-4 sm:px-6 lg:px-8">
        <a
          href="#topo"
          className="inline-flex items-center gap-2.5 font-display text-2xl font-bold tracking-wide text-[#E5AF60] whitespace-nowrap shrink-0 transition-colors hover:text-[#F9CB81] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5AF60] sm:gap-3 sm:text-3xl lg:text-[2.15rem]"
        >
          <BookOpen
            className="h-6 w-6 shrink-0 sm:h-7 sm:w-7 lg:h-8 lg:w-8"
            aria-hidden="true"
          />
          <span>Livro da Capa Preta</span>
        </a>
      </div>
    </header>
  );
}
