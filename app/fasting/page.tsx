import type { Metadata } from 'next';
import { cookies } from 'next/headers';
import { FASTEN_COOKIE, isUnlocked } from '@/lib/fastingAuth';
import FastingGate from './FastingGate';
import FastingContent from './FastingContent';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Fasting and Prayer',
  description: 'Password-protected page for the fasting and prayer time of Victory Baptist Church Stuttgart.',
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false },
  },
  alternates: { canonical: 'https://www.vbc-stuttgart.com/fasting' },
};

export default function FastingPage() {
  const unlocked = isUnlocked(cookies().get(FASTEN_COOKIE)?.value);
  return unlocked ? <FastingContent /> : <FastingGate />;
}
