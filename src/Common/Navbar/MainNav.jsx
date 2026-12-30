import React, { useContext, useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import logo from '../../Assets/Images/logo1.png';
import { ContextAPI } from '../../GlobalProvider/ContextAPI';
import { SaleBanner } from '../../components/Campaign';

const links = [['Portfolio','/portfolio'], ['Services','/service'], ['How to commission','/commission'], ['About','/about']];
export default function MainNav() {
  const [menu, setMenu] = useState(false);
  const { setIsFormOpen } = useContext(ContextAPI);
  const { pathname } = useLocation();
  useEffect(() => setMenu(false), [pathname]);
  return <header className="ya-nav">
    <SaleBanner/>
    <div className="ya-nav-inner">
      <Link to="/" className="ya-logo" aria-label="YumeArc home"><img src={logo} alt="YumeArc"/></Link>
      <button className="ya-menu-toggle" aria-expanded={menu} aria-controls="ya-menu" onClick={() => setMenu(!menu)}>{menu ? 'Close' : 'Menu'} <span aria-hidden="true">{menu ? '×' : '☰'}</span></button>
      <nav id="ya-menu" aria-label="Main navigation" className={`ya-nav-links ${menu ? 'ya-menu-open' : ''}`}>
        {links.map(([label,to]) => <NavLink key={to} to={to} onClick={() => setMenu(false)}>{label}</NavLink>)}
        <button className="ya-button ya-nav-cta" onClick={() => { setMenu(false); setIsFormOpen(true); }}>Start a project <span aria-hidden="true">↗</span></button>
      </nav>
    </div>
  </header>;
}
