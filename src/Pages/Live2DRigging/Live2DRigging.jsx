import React, {useContext, useEffect} from 'react';
import {Link} from 'react-router-dom';
import MainNav from '../../Common/Navbar/MainNav';
import Footer from '../../Common/Footer/Footer';
import CommissionForm from '../../Common/ComissionForm';
import {ContextAPI} from '../../GlobalProvider/ContextAPI';
import Live2DRiggingContent from './Live2DRiggingContent';

export default function Live2DRigging() {
  const {setIsFormOpen} = useContext(ContextAPI);
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return <div className="ya-page ya-live2d-rigging">
    <MainNav/><CommissionForm defaultCommissionType="Live2D rigging only" defaultRigging/>
    <Live2DRiggingContent LinkComponent={Link} onRequest={() => setIsFormOpen(true)}/>
    <Footer/>
  </div>;
}
