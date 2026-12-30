import React,{useContext,useEffect} from 'react';
import {Link} from 'react-router-dom';
import MainNav from '../../Common/Navbar/MainNav';
import Footer from '../../Common/Footer/Footer';
import CommissionForm from '../../Common/ComissionForm';
import {ContextAPI} from '../../GlobalProvider/ContextAPI';
import {useSale} from '../../components/Campaign';

const steps=[
 ['Share your idea','Send us your lore, references, current model or moodboard. A rough concept is absolutely fine.'],
 ['Agree on the direction','We discuss your vision and confirm the artwork, scope, quote, usage and timeline.'],
 ['Reserve your commission','Once we agree on the details and receive your upfront payment, we can begin.'],
 ['Follow the creative process','We share previews and progress as we work through the agreed stages. Your feedback helps shape the result.'],
 ['Finalize and deliver','We confirm the final details and deliver the agreed files after the remaining payment is complete.']
];
const terms=[
 ['Usage rights','Tell us how you plan to use the artwork, including monetized streaming, content creation, merchandise or ads. We confirm your usage rights in your quote before work starts.'],
 ['Revisions','Revision rounds are included during the agreed stages. Major changes after sketch approval, final rendering or rigging may affect the timeline or cost; we will tell you first.'],
 ['Refunds','Refunds can be discussed before work begins. Once work has started, refunds are usually not available. If something goes wrong, we will discuss the best way to handle it.'],
 ['Updates & communication','Progress and previews are shared through the agreed communication channel. Staying responsive helps keep the project moving.'],
 ['Rigging options','We offer Live2D and 3D rigging depending on your project. Mention rigging if you want it included in your quote.'],
 ['Payments','Payment schedules are agreed before we start. Flexible installments may be available.']
];
export default function Comission(){
  const {setIsFormOpen}=useContext(ContextAPI);
  const sale=useSale();
  useEffect(()=>{document.title='How to Commission | YumeArc Studio';window.scrollTo(0,0);},[]);
  return <div className="ya-page ya-commission"><MainNav/><CommissionForm/>
    <main className="ya-wrap">
      <section className="ya-feature-hero">
        <div><p className="ya-kicker">How to commission</p><h1>Start with<br/><em>your idea.</em></h1><p className="ya-lead">A character you've imagined for years, a model you want to redesign, or a brand new idea. Share what you have and we'll work with you on the details.</p><div className="ya-actions"><button className="ya-button" onClick={()=>setIsFormOpen(true)}>Send a commission request ↗</button><Link className="ya-outline" to="/portfolio">Explore the portfolio</Link></div></div>
        <figure className="ya-feature-art ya-feature-portrait"><img src="/artwork/crescent-mischief.webp" alt="Crescent Mischief, a custom portrait of a purple-haired character and cat"/><figcaption>Crescent Mischief · Profile artwork</figcaption></figure>
      </section>
      <section className="ya-section ya-commission-steps"><div><h2>From idea to <em>debut.</em></h2><p>Here's how a custom commission works, without needing a perfect reference sheet before you reach out.</p></div><ol>{steps.map(([h,p],i)=><li key={h}><span aria-hidden="true">{String(i+1).padStart(2,'0')}</span><div><h3>{h}</h3><p>{p}</p></div></li>)}</ol></section>
      <section className="ya-section ya-quote-grid"><div><h2>What will it cost?</h2><p>Every project is different. The quote depends on the style, complexity, number of assets, and any rigging or motion. We'll agree on what's included before work starts and discuss how payment can be split if needed.</p><p>If you have a budget in mind, share it. We can discuss what makes sense for the character and assets you want.</p><button className="ya-button" onClick={()=>setIsFormOpen(true)}>Get a custom quote ↗</button></div>{sale.phase!=='ended'&&<aside className="ya-seasonal-quote"><p className="ya-kicker">New Year offer · Jan 1–15, 2027 (UTC)</p><h3>35% off all custom services</h3><p>Confirm your quote and reserve your slot with at least 20% of the discounted total during the offer. We'll agree on the remaining payment schedule together.</p><button onClick={()=>window.dispatchEvent(new Event('yumearc-sale-open'))} className="ya-outline">Offer details ↗</button></aside>}</section>
      <section className="ya-section ya-faq"><h2>Before we begin.</h2>{terms.map(([h,p])=><details key={h}><summary>{h}</summary><p>{p}</p></details>)}<div className="ya-verification-note"><h3>Stay safe when booking</h3><p>YumeArc works through our official website, Discord, X and listed team members. Verify any unfamiliar accounts before sharing details or paying.</p><Link to="/about#verified-artists" className="ya-text-link">Verify an artist ↗</Link></div></section>
      <section className="ya-section ya-portfolio-cta"><h2>Let's talk about your character.</h2><p>Send your ideas through the form or connect with us on Discord.</p><div className="ya-actions ya-centered"><button className="ya-button" onClick={()=>setIsFormOpen(true)}>Send your request ↗</button><a href="https://discord.gg/f8Y8yrVNdP" target="_blank" rel="noreferrer" className="ya-outline">Official Discord ↗</a></div></section>
    </main><Footer/>
  </div>;
}
