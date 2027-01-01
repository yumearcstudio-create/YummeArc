import React, { useContext, useEffect, useRef, useState } from "react";
import emailjs from "emailjs-com";
import { ContextAPI } from "../GlobalProvider/ContextAPI";
import { useSale } from "../components/Campaign";
import { trackCommissionInquiry } from "../utils/xPixel";

const initial = { name:"", email:"", contactMethod:"email", handle:"", commissionType:"", budget:"", currency:"USD", rigging:false, commercialRights:false, idea:"", lore:"" };
export default function CommissionForm({defaultCommissionType = "", defaultRigging = false} = {}) {
  const { isFormOpen, setIsFormOpen } = useContext(ContextAPI);
  const [status,setStatus] = useState({type:"",message:""});
  const [loading,setLoading] = useState(false);
  const [formData,setFormData] = useState(() => ({...initial, commissionType:defaultCommissionType, rigging:defaultRigging}));
  const dialog = useRef(null);
  const submitting = useRef(false);
  const sale = useSale();
  const dismiss = () => { if (!loading) setIsFormOpen(false); };
  useEffect(() => {
    const node=dialog.current;
    if (isFormOpen && node && !node.open) node.showModal();
    else if (!isFormOpen && node?.open) node.close();
  }, [isFormOpen]);
  const change = e => {
    const {name,value,type,checked} = e.target;
    setFormData(prev => ({...prev,[name]:type === "checkbox" ? checked : value}));
  };
  const handleSubmit = e => {
    e.preventDefault();
    if (submitting.current) return;
    if (!formData.name.trim() || !formData.email.trim() || !formData.commissionType.trim() || !formData.idea.trim() || (formData.contactMethod !== "email" && !formData.handle.trim())) {
      setStatus({type:"error",message:"Please fill in the required fields."}); return;
    }
    submitting.current = true;
    setLoading(true); setStatus({type:"",message:""});
    emailjs
      .send(
        "service_3yd0c6q",
        "template_p97et6g",

        {
          name: formData.name,
          email: formData.email,
          contactMethod: formData.contactMethod,
          handle: formData.handle || formData.email,
          commissionType: formData.commissionType,
          budget: formData.budget.trim() ? formData.currency + " " + formData.budget.trim() : "Not sure yet",
          rigging: formData.rigging ? "Yes" : "No",
          commercialRights: formData.commercialRights ? "Yes" : "No",
          idea: formData.idea,
          lore: formData.lore,
        },
        "UsYzOaerYQuNo-a92"
      )

      .then(() => {
        trackCommissionInquiry();
        setStatus({type:"success",message:"Your request has been sent! We’ll be in touch using your preferred contact method."});
        setFormData({...initial, commissionType:defaultCommissionType, rigging:defaultRigging});
      })
      .catch(() => setStatus({type:"error",message:"Your request could not be sent. Please try again or email studio@yumearc.com."}))
      .finally(() => { submitting.current = false; setLoading(false); });
  };
  return <dialog className="ya-dialog ya-form-dialog" ref={dialog} aria-labelledby="commission-title" onCancel={e => { e.preventDefault(); dismiss(); }} onClick={e => { if (e.target === dialog.current) dismiss(); }}>
    <div className="ya-form-inner">
      <button type="button" className="ya-close" aria-label="Close request form" disabled={loading} onClick={dismiss}>×</button>
      <p className="ya-kicker">Let's create something</p><h2 id="commission-title">Tell us about your project.</h2>
      <p className="ya-form-intro">Tell us what you're imagining. Requesting a quote is free and doesn't commit you to a payment.</p>
      {sale.phase !== "ended" && <p className="ya-form-offer">{sale.phase === "upcoming" ? "New Year offer starts January 1." : "New Year offer: 35% off all services until January 15 (UTC)."} Reserve your slot during the offer with at least 20% of your discounted quote.</p>}
      <form onSubmit={handleSubmit} className="ya-form-grid">
        <label>Your name / creator name *<input required name="name" autoComplete="name" value={formData.name} onChange={change}/></label>
        <label>Email *<input required type="email" name="email" autoComplete="email" value={formData.email} onChange={change}/></label>
        <label>Preferred contact method<select name="contactMethod" value={formData.contactMethod} onChange={change}><option value="email">Email</option><option value="discord">Discord</option><option value="twitter">X / Twitter</option></select></label>
        {formData.contactMethod !== "email" && <label>Contact handle or link *<input required name="handle" value={formData.handle} onChange={change}/></label>}
        <label className="ya-full-field">What would you like to commission? *<input required name="commissionType" value={formData.commissionType} onChange={change} placeholder="E.g. Live2D model, emotes, stream screens"/></label>
        <label>Budget (optional)<input name="budget" value={formData.budget} onChange={change} placeholder="E.g. 500–800 or not sure yet"/></label>
        <label>Currency<select name="currency" value={formData.currency} onChange={change}>{["USD","EUR","GBP","CAD","AUD","Other"].map(c=><option key={c}>{c}</option>)}</select></label>
        <label className="ya-check"><input type="checkbox" name="rigging" checked={formData.rigging} onChange={change}/> Include rigging</label>
        <label className="ya-check"><input type="checkbox" name="commercialRights" checked={formData.commercialRights} onChange={change}/> Commercial use (tell us your plans)</label>
        <label className="ya-full-field">Your idea and references *<textarea required name="idea" rows="4" value={formData.idea} onChange={change} placeholder="Describe your vision, style, assets and any reference links."/></label>
        <label className="ya-full-field">Character lore (optional)<textarea name="lore" rows="3" value={formData.lore} onChange={change} placeholder="Personality, backstory, theme, or anything important to you."/></label>
        <p className="ya-form-intro ya-full-field" style={{marginBottom:0}}>We use the information you share to respond to your request. <a className="ya-text-link" href="/privacy" target="_blank" rel="noopener noreferrer">Privacy Policy ↗</a></p>
        <button className="ya-button ya-full-field" disabled={loading} type="submit">{loading ? "Sending…" : "Send commission request ↗"}</button>
        {status.message && <p className={"ya-full-field ya-status "+status.type} role="status">{status.message}</p>}
      </form>
    </div>
  </dialog>;
}
