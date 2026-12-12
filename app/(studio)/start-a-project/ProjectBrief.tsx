'use client';

import { useState } from 'react';
import { site } from '@/lib/site';

export default function ProjectBrief() {
  const [idea, setIdea] = useState('');
  const [timing, setTiming] = useState('');
  const body = ['Hi Kevin,', idea.trim(), timing.trim() && 'Timing: ' + timing.trim()].filter(Boolean).join('\n\n');

  return (
    <section className="edition project-brief">
      <small>Start a project</small>
      <h1>What’s on your mind?</h1>
      <p>Write a few lines for Kevin. Leave anything you haven’t figured out yet.</p>
      <label>What would you like someone to be able to do?
        <textarea rows={3} maxLength={600} value={idea} onChange={event => setIdea(event.target.value)}
          placeholder="I’d like people to compare our two plans without needing a call." />
      </label>
      <label>Is there a date we should know about? (optional)
        <input maxLength={80} value={timing} onChange={event => setTiming(event.target.value)} placeholder="We open in September." />
      </label>
      <a className="edition-link" href={`mailto:${site.email}?subject=Project%20enquiry&body=${encodeURIComponent(body)}`} data-taxi-ignore="">Open email draft ↗</a>
      <a className="edition-link" href="https://calendly.com/hello-edithstudio/30min" target="_blank" rel="noopener noreferrer">Book 30 minutes ↗</a>
      <p className="brief-help">You’ll review and send the message in your email app. If it doesn’t open, write to {site.email}.</p>
    </section>
  );
}
