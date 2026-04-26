"use client";
import { useEffect, useState } from "react";
const slides = [
  { img: "https://images.pexels.com/photos/7862647/pexels-photo-7862647.jpeg?auto=compress&cs=tinysrgb&w=1600", title: "Consensus in motion", text: "Prediction-market signals in a premium dark visual language." },
  { img: "https://images.pexels.com/photos/768842/pexels-photo-768842.jpeg?auto=compress&cs=tinysrgb&w=1600", title: "Event intelligence", text: "Crowd-driven probabilities for future outcomes and live sentiment." },
  { img: "https://images.pexels.com/photos/3182773/pexels-photo-3182773.jpeg?auto=compress&cs=tinysrgb&w=1600", title: "Signal network", text: "A thematic set aligned with forecasting, decisions, and market flow." },
];
export default function Slider(){ const [i,setI]=useState(0); useEffect(()=>{const t=setInterval(()=>setI(v=>(v+1)%slides.length),4500); return ()=>clearInterval(t);},[]); const s=slides[i]; return <div className="slider"><img src={s.img} alt={s.title} className="heroImg"/><div className="heroOverlay"><span className="pill">{i+1}/{slides.length}</span><h1>{s.title}</h1><p>{s.text}</p><div className="sliderBtns"><button type="button" onClick={()=>setI((i-1+slides.length)%slides.length)}>←</button><button type="button" onClick={()=>setI((i+1)%slides.length)}>→</button></div></div></div>; }
