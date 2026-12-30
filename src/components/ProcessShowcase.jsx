import React, {useState} from 'react';
import {Link} from 'react-router-dom';

const works = [
  {id:'linework',title:'Stream screen linework',name:'Stay Tuned!',src:'stay-tuned-linework.mp4',poster:'stay-tuned-linework-poster.webp',finished:'stay-tuned-ch02.webp',alt:'Finished retro arcade stream screen',description:'Watch the artist build the retro arcade scene, one line and prop at a time.'},
  {id:'panels',title:'Chibi panel drawing',name:'Chibi panel artwork',src:'chibi-panel-linework.mp4',poster:'chibi-panel-linework-poster.webp',description:'A look at the character, expressions and small details as the artist draws custom stream panels.'},
  {id:'rigging',title:'Live2D rig testing',name:'The Velvet Stray',src:'velvet-stray-rig.mp4',poster:'velvet-stray-rig-poster.webp',finished:'velvet-stray.webp',alt:'Finished full-body Velvet Stray character artwork',description:'See the custom character moving during a rigging test.'}
];
export default function ProcessShowcase(){
  const [active,setActive]=useState(0);
  const work=works[active];
  return <section className="ya-wrap ya-section ya-proof" id="process" aria-labelledby="proof-title">
    <div className="ya-section-head"><div><p className="ya-kicker">Behind the artwork</p><h2 id="proof-title">Real artists.<br/><em>Real work in progress.</em></h2><p>See how our artists draw original artwork and test custom rigging.</p></div><Link to="/commission" className="ya-text-link">How commissions work ↗</Link></div>
    <div className="ya-proof-grid">
      <div className="ya-proof-video">
        <video key={work.id} controls muted playsInline preload="none" poster={'/artwork/'+work.poster} src={'/artwork/'+work.src} aria-label={work.title}/>
        <p>{work.name} · {work.id==='rigging'?'Movement test':'Edited artist screen recording'} · Sound off</p>
      </div>
      <div className="ya-proof-picker">
        <div className="ya-proof-options" role="group" aria-label="Choose a production recording">
          {works.map((item,i)=><button key={item.id} type="button" className={'ya-proof-option'+(active===i?' active':'')} aria-pressed={active===i} onClick={()=>setActive(i)}>
            <img src={'/artwork/'+item.poster} loading="lazy" alt=""/><span>{item.title}</span><span aria-hidden="true">▶</span>
          </button>)}
        </div>
        <p className="ya-proof-description">{work.description}</p>
        {work.finished&&<figure className="ya-proof-result"><img src={'/artwork/'+work.finished} alt={work.alt} loading="lazy"/><figcaption>Finished artwork</figcaption></figure>}
      </div>
    </div>
  </section>;
}
