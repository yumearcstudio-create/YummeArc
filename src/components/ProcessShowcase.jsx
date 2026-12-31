import React, {useEffect, useRef, useState} from 'react';
import {Link} from 'react-router-dom';

const works = [
  {id:'linework',title:'Stream screen linework',src:'stay-tuned-linework.mp4',poster:'stay-tuned-linework-poster.webp',finished:'stay-tuned-ch02.webp',alt:'Finished retro arcade stream screen',description:'Watch the artist build the retro arcade scene, one line and prop at a time.'},
  {id:'panels',title:'Chibi panel drawing',src:'chibi-panel-linework.mp4',poster:'chibi-panel-linework-poster.webp',description:'A look at the character, expressions and small details as the artist draws custom stream panels.'},
  {id:'sketch',title:'Chibi character sketch',src:'chibi-character-sketch.mp4',poster:'chibi-character-sketch-poster.webp',description:'A behind-the-scenes look at our artist developing the pose, expression and line art for a custom chibi character.'},
  {id:'rigging',title:'Live2D rig testing',src:'velvet-stray-rig.mp4',poster:'velvet-stray-rig-poster.webp',finished:'velvet-stray.webp',alt:'Finished full-body Velvet Stray character artwork',description:'See the custom character moving during a rigging test.'}
];
export default function ProcessShowcase(){
  const [active,setActive]=useState(0);
  const [inView,setInView]=useState(false);
  const [tabVisible,setTabVisible]=useState(()=>!document.hidden);
  const [reducedMotion,setReducedMotion]=useState(()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [playRequest,setPlayRequest]=useState(0);
  const videoRef=useRef(null);
  const frameRef=useRef(null);
  const manualPause=useRef(false);
  const autoPlaying=useRef(false);
  const manualStart=useRef(false);
  const work=works[active];

  useEffect(()=>{
    const frame=frameRef.current;
    if (!frame) return;
    if (!('IntersectionObserver' in window)) {setInView(true);return;}
    const observer=new IntersectionObserver(([entry])=>setInView(entry.isIntersecting&&entry.intersectionRatio>=0.35),{threshold:[0,0.35]});
    observer.observe(frame);
    return ()=>observer.disconnect();
  },[]);
  useEffect(()=>{
    const visibility=()=>setTabVisible(!document.hidden);
    const media=window.matchMedia('(prefers-reduced-motion: reduce)');
    const motion=()=>setReducedMotion(media.matches);
    document.addEventListener('visibilitychange',visibility);
    media.addEventListener?.('change',motion);
    return ()=>{document.removeEventListener('visibilitychange',visibility);media.removeEventListener?.('change',motion);};
  },[]);
  useEffect(()=>{
    const video=videoRef.current;
    if (!video) return;
    if (!inView||!tabVisible){
      autoPlaying.current=false;
      video.pause();
      return;
    }
    const mayStartManually=manualStart.current;
    manualStart.current=false;
    if ((!reducedMotion||mayStartManually)&&!manualPause.current){
      video.muted=true;
      autoPlaying.current=true;
      video.play().catch(()=>{autoPlaying.current=false;});
    }
  },[active,inView,tabVisible,reducedMotion,playRequest]);

  const select=i=>{
    manualPause.current=false;
    manualStart.current=true;
    autoPlaying.current=false;
    setActive(i);
    setPlayRequest(n=>n+1);
  };
  const next=()=>{
    if (reducedMotion||!inView||!tabVisible) return;
    manualPause.current=false;
    setActive(i=>(i+1)%works.length);
  };

  return <section className="ya-wrap ya-section ya-proof" id="process" aria-labelledby="proof-title">
    <div className="ya-section-head"><div><p className="ya-kicker">Behind the artwork</p><h2 id="proof-title">Real artists.<br/><em>Real work in progress.</em></h2><p>See the drawings take shape and watch how we test custom rigging.</p></div><Link to="/commission" className="ya-text-link">How commissions work ↗</Link></div>
    <div className="ya-proof-grid">
      <div className="ya-proof-video" ref={frameRef}>
        <video key={work.id} ref={videoRef} controls muted playsInline preload="none" poster={'/artwork/'+work.poster} src={'/artwork/'+work.src} aria-label={work.title} onEnded={next}
          onPlay={()=>{autoPlaying.current=true;manualPause.current=false;}}
          onPause={e=>{if(autoPlaying.current&&!e.currentTarget.ended&&e.currentTarget.currentTime>0)manualPause.current=true;}}/>
      </div>
      <div className="ya-proof-picker">
        <div className="ya-proof-options" role="group" aria-label="Choose a production recording">
          {works.map((item,i)=><button key={item.id} type="button" className={'ya-proof-option'+(active===i?' active':'')} aria-pressed={active===i} onClick={()=>select(i)}>
            <img src={'/artwork/'+item.poster} loading="lazy" alt=""/><span>{item.title}</span><span aria-hidden="true">▶</span>
          </button>)}
        </div>
        <p className="ya-proof-description">{work.description}</p>
        {work.finished&&<figure className="ya-proof-result"><img src={'/artwork/'+work.finished} alt={work.alt} loading="lazy"/><figcaption>Finished artwork</figcaption></figure>}
      </div>
    </div>
  </section>;
}
