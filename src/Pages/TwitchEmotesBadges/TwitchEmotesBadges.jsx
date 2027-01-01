import React, {useContext, useEffect} from 'react';
import {Link} from 'react-router-dom';
import MainNav from '../../Common/Navbar/MainNav';
import Footer from '../../Common/Footer/Footer';
import CommissionForm from '../../Common/ComissionForm';
import {ContextAPI} from '../../GlobalProvider/ContextAPI';
import TwitchEmotesBadgesContent from './TwitchEmotesBadgesContent';

export default function TwitchEmotesBadges() {
  const {setIsFormOpen} = useContext(ContextAPI);
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return <div className="ya-page ya-twitch-emotes">
    <MainNav/><CommissionForm defaultCommissionType="Custom emotes and subscriber badges"/>
    <TwitchEmotesBadgesContent LinkComponent={Link} onRequest={() => setIsFormOpen(true)}/>
    <Footer/>
  </div>;
}
