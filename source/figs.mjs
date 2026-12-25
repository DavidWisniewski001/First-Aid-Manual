// Realistic figures: rendered people (h/shots.py) with numbered pins drawn on top.
import {readFileSync} from "node:fs";
const L={inject:"Hand resting on padding with a tiny puncture on the index finger and a ring still on another finger that must come off",tq:"Wide cloth tourniquet on the forearm 5 to 7 cm above the cut and below the elbow, with a stick turned to tighten it and a second tie holding the stick",
press:"Rescuer in gloves leaning straight-armed on two stacked hands over a cloth pad on the forearm",wrap:"Forearm wrapped firmly in overlapping strips with a knot over the pad, fingers left showing",
side:"Man lying on his side with top knee bent forward, bandaged arm on top, a rolled blanket behind his back and his mouth pointing down",
face:"Man on his side with a gloved hand pressing a pad on his cheek, eyes, nose and mouth left clear",cpr:"Rescuer kneeling beside a man on his back with straight arms and stacked hands on the centre of the chest",
ppe:"Rescuer wearing gloves, eye protection, a mask and an apron",leg:"Leg with a dressed wound below the knee and a wide tourniquet on the thigh above the knee",
splint:"Leg between two padded boards tied in four places, clear of the wound",finger:"Hand with a pad on a finger stump; the finger wrapped in damp cloth, sealed in a bag, resting on cloth over ice",
belly:"Man on his back with knees bent, a wet cloth over the belly wound and a plastic sheet going on above it",pelvis:"Man on his back with a folded sheet tied snugly around the hips, padding between the knees, and the knees and ankles tied together",
chokeA:"Rescuer supporting the chest of a choking man who leans forward, and striking between his shoulder blades with the heel of the hand",chokeB:"Rescuer standing behind a choking man with a fist above the navel and the other hand over it, pulling inward and upward",
baby:"Baby on a firm flat surface with the heel of one hand on the centre of the chest",burn:"Burned forearm under cool running tap water",impale:"Metal rod left standing in the forearm with rolled cloth on both sides tied in place",
chest:"Bare-chested man propped half sitting against a bag with a loose dry dressing on a chest wound"};
const FIX={press(j){j.pins[1]=[2,446,190,-130,-90]},tq(j){j.extra[0][1]=j.extra[0][1].map(([x,y])=>[x+28,y+5]);j.pins[1][3]=52;j.pins[4][3]=95},face(j){j.pins[2]=[3,306,292,-176,150]},chokeA(j){const p=j.pins[0];p[3]=150-p[1];p[4]=110-p[2]},baby(j){j.arr[0]=[346,60,346,168,"#e5383b"];j.pins[1]=[2,346,110,150,-40]},pelvis(j){j.pins[0]=[1,352,214,-80,150]}};
const n=v=>Math.round(v*10)/10;
function overlay(j){const s=760/j.w,o=[];
 for(let [x0,y0,x1,y1,c] of j.arr){[x0,y0,x1,y1]=[x0,y0,x1,y1].map(v=>v*s);const t=Math.atan2(y1-y0,x1-x0),h=d=>`${n(x1-24*Math.cos(t+d))} ${n(y1-24*Math.sin(t+d))}`,d=`M${n(x0)} ${n(y0)}L${n(x1)} ${n(y1)}M${h(.6)}L${n(x1)} ${n(y1)}L${h(-.6)}`;
  o.push(`<path d="${d}" fill="none" stroke="#fff" stroke-width="17" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`)}
 for(const [,q,txt] of j.extra){const a=q[0].map(v=>v*s),b=q.at(-1).map(v=>v*s),y=26;o.push(`<path d="M${n(a[0])} ${n(a[1]+y-9)}v18M${n(b[0])} ${n(b[1]+y-9)}v18M${n(a[0])} ${n(a[1]+y)}L${n(b[0])} ${n(b[1]+y)}" stroke="#111" stroke-width="4" fill="none"/><text x="${n((a[0]+b[0])/2-14)}" y="${n((a[1]+b[1])/2+y+38)}" text-anchor="middle" font-size="28" font-weight="700" fill="#111" stroke="#fff" stroke-width="7" paint-order="stroke">5–7 cm</text>`)}
 const P=j.pins.map(([k,x,y,dx,dy])=>{x*=s;y*=s;const H=j.h*s;return [k,x,y,Math.min(734,Math.max(26,x+dx)),Math.min(H-26,Math.max(26,y+dy))]});
 for(const [,x,y,X,Y] of P)o.push(`<path d="M${n(x)} ${n(y)}L${n(X)} ${n(Y)}" stroke="#111" stroke-width="6"/><path d="M${n(x)} ${n(y)}L${n(X)} ${n(Y)}" stroke="#ffd84d" stroke-width="3.5"/><circle cx="${n(x)}" cy="${n(y)}" r="6" fill="#ffd84d" stroke="#111" stroke-width="2"/>`);
 for(const [k,,,X,Y] of P)o.push(`<circle cx="${n(X)}" cy="${n(Y)}" r="23" fill="#ffd84d" stroke="#111" stroke-width="2"/><text x="${n(X)}" y="${n(Y+10)}" text-anchor="middle" font-size="29" font-weight="700" fill="#111">${k}</text>`);
 return o.join("")}
export const figs=Object.fromEntries(Object.entries(L).map(([f,label])=>{const j=JSON.parse(readFileSync(`h/out/${f}.json`,"utf8"));FIX[f]?.(j);const H=n(j.h*760/j.w);
 return [f,`<svg viewBox="0 0 760 ${H}" role="img" lang="en" aria-label="${label}"><image width="760" height="${H}" href="data:image/webp;base64,${readFileSync(`fig/${f}.webp`).toString("base64")}"/>${overlay(j)}</svg>`]}));
