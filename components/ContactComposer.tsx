'use client';

import { useState } from 'react';
import { composeMail, topics } from '@/lib/mail';

/** Prepares an email in the visitor's own mail app. Nothing is sent from the site. */
export function ContactComposer() {
  const [topic, setTopic] = useState<string>(topics[0]);
  const [message, setMessage] = useState('');

  return (
    <div className="composer">
      <fieldset>
        <legend>What&apos;s it about?</legend>
        {topics.map((name) => (
          <label key={name}>
            <input type="radio" name="topic" value={name} checked={topic === name} onChange={() => setTopic(name)} />
            <span>{name}</span>
          </label>
        ))}
      </fieldset>
      <label className="composer-message">
        Your message
        <textarea rows={6} value={message} onChange={(event) => setMessage(event.target.value)} placeholder="What are you trying to solve?" />
      </label>
      <a className="btn btn-dark" href={composeMail(topic, message)}>Continue in your email app</a>
      <p>This opens a draft for you to check and send.</p>
    </div>
  );
}
