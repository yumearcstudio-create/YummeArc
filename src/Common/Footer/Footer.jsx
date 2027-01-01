import React from 'react';
import { Link } from 'react-router-dom';
import logo from '../../Assets/Images/logo1.png';
import TrustPilotBadge from '../../components/TrustPilotBadge';
import { PREFERENCES_EVENT } from '../../utils/xPixel';
export default function Footer() {
  return <footer className="ya-footer"><div className="ya-wrap ya-footer-grid">
    <div><Link to="/" aria-label="YumeArc home"><img className="ya-footer-logo" src={logo} alt="YumeArc"/></Link><p>Original artwork for your virtual world.</p><TrustPilotBadge/></div>
    <div><h2>Explore</h2><Link to="/portfolio">Portfolio</Link><Link to="/service">Services</Link><Link to="/vtuber-model-commission">VTuber model commissions</Link><Link to="/live2d-rigging">Live2D rigging</Link><Link to="/pngtuber-commission">PNGTuber commissions</Link><Link to="/twitch-emotes-badges">Twitch emotes &amp; badges</Link><Link to="/commission">How to commission</Link><Link to="/about#verified-artists">Verify an artist</Link><a href="/privacy">Privacy Policy</a><button type="button" className="ya-cookie-link" onClick={() => window.dispatchEvent(new Event(PREFERENCES_EVENT))}>Advertising privacy choices</button></div>
    <div><h2>Find us</h2><a href="mailto:studio@yumearc.com">studio@yumearc.com</a><a href="https://discord.gg/f8Y8yrVNdP" target="_blank" rel="noreferrer">Discord ↗</a><a href="https://x.com/yumearcstudio?s=21" target="_blank" rel="noreferrer">X / Twitter ↗</a><a href="https://linktr.ee/yumearc.studio" target="_blank" rel="noreferrer">All official links ↗</a></div>
  </div><div className="ya-wrap ya-footer-bottom"><span>© {new Date().getFullYear()} YumeArc. All rights reserved.</span><span>Operated by <a href="https://devxcloud.com" target="_blank" rel="noreferrer">DevXCloud LLC</a></span></div></footer>;
}
