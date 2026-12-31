import React, { useContext, useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { FiMessageCircle, FiX } from 'react-icons/fi';
import { ContextAPI } from '../GlobalProvider/ContextAPI';
import { saleState } from './campaign';
import './live-chat.css';

const WIDGET = '6b3660422a92354399db98c9/1kb66g1ql';
const EMBED = 'https://embed.tawk.to/' + WIDGET;
const DIRECT_CHAT = 'https://tawk.to/chat/' + WIDGET;
const PULSE_KEY = 'yumearc-chat-pulse-seen';
const SALE_KEY = 'yumearc-new-year-2027-seen';
const otherDialogOpen = () => !!document.querySelector('dialog[open], .ya-menu-open, .ya-page-loading');

function readSession(key) {
  try { return sessionStorage.getItem(key); } catch { return null; }
}
function writeSession(key) {
  try { sessionStorage.setItem(key, '1'); } catch {}
}

export default function LiveChat() {
  const { isFormOpen } = useContext(ContextAPI);
  const { pathname } = useLocation();
  const [blocked, setBlocked] = useState(otherDialogOpen);
  const [phase, setPhase] = useState('idle');
  const [pulse, setPulse] = useState(false);
  const [unread, setUnread] = useState(false);
  const desiredOpen = useRef(false);
  const opened = useRef(false);
  const ready = useRef(false);
  const loadTimer = useRef(null);
  const hasPulsed = useRef(!!readSession(PULSE_KEY));
  const hidden = blocked || isFormOpen;
  const hiddenRef = useRef(hidden);
  hiddenRef.current = hidden;

  function releaseChat() {
    desiredOpen.current = false;
    opened.current = false;
    delete document.body.dataset.yaChatActive;
    clearTimeout(loadTimer.current);
  }

  useEffect(() => {
    const update = () => setBlocked(otherDialogOpen());
    update();
    const observer = new MutationObserver(update);
    observer.observe(document.getElementById('root'), {
      subtree: true, childList: true, attributes: true, attributeFilter: ['open', 'class'],
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (hidden && desiredOpen.current) {
      releaseChat();
      if (ready.current) window.Tawk_API?.hideWidget?.();
      setPhase('idle');
    }
  }, [hidden]);

  useEffect(() => {
    if (hidden || phase !== 'idle' || hasPulsed.current) return;
    // Let the timed sale appear first, and wait until any competing dialog closes.
    const timer = setInterval(() => {
      if (saleState().phase !== 'ended' && !readSession(SALE_KEY)) return;
      if (otherDialogOpen()) return;
      hasPulsed.current = true;
      writeSession(PULSE_KEY);
      setPulse(true);
      clearInterval(timer);
    }, 900);
    return () => clearInterval(timer);
  }, [hidden, phase, pathname]);

  function fail() {
    releaseChat();
    if (ready.current) window.Tawk_API?.hideWidget?.();
    setPhase('error');
  }

  function openChat() {
    if (hiddenRef.current || desiredOpen.current) return;
    desiredOpen.current = true;
    document.body.dataset.yaChatActive = '1';
    hasPulsed.current = true;
    writeSession(PULSE_KEY);
    setPulse(false);
    setUnread(false);
    setPhase('loading');
    loadTimer.current = setTimeout(() => {
      if (desiredOpen.current && !opened.current) fail();
    }, 12000);
    const api = window.Tawk_API = window.Tawk_API || {};
    const markOpen = () => {
      if (!desiredOpen.current || hiddenRef.current) {
        api.hideWidget?.();
        return;
      }
      opened.current = true;
      clearTimeout(loadTimer.current);
      setPhase('open');
      setUnread(false);
    };
    const maximize = () => {
      if (!desiredOpen.current || hiddenRef.current) {
        api.hideWidget?.();
        return;
      }
      try {
        api.showWidget();
        api.maximize();
        if (api.isChatMaximized?.()) markOpen();
      } catch { fail(); }
    };
    if (ready.current) {
      maximize();
    } else if (!document.getElementById('ya-tawk-script')) {
      // Load the third-party service only when someone deliberately opens chat.
      api.customStyle = { zIndex: 80 };
      api.onBeforeLoad = () => {
        if (!desiredOpen.current || hiddenRef.current) api.hideWidget?.();
      };
      api.onLoad = () => {
        ready.current = true;
        maximize();
      };
      api.onChatMaximized = markOpen;
      api.onChatMinimized = () => {
        if (!opened.current) return;
        releaseChat();
        api.hideWidget?.();
        setPhase('idle');
      };
      api.onChatHidden = () => {
        if (!opened.current) return;
        releaseChat();
        setPhase('idle');
      };
      api.onChatMessageAgent = () => {
        if (!desiredOpen.current) setUnread(true);
      };
      window.Tawk_LoadStart = new Date();
      const script = document.createElement('script');
      script.id = 'ya-tawk-script';
      script.async = true;
      script.src = EMBED;
      script.charset = 'UTF-8';
      script.crossOrigin = 'anonymous';
      script.onerror = () => { script.remove(); fail(); };
      document.head.appendChild(script);
    }
  }

  if (hidden || phase === 'open') return null;
  return <div className="ya-chat-float">
    {phase === 'error' && <div className="ya-chat-fallback" role="status">
      <button type="button" className="ya-chat-close" aria-label="Close chat notice" onClick={() => setPhase('idle')}><FiX/></button>
      <strong>Chat couldn't connect.</strong>
      <a href={DIRECT_CHAT} target="_blank" rel="noopener noreferrer">Open chat in a new tab ↗</a>
      <a href="mailto:studio@yumearc.com">Email our team</a>
    </div>}
    <button type="button" className={'ya-chat-button' + (pulse ? ' ya-chat-pulse' : '')}
      onClick={openChat} disabled={phase === 'loading'} aria-label={unread ? 'Chat now, new reply' : 'Chat now with YumeArc'}
      aria-busy={phase === 'loading'} onAnimationEnd={() => setPulse(false)}>
      <FiMessageCircle aria-hidden="true"/>
      <span>{phase === 'loading' ? 'Connecting…' : unread ? 'New reply' : 'Chat now'}</span>
    </button>
  </div>;
}
