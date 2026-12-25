import Link from 'next/link';
import { careerSpans, placeSpan } from '@/lib/career';

export function CareerWidget() {
  const now = new Date();
  const years = Array.from({ length: now.getFullYear() - 2019 + 1 }, (_, i) => 2019 + i);

  return (
    <article className="widget widget-career">
      <header>
        <h3>Career so far</h3>
        <Link href="/about#experience">Full story</Link>
      </header>
      <ul>
        {careerSpans.map((span) => {
          const { left, width } = placeSpan(span, now);
          return (
            <li key={span.label}>
              <div><strong>{span.label}</strong><span>{span.years}</span></div>
              <i aria-hidden="true"><b style={{ left: `${left}%`, width: `${width}%` }} /></i>
            </li>
          );
        })}
      </ul>
      <div className="career-years" aria-hidden="true">{years.map((year) => <span key={year}>{year}</span>)}</div>
    </article>
  );
}
