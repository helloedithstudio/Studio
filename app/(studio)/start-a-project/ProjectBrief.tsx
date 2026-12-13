'use client';

import { packages } from '@/lib/packages';
import { useEffect, useRef, useState } from 'react';
import { site } from '@/lib/site';

export default function ProjectBrief() {
  const [idea, setIdea] = useState('');
  useEffect(() => {
    const id = new URLSearchParams(location.search).get('package');
    const plan = packages.find(item => item.id === id);
    if (plan) setIdea('I’m interested in ' + plan.title + '. ');
  }, []);
  const [timing, setTiming] = useState('');
  const [feedback, setFeedback] = useState('');
  const manual = useRef<HTMLTextAreaElement>(null);
  const body = ['Hi Kevin,', idea.trim(), timing.trim() && 'Timing: ' + timing.trim()].filter(Boolean).join('\n\n');

  async function copyDraft() {
    try {
      await navigator.clipboard.writeText(body);
      setFeedback('Draft copied');
    } catch {
      setFeedback('Copy the selected text below');
      manual.current?.select();
    }
  }

  return (
    <section className="edition project-brief">
      <small>Start a project</small>
      <h1>What’s on your mind?</h1>
      <p>Write a few lines for Kevin. Leave anything you haven’t figured out yet.</p>
      <label>What would you like someone to be able to do?
        <textarea rows={3} maxLength={600} value={idea} onChange={event => { setIdea(event.target.value); setFeedback(''); }}
          placeholder="I’d like people to compare our two plans without needing a call." />
        <span className="brief-count">{idea.length} / 600</span>
      </label>
      <label>Is there a date we should know about? (optional)
        <input maxLength={80} value={timing} onChange={event => { setTiming(event.target.value); setFeedback(''); }} placeholder="We open in September." />
      </label>
      <a className="edition-link" href={`mailto:${site.email}?subject=Project%20enquiry&body=${encodeURIComponent(body)}`} data-taxi-ignore="">Open email draft ↗</a>
      <button className="edition-link copy-brief" type="button" onClick={copyDraft} disabled={!idea.trim() && !timing.trim()}>Copy draft</button>
      <a className="edition-link" href="https://calendly.com/hello-edithstudio/30min" target="_blank" rel="noopener noreferrer">Book 30 minutes ↗</a>
      <div role="status">{feedback}</div>
      {feedback.startsWith('Copy ') && <textarea ref={manual} autoFocus readOnly aria-label="Draft for manual copying"
        onFocus={event => event.target.select()} rows={5} value={body} />}
      <noscript>Copy the text you wrote into your email app to send it.</noscript>
      <p className="brief-help">You’ll review and send the message in your email app. If it doesn’t open, write to {site.email}.</p>
    </section>
  );
}
