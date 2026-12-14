import { FormEvent, useEffect, useRef, useState } from 'react';
import {
  MASTERCLASS_IMAGES,
  WORKSHOP_DATE,
  WORKSHOP_PRICE,
  WORKSHOP_SCHEDULE,
} from '../data/masterclassData';
import { ResilientImage } from './ResilientImage';

interface ScheduleModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSwitchToReserve: () => void;
}

export function ScheduleModal({
  isOpen,
  onClose,
  onSwitchToReserve,
}: ScheduleModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-inverse/60 p-gutter-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="schedule-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-surface border border-line rounded-xl max-w-lg w-full p-gutter-xl flex flex-col gap-gutter-lg">
        <div className="flex items-start justify-between gap-gutter-md">
          <div className="flex flex-col items-start gap-gutter-sm">
            <ResilientImage
              src={MASTERCLASS_IMAGES.logo}
              alt="Manasi Chipra — Hair and Makeup Artist"
              className="h-10 w-auto object-contain"
              variant="logo"
            />
            <div>
              <span className="font-label text-label-sm text-secondary block">
                {WORKSHOP_DATE} · Vasai
              </span>
              <h3 id="schedule-modal-title" className="font-headline text-headline-md text-ink">
                4-Hour Workshop Schedule
              </h3>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close schedule"
            className="w-10 h-10 rounded-full bg-surface-2 text-ink flex items-center justify-center hover:bg-line transition-colors cursor-pointer shrink-0"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <ol className="flex flex-col gap-gutter-md border-t border-line pt-gutter-md">
          {WORKSHOP_SCHEDULE.map((session) => (
            <li key={session.id} className="flex justify-between gap-gutter-md">
              <span className="font-body text-title-md text-ink">{session.title}</span>
              <span className="font-label text-label-md text-ink-2 tabular-nums shrink-0">
                {session.time}
              </span>
            </li>
          ))}
        </ol>

        <button
          type="button"
          onClick={onSwitchToReserve}
          className="w-full inline-flex items-center justify-center bg-primary text-on-primary font-headline text-label-btn px-btn-x py-3 rounded-btn hover:opacity-90 transition-opacity duration-state-change ease-state-change cursor-pointer"
        >
          Secure Your Seat
        </button>
      </div>
    </div>
  );
}

export interface ReservationRecord {
  name: string;
  email: string;
  reservedAt: string;
}

interface ReserveModalProps {
  isOpen: boolean;
  seatsRemaining: number;
  lastReservation: ReservationRecord | null;
  onClose: () => void;
  onReserveSeat: (name: string, email: string) => void;
}

export function ReserveModal({
  isOpen,
  seatsRemaining,
  lastReservation,
  onClose,
  onReserveSeat,
}: ReserveModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [justSubmitted, setJustSubmitted] = useState(false);
  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) {
      setError(null);
      setJustSubmitted(false);
      return;
    }

    const timer = window.setTimeout(() => {
      nameInputRef.current?.focus();
    }, 50);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (trimmedName.length < 2) {
      setError('Please enter your full name.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    if (seatsRemaining <= 0) {
      setError('All 12 seats for this Vasai batch are currently filled.');
      return;
    }

    setError(null);
    onReserveSeat(trimmedName, trimmedEmail);
    setJustSubmitted(true);
    setName('');
    setEmail('');
  };

  const showConfirmation = justSubmitted;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-inverse/60 p-gutter-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reserve-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-surface border border-line rounded-xl max-w-lg w-full p-gutter-xl flex flex-col gap-gutter-lg">
        <div className="flex items-start justify-between gap-gutter-md">
          <div className="flex flex-col items-start gap-gutter-sm">
            <ResilientImage
              src={MASTERCLASS_IMAGES.logo}
              alt="Manasi Chipra — Hair and Makeup Artist"
              className="h-10 w-auto object-contain"
              variant="logo"
            />
            <div>
              <span className="font-label text-label-sm text-primary tabular-nums block">
                {seatsRemaining} {seatsRemaining === 1 ? 'seat' : 'seats'} remaining · {WORKSHOP_PRICE}
              </span>
              <h3 id="reserve-modal-title" className="font-headline text-headline-md text-ink">
                Reserve Your Seat
              </h3>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close reservation dialog"
            className="w-10 h-10 rounded-full bg-surface-2 text-ink flex items-center justify-center hover:bg-line transition-colors cursor-pointer shrink-0"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        {!showConfirmation ? (
          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="attendee-name" className="font-label text-label-md text-ink">
                Full Name
              </label>
              <input
                ref={nameInputRef}
                id="attendee-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Aanya Deshmukh"
                className="w-full rounded-DEFAULT border border-line bg-surface-2 px-gutter-md py-3 font-body text-body-md text-ink focus:border-primary focus:outline-none focus:ring-0"
              />
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="attendee-email" className="font-label text-label-md text-ink">
                Email Address
              </label>
              <input
                id="attendee-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="aanya@example.com"
                className="w-full rounded-DEFAULT border border-line bg-surface-2 px-gutter-md py-3 font-body text-body-md text-ink focus:border-primary focus:outline-none focus:ring-0"
              />
            </div>

            {error && (
              <p role="alert" className="font-body text-body-sm text-danger">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={seatsRemaining <= 0}
              className="w-full inline-flex items-center justify-center bg-primary text-on-primary font-headline text-label-btn px-btn-x py-3.5 rounded-btn hover:opacity-90 disabled:opacity-50 transition-opacity duration-state-change ease-state-change cursor-pointer"
            >
              {seatsRemaining > 0 ? 'Enroll Now' : 'Batch Full'}
            </button>
          </form>
        ) : (
          <div className="flex flex-col gap-gutter-md">
            <div className="bg-primary-soft text-on-primary-soft rounded-md p-gutter-md flex items-start gap-gutter-sm">
              <span className="material-symbols-outlined text-[22px] text-success shrink-0 mt-0.5" aria-hidden="true">
                check_circle
              </span>
              <div className="flex flex-col gap-1">
                <p className="font-body text-body-md text-ink">
                  Your seat request for December 19, 2026 in Vasai is confirmed. Check your inbox for studio check-in details.
                </p>
                {lastReservation && (
                  <p className="font-label text-label-sm text-ink-2">
                    Reserved for {lastReservation.name} ({lastReservation.email})
                  </p>
                )}
              </div>
            </div>

            <div className="flex items-center justify-end gap-gutter-sm">
              {seatsRemaining > 0 && (
                <button
                  type="button"
                  onClick={() => setJustSubmitted(false)}
                  className="inline-flex items-center justify-center bg-surface text-ink border border-line font-label text-label-lg px-4 py-2.5 rounded-btn hover:bg-surface-2 transition-colors cursor-pointer"
                >
                  Reserve Another Seat
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center justify-center bg-primary text-on-primary font-label text-label-lg px-5 py-2.5 rounded-btn hover:opacity-90 transition-opacity cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
