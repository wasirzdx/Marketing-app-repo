import type { PageRoute } from '../types/agency';
import { RzdxBeeMark } from './RzdxLogo';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-zinc-800/80 bg-[#09090B]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <RzdxBeeMark className="h-6 w-6" />
              <span className="font-display text-base font-bold tracking-tight text-zinc-100">
                RZDX MARKETING BEE
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-zinc-400">
              Precision brand architecture, paid acquisition engineering, and conversion systems built for category-defining teams.
            </p>
            <p className="mt-4 text-xs text-zinc-500">
              New York · Zurich · Singapore
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold tracking-wider text-zinc-300">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-zinc-400">
              {(
                [
                  { label: 'Home Overview', route: '/' },
                  { label: 'Services & Retainers', route: '/services' },
                  { label: 'Case Studies', route: '/work' },
                  { label: 'About & Culture', route: '/about' },
                ] as const
              ).map((item) => (
                <li key={item.route}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.route)}
                    className="transition-colors hover:text-amber-300"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold tracking-wider text-zinc-300">
              Client Operations
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-zinc-400">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/contact')}
                  className="transition-colors hover:text-amber-300"
                >
                  Submit Campaign Brief
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/portal')}
                  className="transition-colors hover:text-amber-300"
                >
                  Client &amp; Lead Portal
                </button>
              </li>
              <li className="text-zinc-500">briefs@rzdxbee.com</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-zinc-800/70 pt-6 text-xs text-zinc-500 sm:flex-row sm:items-center">
          <p>© {year} RZDX MARKETING BEE. All rights reserved.</p>
          <p>Engineered for Desktop &amp; Web</p>
        </div>
      </div>
    </footer>
  );
}
