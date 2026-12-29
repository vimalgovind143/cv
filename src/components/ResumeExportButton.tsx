'use client';

export function ResumeExportButton() {
  const handleExport = () => {
    window.print();
  };

  return (
    <button type="button" onClick={handleExport} className="l-button print:hidden">
      Print or save as PDF
    </button>
  );
}
