import { useState } from 'react';
import { MASTERCLASS_IMAGES } from '../data/masterclassData';
import { ResilientImage } from './ResilientImage';
import { ScrollProgressBar } from './ScrollChoreography';

export type NavSectionId = 'top' | 'curriculum' | 'instructor' | 'venue';

interface HeaderProps {
  activeSection: NavSectionId;
  onOpenReserve: () => void;
  onNavigate: (sectionId: NavSectionId) => void;
}

const NAV_ITEMS: { id: NavSectionId; label: string }[] = [
  { id: 'top', label: 'Experience' },
  { id: 'curriculum', label: 'Curriculum' },
  { id: 'instructor', label: 'Instructor' },
  { id: 'venue', label: 'Venue' },
];

export function Header({ activeSection, onOpenReserve, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (sectionId: NavSectionId) => {
    setMobileMenuOpen(false);
    onNavigate(sectionId);
  };

  const handleMobileReserve = () => {
    setMobileMenuOpen(false);
    onOpenReserve();
  };

  return (
    <header className="sticky top-0 z-40 bg-background/95 backdrop-blur-sm border-b border-line">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin py-gutter-sm flex items-center justify-between gap-gutter-lg">
        <a
          href="#top"
          onClick={() => handleLinkClick('top')}
          className="flex items-center gap-gutter-sm shrink-0 bg-surface px-3.5 py-1.5 rounded-md border border-line focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink"
        >
          <ResilientImage
            src={MASTERCLASS_IMAGES.logo}
            alt="Manasi Chipra — Hair and Makeup Artist"
            className="h-11 w-auto object-contain"
            variant="logo"
          />
        </a>

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-gutter-xl">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'page' : undefined}
                onClick={() => handleLinkClick(item.id)}
                className={`font-label text-label-lg pb-1 whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change ${
                  isActive
                    ? 'text-ink font-semibold border-b-2 border-primary'
                    : 'text-ink-2 hover:text-ink border-b-2 border-transparent'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-gutter-sm shrink-0">
          <button
            type="button"
            onClick={onOpenReserve}
            className="hidden sm:inline-flex items-center justify-center gap-gutter-sm bg-primary text-on-primary font-headline text-label-btn px-btn-x py-2.5 rounded-btn whitespace-nowrap shrink-0 transition-opacity duration-state-change ease-state-change hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink active:scale-[0.98] cursor-pointer"
          >
            Reserve Seat
          </button>

          <button
            id="mobile-menu-toggle"
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-panel"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-12 h-12 rounded-btn bg-surface text-ink border border-line transition-colors duration-state-change ease-state-change hover:bg-surface-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink cursor-pointer"
          >
            <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          id="mobile-nav-panel"
          className="lg:hidden border-t border-line bg-surface px-gutter-md py-gutter-lg"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-gutter-md">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => handleLinkClick(item.id)}
                  className={`font-label text-label-lg py-1 ${
                    isActive
                      ? 'text-ink font-semibold border-l-2 border-primary pl-2'
                      : 'text-ink-2 hover:text-ink'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <button
              type="button"
              onClick={handleMobileReserve}
              className="sm:hidden w-full inline-flex items-center justify-center gap-gutter-sm bg-primary text-on-primary font-headline text-label-btn px-btn-x py-3 rounded-btn transition-opacity duration-state-change ease-state-change hover:opacity-90 cursor-pointer"
            >
              Reserve Seat
            </button>
          </nav>
        </div>
      )}
      <ScrollProgressBar />
    </header>
  );
}
