/** Spans on the career chart. Months count from January = 1. */
export const careerSpans = [
  { label: 'B.E. Electronics & Communication', place: 'Kongu Engineering College', years: '2019 — 2023', from: [2019, 1], to: [2023, 12] },
  { label: 'Software Engineering Intern', place: 'Payoda Technologies', years: 'Oct 2022 — Jul 2023', from: [2022, 10], to: [2023, 7] },
  { label: 'AI Application Developer', place: 'Payoda Technologies', years: 'Sep 2023 — Present', from: [2023, 9], to: null },
] as const;

const months = ([year, month]: readonly [number, number]) => year * 12 + month - 1;

/** Left offset and width of a span, as percentages of the chart from 2019 to now. */
export function placeSpan(span: { from: readonly [number, number]; to: readonly [number, number] | null }, now: Date) {
  const start = months([2019, 1]);
  const end = now.getFullYear() * 12 + now.getMonth() + 1;
  const from = months(span.from);
  const to = span.to ? months(span.to) + 1 : end;
  return { left: ((from - start) / (end - start)) * 100, width: ((to - from) / (end - start)) * 100 };
}
