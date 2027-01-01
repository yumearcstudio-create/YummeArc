import React, { lazy } from "react";
import GlobalProvider from "./GlobalProvider/GlobalProvider";
import { Routes, Route, Navigate, Link, useLocation } from 'react-router-dom';
import PageTransition from "./components/PageTransition";
import Seo from "./seo/Seo";
import Campaign from "./components/Campaign";
import LiveChat from "./components/LiveChat";
import AdvertisingPreferences from "./components/AdvertisingPreferences";
import "./yumearc.css";

// Route-level code splitting. This gives the transition loader a real chunk to
// wait for, instead of navigating synchronously from an already-loaded bundle.
const Home = lazy(() => import("./Pages/Home/Home"));
const Portfolio = lazy(() => import("./Pages/Portfolio/Portfolio"));
const Comission = lazy(() => import("./Pages/ComissionPage/Comission"));
const Service = lazy(() => import("./Pages/Service/Service"));
const ModelCommission = lazy(() => import("./Pages/ModelCommission/ModelCommission"));
const Live2DRigging = lazy(() => import("./Pages/Live2DRigging/Live2DRigging"));
const PNGTuberCommission = lazy(() => import("./Pages/PNGTuberCommission/PNGTuberCommission"));
const TwitchEmotesBadges = lazy(() => import("./Pages/TwitchEmotesBadges/TwitchEmotesBadges"));
const About = lazy(() => import("./Pages/About/About"));
function LegacyCommissionRedirect() {
  const { search, hash } = useLocation();
  return <Navigate to={{ pathname: "/commission", search, hash }} replace/>;
}

function NotFound() {
  return <div className="ya-page"><main className="ya-wrap ya-section">
    <h1>Page not found.</h1>
    <p>This page may have moved. Explore our artwork or return to the home page.</p>
    <div className="ya-actions"><Link className="ya-button" to="/">Return home</Link><Link className="ya-outline" to="/portfolio">View portfolio</Link></div>
  </main></div>;
}

function App() {
  return (
    <GlobalProvider>
      <Seo/>
      <PageTransition>
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/portfolio" element={<Portfolio/>}/>
          <Route path="/commission" element={<Comission/>}/>
          <Route path="/service" element={<Service/>}/>
          <Route path="/vtuber-model-commission" element={<ModelCommission/>}/>
          <Route path="/live2d-rigging" element={<Live2DRigging/>}/>
          <Route path="/pngtuber-commission" element={<PNGTuberCommission/>}/>
          <Route path="/twitch-emotes-badges" element={<TwitchEmotesBadges/>}/>
          <Route path="/about" element={<About/>}/>
          <Route path="/com" element={<LegacyCommissionRedirect/>}/>
          <Route path="/comission" element={<LegacyCommissionRedirect/>}/>
          <Route path="*" element={<NotFound/>}/>
        </Routes>
        <Campaign />
      </PageTransition>
      <LiveChat />
      <AdvertisingPreferences />
    </GlobalProvider>
  );
}

export default App;