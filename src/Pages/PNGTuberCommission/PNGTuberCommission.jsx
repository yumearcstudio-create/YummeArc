import React, {useContext, useEffect} from 'react';
import {Link} from 'react-router-dom';
import MainNav from '../../Common/Navbar/MainNav';
import Footer from '../../Common/Footer/Footer';
import CommissionForm from '../../Common/ComissionForm';
import {ContextAPI} from '../../GlobalProvider/ContextAPI';
import PNGTuberCommissionContent from './PNGTuberCommissionContent';

export default function PNGTuberCommission() {
  const {setIsFormOpen} = useContext(ContextAPI);
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return <div className="ya-page ya-pngtuber-commission">
    <MainNav/><CommissionForm defaultCommissionType="Custom PNGTuber"/>
    <PNGTuberCommissionContent LinkComponent={Link} onRequest={() => setIsFormOpen(true)}/>
    <Footer/>
  </div>;
}
