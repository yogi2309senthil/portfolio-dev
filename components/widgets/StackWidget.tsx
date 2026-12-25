'use client';

import { useState } from 'react';
import { capabilities } from '@/lib/site';

const labels = ['AI', 'Backend', 'Cloud'];

export function StackWidget() {
  const [selected, setSelected] = useState(0);
  const capability = capabilities[selected];

  return (
    <article className="widget widget-stack">
      <header>
        <h3>Stack</h3>
        <div className="segmented" role="group" aria-label="Choose a discipline">
          {labels.map((label, index) => (
            <button key={label} type="button" aria-pressed={index === selected} onClick={() => setSelected(index)}>{label}</button>
          ))}
        </div>
      </header>
      <ul key={selected}>
        {capability.skills.map((skill, index) => <li key={skill} style={{ animationDelay: `${index * 55}ms` }}>{skill}</li>)}
      </ul>
      <p>{capability.description}</p>
    </article>
  );
}
