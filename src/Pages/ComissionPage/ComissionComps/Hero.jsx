import React, {useContext} from 'react';
import {Link} from 'react-router-dom';
import {ContextAPI} from '../../../GlobalProvider/ContextAPI';
export default function Hero() {
  const {setIsFormOpen} = useContext(ContextAPI);
  return <section className="ya-legacy-hero ya-wrap"><div>
    <p className="ya-kicker">How to commission</p>
    <h1>Start with<br/>your <em>idea.</em></h1>
    <p className="ya-lead">You don't need to have everything figured out. Share your character, lore, references or the feeling you're going for. We'll talk about the scope, quote and payment options before starting.</p>
    <div className="ya-actions"><button className="ya-button" onClick={() => setIsFormOpen(true)}>Send a commission request ↗</button><Link className="ya-outline" to="/portfolio">Explore the portfolio</Link></div>
  </div><figure><img src="/artwork/crescent-mischief.webp" alt="Crescent Mischief, a custom profile illustration of a purple-haired character and a cat"/><figcaption>Crescent Mischief · Profile artwork</figcaption></figure></section>;
}
