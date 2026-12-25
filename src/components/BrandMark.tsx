import { useMemo } from 'react';
import { HOURS } from '../data/business';

export function PawBubbleLogo({ className = 'w-10 h-10' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="32" cy="34" r="26" fill="#E05A37" />
      {/* Playful soap bubbles */}
      <circle cx="51" cy="14" r="7" fill="#E3F3F3" stroke="#1F6E78" strokeWidth="2.5" />
      <circle cx="49" cy="12" r="2" fill="#FFFFFF" />
      <circle cx="15" cy="13" r="4.5" fill="#F7B94B" />
      {/* Paw pad */}
      <path
        d="M23 41.5C23 36.8 27.1 33 32 33C36.9 33 41 36.8 41 41.5C41 45.4 37.8 47.5 35.1 47.5C33.8 47.5 32.8 46.8 32 46.8C31.2 46.8 30.2 47.5 28.9 47.5C26.2 47.5 23 45.4 23 41.5Z"
        fill="#FFF8F0"
      />
      <ellipse cx="20.5" cy="32.5" rx="3.9" ry="4.9" transform="rotate(-18 20.5 32.5)" fill="#FFF8F0" />
      <ellipse cx="27.8" cy="26.5" rx="3.6" ry="4.7" transform="rotate(-6 27.8 26.5)" fill="#FFF8F0" />
      <ellipse cx="36.2" cy="26.5" rx="3.6" ry="4.7" transform="rotate(6 36.2 26.5)" fill="#FFF8F0" />
      <ellipse cx="43.5" cy="32.5" rx="3.9" ry="4.9" transform="rotate(18 43.5 32.5)" fill="#FFF8F0" />
    </svg>
  );
}

export function WaveDivider({
  fill = '#FCEEE0',
  flip = false,
  className = '',
}: {
  fill?: string;
  flip?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`w-full overflow-hidden leading-none pointer-events-none select-none ${flip ? 'rotate-180' : ''} ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 56"
        preserveAspectRatio="none"
        className="w-full h-7 sm:h-10 md:h-12 block"
      >
        <path
          d="M0,28 C120,56 240,0 360,24 C480,48 600,6 720,26 C840,46 960,4 1080,26 C1200,48 1320,10 1440,28 L1440,56 L0,56 Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}

export function StarRow({ rating = 5, size = 'w-4 h-4' }: { rating?: number; size?: string }) {
  return (
    <div className="inline-flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <svg
          key={n}
          viewBox="0 0 20 20"
          className={`${size} ${n <= Math.round(rating) ? 'text-[#F0A018]' : 'text-[#E7D8CB]'}`}
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.367 2.447a1 1 0 00-.364 1.118l1.286 3.957c.3.921-.755 1.688-1.54 1.118l-3.367-2.447a1 1 0 00-1.176 0l-3.367 2.447c-.784.57-1.838-.197-1.539-1.118l1.286-3.957a1 1 0 00-.364-1.118L2.063 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.286-3.957z" />
        </svg>
      ))}
    </div>
  );
}

export interface ShopStatus {
  dayIndex: number;
  label: string;
  detail: string;
  tone: 'open' | 'closed' | 'verify';
}

export function useShopStatus(): ShopStatus {
  return useMemo(() => {
    try {
      const now = new Date();
      const parts = new Intl.DateTimeFormat('en-US', {
        timeZone: 'America/Los_Angeles',
        weekday: 'short',
        hour: 'numeric',
        minute: 'numeric',
        hour12: false,
      }).formatToParts(now);

      const weekdayStr = parts.find((p) => p.type === 'weekday')?.value ?? 'Tue';
      const hourNum = Number(parts.find((p) => p.type === 'hour')?.value ?? '12') % 24;
      const dayMap: Record<string, number> = {
        Sun: 0,
        Mon: 1,
        Tue: 2,
        Wed: 3,
        Thu: 4,
        Fri: 5,
        Sat: 6,
      };
      const dayIndex = dayMap[weekdayStr] ?? 2;
      const row = HOURS.find((h) => h.dayIndex === dayIndex);

      if (!row || row.status === 'closed') {
        return {
          dayIndex,
          label: 'Closed today (Monday)',
          detail: 'Opens Tue at 9:00 AM',
          tone: 'closed',
        };
      }
      if (row.status === 'verify') {
        return {
          dayIndex,
          label: 'Sat hours: Call to confirm',
          detail: 'Call or text (626) 820-9032',
          tone: 'verify',
        };
      }
      const openH = row.openHour ?? 9;
      const closeH = row.closeHour ?? 17;
      if (hourNum >= openH && hourNum < closeH) {
        return {
          dayIndex,
          label: 'Open now in Rowland Heights',
          detail: 'Until 5:00 PM PT',
          tone: 'open',
        };
      }
      if (hourNum < openH) {
        return {
          dayIndex,
          label: `Opens today at ${openH}:00 AM`,
          detail: '9:00 AM – 5:00 PM PT',
          tone: 'closed',
        };
      }
      const nextNote = dayIndex === 0 ? 'Opens Tue at 9:00 AM' : dayIndex === 5 ? 'Call to confirm Sat hours' : 'Opens tomorrow at 9:00 AM';
      return {
        dayIndex,
        label: 'Closed for today',
        detail: nextNote,
        tone: 'closed',
      };
    } catch {
      return {
        dayIndex: 2,
        label: 'Tue–Fri & Sun: 9 AM–5 PM',
        detail: 'Closed Mondays · Confirm Sat',
        tone: 'verify',
      };
    }
  }, []);
}
