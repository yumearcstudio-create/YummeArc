import React, { useContext, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import MainNav from '../../Common/Navbar/MainNav';
import Footer from '../../Common/Footer/Footer';
import CommissionForm from '../../Common/ComissionForm';
import TrustPilotBadge from '../../components/TrustPilotBadge';
import ProcessShowcase from '../../components/ProcessShowcase';
import { ContextAPI } from '../../GlobalProvider/ContextAPI';
import chibi from '../../Assets/Images/portfolio/stream-identity/lumi-dragon-chibi-panels.webp';
const art = '/artwork/';

export default function Home() {
  const { setIsFormOpen } = useContext(ContextAPI);
  const { hash } = useLocation();
  const start = () => setIsFormOpen(true);
  useEffect(() => {
    document.title = 'YumeArc Studio | Custom VTuber Models & Artwork';
    const frame=requestAnimationFrame(()=>hash?document.getElementById(hash.slice(1))?.scrollIntoView():window.scrollTo(0,0));
    return ()=>cancelAnimationFrame(frame);
  }, [hash]);
  return <div className="ya-page ya-home">
    <MainNav/><CommissionForm/>
    <main>
      <section className="ya-hero ya-wrap">
        <div className="ya-hero-copy">
          <p className="ya-kicker">Custom art for VTubers &amp; streamers</p>
          <h1>Custom VTuber<br className="ya-desktop-break"/> models.<br/><em>Your lore, your look.</em></h1>
          <p className="ya-lead">Live2D models and rigging, PNGTubers and stream artwork, built from scratch around your character and lore.</p>
          <p className="ya-human"><span aria-hidden="true">✦</span> Drawn by real artists. No AI artwork or pre-made templates.</p>
          <div className="ya-actions"><button className="ya-button" onClick={start}>Start a commission <span aria-hidden="true">↗</span></button><Link className="ya-outline" to="/portfolio">View portfolio</Link></div>
          <div className="ya-hero-trust"><TrustPilotBadge/><Link to="/about#verified-artists">Verify our artists ↗</Link></div>
        </div>
        <figure className="ya-hero-visual">
          <Link to="/portfolio#characters" className="ya-hero-frame" aria-label="View Starlight Encore and our character models">
            <span className="ya-hero-ring" aria-hidden="true"/>
            <img className="ya-hero-detail" src={art+'starlight-encore.webp'} alt="Close-up of Starlight Encore, a custom purple and cyan star-themed VTuber character" fetchPriority="high"/>
            <div className="ya-hero-reference"><img src={art+'starlight-encore.webp'} alt="Full-body design of Starlight Encore"/></div>
          </Link>
          <figcaption><span>Starlight Encore</span><span>Custom character design ↗</span></figcaption>
        </figure>
      </section>

      <section className="ya-wrap ya-section" aria-labelledby="selected-title">
        <div className="ya-section-head"><div><h2 id="selected-title">A world of <em>your own.</em></h2><p>From your character to every detail your community sees.</p></div><Link className="ya-text-link" to="/portfolio">Explore all projects ↗</Link></div>
        <div className="ya-home-work">
          <Link className="ya-work-link ya-work-tall" to="/portfolio#characters"><div className="ya-work-image"><img loading="lazy" src={art+'velvet-stray.webp'} alt="The Velvet Stray, black-haired cat-eared character in a red vest"/></div><div className="ya-work-caption"><strong>The Velvet Stray</strong><span>Character model ↗</span></div></Link>
          <Link className="ya-work-link" to="/portfolio#worlds"><div className="ya-work-image"><img loading="lazy" src={art+'stay-tuned-ch02.webp'} alt="Retro arcade broadcast screen featuring a prize showcase"/></div><div className="ya-work-caption"><strong>Stay Tuned!</strong><span>Stream screens ↗</span></div></Link>
          <Link className="ya-work-link" to="/portfolio#worlds"><div className="ya-work-image"><img loading="lazy" src={art+'hearth-beyond-storm.webp'} alt="A glowing cottage on a floating island in a stormy sky"/></div><div className="ya-work-caption"><strong>A Hearth Beyond the Storm</strong><span>Environment art ↗</span></div></Link>
          <Link className="ya-work-link ya-work-square" to="/portfolio#identity"><div className="ya-work-image"><img loading="lazy" src={art+'crescent-mischief.webp'} alt="Purple-haired anime portrait with a cat companion"/></div><div className="ya-work-caption"><strong>Crescent Mischief</strong><span>Profile art ↗</span></div></Link>
          <Link className="ya-work-link ya-work-square" to="/portfolio#identity"><div className="ya-work-image"><img loading="lazy" src={chibi} alt="Custom dragon-themed chibi stream panels"/></div><div className="ya-work-caption"><strong>Dragon Chibi Panels</strong><span>Stream identity ↗</span></div></Link>
        </div>
      </section>
      <ProcessShowcase/>
      <section className="ya-wrap ya-section ya-services-home">
        <div><h2>Every part of<br/>your <em>next arc.</em></h2><p className="ya-lead">First debut, model redesign, or a whole new stream identity? Start with a single commission or build a connected set of assets.</p><Link className="ya-text-link" to="/service">All services ↗</Link></div>
        <div className="ya-service-rows">
          {[
            ['Character models','Live2D artwork & rigging, 3D models, PNGTubers and chibi characters.','/portfolio#characters','starlight-encore.webp'],
            ['Stream identity','Profile art, emotes, badges, banners and custom panels.','/portfolio#identity','crimson-lily-familiar.webp'],
            ['Stream worlds & motion','Stream screens, intros, animations and illustrated environments.','/portfolio#worlds','hearth-beyond-storm.webp']
          ].map(([title,desc,to,src]) => <Link key={title} to={to} className="ya-service-row"><img loading="lazy" src={art+src} alt=""/><div><h3>{title}</h3><p>{desc}</p></div><span aria-hidden="true">↗</span></Link>)}
        </div>
      </section>
      <section className="ya-wrap ya-section ya-community">
        <div><h2>Meet the people<br/>behind the art.</h2><p>Get to know our artists and see independent feedback from creators who have commissioned us. If you want to verify an account before sharing your references or paying, our official team list is always here.</p><div className="ya-review-link"><TrustPilotBadge/><p>See customer experiences on the independent review platform.</p></div><div className="ya-actions"><Link to="/about#verified-artists" className="ya-outline">Meet &amp; verify our artists ↗</Link><a className="ya-text-link" href="https://discord.gg/f8Y8yrVNdP" target="_blank" rel="noreferrer">Join our Discord ↗</a></div></div>
        <div className="ya-commission-callout"><img src={art+'crimson-lily-familiar.webp'} loading="lazy" alt="" aria-hidden="true"/><div><h3>Have a character in mind?</h3><p>Bring your lore, a moodboard or just a rough idea. We'll talk through the design and quote together.</p><button className="ya-button" onClick={start}>Let's talk about it ↗</button></div></div>
      </section>
    </main><Footer/>
  </div>;
}
