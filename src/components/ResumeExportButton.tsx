'use client';

import { Printer } from 'lucide-react';

export function ResumeExportButton() {
  const handleExport = () => {
    window.print();
  };

  return (
    <button
      type="button"
      onClick={handleExport}
      className="bg-neon-green hover:bg-neon-green/85 inline-flex h-11 items-center gap-2 rounded-lg px-5 font-mono text-sm font-semibold text-[#0b1118] transition-colors print:hidden"
    >
      <Printer className="h-4 w-4" aria-hidden="true" />
      Export PDF
    </button>
  );
}
