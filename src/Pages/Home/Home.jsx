import React, { useContext, useEffect } from 'react';
import { Link } from 'react-router-dom';
import MainNav from '../../Common/Navbar/MainNav';
import Footer from '../../Common/Footer/Footer';
import CommissionForm from '../../Common/ComissionForm';
import TrustPilotBadge from '../../components/TrustPilotBadge';
import { ContextAPI } from '../../GlobalProvider/ContextAPI';
import chibi from '../../Assets/Images/portfolio/stream-identity/lumi-dragon-chibi-panels.webp';
const art = '/artwork/';
export default function Home() {
  const { setIsFormOpen } = useContext(ContextAPI);
  const start = () => setIsFormOpen(true);
  useEffect(() => { window.scrollTo(0,0); }, []);
  return <div className="ya-page">
    <MainNav/><CommissionForm/>
    <main>
      <section className="ya-hero ya-wrap">
        <div className="ya-hero-copy">
          <p className="ya-kicker">For VTubers, streamers &amp; storytellers</p>
          <h1>Your next<br/>arc starts <em>here.</em></h1>
          <p className="ya-lead">Your character is more than a model. It's your lore, your world, and the face your community knows. We create it with you, from the first sketch to the final detail.</p>
          <div className="ya-actions"><button className="ya-button" onClick={start}>Start your commission <span aria-hidden="true">↗</span></button><Link className="ya-outline" to="/portfolio">Explore the portfolio</Link></div>
          <div className="ya-hero-trust"><TrustPilotBadge/><Link to="/about#verified-artists">Verify our artists ↗</Link></div>
          <p className="ya-human"><span aria-hidden="true">✦</span> Human-made artwork. No AI-generated art. No templates.</p>
        </div>
        <figure className="ya-hero-visual">
          <div className="ya-hero-frame"><div className="ya-orbit" aria-hidden="true"/><span className="ya-hero-star" aria-hidden="true">✦</span><img src={art+'starlight-encore.webp'} alt="Starlight Encore, a purple and cyan star-themed custom VTuber design" fetchPriority="high"/></div>
          <figcaption><span>Starlight Encore</span><span>Custom character design</span></figcaption>
        </figure>
      </section>
      <section className="ya-wrap ya-section" aria-labelledby="selected-title">
        <div className="ya-section-head"><div><p className="ya-kicker">The studio's work</p><h2 id="selected-title">Different worlds.<br/>Different stories.</h2></div><Link className="ya-text-link" to="/portfolio">Explore all projects ↗</Link></div>
        <div className="ya-home-work">
          <Link className="ya-work-link ya-work-tall" to="/portfolio#characters"><div className="ya-work-image"><img loading="lazy" src={art+'velvet-stray.webp'} alt="The Velvet Stray, black-haired cat-eared character in a red vest"/></div><div className="ya-work-caption"><strong>The Velvet Stray</strong><span>Character model ↗</span></div></Link>
          <Link className="ya-work-link" to="/portfolio#worlds"><div className="ya-work-image"><img loading="lazy" src={art+'stay-tuned-ch02.webp'} alt="Retro arcade broadcast screen featuring a prize showcase"/></div><div className="ya-work-caption"><strong>Stay Tuned!</strong><span>Stream screens ↗</span></div></Link>
          <Link className="ya-work-link" to="/portfolio#worlds"><div className="ya-work-image"><img loading="lazy" src={art+'hearth-beyond-storm.webp'} alt="A glowing cottage on a floating island in a stormy sky"/></div><div className="ya-work-caption"><strong>A Hearth Beyond the Storm</strong><span>Environment art ↗</span></div></Link>
          <Link className="ya-work-link ya-work-square" to="/portfolio#identity"><div className="ya-work-image"><img loading="lazy" src={art+'crescent-mischief.webp'} alt="Purple-haired anime portrait with a cat companion"/></div><div className="ya-work-caption"><strong>Crescent Mischief</strong><span>Profile art ↗</span></div></Link>
          <Link className="ya-work-link ya-work-square" to="/portfolio#identity"><div className="ya-work-image"><img loading="lazy" src={chibi} alt="Custom dragon-themed chibi stream panels"/></div><div className="ya-work-caption"><strong>Dragon Chibi Panels</strong><span>Stream identity ↗</span></div></Link>
        </div>
      </section>
      <section className="ya-wrap ya-section ya-services-home">
        <div><p className="ya-kicker">Make it yours</p><h2>Everything your<br/>world needs.</h2><p className="ya-lead">Starting from scratch or evolving a character you already love? We can work with either.</p><Link className="ya-text-link" to="/service">All services ↗</Link></div>
        <div className="ya-service-rows">
          {[
            ['Character models','Live2D art & rigging, 3D models, PNGTubers and chibi characters.','/portfolio#characters'],
            ['Stream identity','Profile art, emotes, badges, banners and custom panels for your community.','/portfolio#identity'],
            ['Stream worlds & motion','Stream screens, intros, animations and illustrated environments.','/portfolio#worlds']
          ].map(([title,desc,to]) => <Link key={title} to={to} className="ya-service-row"><div><h3>{title}</h3><p>{desc}</p></div><span aria-hidden="true">↗</span></Link>)}
        </div>
      </section>
      <section className="ya-process ya-wrap ya-section">
        <div className="ya-process-media"><video controls muted playsInline preload="none" poster={art+'velvet-stray-rig-poster.webp'} src={art+'velvet-stray-rig.mp4'} aria-label="Muted behind-the-scenes rigging preview of The Velvet Stray"/><p>Behind the scenes · Character rigging and movement test</p></div>
        <div><p className="ya-kicker">From concept to delivery</p><h2>Made with you,<br/>not from a template.</h2><p className="ya-lead">We work from your references, ideas and lore. You'll see the work take shape, give feedback as we go, and agree on the scope before we begin.</p><ol className="ya-process-steps"><li><b>Concept</b><span>Shape your character's direction.</span></li><li><b>Design & artwork</b><span>Sketch, refine, colour and render.</span></li><li><b>Final details</b><span>Rig, animate or prepare files as agreed.</span></li></ol><Link className="ya-text-link" to="/commission">How commissions work ↗</Link></div>
      </section>
      <section className="ya-wrap ya-section ya-community">
        <div><p className="ya-kicker">Artists, not an asset shop</p><h2>Meet the people<br/>behind the art.</h2><p>Real artists, custom work and clear communication. Read what creators say about working with us, or come meet the studio and community.</p><div className="ya-actions"><TrustPilotBadge/><a className="ya-outline" href="https://discord.gg/f8Y8yrVNdP" target="_blank" rel="noreferrer">Join our Discord ↗</a></div></div>
        <div className="ya-commission-callout"><p className="ya-kicker">Your turn</p><h3>Have an idea?</h3><p>You don't need a finished reference sheet to start. Tell us what you're imagining, and we'll talk through your project and budget.</p><button className="ya-button" onClick={start}>Let's talk about it ↗</button></div>
      </section>
    </main><Footer/>
  </div>;
}
