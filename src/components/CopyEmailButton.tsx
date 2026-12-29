'use client';

import { useState } from 'react';

export function CopyEmailButton({ email }: { email: string }) {
  const [status, setStatus] = useState('Copy address');

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus('Address copied');
      setTimeout(() => setStatus('Copy address'), 2500);
    } catch {
      setStatus('Select the address to copy it');
    }
  }

  return (
    <button type="button" onClick={handleCopy} className="l-link py-1.5" aria-live="polite">
      {status}
    </button>
  );
}
