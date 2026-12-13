'use client';

import { useEffect } from 'react';

// The theme's behaviour (GSAP, ScrollTrigger, Lenis, Taxi, cursor, colour toggle) lives in two bundles that
// were loaded with `defer` on the original site: vendor first, then app. app.min.js boots itself on load.
function load(src: string) {
  return new Promise<void>((resolve, reject) => {
    const s = document.createElement('script');
    s.src = src;
    s.onload = () => resolve();
    s.onerror = () => reject(new Error(`failed to load ${src}`));
    document.body.appendChild(s);
  });
}

export default function AppScripts() {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        entry.target.toggleAttribute('data-in-view', entry.isIntersecting);
      }
    }, { threshold: 0.12 });
    document.querySelectorAll('.catalysts__pass, .relay-hands, .relay-track, .motion-frame, .plans, .comparison-plans, .home-stories section, .reading-notes, .contact-info .item, .legal__item')
      .forEach(element => observer.observe(element));
    // Let the mark finish assembling even if scrolling stops mid-gesture.
    const mark = document.querySelector('.home .signature-parts');
    if (mark) {
      mark.setAttribute('data-ready', '');
      observer.observe(mark);
    }
    const replay = document.querySelector('.relay-replay');
    const marble = document.querySelector('.relay-marble');
    const restart = () => marble?.getAnimations().forEach(animation => {
      animation.currentTime = 0;
      animation.play();
    });
    replay?.addEventListener('click', restart);
    return () => {
      replay?.removeEventListener('click', restart);
      observer.disconnect();
      mark?.removeAttribute('data-ready');
    };
  }, []);

  useEffect(() => {
    const services = document.querySelector('.service-index');
    if (!services) return;

    // Closing a taller sibling can move the selected heading above the mobile header.
    const reveal = (event: Event) => {
      const row = event.target;
      if (!(row instanceof HTMLDetailsElement) || !row.open || !matchMedia('(max-width: 800px)').matches) return;
      const bounds = (row.parentElement ?? row).getBoundingClientRect();
      if (bounds.top < 76 || bounds.bottom > innerHeight - 72) {
        row.scrollIntoView({ block: 'start', behavior: 'instant' });
      }
    };
    // Ignore touch and wait for intent when the pointer crosses several headings.
    const hover = matchMedia('(hover: hover) and (pointer: fine)');
    const events = new AbortController();
    const { signal } = events;
    let timer: number | undefined;
    const cancel = () => window.clearTimeout(timer);
    services.querySelectorAll<HTMLDetailsElement>('.service-row details').forEach(row => {
      const summary = row.querySelector('summary');
      if (!summary) return;
      summary.addEventListener('pointerenter', event => {
        if (event.pointerType !== 'mouse' || !hover.matches || row.open) return;
        cancel();
        timer = window.setTimeout(() => {
          if (summary.matches(':hover') && !services.querySelector('details a:focus-visible')) {
            row.open = true;
          }
        }, 130);
      }, { signal });
      summary.addEventListener('pointerleave', cancel, { signal });
      summary.addEventListener('pointerdown', cancel, { signal });
      summary.addEventListener('keydown', cancel, { signal });
    });
    services.addEventListener('toggle', reveal, { capture: true, signal });
    return () => {
      cancel();
      events.abort();
    };
  }, []);

  useEffect(() => {
    const menu = document.querySelector<HTMLDetailsElement>('.mobile-nav');
    function dismiss(event: Event) {
      if (!menu?.open) return;
      if (event instanceof KeyboardEvent) {
        if (event.key !== 'Escape') return;
        menu.querySelector('summary')?.focus();
      } else if (menu.contains(event.target as Node)) return;
      menu.open = false;
    }
    const controller = new AbortController();
    for (const name of ['keydown', 'pointerdown', 'focusin']) {
      document.addEventListener(name, dismiss, { signal: controller.signal });
    }
    // Let the browser handle these fragments before the legacy page router sees them.
    document.addEventListener('click', event => {
      if (event.target instanceof Element && event.target.closest('.legal__heading a, .skip-link, .project-tools a[href^="#"], .price-note a[href^="#"], .service-index a[href="#pricing"], .apf-link[href="/capabilities#pricing"]')) {
        event.stopPropagation();
      }
    }, { capture: true, signal: controller.signal });
    const header = document.documentElement;
    const markScroll = () => header.toggleAttribute('data-scrolled', window.scrollY > 56);
    markScroll();
    window.addEventListener('scroll', markScroll, { signal: controller.signal, passive: true });
    return () => {
      controller.abort();
      header.removeAttribute('data-scrolled');
    };
  }, []);

  useEffect(() => {
    const stage = document.querySelector<HTMLElement>('[data-section="studio"] main');
    if (!stage) return;
    const motion = matchMedia('(any-pointer: fine) and (prefers-reduced-motion: no-preference)');
    let frame = 0;
    const center = () => {
      cancelAnimationFrame(frame);
      stage.style.removeProperty('--studio-x');
      stage.style.removeProperty('--studio-y');
    };
    const follow = (event: PointerEvent) => {
      if (!motion.matches || event.pointerType === 'touch') return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        stage.style.setProperty('--studio-x', String(2 * event.clientX / innerWidth - 1));
        stage.style.setProperty('--studio-y', String(2 * event.clientY / innerHeight - 1));
      });
    };
    const events = new AbortController();
    const options = { signal: events.signal };
    window.addEventListener('pointermove', follow, options);
    document.documentElement.addEventListener('pointerleave', center, options);
    window.addEventListener('blur', center, options);
    motion.addEventListener('change', center, options);
    return () => {
      events.abort();
      center();
    };
  }, []);

  useEffect(() => {
    const shapes = document.querySelector<HTMLElement>('.component--hero-studio .sticky');
    const boundary = document.querySelector('.component--block-4 .second');
    if (!shapes || !boundary) return;
    const sync = () => {
      const distance = boundary.getBoundingClientRect().top - window.innerHeight;
      shapes.style.opacity = String(Math.min(1, Math.max(0, distance / 180)));
      shapes.style.visibility = distance <= 0 ? 'hidden' : '';
    };
    sync();
    window.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', sync);
    return () => {
      window.removeEventListener('scroll', sync);
      window.removeEventListener('resize', sync);
    };
  }, []);

  useEffect(() => {
    const panel = document.querySelector<HTMLDialogElement>('#studio-talk');
    const copy = panel?.querySelector<HTMLButtonElement>('[data-copy-email]');
    const pointer = panel?.querySelector<HTMLElement>('.talk-pointer');
    const address = panel?.querySelector<HTMLElement>('[data-address]');
    if (!panel || !copy || !pointer || !address) return;

    // A modal sits in the browser's top layer, above the page cursor.
    const hidePointer = () => panel.removeAttribute('data-pointing');
    const movePointer = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return hidePointer();
      pointer.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
      panel.toggleAttribute('data-pointing', true);
    };

    function openContact(event: MouseEvent) {
      if (!(event.target instanceof Element) || event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      if (event.target.closest('[data-contact-page]')) return;
      if (!event.target.closest('a[href="/contact"], a[href="/contact/"]')) return;
      event.preventDefault();
      panel?.showModal();
    }
    let timer: number | undefined;
    let attempt = 0;
    const reset = () => {
      attempt++;
      window.clearTimeout(timer);
      delete copy.dataset.result;
      copy.textContent = 'Copy email';
    };
    const copyEmail = async () => {
      reset();
      const current = attempt;
      try {
        await navigator.clipboard.writeText(address.textContent!);
        if (current !== attempt || !panel.open) return;
        copy.dataset.result = 'success';
        copy.textContent = '✓ Email copied';
        timer = window.setTimeout(reset, 2200);
      } catch {
        if (current !== attempt || !panel.open) return;
        const range = document.createRange();
        range.selectNodeContents(address);
        const selection = window.getSelection();
        selection?.removeAllRanges();
        selection?.addRange(range);
        copy.dataset.result = 'manual';
        copy.textContent = 'Copy the highlighted address';
      }
    };
    const close = () => { hidePointer(); reset(); };
    const events = new AbortController();
    const options = { signal: events.signal };
    panel.addEventListener('pointermove', movePointer, options);
    panel.addEventListener('pointerleave', hidePointer, options);
    panel.addEventListener('pointercancel', hidePointer, options);
    panel.addEventListener('keydown', hidePointer, options);
    window.addEventListener('blur', hidePointer, options);
    document.addEventListener('click', openContact);
    copy.addEventListener('click', copyEmail);
    panel.addEventListener('close', close);
    return () => {
      document.removeEventListener('click', openContact);
      copy.removeEventListener('click', copyEmail);
      panel.removeEventListener('close', close);
      events.abort();
      close();
    };
  }, []);

  useEffect(() => {
    // note: window.app is also the <div id="app"> element, so it can't be used as a "booted" flag
    const w = window as unknown as { __edithBooting?: boolean };
    if (w.__edithBooting) return;
    w.__edithBooting = true;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.querySelectorAll('video[autoplay-onscroll]').forEach(video => video.removeAttribute('autoplay-onscroll'));
    }
    history.scrollRestoration = 'manual';
    // Let the server-rendered page paint before the motion runtime initializes.
    requestAnimationFrame(() => requestAnimationFrame(() => {
      load('/js/vendor.min.js').then(() => load('/js/app.min.js')).catch(console.error);
    }));
  }, []);

  return null;
}
