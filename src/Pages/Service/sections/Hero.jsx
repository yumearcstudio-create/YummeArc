import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { ContextAPI } from '../../../GlobalProvider/ContextAPI';
export default function Hero() {
  const {setIsFormOpen} = useContext(ContextAPI);
  return <section className="ya-legacy-hero ya-wrap"><div>
    <p className="ya-kicker">Custom creative services</p>
    <h1>Build a world<br/>that feels <em>like you.</em></h1>
    <p className="ya-lead">From the character you stream as to the screens and emotes your community sees, we create original work around your lore, your references and your style.</p>
    <div className="ya-actions"><button className="ya-button" onClick={() => setIsFormOpen(true)}>Discuss your idea ↗</button><Link to="/portfolio" className="ya-outline">See our work</Link></div>
    <a className="ya-text-link" href="#custom-live2d">Explore services ↓</a>
  </div><figure><img src="/artwork/starlight-encore.webp" alt="Custom star-themed VTuber model, Starlight Encore"/><figcaption>Starlight Encore · Character design</figcaption></figure></section>;
}
