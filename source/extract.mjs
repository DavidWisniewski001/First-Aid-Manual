import {GROUPS,QUIZ,DIFF} from "./content.mjs";import {UI} from "./ui.mjs";import {writeFileSync} from "node:fs";
const L=[];const seen=new Map();const add=s=>{if(s&&!seen.has(s)){seen.set(s,L.length);L.push(s)}};
export const pr=([b,r])=>r?b+"|"+r:b;
for(const g of GROUPS){add(g[0]);for(const t of g[1]){add(t.title);add(t.when);t.steps.forEach(x=>add(pr(x)));if(t.extra){add(t.extra[0]);t.extra[1].forEach(x=>add(pr(x)))}(t.dont||[]).forEach(add);[t.go,t.note,t.after].forEach(add)}}
DIFF.forEach(x=>add(pr(x)));QUIZ.forEach(q=>add([q[0],...q[1],q[3]].join("|")));
UI.forEach(add);writeFileSync("tr/en.txt",L.map((s,i)=>(i+1)+"\t"+s).join("\n")+"\n");writeFileSync("tr/en.json",JSON.stringify(L));console.log(L.length,L.join("\n").length)
