/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import {
  ArtisanBrushProp,
  BeautyAfterHoursProp,
  CompactMirrorProp,
  ParallaxProp,
  SerumDropperProp,
  VelvetLipstickProp,
} from './components/BrandProps';
import { Header, NavSectionId } from './components/Header';
import { ReservationRecord, ReserveModal, ScheduleModal } from './components/Modals';
import { ResilientImage } from './components/ResilientImage';
import {
  ParallaxColumn,
  ScrollCredentialsRibbon,
  ScrollReveal,
  ScrollScaleBanner,
  ScrollZoomFrame,
} from './components/ScrollChoreography';
import {
  BRAND_CREDENTIALS,
  CURATED_HIGHLIGHTS,
  CURRICULUM_HIGHLIGHTS,
  FAQ_ITEMS,
  INITIAL_SEATS,
  MASTERCLASS_IMAGES,
  SOCIAL_PROFILES,
  TESTIMONIALS,
  WORKSHOP_DATE,
  WORKSHOP_LOCATION,
  WORKSHOP_PRICE,
} from './data/masterclassData';

const STORAGE_KEY = 'manasi_chipra_masterclass_reservations_v1';

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSectionId>('top');
  const [scheduleOpen, setScheduleOpen] = useState(false);
  const [reserveOpen, setReserveOpen] = useState(false);
  const [openFaqIds, setOpenFaqIds] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    for (const faq of FAQ_ITEMS) {
      if (faq.defaultOpen) initial[faq.id] = true;
    }
    return initial;
  });

  const [reservations, setReservations] = useState<ReservationRecord[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage errors
    }
    return [];
  });

  const seatsRemaining = Math.max(0, INITIAL_SEATS - reservations.length);
  const lastReservation =
    reservations.length > 0 ? reservations[reservations.length - 1] : null;

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(reservations));
    } catch {
      // Ignore storage errors
    }
  }, [reservations]);

  useEffect(() => {
    const isModalOpen = scheduleOpen || reserveOpen;
    document.body.style.overflow = isModalOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [scheduleOpen, reserveOpen]);

  useEffect(() => {
    const sectionIds: NavSectionId[] = ['top', 'curriculum', 'instructor', 'venue'];

    const handleScroll = () => {
      const scrollY = window.scrollY + 140;
      let current: NavSectionId = 'top';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollY) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleOpenReserve = () => {
    setScheduleOpen(false);
    setReserveOpen(true);
  };

  const handleReserveSeat = (name: string, email: string) => {
    setReservations((prev) => [
      ...prev,
      { name, email, reservedAt: new Date().toISOString() },
    ]);
  };

  const toggleFaq = (id: string) => {
    setOpenFaqIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleJumpToFaq = (faqId: string) => {
    setOpenFaqIds((prev) => ({ ...prev, [faqId]: true }));
    setActiveSection('venue');
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-ink font-body overflow-x-clip">
      <Header
        activeSection={activeSection}
        onOpenReserve={handleOpenReserve}
        onNavigate={setActiveSection}
      />

      <main id="top" className="flex-1">
        {/* 1. Hero Section with Scroll-Driven Brand Props */}
        <section className="relative max-w-7xl mx-auto px-gutter-md md:px-page-margin pt-gutter-xl pb-section md:py-section">
          {/* Editorial Artisan Brush Prop drifting in scroll parallax */}
          <ParallaxProp
            offsetY={48}
            rotateRange={[-10, 10]}
            className="hidden xl:block absolute -left-10 bottom-6 opacity-80"
          >
            <ArtisanBrushProp className="w-28 h-28" />
          </ParallaxProp>

          {/* Subtle Velvet Lipstick Prop in upper right */}
          <ParallaxProp
            offsetY={-36}
            rotateRange={[8, -8]}
            className="hidden xl:block absolute -right-6 top-6 opacity-75"
          >
            <VelvetLipstickProp className="w-24 h-24" />
          </ParallaxProp>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:gap-12 items-center relative z-10">
            <div className="lg:col-span-7 flex flex-col items-start gap-gutter-lg">
              <span
                role="status"
                className="inline-flex items-center gap-gutter-sm px-4 py-1.5 rounded-full bg-primary-soft text-on-primary-soft border border-line font-label text-label-md tabular-nums"
              >
                <span className="w-2 h-2 rounded-full bg-primary shrink-0" aria-hidden="true" />
                <span>
                  {WORKSHOP_DATE} · {seatsRemaining}{' '}
                  {seatsRemaining === 1 ? 'seat' : 'seats'} remaining
                </span>
              </span>

              <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-ink text-balance">
                Master Pro Artistry With Celebrity Makeup Artist Manasi Chipra
              </h1>

              <p className="font-body text-body-lg text-ink-2 max-w-prose text-pretty">
                Four-hour intensive makeup workshop covering basic application, signature soft glam,
                and pro tips at our {WORKSHOP_LOCATION} studio. Trained by Daniel Bauer across
                editorial, fashion, films, and bridal.
              </p>

              <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
                <button
                  type="button"
                  onClick={handleOpenReserve}
                  className="inline-flex items-center justify-center gap-gutter-sm bg-primary text-on-primary font-headline text-label-btn px-btn-x py-3.5 rounded-btn transition-opacity duration-state-change ease-state-change hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink active:scale-[0.98] cursor-pointer"
                >
                  <span>Secure Your Seat</span>
                  <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative rounded-xl overflow-hidden border border-line bg-surface-2">
                <ScrollZoomFrame className="w-full h-80 md:h-[460px]">
                  <ResilientImage
                    src={MASTERCLASS_IMAGES.heroStudio}
                    alt="Luxury makeup artist Manasi Chipra demonstrating luminous soft glam inside the Vasai, Mumbai studio"
                    className="w-full h-full object-cover"
                    fallbackText="Manasi Chipra Studio"
                    fallbackSubtext="Vasai, Mumbai · 4-Hour Intensive"
                  />
                </ScrollZoomFrame>
                <div className="relative z-10 bg-inverse text-on-inverse px-gutter-lg py-gutter-md flex items-center justify-between gap-gutter-md">
                  <div>
                    <p className="font-label text-label-sm text-primary-soft">
                      Vasai, Mumbai Studio
                    </p>
                    <p className="font-body text-title-md text-on-inverse">
                      4-Hour Studio Intensive
                    </p>
                  </div>
                  <span className="font-headline text-title-lg text-on-inverse tabular-nums">
                    {WORKSHOP_PRICE}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Scroll-Coupled Kinetic Editorial Credentials Strip */}
        <ScrollCredentialsRibbon items={BRAND_CREDENTIALS} />

        {/* 2. Feature Highlights ("The Masterclass Experience") with Opposing Column Parallax */}
        <section id="curriculum" className="relative border-t border-line bg-surface py-section overflow-hidden">
          <ParallaxProp
            offsetY={56}
            rotateRange={[-8, 12]}
            className="hidden lg:block absolute right-6 top-10 opacity-85"
          >
            <SerumDropperProp className="w-28 h-28" />
          </ParallaxProp>

          <ParallaxProp
            offsetY={-48}
            rotateRange={[10, -8]}
            className="hidden xl:block absolute left-4 bottom-8 opacity-75"
          >
            <CompactMirrorProp className="w-28 h-28" />
          </ParallaxProp>

          <div className="relative z-10 max-w-7xl mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
            <ScrollReveal className="max-w-2xl flex flex-col gap-gutter-sm">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-ink text-balance">
                The Masterclass Experience
              </h2>
              <p className="font-body text-body-lg text-ink-2 text-pretty">
                An extraordinary four-hour session in Vasai crafted for beauty enthusiasts seeking
                elite editorial and bridal techniques.
              </p>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
              {CURRICULUM_HIGHLIGHTS.map((item, idx) => {
                const isRightColumn = idx % 2 === 1;
                return (
                  <ParallaxColumn
                    key={item.id}
                    shift={isRightColumn ? 16 : -10}
                    className="h-full"
                  >
                    <ScrollReveal delay={idx * 0.08} className="h-full">
                      <article className="bg-background border border-line rounded-xl p-gutter-lg flex flex-col gap-gutter-md h-full transition-colors duration-state-change hover:border-[#A57EB1]/60">
                        <header className="flex items-center gap-gutter-md">
                          <div
                            className={`w-11 h-11 rounded-md flex items-center justify-center shrink-0 ${item.iconContainerClass}`}
                          >
                            <span
                              className={`material-symbols-outlined text-[22px] ${item.iconClass}`}
                              aria-hidden="true"
                            >
                              {item.icon}
                            </span>
                          </div>
                          <h3 className="font-headline text-title-lg text-ink">{item.title}</h3>
                        </header>
                        <div>
                          <p className="font-body text-body-md text-ink-2 text-pretty">
                            {item.description}
                          </p>
                        </div>
                      </article>
                    </ScrollReveal>
                  </ParallaxColumn>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. Split Feature ("Curated Luxury" + Beauty After Hours Prop & Lookbook Zoom) */}
        <section id="instructor" className="relative border-t border-line bg-background py-section overflow-hidden">
          {/* Signature "Beauty After Hours" Wine Glass & 9-Pan Palette Prop */}
          <ParallaxProp
            offsetY={64}
            rotateRange={[-6, 8]}
            className="hidden lg:block absolute right-6 top-8 opacity-90"
          >
            <BeautyAfterHoursProp className="w-40 h-40" />
          </ParallaxProp>

          <div className="relative z-10 max-w-7xl mx-auto px-gutter-md md:px-page-margin">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:gap-12 items-center">
              <ScrollReveal className="lg:col-span-6 order-2 lg:order-1">
                <div className="rounded-xl overflow-hidden border border-line bg-surface">
                  <ScrollZoomFrame className="w-full h-80 md:h-[440px]">
                    <ResilientImage
                      src={MASTERCLASS_IMAGES.curatedLuxuryKit}
                      alt="Manasi Chipra branded luxury take-home goodie bag filled with curated makeup essentials and a thank-you postcard"
                      className="w-full h-full object-cover"
                      fallbackText="Curated Luxury Take-Home Kit"
                      fallbackSubtext="Valued at over ₹4,000"
                    />
                  </ScrollZoomFrame>
                </div>
              </ScrollReveal>

              <ScrollReveal
                delay={0.1}
                className="lg:col-span-6 order-1 lg:order-2 flex flex-col items-start gap-gutter-lg"
              >
                <div className="flex flex-col gap-gutter-sm">
                  <span className="inline-flex items-center gap-gutter-sm">
                    <span className="w-2 h-2 rounded-full bg-secondary shrink-0" aria-hidden="true" />
                    <span className="font-label text-label-lg text-ink">
                      Curated Luxury · Beauty After Hours
                    </span>
                  </span>
                  <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-ink text-balance">
                    Indulge in an Unforgettable Beauty Masterclass
                  </h2>
                </div>

                <p className="font-body text-body-lg text-ink-2 max-w-prose text-pretty">
                  Immerse yourself in a sophisticated Vasai studio environment designed for intimate,
                  hands-on learning. Trained by Daniel Bauer across editorial, fashion, films, and
                  destination bridal, Manasi brings her signature Beauty After Hours energy—good
                  wine, good makeup, and good company—paired with bespoke complexion coaching.
                </p>

                <ul className="flex flex-col gap-gutter-md w-full">
                  {CURATED_HIGHLIGHTS.map((highlight) => (
                    <li key={highlight} className="flex items-center gap-gutter-md">
                      <span
                        className="material-symbols-outlined text-[22px] text-success shrink-0"
                        aria-hidden="true"
                      >
                        check_circle
                      </span>
                      <span className="font-body text-title-md text-ink">{highlight}</span>
                    </li>
                  ))}
                </ul>

                {/* Direct Verified Studio Instagram Presence */}
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-body-sm text-ink-2 border-t border-line pt-gutter-md w-full">
                  <span className="font-label text-label-md text-ink">Follow her studio work</span>
                  {SOCIAL_PROFILES.map((profile, index) => (
                    <span key={profile.handle} className="inline-flex items-center gap-3">
                      {index > 0 && <span aria-hidden="true">·</span>}
                      <a
                        href={profile.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-label text-label-md text-[#855B93] hover:text-primary underline underline-offset-4 transition-colors"
                      >
                        {profile.handle}
                      </a>
                    </span>
                  ))}
                </div>

                <div className="pt-gutter-xs">
                  <button
                    type="button"
                    onClick={() => setScheduleOpen(true)}
                    className="inline-flex items-center justify-center gap-gutter-sm bg-surface text-ink border border-line font-headline text-label-btn px-btn-x py-3.5 rounded-btn transition-colors duration-state-change ease-state-change hover:bg-surface-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink active:scale-[0.98] cursor-pointer"
                  >
                    View Workshop Schedule
                  </button>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* 4. Testimonials ("Praise From Past Attendees") with Staggered Scroll Parallax */}
        <section className="relative border-t border-line bg-surface-2 py-section overflow-hidden">
          <ParallaxProp
            offsetY={52}
            rotateRange={[-12, 8]}
            className="hidden xl:block absolute right-8 top-8 opacity-75"
          >
            <ArtisanBrushProp className="w-24 h-24" />
          </ParallaxProp>

          <div className="relative z-10 max-w-7xl mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
            <ScrollReveal className="max-w-2xl">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-ink text-balance">
                Praise From Past Attendees
              </h2>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
              {TESTIMONIALS.map((testimonial, idx) => {
                const parallaxShift = idx === 1 ? -16 : 14;
                return (
                  <ParallaxColumn key={testimonial.id} shift={parallaxShift} className="h-full">
                    <ScrollReveal delay={idx * 0.1} className="h-full">
                      <article className="bg-surface border border-line rounded-xl p-gutter-xl flex flex-col justify-between gap-gutter-lg h-full">
                        <p className="font-body text-body-md text-ink text-pretty">
                          {testimonial.quote}
                        </p>
                        <footer className="flex items-center gap-gutter-md pt-gutter-sm border-t border-line">
                          <ResilientImage
                            src={testimonial.avatarUrl}
                            alt={testimonial.name}
                            className="w-12 h-12 rounded-full object-cover border border-line shrink-0"
                            variant="avatar"
                            fallbackText={testimonial.initials}
                          />
                          <div>
                            <h3 className="font-body text-title-md text-ink">
                              {testimonial.name}
                            </h3>
                            <p className="font-body text-body-sm text-ink-2">{testimonial.role}</p>
                          </div>
                        </footer>
                      </article>
                    </ScrollReveal>
                  </ParallaxColumn>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. Accordion ("Masterclass Details") */}
        <section id="venue" className="relative border-t border-line bg-background py-section overflow-hidden">
          <ParallaxProp
            offsetY={44}
            rotateRange={[8, -10]}
            className="hidden xl:block absolute left-8 top-16 opacity-75"
          >
            <CompactMirrorProp className="w-24 h-24" />
          </ParallaxProp>

          <div className="relative z-10 max-w-4xl mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
            <ScrollReveal>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-ink text-balance">
                Masterclass Details
              </h2>
            </ScrollReveal>

            <div className="flex flex-col gap-gutter-md">
              {FAQ_ITEMS.map((faq, idx) => {
                const isOpen = Boolean(openFaqIds[faq.id]);
                return (
                  <ScrollReveal key={faq.id} delay={idx * 0.06} yOffset={20}>
                    <div className="bg-surface border border-line rounded-md overflow-hidden">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`faq-panel-${faq.id}`}
                        onClick={() => toggleFaq(faq.id)}
                        className="w-full flex items-center justify-between gap-gutter-md px-gutter-lg py-5 text-left cursor-pointer select-none hover:bg-surface-2 transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink"
                      >
                        <span className="font-body text-title-md text-ink text-balance">
                          {faq.question}
                        </span>
                        <span
                          className={`material-symbols-outlined text-[22px] text-ink-2 transition-transform duration-state-change ease-state-change shrink-0 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        >
                          expand_more
                        </span>
                      </button>
                      {isOpen && (
                        <div
                          id={`faq-panel-${faq.id}`}
                          className="px-gutter-lg pb-5 pt-2 border-t border-line"
                        >
                          <p className="font-body text-body-md text-ink-2 text-pretty">
                            {faq.answer}
                          </p>
                        </div>
                      )}
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* 6. Closing Call to Action with Cinematic Scroll Scale-In */}
        <section className="border-t border-line bg-background pb-section pt-gutter-lg">
          <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin">
            <ScrollScaleBanner>
              <div className="relative overflow-hidden bg-inverse text-on-inverse rounded-xl px-gutter-lg py-12 md:px-16 md:py-16 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-gutter-xl">
                {/* Soft Lavender-Mauve & Rose Ambient Aura echoing her studio backdrop */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[#A57EB1]/20 blur-3xl"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-28 left-1/3 w-72 h-72 rounded-full bg-primary/15 blur-3xl"
                />

                <div className="relative z-10 max-w-2xl flex flex-col items-start gap-gutter-md">
                  <div className="inline-flex items-center bg-surface px-3.5 py-1.5 rounded-md">
                    <ResilientImage
                      src={MASTERCLASS_IMAGES.logo}
                      alt="Manasi Chipra — Hair and Makeup Artist"
                      className="h-10 w-auto object-contain"
                      variant="logo"
                    />
                  </div>
                  <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-inverse text-balance">
                    Claim Your Seat with Manasi Chipra
                  </h2>
                  <p className="font-body text-body-lg text-primary-soft text-pretty">
                    Masterclass investment priced at {WORKSHOP_PRICE} per attendee in{' '}
                    {WORKSHOP_LOCATION}. Only {seatsRemaining}{' '}
                    {seatsRemaining === 1 ? 'seat' : 'seats'} available.
                  </p>
                </div>

                <div className="relative z-10 shrink-0">
                  <button
                    type="button"
                    onClick={handleOpenReserve}
                    className="inline-flex items-center justify-center gap-gutter-sm bg-primary text-on-primary font-headline text-label-btn px-btn-x py-3.5 rounded-btn transition-opacity duration-state-change ease-state-change hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-on-inverse active:scale-[0.98] cursor-pointer"
                  >
                    Enroll Now
                  </button>
                </div>
              </div>
            </ScrollScaleBanner>
          </div>
        </section>
      </main>

      {/* 7. Footer */}
      <footer className="border-t border-line bg-surface">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-xl pb-gutter-xl border-b border-line">
            <div className="flex flex-col gap-gutter-sm">
              <div className="inline-flex items-center self-start bg-background px-3.5 py-2 rounded-md border border-line">
                <ResilientImage
                  src={MASTERCLASS_IMAGES.logo}
                  alt="Manasi Chipra — Hair and Makeup Artist"
                  className="h-12 w-auto object-contain"
                  variant="logo"
                />
              </div>
              <p className="font-body text-body-sm text-ink-2 max-w-xs">
                Four-hour luxury makeup artistry workshops in {WORKSHOP_LOCATION}. Editorial,
                Fashion, Films &amp; Destination Bridal.
              </p>
            </div>

            <div className="flex flex-col gap-gutter-sm">
              <h3 className="font-body text-title-md text-ink">Studio</h3>
              <ul className="flex flex-col gap-gutter-sm">
                <li>
                  <a
                    href="#venue"
                    onClick={() => handleJumpToFaq('location')}
                    className="font-body text-body-sm text-ink-2 hover:text-ink transition-colors"
                  >
                    Vasai, Mumbai
                  </a>
                </li>
                <li>
                  <a
                    href="#instructor"
                    className="font-body text-body-sm text-ink-2 hover:text-ink transition-colors"
                  >
                    Bridal &amp; Editorial
                  </a>
                </li>
                <li>
                  <a
                    href="#top"
                    className="font-body text-body-sm text-ink-2 hover:text-ink transition-colors"
                  >
                    Self-Grooming
                  </a>
                </li>
              </ul>
            </div>

            <div className="flex flex-col gap-gutter-sm">
              <h3 className="font-body text-title-md text-ink">Masterclass</h3>
              <ul className="flex flex-col gap-gutter-sm">
                <li>
                  <a
                    href="#curriculum"
                    className="font-body text-body-sm text-ink-2 hover:text-ink transition-colors"
                  >
                    Curriculum
                  </a>
                </li>
                <li>
                  <a
                    href="#curriculum"
                    className="font-body text-body-sm text-ink-2 hover:text-ink transition-colors"
                  >
                    Product Kit
                  </a>
                </li>
                <li>
                  <a
                    href="#venue"
                    onClick={() => handleJumpToFaq('investment')}
                    className="font-body text-body-sm text-ink-2 hover:text-ink transition-colors"
                  >
                    FAQs
                  </a>
                </li>
              </ul>
            </div>

            <div className="flex flex-col gap-gutter-sm">
              <h3 className="font-body text-title-md text-ink">Connect</h3>
              <ul className="flex flex-col gap-gutter-sm">
                {SOCIAL_PROFILES.map((profile) => (
                  <li key={profile.handle}>
                    <a
                      href={profile.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-body text-body-sm text-ink-2 hover:text-ink transition-colors"
                    >
                      {profile.handle}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="#venue"
                    onClick={() => handleJumpToFaq('cancellation')}
                    className="font-body text-body-sm text-ink-2 hover:text-ink transition-colors"
                  >
                    Cancellation
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-gutter-lg flex flex-col sm:flex-row sm:items-center sm:justify-between gap-gutter-sm">
            <p className="font-body text-body-sm text-ink-2">
              © 2026 Makeup by Manasi Chipra. All rights reserved.
            </p>
            <p className="font-label text-label-sm text-ink-2 tabular-nums">
              {WORKSHOP_DATE} · {seatsRemaining}{' '}
              {seatsRemaining === 1 ? 'seat' : 'seats'} remaining
            </p>
          </div>
        </div>
      </footer>

      <ScheduleModal
        isOpen={scheduleOpen}
        onClose={() => setScheduleOpen(false)}
        onSwitchToReserve={handleOpenReserve}
      />

      <ReserveModal
        isOpen={reserveOpen}
        seatsRemaining={seatsRemaining}
        lastReservation={lastReservation}
        onClose={() => setReserveOpen(false)}
        onReserveSeat={handleReserveSeat}
      />
    </div>
  );
}
