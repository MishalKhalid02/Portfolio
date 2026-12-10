'use client';
import { useEffect } from 'react';

/** Progressive enhancements: hero tilt, exclusive project accordion, scroll reveal, nav highlight. */
export default function Interactions() {
  useEffect(() => {
    const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
    const cleanups: Array<() => void> = [];

    // Hero tilt
    const card = document.getElementById('card');
    const stage = document.getElementById('stage');
    if (card && stage && !calm) {
      let tx = 0, ty = 0, cx = 0, cy = 0, hover = false, t = 0, raf = 0;
      const clamp = (v: number) => Math.max(-0.7, Math.min(0.7, v));
      const move = (e: PointerEvent) => {
        const b = card.getBoundingClientRect();
        const x = (e.clientX - b.left) / b.width - 0.5, y = (e.clientY - b.top) / b.height - 0.5;
        hover = true; ty = clamp(x) * 14; tx = -clamp(y) * 10;
      };
      const leave = () => { hover = false; };
      stage.addEventListener('pointermove', move); stage.addEventListener('pointerleave', leave);
      const loop = () => {
        t += 0.016;
        if (!hover) { tx = Math.sin(t * 0.8) * 2; ty = Math.sin(t * 0.6) * 5; }
        cx += (tx - cx) * 0.09; cy += (ty - cy) * 0.09;
        card.style.transform = `rotateX(${cx.toFixed(2)}deg) rotateY(${cy.toFixed(2)}deg)`;
        raf = requestAnimationFrame(loop);
      };
      loop();
      cleanups.push(() => { cancelAnimationFrame(raf); stage.removeEventListener('pointermove', move); stage.removeEventListener('pointerleave', leave); });
    }

    // Accordion: one open at a time, animated, scrolls to the opened item
    const items = Array.from(document.querySelectorAll<HTMLDetailsElement>('#work details'));
    const run = (d: HTMLDetailsElement, open: boolean) => new Promise<void>((res) => {
      const b = d.querySelector('ul') as HTMLElement;
      if (open) d.open = true;
      if (calm) { if (!open) d.open = false; return res(); }
      const h = b.scrollHeight; b.style.overflow = 'hidden';
      const a = b.animate(
        [{ height: `${open ? 0 : h}px`, opacity: open ? 0 : 1 }, { height: `${open ? h : 0}px`, opacity: open ? 1 : 0 }],
        { duration: 380, easing: 'cubic-bezier(.22,.8,.25,1)', fill: 'forwards' });
      let done = false;
      const end = () => { if (done) return; done = true; if (!open) d.open = false; b.style.overflow = ''; a.cancel(); res(); };
      a.onfinish = end; a.oncancel = end;
    });
    let busy = false;
    items.forEach((d) => {
      const s = d.querySelector('summary') as HTMLElement;
      const onClick = (e: Event) => {
        e.preventDefault(); if (busy) return; busy = true;
        if (d.open) { run(d, false).then(() => { busy = false; }); return; }
        Promise.all([...items.filter((o) => o !== d && o.open).map((o) => run(o, false)), run(d, true)])
          .then(() => { busy = false; d.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' }); });
      };
      s.addEventListener('click', onClick);
      cleanups.push(() => s.removeEventListener('click', onClick));
    });

    // Scroll reveal and nav highlight
    const secs = Array.from(document.querySelectorAll<HTMLElement>('.sec'));
    const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('nav a[href^="#"]:not(.mk)'));
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((es) => es.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      }), { threshold: 0.08 });
      const spy = new IntersectionObserver((es) => es.forEach((e) => {
        if (!e.isIntersecting) return;
        links.forEach((l) => l.removeAttribute('aria-current'));
        links.find((l) => l.getAttribute('href') === `#${e.target.id}`)?.setAttribute('aria-current', 'true');
      }), { rootMargin: '-40% 0px -55% 0px' });
      secs.forEach((s) => { io.observe(s); spy.observe(s); });
      cleanups.push(() => { io.disconnect(); spy.disconnect(); });
    } else secs.forEach((s) => s.classList.add('in'));

    // Header hairline once scrolled
    const bar = document.querySelector('.top');
    const onScroll = () => bar?.classList.toggle('scrolled', scrollY > 8);
    addEventListener('scroll', onScroll, { passive: true }); onScroll();
    cleanups.push(() => removeEventListener('scroll', onScroll));

    return () => cleanups.forEach((c) => c());
  }, []);
  return null;
}
