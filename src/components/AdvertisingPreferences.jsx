import React, { useEffect, useRef, useState } from 'react';
import { PREFERENCE_KEY, PREFERENCES_EVENT, xPixel } from '../utils/xPixel';
import './advertising-preferences.css';

export default function AdvertisingPreferences() {
  const [preference, setPreference] = useState(() => xPixel.preference());
  const [manualOpen, setManualOpen] = useState(() => new URLSearchParams(window.location.search).get('privacy') === 'preferences');
  const panel = useRef(null);

  useEffect(() => {
    const sync = () => { xPixel.sync(); setPreference(xPixel.preference()); };
    const storage = e => { if (e.key === PREFERENCE_KEY || e.key === null) sync(); };
    const open = () => setManualOpen(true);
    sync();
    window.addEventListener('storage', storage);
    window.addEventListener('focus', sync);
    window.addEventListener(PREFERENCES_EVENT, open);
    return () => {
      window.removeEventListener('storage', storage);
      window.removeEventListener('focus', sync);
      window.removeEventListener(PREFERENCES_EVENT, open);
    };
  }, []);

  useEffect(() => {
    if (manualOpen) panel.current?.focus();
  }, [manualOpen]);

  const decide = value => {
    xPixel.choose(value);
    setPreference(xPixel.preference());
    setManualOpen(false);
  };

  if (!manualOpen && preference !== null) return null;
  const gpc = xPixel.gpc();
  return <section className="ya-ad-preferences" ref={panel} tabIndex={-1} aria-label="Advertising privacy preferences">
    <h2>Advertising privacy</h2>
    {gpc ? <>
      <p>Your browser's privacy signal is on. X advertising tracking is disabled.</p>
      <button type="button" onClick={() => setManualOpen(false)}>Close</button>
    </> : <>
      <p>May we allow X to use cookies and website activity to measure and improve our ads? Your choice won't affect browsing, chat or commission requests. <a href="/privacy">Privacy Policy</a></p>
      {manualOpen && preference && <p className="ya-ad-current">Current choice: {preference === 'accepted' ? 'Allowed' : 'Declined'}</p>}
      <div className="ya-ad-actions">
        <button type="button" onClick={() => decide('declined')}>Decline</button>
        <button type="button" onClick={() => decide('accepted')}>Allow</button>
      </div>
    </>}
  </section>;
}
