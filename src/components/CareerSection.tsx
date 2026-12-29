'use client';

import { useEffect, useRef, useState } from 'react';
import type { CareerStep } from '@/types/resume';

/**
 * The right column adds each period's responsibility as that period is read.
 * The static HTML, phones and no-JS visitors get the finished list.
 */
export function CareerSection({ steps }: { steps: readonly CareerStep[] }) {
  const last = steps.length - 1;
  const [current, setCurrent] = useState(last);
  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const phone = window.matchMedia('(max-width: 46rem)');

    const track = () => {
      if (phone.matches) {
        setCurrent(last);
        return;
      }
      const readingLine = window.innerHeight * 0.45;
      const items = Array.from(listRef.current?.children ?? []);
      const reached = items.filter((item) => item.getBoundingClientRect().top < readingLine);
      setCurrent(Math.max(0, reached.length - 1));
    };

    track();
    window.addEventListener('scroll', track, { passive: true });
    window.addEventListener('resize', track);
    return () => {
      window.removeEventListener('scroll', track);
      window.removeEventListener('resize', track);
    };
  }, [last]);

  return (
    <div className="l-row">
      <ol className="career-steps" ref={listRef}>
        {steps.map((step, index) => (
          <li
            key={step.period}
            className="career-step"
            data-current={index === current ? '' : undefined}
          >
            <span className="l-label">{step.period}</span>
            <div>
              <h3 className="l-entry">{step.heading}</h3>
              <p className="text-ink-2 mt-2 max-w-[34rem]">{step.text}</p>
              <ul className="career-points">
                {step.points.map((point) => (
                  <li key={point.label}>
                    {point.label}
                    {point.figure ? <b className="font-semibold">{point.figure}</b> : null}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
      <aside
        className="career-total"
        aria-label="Responsibility so far"
        data-done={current === last ? '' : undefined}
      >
        <p className="years text-ink-2 text-lg">
          <b>{steps[current].yearsIn}</b> years in
        </p>
        <ul className="mt-5">
          {steps.map((step, index) => (
            <li
              key={step.adds}
              data-held={index <= current ? '' : undefined}
              data-latest={index === current ? '' : undefined}
            >
              {step.adds}
            </li>
          ))}
        </ul>
        <div className="balance" aria-hidden="true" />
      </aside>
    </div>
  );
}
