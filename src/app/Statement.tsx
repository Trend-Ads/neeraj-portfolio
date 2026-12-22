"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import "./statement.css";

// Each cue is a fraction of the pinned scroll distance.
const lines = [
  [["I BUILD",0,0],["✹",.105,0],["BRANDS",.13,0],["PEOPLE",.17,0]],
  [["REMEMBER,",.21,0],["TURN",.29,1],["IDEAS",.34,1]],
  [["INTO",.39,1],["ACTION,",.43,1],["✦",.48,1],["AND",.54,2]],
  [["MEASURE",.59,2],["✜",.63,2],["THE",.65,2],["IMPACT.",.735,3]]
] as const;
const cues = lines.flat();
const clamp = (n:number) => Math.min(1,Math.max(0,n));
function ease(n:number) {
  const x = clamp(n);
  return x*x*(3-2*x);
}

function Typography() {
  return <div className="typeGrid">
    {lines.map((line,i)=><div className="typeLine" key={i}>
      {line.map(([word])=><span key={word} className="typeWord"
        data-accent={["✹","✦","✜","REMEMBER,","TURN","IMPACT."].includes(word)}>
        {Array.from(word).map((letter,j)=><span key={j}>{letter}</span>)}
      </span>)}
    </div>)}
  </div>;
}

export default function Statement() {
  const section = useRef<HTMLElement>(null);
  useEffect(()=>{
    const root = section.current!;
    const pin = root.querySelector<HTMLElement>(".statementPin")!;
    const sheets = Array.from(pin.querySelectorAll<HTMLElement>(".typeGrid"));
    const words = cues.map(([word,start,group],i)=>{
      const pair = sheets.map(sheet=>sheet.querySelectorAll<HTMLElement>(".typeWord")[i]);
      return {word,start,group,pair,letters:pair.map(el=>Array.from(el.children) as HTMLElement[]),
        x:0,y:0,scale:1};
    });
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let lenis:Lenis|undefined;
    let distance=1, previous=-1;
    const paint=()=>{
      if(motion.matches) return;
      const p=clamp(-root.getBoundingClientRect().top/distance);
      if(p===previous) return;
      previous=p;
      // Two lime wipes, each followed by a black iris opening from the centre.
      const lime=ease((p-.165)/.055)-Number(p>=.485)
        +ease((p-.676)/.05)-Number(p>=.97);
      const hole = p < .485 ? ease((p-.425)/.055) : ease((p-.898)/.065);
      pin.style.setProperty("--hole",hole*73+"%");
      pin.style.setProperty("--iris",lime*73+"%");
      pin.style.setProperty("--phase",String(p));
      const finish=ease((p-.85)/.055);
      const fades=[.26,.51,.69,1.1].map(t=>1-.84*ease((p-t)/.028)*(1-finish));
      for(const {word,start,group,pair,letters,x,y,scale} of words){
        const zoom=group===3?1-ease((p-.81)/.078):word==="I BUILD"?1-ease((p-.038)/.09):0;
        const symbol=word.length===1;
        const transform="translate("+x*zoom+"px,"+y*zoom+"px) scale("+(1+(scale-1)*zoom)+")";
        pair.forEach((el,k)=>{
          el.style.opacity=String(fades[group]);
          el.style.transform=transform;
          letters[k].forEach((letter,j)=>{
            const t=start===0?1:ease((p-start-j*.0035)/.032);
            letter.style.transform=symbol
              ?"rotate("+((1-t)*-160+p*90)+"deg) scale("+t+")"
              :"translateY("+(1-t)*115+"%)";
          });
        });
      }
    };
    const measure=()=>{
      distance=Math.max(1,root.offsetHeight-pin.offsetHeight);
      // Use layout coordinates, unaffected by the active zoom or scroll transforms.
      for(const w of [words[0],words[words.length-1]]){
        const el=w.pair[0];
        w.x=pin.clientWidth/2-el.offsetLeft-el.offsetWidth/2;
        w.y=pin.clientHeight/2-el.offsetTop-el.offsetHeight/2+18;
        w.scale=Math.min(2.45,pin.clientWidth*.76/el.offsetWidth,pin.clientHeight*.46/el.offsetHeight);
      }
      previous=-1;
      paint();
    };
    const configure=()=>{
      lenis?.destroy();
      if(!motion.matches) lenis=new Lenis({autoRaf:true,lerp:.105,anchors:{duration:1.15}});
      measure();
    };
    const observer=new ResizeObserver(measure);
    observer.observe(pin);
    observer.observe(words[0].pair[0]);
    configure();
    motion.addEventListener("change",configure);
    window.addEventListener("scroll",paint,{passive:true});
    return ()=>{
      observer.disconnect();
      motion.removeEventListener("change",configure);
      window.removeEventListener("scroll",paint);
      lenis?.destroy();
    };
  },[]);
  return <section ref={section} className="statement">
    <div className="statementPin">
      <h2 aria-label="I build brands people remember, turn ideas into action, and measure the impact.">
        <Typography/>
      </h2>
      <div className="limeSheet" aria-hidden="true"><Typography/></div>
      <div className="pixels" aria-hidden="true">
        {["bolt","spark","arrow","bolt"].map((shape,i)=>
          <div key={i} className={"voxel "+shape}>
            {Array.from({length:9},(_,j)=><i key={j} style={{transform:"translateZ("+j*1.4+"px)"}}/>)}
          </div>)}
      </div>
    </div>
  </section>;
}

