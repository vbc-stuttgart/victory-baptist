'use client';

import { FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';
import { RiLockLine } from 'react-icons/ri';

export default function FastenGate() {
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setError(false);
    try {
      const res = await fetch('/api/fasten', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      if (res.ok) {
        router.refresh();
        return;
      }
      setError(true);
    } catch {
      setError(true);
    }
    setBusy(false);
  }

  return (
    <section className="bg-church-cream section-padding pt-40 min-h-[70vh]" lang="de">
      <div className="container-base">
        <div className="max-w-md mx-auto bg-white rounded-2xl shadow-md p-8 md:p-10 text-center">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-church-navy text-church-gold">
            <RiLockLine size={26} aria-hidden="true" />
          </div>
          <span className="section-label block mb-3">Geschützter Bereich</span>
          <h1 className="text-3xl md:text-4xl mb-4">Fasten und Gebet</h1>
          <p className="font-sans text-church-gray text-base mb-8">
            Diese Seite ist mit einem Passwort geschützt. Bitte gib das Passwort ein, um die Inhalte zu sehen.
          </p>
          <form onSubmit={onSubmit} className="text-left" noValidate>
            <label htmlFor="fasten-password" className="block font-sans text-sm font-medium text-church-navy mb-2">
              Passwort
            </label>
            <input
              id="fasten-password"
              name="password"
              type="password"
              autoComplete="off"
              autoCapitalize="off"
              autoCorrect="off"
              spellCheck={false}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              aria-invalid={error || undefined}
              aria-describedby={error ? 'fasten-error' : undefined}
              className="w-full rounded-lg border border-gray-300 px-4 py-3 font-sans text-base text-church-navy focus:outline-none focus:ring-2 focus:ring-church-gold"
              required
            />
            {error && (
              <p id="fasten-error" role="alert" className="mt-2 font-sans text-sm text-red-600">
                Das Passwort ist nicht richtig. Bitte versuche es noch einmal.
              </p>
            )}
            <button
              type="submit"
              disabled={busy}
              className="mt-6 w-full inline-flex items-center justify-center rounded-full font-sans font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 min-h-[48px] cursor-pointer bg-church-navy text-white hover:bg-church-navyLight focus-visible:ring-church-gold px-8 py-3 text-base disabled:opacity-60"
            >
              {busy ? 'Bitte warten ...' : 'Seite öffnen'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
