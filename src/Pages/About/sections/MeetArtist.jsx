import React, {useState} from 'react';
import {BsDiscord} from 'react-icons/bs';
import {FaXTwitter} from 'react-icons/fa6';

const meetArtist = [
    {
      callit: "Celestiloom",
      twitter: "https://x.com/celestiloom",
      twitch: "",
      discord: "celestiloom",
      icon: "",
    },

    {
      callit: "Enwisp_VT",
      twitter: "https://x.com/Enwisp_",
      twitch: "",
      discord: "enwisp_vt",
      icon: "",
    },

    {
      callit: "Sleepy_Lumynap",
      twitter: "https://x.com/sleepy_lumynap",
      twitch: "",
      discord: "sleepy_lumynap",
      icon: "",
    },

    {
      callit: "Ashikaix.exe",
      twitter: "https://x.com/Ashikaix",
      twitch: "https://www.twitch.tv/celestialpaisley",
      discord: "ashikaix.exe",
      icon: "https://res.cloudinary.com/dqflexfdy/image/upload/v1754825304/3_quq6sh.png",
    },

    {
      callit: "Midnight Kenshi",
      twitter: "https://x.com/Midnight_Kenshi",
      twitch: "https://www.twitch.tv/celestialpaisley",
      discord: "midnightkenshi",
      icon: "https://res.cloudinary.com/dqflexfdy/image/upload/v1754825302/2_joep1t.png",
    },

    {
      callit: "Raven Arc",
      twitter: "https://x.com/TheRavenArc",
      twitch: "https://www.twitch.tv/celestialpaisley",
      discord: "itsravenarc",
      icon: "https://res.cloudinary.com/dqflexfdy/image/upload/v1754825310/4_khf95f.png",
    },

    {
      callit: "Kitsuquill",
      twitter: "https://x.com/Kitsuquill",
      twitch: "",
      discord: "kitsuquill",
      icon: "",
    },

    {
      callit: "Anglyph_x",
      twitter: "https://x.com/anglyph?s=11",
      twitch: "",
      discord: "anglyph",
      icon: "",
    },

    {
      callit: "Noctflux",
      twitter: "https://x.com/noctfluxx?s=11",
      twitch: "",
      discord: "noctflux",
      icon: "",
    },

    {
      callit: "Starry Muse",
      twitter: "https://x.com/Hey_StarryMuse",
      twitch: "https://www.twitch.tv/celestialpaisley",
      discord: "heystarry",
      icon: "https://res.cloudinary.com/dqflexfdy/image/upload/v1754825363/9_uymfua.png",
    },

    {
      callit: "Sophia Blade",
      twitter: "https://x.com/sophia_blade1",
      twitch: "https://www.twitch.tv/celestialpaisley",
      discord: "sophia_blade1",
      icon: "https://res.cloudinary.com/dqflexfdy/image/upload/v1754825332/11_jiek9v.png",
      hidden: true,
    },

    {
      callit: "The_Auroriftt",
      twitter: "https://x.com/Auroriftt",
      twitch: "",
      discord: "auroriftt",
      icon: "",
    },

    {
      callit: "Nekurai",
      twitter: "https://x.com/ItsNekurai",
      twitch: "https://www.twitch.tv/celestialpaisley",
      discord: "nekurai.exe",
      icon: "https://res.cloudinary.com/dqflexfdy/image/upload/v1761257266/13_artist-removebg-preview_ix9xnt.png",
    },
  ];


export default function MeetArtist(){
  const [query,setQuery]=useState('');
  const members=meetArtist.filter(a=>!a.hidden);
  const matched=members.filter(a=>[a.callit,a.discord,a.twitter].join(' ').toLowerCase().includes(query.trim().toLowerCase().replace(/^@/,'')));
  return <section id="verified-artists" className="ya-wrap ya-section ya-members" aria-labelledby="members-title">
    <div className="ya-section-head"><div><h2 id="members-title">Meet &amp; verify our artists.</h2><p>These are YumeArc's official public-facing representatives. They use creative screen names to protect their personal privacy.</p></div></div>
    <label className="ya-member-search">Find a team member<input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search name or handle" type="search"/></label>
    <div className="ya-member-grid">
      {matched.map(a=><article className="ya-member" key={a.callit}><span className="ya-member-initial" aria-hidden="true">{a.callit.split(/[ _]/).map(w=>w[0]).join('').slice(0,2).toUpperCase()}</span><div><h3>{a.callit}</h3><span className="ya-member-discord"><BsDiscord aria-hidden="true"/> {a.discord}</span></div><a href={a.twitter} target="_blank" rel="noopener noreferrer" aria-label={'Open '+a.callit+' on X'}><FaXTwitter aria-hidden="true"/> ↗</a></article>)}
    </div>
    {matched.length===0&&<p role="status" className="ya-member-empty">No matching official representative. Check the spelling or contact the studio to confirm the account.</p>}
    <div className="ya-verification-note"><h3>Before sharing details or making payments</h3><p>If an account claiming to represent YumeArc isn't on this list, please confirm it with us through an official channel first.</p><div className="ya-actions"><a href="https://discord.gg/f8Y8yrVNdP" target="_blank" rel="noopener noreferrer" className="ya-outline">Official Discord ↗</a><a href="https://x.com/YumearcStudio" target="_blank" rel="noopener noreferrer" className="ya-outline">Official X ↗</a><a className="ya-text-link" href="mailto:studio@yumearc.com">Email us</a></div></div>
  </section>;
}
