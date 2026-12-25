'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { searchCommands, type Command } from '@/lib/commands';
import { site } from '@/lib/site';

export const OPEN_PALETTE = 'open-command-palette';

export function CommandPalette() {
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const [notice, setNotice] = useState('');
  const results = searchCommands(query);

  useEffect(() => {
    function open() {
      if (dialogRef.current?.open) return;
      setQuery('');
      setActive(0);
      setNotice('');
      dialogRef.current?.showModal();
    }
    function onKey(event: globalThis.KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        if (dialogRef.current?.open) dialogRef.current.close();
        else open();
      }
    }
    window.addEventListener(OPEN_PALETTE, open);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener(OPEN_PALETTE, open);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  useEffect(() => {
    document.getElementById(`command-${results[active]?.id}`)?.scrollIntoView?.({ block: 'nearest' });
  }, [active, results]);

  async function run(command: Command) {
    if (command.action === 'copy-email') {
      try {
        await navigator.clipboard.writeText(site.email);
        setNotice('Email address copied.');
      } catch {
        setNotice(`Couldn’t copy it. The address is ${site.email}`);
      }
      return;
    }
    dialogRef.current?.close();
    if (!command.href) return;
    if (command.href.endsWith('.pdf')) window.open(command.href, '_blank', 'noopener');
    else router.push(command.href);
  }

  function handleKeyDown(event: KeyboardEvent) {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const step = event.key === 'ArrowDown' ? 1 : -1;
      if (results.length) setActive((value) => (value + step + results.length) % results.length);
    } else if (event.key === 'Enter' && results[active]) {
      event.preventDefault();
      void run(results[active]);
    }
  }

  return (
    <dialog
      ref={dialogRef}
      className="palette"
      aria-label="Quick search"
      onClick={(event) => { if (event.target === event.currentTarget) event.currentTarget.close(); }}
    >
      <div className="palette-body">
        <input
          role="combobox"
          aria-label="Search pages, projects and actions"
          aria-expanded="true"
          aria-controls="palette-results"
          aria-activedescendant={results[active] ? `command-${results[active].id}` : undefined}
          placeholder="Search pages, projects or tools"
          autoComplete="off"
          spellCheck={false}
          autoFocus
          value={query}
          onChange={(event) => { setQuery(event.target.value); setActive(0); setNotice(''); }}
          onKeyDown={handleKeyDown}
        />
        <div id="palette-results" role="listbox" aria-label="Results">
          {results.map((command, index) => (
            <div
              key={command.id}
              id={`command-${command.id}`}
              role="option"
              aria-selected={index === active}
              onPointerMove={() => setActive(index)}
              onClick={() => void run(command)}
            >
              {command.label}<span>{command.group}</span>
            </div>
          ))}
        </div>
        {results.length === 0 && <p>No match for “{query}”. Try a tool such as Python, or a page name.</p>}
        <p role="status" className="palette-notice">{notice}</p>
      </div>
    </dialog>
  );
}
