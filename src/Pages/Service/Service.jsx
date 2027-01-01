import React,{useContext,useEffect} from 'react';
import {Link} from 'react-router-dom';
import MainNav from '../../Common/Navbar/MainNav';
import Footer from '../../Common/Footer/Footer';
import CommissionForm from '../../Common/ComissionForm';
import {ContextAPI} from '../../GlobalProvider/ContextAPI';
import {models,identity,worlds} from '../../WebData/gallery';

const services=[
  {id:'custom-live2d',title:'Character models',description:'From a first debut to an existing model redesign, we develop the character design and expressions with you.',examples:[models[0],models[1],models.find(a=>a.type==='3D model')],items:[['Live2D models & rigging','Custom art, expressions and rigging options agreed for your project.'],['Custom 3D models','Stylized models matched to your character, outfit and stream presence.'],['PNGTubers & chibi characters','An expressive on-screen identity, with artwork and states tailored to your needs.']],category:'characters'},
  {id:'stream-identity',title:'Stream identity assets',description:'The little things your community recognizes: an expression they spam in chat, a signature profile picture, or panels that feel like your character.',examples:[identity[0],identity[1],identity.find(a=>a.title==='The Clockwork Chronicles')],items:[['Profile pictures & illustrations','Distinctive portraits and chibi artwork for social profiles and content.'],['Emotes & badges','Custom reactions, community moments and recognizable character details.'],['Panels & banners','Custom channel artwork that connects your visual identity across platforms.']],category:'identity'},
  {id:'worlds-motion',title:'Stream worlds & motion',description:'Give your stream a setting of its own, from cinematic fantasy environments to playful retro broadcasts.',examples:[worlds[0],worlds[1],worlds[2]],items:[['Starting, BRB & ending screens','Custom stream scenes with a connected visual concept.'],['Overlays & backgrounds','Layouts and environments designed for your channel.'],['Intros & motion','Discuss custom animation, motion assets and lore-inspired scenes.']],category:'worlds'}
];
const faqs=[
  ['Do I need a full reference sheet?','No. Share your lore, rough ideas, moodboards or references. We can help clarify the design direction.'],
  ['Can I commission one small asset?','Yes. We work on single assets and custom bundles, depending on what your stream needs.'],
  ['Can I request rigging only?','Yes. Tell us about your existing model and the rigging you need so we can confirm the scope.'],
  ['How much will my project cost?','Each project is quoted individually based on detail, scope, complexity and any animation or rigging. We discuss payment options before you commit.'],
  ['What about commercial usage?','Tell us how you want to use the artwork, including streaming, monetized content and merchandise. We confirm the usage rights in your quote.'],
  ['Is the artwork AI-generated or template-based?','No. Our artists create original artwork from scratch, based on your project and references.']
];
export default function Service(){
  const {setIsFormOpen}=useContext(ContextAPI);
  useEffect(()=>{window.scrollTo(0,0);},[]);
  return <div className="ya-page ya-services"><MainNav/><CommissionForm/>
    <main className="ya-wrap">
      <section className="ya-inner-hero ya-service-intro ya-split-intro"><h1>Build a world<br/>that feels <em>like you.</em></h1><div><p className="ya-lead">From custom VTuber models and rigging to emotes and fully illustrated stream worlds, choose what your next chapter needs.</p><div className="ya-actions"><button className="ya-button" onClick={()=>setIsFormOpen(true)}>Discuss your idea ↗</button><Link className="ya-outline" to="/portfolio">See our work</Link></div><nav className="ya-anchor-nav" aria-label="Service categories">{services.map(s=><a href={'#'+s.id} key={s.id}>{s.title} ↓</a>)}</nav></div></section>
      {services.map(s=><section id={s.id} className="ya-section ya-service-category" key={s.id}><div className="ya-service-copy"><h2>{s.title}</h2><p>{s.description}</p><dl>{s.items.map(([t,d])=><div key={t}><dt>{t==='PNGTubers & chibi characters'?<Link to="/pngtuber-commission" className="ya-text-link">{t} ↗</Link>:t==='Emotes & badges'?<Link to="/twitch-emotes-badges" className="ya-text-link">{t} ↗</Link>:t}</dt><dd>{d}</dd></div>)}</dl><div className="ya-actions"><button className="ya-button" onClick={()=>setIsFormOpen(true)}>Request a quote ↗</button><Link to={'/portfolio#'+s.category} className="ya-text-link">View examples ↗</Link>{s.id==='custom-live2d'&&<><Link to="/vtuber-model-commission" className="ya-text-link">Custom VTuber model commissions ↗</Link><Link to="/live2d-rigging" className="ya-text-link">Live2D rigging commissions ↗</Link></>}</div></div><div className={'ya-service-examples ya-examples-'+s.category}>{s.examples.map(a=><Link key={a.title} to={'/portfolio#'+s.category}><figure><img src={a.src} alt={a.title} loading="lazy"/><figcaption>{a.title}</figcaption></figure></Link>)}</div></section>)}
      <section className="ya-section ya-faq"><h2>Frequently asked questions.</h2>{faqs.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</section>
      <section className="ya-section ya-portfolio-cta"><h2>Not sure where to start?</h2><p>Tell us about your idea and we'll help you choose the right assets.</p><button className="ya-button" onClick={()=>setIsFormOpen(true)}>Start a project ↗</button></section>
    </main><Footer/>
  </div>;
}
