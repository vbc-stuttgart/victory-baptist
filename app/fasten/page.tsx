import type { Metadata } from 'next';
import { cookies } from 'next/headers';
import { FASTEN_COOKIE, isUnlocked } from '@/lib/fastenAuth';
import FastenGate from './FastenGate';
import FastenContent from './FastenContent';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Fasten und Gebet',
  description: 'Geschützte Seite zur Fasten- und Gebetszeit der Victory Baptist Church Stuttgart.',
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false },
  },
  alternates: { canonical: 'https://www.vbc-stuttgart.com/fasten' },
};

export default function FastenPage() {
  const unlocked = isUnlocked(cookies().get(FASTEN_COOKIE)?.value);
  return unlocked ? <FastenContent /> : <FastenGate />;
}
