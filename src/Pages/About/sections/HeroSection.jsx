import React from 'react';
import TrustPilotBadge from '../../../components/TrustPilotBadge';
export default function HeroSection() {
  return <section className="ya-legacy-hero ya-wrap"><div>
    <p className="ya-kicker">The YumeArc studio</p>
    <h1>Artists who<br/>care about <em>your character.</em></h1>
    <p className="ya-lead">We create custom VTuber models, illustrations, stream visuals and identity assets. Every piece is developed from the creator's ideas, with real artists and no AI-generated artwork or pre-made templates.</p>
    <div className="ya-actions"><a className="ya-button" href="#verified-artists">Meet &amp; verify our artists ↓</a><TrustPilotBadge/></div>
  </div><figure><img src="/artwork/hearth-beyond-storm.webp" alt="A hand-created fantasy environment illustration"/><figcaption>A Hearth Beyond the Storm · Environment art</figcaption></figure></section>;
}
