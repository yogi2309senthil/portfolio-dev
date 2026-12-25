'use client';

import Link from 'next/link';
import { useInView, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { projects } from '@/lib/projects';

const STEP_MS = 1100;
const labels = ['Documents', 'API', 'Delivery'];

/** Plays any project's architecture one step at a time. */
export function PipelineWidget() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-120px 0px' });
  const reduceMotion = useReducedMotion();
  const [selected, setSelected] = useState(0);
  const [step, setStep] = useState(0);
  const [running, setRunning] = useState(false);
  const project = projects[selected];
  const last = project.architecture.length - 1;
  const current = project.architecture[step];

  useEffect(() => {
    if (inView && !reduceMotion) setRunning(true);
  }, [inView, reduceMotion]);

  useEffect(() => {
    if (!running) return;
    if (step >= last) {
      setRunning(false);
      return;
    }
    const timer = window.setTimeout(() => setStep((value) => value + 1), STEP_MS);
    return () => window.clearTimeout(timer);
  }, [running, step, last]);

  function choose(index: number) {
    setSelected(index);
    setStep(0);
    setRunning(!reduceMotion);
  }

  function toggle() {
    if (running) {
      setRunning(false);
      return;
    }
    if (step === last) setStep(0);
    setRunning(true);
  }

  return (
    <article ref={ref} className="widget widget-pipeline">
      <header>
        <h3>Run a system I&apos;ve built</h3>
        <div className="segmented" role="group" aria-label="Choose a system">
          {labels.map((label, index) => (
            <button key={label} type="button" aria-pressed={index === selected} onClick={() => choose(index)}>{label}</button>
          ))}
        </div>
      </header>
      <div className="pipeline-now">
        <strong key={`${selected}-${step}`}>{current.title}</strong>
        <p>{current.detail}</p>
      </div>
      <ol className="pipeline-steps" style={{ '--progress': step / last } as React.CSSProperties}>
        {project.architecture.map((item, index) => (
          <li key={item.title} data-state={index < step ? 'done' : index === step ? 'active' : 'waiting'}>
            <button type="button" aria-current={index === step ? 'step' : undefined} onClick={() => { setRunning(false); setStep(index); }}>
              <i aria-hidden="true" />{item.title}
            </button>
          </li>
        ))}
      </ol>
      <footer>
        <button type="button" className="pipeline-run" onClick={toggle}>{running ? 'Pause' : step === last ? 'Run again' : 'Run'}</button>
        <Link href={`/work/${project.slug}`}>Read the case study</Link>
        <span>Simplified, conceptual flow</span>
      </footer>
    </article>
  );
}
