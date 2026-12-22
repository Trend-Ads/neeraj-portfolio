"use client";
import Image from "next/image";
import {useEffect, useRef, useState} from "react";

const links = ["About","Expertise","Trend-Ads","Process","Contact"];
const offerings = [
 ["Personal branding","We interview you about the decisions behind your work. Together we turn those stories into a clear profile, a recognizable voice and a set of topics you can own."],
 ["Digital strategy","We map how a customer finds you, what makes them hesitate and where they drop off. That gives us a channel plan and a specific action to measure."],
 ["Creative direction","I build a visual language around your offer, from art direction and typography to the opening frame of a reel."],
 ["Performance marketing","We test different offers and creative angles on Meta and Google, then compare the enquiries they bring in with the sales your team closes."],
 ["Content production","We plan a shoot around real customer questions and edit each answer into short videos, carousels and posts for your channels."],
];
const steps = [
 ["Listen","I start with your last few customers. What made them reach out? What nearly stopped them? Their words shape the brief."],
 ["Create","We choose one audience and one promise. Then we write, design and shoot a small set of ideas to see which one connects."],
 ["Refine","We review the leads with your sales team, trace the best ones back to the creative and use that evidence to plan the next round."]
];
const photos = ["1e80c365-81ba-4b9a-a2ee-470b021067c7","2e82f0c8-254c-4943-b6f8-299bae72425d","148d6c59-bf84-4bd9-b497-974204ccc3bd"];
const email = "hello@trend-ads.com";
const portrait = "/photos/neeraj-portrait.png";

