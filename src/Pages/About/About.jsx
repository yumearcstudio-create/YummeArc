import React, { useContext, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import MainNav from '../../Common/Navbar/MainNav';
import Footer from '../../Common/Footer/Footer';
import ComissionForm from '../../Common/ComissionForm.jsx';
import TrustPilotBadge from '../../components/TrustPilotBadge';
import { ContextAPI } from '../../GlobalProvider/ContextAPI';
import MeetArtist from './sections/MeetArtist';

const About = () => {
  const { hash } = useLocation();
  const {setIsFormOpen}=useContext(ContextAPI);
  useEffect(() => {
    document.title='About YumeArc Studio | Meet & Verify Our Artists';
    const frame = requestAnimationFrame(() => {
      if (hash) {
        const target = document.getElementById(hash.slice(1));
        if (target) {target.scrollIntoView({ behavior: 'auto', block: 'start' });return;}
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
    });
    return () => cancelAnimationFrame(frame);
  }, [hash]);
  return <div className="ya-page ya-about"><MainNav/><ComissionForm/>
    <main>
      <section className="ya-wrap ya-feature-hero">
        <div><p className="ya-kicker">The YumeArc studio</p><h1>Artists who care<br/>about <em>your character.</em></h1><p className="ya-lead">We're anime-loving artists who work with VTubers, streamers and storytellers to create custom characters and visuals. No AI-generated artwork. No pre-made templates.</p><div className="ya-actions"><a className="ya-button" href="#verified-artists">Meet &amp; verify our artists ↓</a><TrustPilotBadge/></div></div>
        <figure className="ya-feature-art ya-feature-wide"><img src="/artwork/hearth-beyond-storm.webp" alt="A hand-drawn floating cottage surrounded by a magical storm"/><figcaption>A Hearth Beyond the Storm · Environment illustration</figcaption></figure>
      </section>
      <section className="ya-wrap ya-section ya-about-story"><div><h2>It starts with <em>a story.</em></h2><p>Creators often have a whole character in mind: their personality, a backstory, a few visual references, or even an entire world. Turning those ideas into something an audience can recognize takes more than choosing a model from a catalog.</p><p>That's why we work with you from the concept onward. We listen, discuss the details, and build the visuals around your character rather than asking you to fit into a design we already made.</p><Link to="/#process" className="ya-text-link">Watch our artists at work ↗</Link></div><figure><img src="/artwork/stay-tuned-linework-poster.webp" loading="lazy" alt="Drawing software displaying the line art of the Stay Tuned arcade scene"/><figcaption>Original line art in progress</figcaption><img src="/artwork/stay-tuned-ch02.webp" loading="lazy" alt="The finished illustrated retro TV scene"/><figcaption>Finished stream artwork</figcaption></figure></section>
      <section className="ya-wrap ya-section"><h2>What we care about.</h2><div className="ya-beliefs">
        {[
          ['Your lore comes first','Personality, backstory, expression and the little details that make your character recognizable.'],
          ['Made for you, from scratch','Original design and artwork by our artists, not AI-generated imagery or pre-made designs.'],
          ['A collaborative process','We share progress and invite feedback through the agreed creative stages.'],
          ['A connected identity','Your model, panels, emotes and stream scenes can feel like part of the same world.']
        ].map(([h,p])=><article key={h}><h3>{h}</h3><p>{p}</p></article>)}
      </div></section>
      <MeetArtist/>
      <section className="ya-wrap ya-section ya-about-boundaries"><div><h2>Creative boundaries.</h2><p>We welcome a wide range of anime, gaming and fantasy concepts. We don't accept NSFW commissions involving sexual or fetish-focused content, or projects centered on religious or anti-religious messaging, devil worship, or heavily devil-focused themes.</p><p>If you're unsure whether your dark fantasy concept fits, share your references and a brief description with us first.</p></div><div className="ya-review-link"><h3>Hear from other creators</h3><p>Read independent customer feedback directly on Trustpilot.</p><TrustPilotBadge/></div></section>
      <section className="ya-wrap ya-section ya-portfolio-cta"><h2>Ready to tell your story?</h2><p>Whether it's your first debut or a new chapter, we'd love to hear what you're imagining.</p><button className="ya-button" onClick={()=>setIsFormOpen(true)}>Start a project ↗</button></section>
    </main><Footer/>
  </div>;
};
export default About;
