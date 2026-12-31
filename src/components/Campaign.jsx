import React, { useContext, useEffect, useRef, useState } from 'react';
import { ContextAPI } from '../GlobalProvider/ContextAPI';
import { saleState } from './campaign';

const KEY = 'yumearc-new-year-2027-seen';
const format = n => String(n).padStart(2, '0');
export function useSale() {
  const [sale, setSale] = useState(() => saleState());
  useEffect(() => {
    const id = setInterval(() => setSale(saleState()), 1000);
    return () => clearInterval(id);
  }, []);
  return sale;
}
export function SaleBanner() {
  const sale = useSale();
  if (sale.phase === 'ended') return null;
  return <button className="ya-sale-bar" onClick={() => window.dispatchEvent(new Event('yumearc-sale-open'))}>
    <span>New Year Offer · <b>35% off all services</b></span><span className="ya-sale-bar-detail">{sale.phase === 'upcoming' ? 'Starts Jan 1' : `${sale.days}d ${format(sale.hours)}h ${format(sale.minutes)}m left`} <span aria-hidden="true">↗</span></span>
  </button>;
}
export function SaleDetails({ sale }) {
  return <><p className="ya-sale-dates">January 1–15, 2027 · UTC</p>
    <p>Reserve at the sale price with at least 20% of your discounted quote before the offer ends.</p>
    <p className="ya-fine">Ends January 16 at 00:00 UTC. We agree on the remaining payment schedule together.</p></>;
}
export default function Campaign() {
  const sale = useSale();
  const { isFormOpen, setIsFormOpen } = useContext(ContextAPI);
  const dialog = useRef(null);
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let timer;
    const start = () => { timer = setTimeout(() => setReady(true), 3000); };
    if (document.readyState === 'complete') start();
    else window.addEventListener('load', start, { once: true });
    const manual = () => setOpen(true);
    window.addEventListener('yumearc-sale-open', manual);
    return () => { clearTimeout(timer); window.removeEventListener('load', start); window.removeEventListener('yumearc-sale-open', manual); };
  }, []);
  useEffect(() => {
    if (!ready || isFormOpen || sale.phase === 'ended') return;
    // Let visitors finish viewing an artwork or completing another dialog first.
    const attempt = () => {
      if (document.body.dataset.yaChatActive || document.querySelector('dialog[open]:not(.ya-sale-dialog)')) return;
      try {
        if (sessionStorage.getItem(KEY)) { setReady(false); return; }
        sessionStorage.setItem(KEY, '1');
      } catch {}
      setOpen(true);
      setReady(false);
    };
    attempt();
    const retry = setInterval(attempt, 400);
    return () => clearInterval(retry);
  }, [ready, isFormOpen, sale.phase]);
  useEffect(() => {
    const node = dialog.current;
    if (open && !isFormOpen && sale.phase !== 'ended' && node && !node.open) node.showModal();
    else if (node?.open && (!open || isFormOpen || sale.phase === 'ended')) node.close();
  }, [open, isFormOpen, sale.phase]);
  const dismiss = () => { setOpen(false); try { sessionStorage.setItem(KEY, '1'); } catch {} };
  if (sale.phase === 'ended') return null;
  return <dialog ref={dialog} className="ya-dialog ya-sale-dialog" aria-labelledby="sale-title" onCancel={dismiss} onClose={dismiss} onClick={e => { if (e.target === dialog.current) dismiss(); }}>
    <div className="ya-sale-layout">
      <div className="ya-sale-art"><img src="/artwork/crescent-mischief.webp" alt="Crescent Mischief, a custom profile illustration" /></div>
      <div className="ya-sale-body">
        <button className="ya-close" aria-label="Close sale" onClick={dismiss}>×</button>
        <p className="ya-kicker">New Year 2027</p><h2 id="sale-title">New year, new arc.</h2>
        <p className="ya-sale-offer">35% <span>OFF</span></p>
        <p className="ya-sale-subtitle">{sale.phase === 'upcoming' ? 'All custom services. Starts in:' : 'All custom services. Ends in:'}</p>
        <div className="ya-countdown" aria-label={`${sale.days} days, ${sale.hours} hours, ${sale.minutes} minutes remaining`}>
          {[['Days', sale.days], ['Hours', sale.hours], ['Min', sale.minutes], ['Sec', sale.seconds]].map(([label, value]) => <div key={label}><strong>{format(value)}</strong><small>{label}</small></div>)}
        </div>
        <SaleDetails sale={sale}/>
        <button className="ya-button" onClick={() => { dismiss(); setIsFormOpen(true); }}>{sale.phase === 'upcoming' ? 'Plan your commission' : 'Request a sale quote'}</button>
        <button className="ya-text-button" onClick={dismiss}>Keep exploring</button>
      </div>
    </div>
  </dialog>;
}
