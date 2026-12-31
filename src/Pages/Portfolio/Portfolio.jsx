import React, { useContext, useEffect, useRef, useState } from 'react';
import MainNav from '../../Common/Navbar/MainNav';
import Footer from '../../Common/Footer/Footer';
import CommissionForm from '../../Common/ComissionForm';
import { useLocation } from 'react-router-dom';
import { ContextAPI } from '../../GlobalProvider/ContextAPI';
import { models, identity, worlds } from '../../WebData/gallery';

const prioritize = (items, titles) => [...titles.map(title=>items.find(item=>item.title===title)).filter(Boolean), ...items.filter(item=>!titles.includes(item.title))];
const groups = [
  { id: 'characters', title: 'Character models', desc: 'Live2D, 3D, PNGTubers and chibi characters.', items: prioritize(models, ['Starlight Encore','The Velvet Stray','Lunari Blue','Bloomstaff Wanderer','Solarius Sage','Elowen Petalweave']), initial: 6 },
  { id: 'identity', title: 'Stream identity assets', desc: 'Profile art, custom panels, emotes and badges.', items: prioritize(identity, ['The Crimson Lily’s Familiar','Crescent Mischief','The Clockwork Chronicles','Furry 13 piece emote set','Error to Entity: 10 Badge Set','Dragon Chibi Panels']), initial: 6 },
  { id: 'worlds', title: 'Stream worlds & motion', desc: 'Custom screen sets, environments and animated scenes.', items: worlds, initial: 3 }
];
const isVideo = src => /\.(mp4|webm|mov)(\?|$)/i.test(src);
const media = item => [{title:item.label || item.title, src:item.src}, ...(item.extra || [])];

function Artwork({item, open}) {
  const [failed,setFailed]=useState(false);
  return <button className={`ya-gallery-card ${item.type === 'PFP' ? 'ya-gallery-pfp' : ''}`} onClick={() => open(item)} disabled={failed}>
    <div className="ya-gallery-art">
      {failed ? <p className="ya-gallery-unavailable">Artwork preview temporarily unavailable.</p> : isVideo(item.src) ? <><video src={item.src} muted playsInline preload="metadata" aria-hidden="true" onError={()=>setFailed(true)}/><span className="ya-play" aria-hidden="true">▶</span></> : <img src={item.src} alt={item.title} loading="lazy" onError={()=>setFailed(true)}/>}
      {item.extra && <span className="ya-gallery-count">{item.extra.length+1} views</span>}
    </div>
    <div className="ya-gallery-label"><div><h3>{item.title}</h3><p>{item.type}</p></div><span aria-hidden="true">↗</span></div>
  </button>;
}
function GallerySection({group, open}) {
  const [showAll, setShowAll] = useState(false);
  return <section className="ya-section ya-gallery-section" id={group.id}>
    <div className="ya-section-head"><div><h2>{group.title}</h2><p>{group.desc}</p></div></div>
    <div className={`ya-gallery-grid ya-gallery-${group.id}`}>
      {(showAll ? group.items : group.items.slice(0,group.initial)).map(item => <Artwork key={item.title} item={item} open={open}/>)}
    </div>
    {group.items.length > group.initial && <button className="ya-outline ya-gallery-more" onClick={() => setShowAll(!showAll)} aria-expanded={showAll}>{showAll ? 'Show less' : `View all ${group.items.length} projects`}</button>}
  </section>;
}
function GalleryDialog({item, close}) {
  const ref = useRef(null);
  const [idx,setIdx] = useState(0);
  const list = item ? media(item) : [];
  useEffect(() => { const d=ref.current; if(item && d && !d.open) d.showModal(); else if(!item && d?.open) d.close(); }, [item]);
  const step = dir => setIdx(i => (i+dir+list.length)%list.length);
  if (!item) return null;
  const current = list[idx] || list[0];
  return <dialog ref={ref} className="ya-dialog ya-lightbox" aria-labelledby="artwork-title" onClose={close} onCancel={close} onClick={e => { if(e.target === ref.current) close(); }} onKeyDown={e => { if(list.length>1 && !isVideo(current.src) && ['ArrowLeft','ArrowRight'].includes(e.key)) { e.preventDefault(); step(e.key==='ArrowLeft'?-1:1); } }}>
    <header><div><h2 id="artwork-title">{item.title}</h2><p>{item.type} · {list.length>1 ? current.title : 'Portfolio project'}</p></div><button className="ya-close" onClick={close} aria-label="Close artwork">×</button></header>
    <div className="ya-lightbox-media">{isVideo(current.src) ? <video key={current.src} src={current.src} muted controls playsInline preload="metadata" aria-label={current.title}/> : <img key={current.src} src={current.src} alt={current.title}/>}</div>
    {list.length>1 && <div className="ya-lightbox-controls"><button className="ya-outline" onClick={() => step(-1)}>← Previous</button><span>{idx+1} / {list.length}</span><button className="ya-outline" onClick={() => step(1)}>Next →</button></div>}
  </dialog>;
}
export default function Portfolio(){
  const [item,setItem] = useState(null);
  const {setIsFormOpen} = useContext(ContextAPI);
  const {hash}=useLocation();
  useEffect(() => { document.title="Portfolio | Custom VTuber Artwork | YumeArc"; const frame=requestAnimationFrame(()=>hash?document.getElementById(hash.slice(1))?.scrollIntoView():window.scrollTo(0,0));return ()=>cancelAnimationFrame(frame); }, [hash]);
  return <div className="ya-page"><MainNav/><CommissionForm/>
    <main className="ya-wrap"><section className="ya-inner-hero ya-split-intro"><h1>Every world has<br/>its own <em>story.</em></h1><div><p className="ya-lead">Browse our character commissions, channel assets, screens and illustrations. Select any project for a closer look.</p><nav className="ya-anchor-nav" aria-label="Portfolio sections">{groups.map(g => <a key={g.id} href={'#'+g.id}>{g.title} ↓</a>)}</nav></div></section>
    {groups.map(group => <GallerySection key={group.id} group={group} open={setItem}/>)}
    <section className="ya-section ya-portfolio-cta"><h2>Ready for your own arc?</h2><p>Bring your references, your character or just an idea.</p><button className="ya-button" onClick={() => setIsFormOpen(true)}>Start a project ↗</button></section>
    </main><Footer/>{item && <GalleryDialog key={item.title} item={item} close={() => setItem(null)}/>}</div>;
}
