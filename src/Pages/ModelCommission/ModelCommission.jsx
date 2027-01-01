import React, {useContext, useEffect} from 'react';
import {Link} from 'react-router-dom';
import MainNav from '../../Common/Navbar/MainNav';
import Footer from '../../Common/Footer/Footer';
import CommissionForm from '../../Common/ComissionForm';
import {ContextAPI} from '../../GlobalProvider/ContextAPI';
import ModelCommissionContent from './ModelCommissionContent';

export default function ModelCommission() {
  const {setIsFormOpen} = useContext(ContextAPI);
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return <div className="ya-page ya-model-commission">
    <MainNav/><CommissionForm defaultCommissionType="Custom 2D VTuber model"/>
    <ModelCommissionContent LinkComponent={Link} onRequest={() => setIsFormOpen(true)}/>
    <Footer/>
  </div>;
}