export default function Home(){
 const [open,setOpen]=useState(false);
 const [alternate,setAlternate]=useState(false);
 const [copied,setCopied]=useState("");
 const header=useRef<HTMLElement>(null);
 const stage=useRef<HTMLButtonElement>(null);
 useEffect(()=>{
   const scroll=()=>{
     header.current?.classList.toggle("compact",scrollY>48);
     if(scrollY<innerHeight*2) stage.current?.style.setProperty("--lift",Math.min(scrollY*.17,140)+"px");
   };
   const close=(e:KeyboardEvent)=>{if(e.key==="Escape")setOpen(false)};
   scroll();
   window.addEventListener("scroll",scroll,{passive:true});
   window.addEventListener("keydown",close);
   return ()=>{window.removeEventListener("scroll",scroll);window.removeEventListener("keydown",close)};
 },[]);
 return <>
 <header ref={header} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setOpen(false)}}>
  <a className="logo" href="#top" onClick={()=>setOpen(false)}><Image src={portrait} width={44} height={44} alt=""/>neeraj<b>.</b></a>
  <a className="pill" href="#contact" onClick={()=>setOpen(false)}>Let’s talk ↗</a>
  <button className="burger" aria-label={open?"Close menu":"Open menu"} aria-expanded={open} onClick={()=>setOpen(!open)}>{open?"×":<><i/><i/></>}</button>
  {open&&<nav>{links.map((link,i)=><a key={link} href={"#"+link.toLowerCase()} onClick={()=>setOpen(false)}><small>0{i+1}</small>{link} ↗</a>)}</nav>}
 </header>
 <main id="top">
  <section className="hero">
   <div className="intro">
    <div className="byline"><strong>Neeraj Sudheer</strong> Founder & CEO, Trend-Ads</div>
    <h1>Build a <b>✳</b><br/>brand they<br/><em>remember<span>.</span></em></h1>
    <p>I help founders turn their expertise into a personal brand and digital campaigns that bring customers to their business.</p>
    <a className="pill light" href="#expertise">Explore my work ↓</a>
   </div>
   <button ref={stage} className="stage" aria-label="Switch portrait" aria-pressed={alternate} onClick={()=>setAlternate(!alternate)}
    onPointerMove={e=>{
     const box=e.currentTarget.getBoundingClientRect();
     e.currentTarget.style.setProperty("--x",String((e.clientX-box.left)/box.width-.5));
     e.currentTarget.style.setProperty("--y",String((e.clientY-box.top)/box.height-.5));
    }} onPointerLeave={e=>{e.currentTarget.style.removeProperty("--x");e.currentTarget.style.removeProperty("--y")}}>
    <span className="halo"/>
    <Image className="face" src={alternate?"/photos/neeraj-orbit.webp":portrait} width={1254} height={1254} sizes="(max-width:760px) 100vw, 48vw" preload alt="Neeraj Sudheer"/>
    <span className="orbit"/><span className="token">{Array.from({length:16},(_,i)=><i key={i} style={{transform:"translateZ("+i+"px)"}}/>)}</span>
    <span className="switch" aria-hidden="true">↻</span>
   </button>
  </section>
  <svg className="wave" viewBox="0 0 1500 180" aria-hidden="true">
   <path id="curve" fill="none" d="M-100 98 q200 -114 400 0 t400 0 t400 0 t400 0 t400 0"/>
   <text><textPath href="#curve" startOffset="0%">{("PERSONAL BRANDING  ✳  DIGITAL MARKETING  ✳  CREATIVE DIRECTION  ✳  ").repeat(3)}<animate attributeName="startOffset" values="0%;-100%" dur="32s" repeatCount="indefinite"/></textPath></text>
  </svg>
  <section className="manifesto"><h2>Your customers have questions. <span>✦</span> Your best content is often the answer you give them every day.</h2></section>
  <section id="about" className="block split">
   <div className="deck">{photos.map((photo,i)=><Image key={photo} src={"/photos/"+photo+".jpg"} width={480} height={600} alt={i===0?"Neeraj in a black suit":""}/>)}</div>
   <div><small>01 / About me</small><h2>Hi, I’m<br/>Neeraj<span>.</span></h2><p>I’m a digital marketer, designer and the founder of Trend-Ads. I work with people who know their business inside out but find it harder to explain what makes it different.</p><p>My favorite place to start is a conversation with the founder. A decision you made, a mistake you fixed or a customer you helped can tell me more than a polished sales deck.</p></div>
  </section>
  <section id="expertise" className="block"><small>02 / Expertise</small><h2>What I do<span>.</span></h2>
   {offerings.map(([title,body],i)=><details name="service" key={title} open={i===0}><summary><small>0{i+1}</small>{title}</summary><p>{body}</p></details>)}
  </section>
  <section id="trend-ads" className="block split agency">
   <div><small>03 / The agency</small><h2>Trend-Ads.</h2><p>I lead the team that takes a founder’s story from a rough idea to a live campaign. We bring design, content and paid media together so the message people see in an ad matches the conversation they have with your team.</p><a className="pill" href="https://www.trend-ads.com">Visit Trend-Ads ↗</a></div>
   <Image src="/photos/neeraj-orbit.webp" width={724} height={543} sizes="(max-width:760px) 100vw, 50vw" alt="Neeraj surrounded by floating design panels"/>
  </section>
  <section className="block split" id="process"><div><small>04 / Process</small><h2>How we<br/>work<span>.</span></h2></div>
   <div>{steps.map(([title,body],i)=><article key={title}><small>Step 0{i+1}</small><h3>{title}</h3><p>{body}</p></article>)}</div>
  </section>
 </main>
 <footer id="contact" className="block"><small>05 / Contact</small><h2>Let’s talk<span>.</span></h2>
 <a href={"mailto:"+email}>{email} ↗</a>
 <button className="pill" onClick={async()=>{try{await navigator.clipboard.writeText(email);setCopied("Copied ✓")}catch{setCopied("Select the email to copy")}setTimeout(()=>setCopied(""),2500)}}>{copied||"Copy email"}</button>
 <div>© Neeraj Sudheer <a href="#top">Back to top ↑</a></div></footer>
 </>;
}
