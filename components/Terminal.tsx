'use client';

import Link from 'next/link';
import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import { runCommand, suggestions, type TerminalLine } from '@/lib/terminal';

type Entry = { id: number; command: string; lines: TerminalLine[] };

export function Terminal() {
  const [entries, setEntries] = useState<Entry[]>([{ id: 0, command: 'whoami', lines: runCommand('whoami') }]);
  const [value, setValue] = useState('');
  const [recall, setRecall] = useState(0);
  const nextId = useRef(1);
  const screenRef = useRef<HTMLDivElement>(null);
  const history = useRef<string[]>([]);

  useEffect(() => {
    const screen = screenRef.current;
    if (screen) screen.scrollTop = screen.scrollHeight;
  }, [entries]);

  function run(command: string) {
    const trimmed = command.trim();
    setValue('');
    setRecall(0);
    if (!trimmed) return;
    history.current.push(trimmed);
    if (trimmed.toLowerCase() === 'clear') {
      setEntries([]);
      return;
    }
    const entry = { id: nextId.current++, command: trimmed, lines: runCommand(trimmed) };
    setEntries((current) => [...current, entry]);
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    run(value);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;
    event.preventDefault();
    const step = event.key === 'ArrowUp' ? 1 : -1;
    const next = Math.min(Math.max(recall + step, 0), history.current.length);
    setRecall(next);
    setValue(next === 0 ? '' : history.current[history.current.length - next]);
  }

  return (
    <div className="terminal">
      <div ref={screenRef} className="terminal-screen" role="log" aria-label="Terminal output" tabIndex={0}>
        {entries.map((entry) => (
          <div key={entry.id} className="terminal-entry">
            <p className="terminal-command">{entry.command}</p>
            {entry.lines.map((line) => (
              <p key={line.text}>{line.href ? <Link href={line.href}>{line.text}</Link> : line.text}</p>
            ))}
          </div>
        ))}
      </div>
      <form onSubmit={handleSubmit}>
        <input
          value={value}
          onChange={(event) => setValue(event.target.value)}
          onKeyDown={handleKeyDown}
          aria-label="Type a command"
          placeholder="Type help"
          autoCapitalize="none"
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          enterKeyHint="go"
        />
      </form>
      <div className="terminal-suggestions" role="group" aria-label="Run a command">
        {suggestions.map((command) => (
          <button key={command} type="button" onClick={() => run(command)}>{command}</button>
        ))}
      </div>
    </div>
  );
}
