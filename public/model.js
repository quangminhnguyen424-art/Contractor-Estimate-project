/* Studwise 3D model. Includes three.js (MIT, threejs.org). */
"use strict";(()=>{var zp=["living","kitchen","dining","bedroom","bath","laundry","closet","hall","entry","office","garage","stair","loft","utility","other"],Hp=["door","window","opening","garage"],Vp=["gable","hip","shed","flat"],Bc=["lap","board","shingle","stucco","brick"],zc=["shingle","metal"],Hc=["wood","lvp","tile","carpet","concrete"];var Gp={siding:{style:"lap",color:"#eceae3"},roof:{style:"shingle",color:"#3b4147"},floor:{style:"wood",color:"#b98d5f"},cabinet:"#3f5a4f",counter:"#ece9e2",trim:"#f7f6f2",wall:"#f1ede4",door:"#8d4a2b",tile:"#d9d8d2"},cs={levels:5,rooms:80,openings:200,roofs:16,decks:12,stairs:8,poly:24},Hi=.02,Tn=n=>n&&typeof n=="object"&&!Array.isArray(n)?n:{},zn=(n,e)=>Array.isArray(n)?n.slice(0,e):[],Oc=n=>Math.round(n*1e3)/1e3,Yu=n=>{let e=typeof n=="string"&&n.trim()?Number(n):n;return typeof e=="number"&&Number.isFinite(e)?Oc(e):null},gi=(n,e,t,i)=>{let s=Yu(n);return s===null?i:Math.min(t,Math.max(e,s))},xi=(n,e,t)=>e.includes(n)?n:t,_i=(n,e)=>typeof n=="string"&&/^#[0-9a-f]{6}$/i.test(n)?n:e,ca=(n,e,t=48)=>(typeof n=="string"?n.replace(/[<>&"'`\\\u0000-\u001f]/g," ").replace(/\s+/g," ").trim().slice(0,t):"")||e,Zu=n=>{let e=Yu(n);return e!==null&&Math.abs(e)<=1e3?e:null},qu=n=>{let e=zn(n,2).map(Zu);return e.length===2&&e[0]!==null&&e[1]!==null?[e[0],e[1]]:null},kc=n=>{let e=zn(n,4).map(Zu);if(e.length!==4||e.some(a=>a===null))return null;let[t,i,s,r]=e,o=[Math.min(t,s),Math.min(i,r),Math.max(t,s),Math.max(i,r)];return o[2]-o[0]>=.5&&o[3]-o[1]>=.5?o:null};function ha(n){let e=0;return n.forEach(([t,i],s)=>{let[r,o]=n[(s+1)%n.length];e+=t*o-r*i}),Math.abs(e)/2}var Hn=n=>[Math.min(...n.map(e=>e[0])),Math.min(...n.map(e=>e[1])),Math.max(...n.map(e=>e[0])),Math.max(...n.map(e=>e[1]))],Vc=n=>n.rooms.length?Hn(n.rooms.flatMap(e=>e.poly)):[0,0,1,1];function zt([n,e],t){let i=!1;for(let s=0,r=t.length-1;s<t.length;r=s++){let[o,a]=t[s],[l,c]=t[r];a>e!=c>e&&n<(l-o)*(e-a)/(c-a)+o&&(i=!i)}return i}function Gc(n,e=Gp){let t=Tn(n),i=Tn(t.siding),s=Tn(t.roof),r=Tn(t.floor);return{siding:{style:xi(i.style,Bc,e.siding.style),color:_i(i.color,e.siding.color)},roof:{style:xi(s.style,zc,e.roof.style),color:_i(s.color,e.roof.color)},floor:{style:xi(r.style,Hc,e.floor.style),color:_i(r.color,e.floor.color)},cabinet:_i(t.cabinet,e.cabinet),counter:_i(t.counter,e.counter),trim:_i(t.trim,e.trim),wall:_i(t.wall,e.wall),door:_i(t.door,e.door),tile:_i(t.tile,e.tile)}}function Ar(n){let e=$u(n);if(!e)return null;let t=Tn(n).before,i=t?$u(t):null;return i?{...e,before:i}:e}function $u(n){let e=Tn(n),t=()=>{let g=new Set;return(x,p)=>{let m=typeof x=="string"&&/^[\w-]{1,40}$/.test(x)?x:p;for(;g.has(m);)m=`${m.slice(0,34)}_${g.size}`;return g.add(m),m}},i=t(),s=zn(e.levels,cs.levels).map((g,x)=>{let p=Tn(g);return{id:i(p.id,`L${x+1}`),name:ca(p.name,`Level ${x+1}`),elevation:gi(p.elevation,-20,60,x*10),height:gi(p.height,6,30,8)}}).sort((g,x)=>g.elevation-x.elevation),r=new Set(s.map(g=>g.id)),o=t(),a=zn(e.rooms,cs.rooms).flatMap((g,x)=>{let p=Tn(g),m=zn(p.poly,cs.poly).map(qu);return!r.has(String(p.level))||m.length<3||m.some(M=>!M)||ha(m)<1?[]:[{id:o(p.id,`r${x+1}`),level:String(p.level),name:ca(p.name,`Room ${x+1}`),type:xi(p.type,zp,"other"),poly:Wp(m),...p.vaulted===!0?{vaulted:!0}:{},...p.from==="drawing"||p.from==="guess"||p.from==="you"?{from:p.from}:{}}]});if(!s.length||!a.length)return null;let l=new Set(a.map(g=>g.id)),c=t(),h=t(),d=t(),u=t(),f={v:1,name:ca(e.name,"House",80),levels:s,rooms:a,walls:[],openings:zn(e.openings,cs.openings).flatMap((g,x)=>{let p=Tn(g),m=qu(p.at),M=xi(p.kind,Hp,"door");return!m||!r.has(String(p.level))?[]:[{id:c(p.id,`o${x+1}`),level:String(p.level),kind:M,at:m,width:gi(p.width,.5,40,3),height:gi(p.height,.5,24,6.67),sill:M==="window"?gi(p.sill,0,24,3):0}]}),roofs:zn(e.roofs,cs.roofs).flatMap((g,x)=>{let p=Tn(g),m=kc(p.rect);if(!m)return[];let M=xi(p.type,Vp,"gable");return[{id:h(p.id,`f${x+1}`),type:M,rect:m,eave:gi(p.eave,1,80,8),pitch:M==="flat"?0:gi(p.pitch,.25,24,6),overhang:gi(p.overhang,0,8,1),ridge:xi(p.ridge,["x","y"],m[2]-m[0]>=m[3]-m[1]?"x":"y"),...M==="shed"?{high:xi(p.high,["n","s","e","w"],"n")}:{}}]}),decks:zn(e.decks,cs.decks).flatMap((g,x)=>{let p=Tn(g),m=kc(p.rect);return m?[{id:d(p.id,`d${x+1}`),name:ca(p.name,"Porch"),rect:m,z:gi(p.z,-10,40,-.3)}]:[]}),stairs:zn(e.stairs,cs.stairs).flatMap((g,x)=>{let p=Tn(g),m=kc(p.rect);return m&&r.has(String(p.level))?[{id:u(p.id,`s${x+1}`),level:String(p.level),rect:m,up:xi(p.up,["n","s","e","w"],"n")}]:[]}),open:zn(e.open,100).flatMap(g=>{let[x,p]=zn(g,2);return typeof x=="string"&&typeof p=="string"&&x!==p&&l.has(x)&&l.has(p)?[[x,p]]:[]}),finishes:Gc(e.finishes)};return Xp(f)}function Wp(n){let e=n.filter((i,s)=>{let r=n[(s+1)%n.length];return Math.hypot(i[0]-r[0],i[1]-r[1])>Hi}),t=e.filter((i,s)=>{let r=e[(s+e.length-1)%e.length],o=e[(s+1)%e.length];return Math.abs((i[0]-r[0])*(o[1]-i[1])-(i[1]-r[1])*(o[0]-i[0]))>.001});return t.length>=3?t:n}function Xp(n){let e=qp(n);return{...n,walls:e,openings:n.openings.map(t=>Zp(t,e))}}function qp(n){let e=new Set(n.open.flatMap(([i,s])=>[`${i}|${s}`,`${s}|${i}`])),t=[];for(let i of n.levels){let s=new Map,r=[];for(let c of n.rooms.filter(h=>h.level===i.id))c.poly.forEach((h,d)=>{let u=c.poly[(d+1)%c.poly.length],f=Math.abs(h[1]-u[1])<Hi?"x":Math.abs(h[0]-u[0])<Hi?"y":null;if(!f){r.push({a:h,b:u,room:c.id});return}let g=f==="x"?0:1,x=f==="x"?h[1]:h[0],p=Math.min(h[g],u[g]),m=Math.max(h[g],u[g]);if(m-p<Hi)return;let M=(p+m)/2,T=zt(f==="x"?[M,x+.05]:[x+.05,M],c.poly),v=`${f}${Math.round(x*20)}`;s.has(v)||s.set(v,{axis:f,c:x,edges:[]}),s.get(v).edges.push({t0:p,t1:m,plus:T,room:c.id})});let o=0,a=(c,h,d)=>t.push({id:`${i.id}w${++o}`,level:i.id,a:c,b:h,kind:d.length>1?"interior":"exterior",rooms:d});for(let c of[...s.keys()].sort()){let{axis:h,c:d,edges:u}=s.get(c),f=[...new Set(u.flatMap(p=>[p.t0,p.t1]))].sort((p,m)=>p-m).filter((p,m,M)=>!m||p-M[m-1]>Hi),g=null,x=()=>{g&&a(h==="x"?[g.t0,d]:[d,g.t0],h==="x"?[g.t1,d]:[d,g.t1],g.rooms),g=null};for(let p=0;p<f.length-1;p++){let m=(f[p]+f[p+1])/2,M=u.filter(_=>m>_.t0&&m<_.t1),T=M.find(_=>_.plus)?.room,w=[M.find(_=>!_.plus)?.room,T].filter(_=>!!_),y=!w.length||w.length===2&&e.has(w.join("|"));!!g&&!y&&g.rooms.join("|")===w.join("|")?g.t1=f[p+1]:(x(),y||(g={t0:f[p],t1:f[p+1],rooms:w}))}x()}let l=(c,h)=>Math.hypot(c[0]-h[0],c[1]-h[1])<.1;r.forEach((c,h)=>{let d=r.findIndex((f,g)=>g!==h&&f.room!==c.room&&(l(f.a,c.b)&&l(f.b,c.a)||l(f.a,c.a)&&l(f.b,c.b)));if(d>=0&&d<h)return;let u=d>=0?[c.room,r[d].room]:[c.room];u.length===2&&e.has(u.join("|"))||a(c.a,c.b,u)})}return t}var ei=n=>Math.hypot(n.b[0]-n.a[0],n.b[1]-n.a[1]);function yi(n,e){let t=ei(n)||1,i=(n.b[0]-n.a[0])/t,s=(n.b[1]-n.a[1])/t,r=Math.max(0,Math.min(t,(e[0]-n.a[0])*i+(e[1]-n.a[1])*s));return{u:r,off:Math.hypot(n.a[0]+i*r-e[0],n.a[1]+s*r-e[1])}}var $p=(n,e)=>{let t=ei(n)||1;return[Oc(n.a[0]+(n.b[0]-n.a[0])*e/t),Oc(n.a[1]+(n.b[1]-n.a[1])*e/t)]},Yp=1.25;function Zp(n,e){let{wall:t,...i}=n,s=null;for(let a of e){if(a.level!==n.level)continue;let l=yi(a,n.at),c=l.off+((n.kind==="window"||n.kind==="garage")&&a.kind==="interior"?.5:0);c<=Yp&&(!s||c<s.off-1e-6)&&(s={w:a,u:l.u,off:c})}if(!s)return i;let r=ei(s.w),o=Math.min(n.width,r)/2;return{...i,at:$p(s.w,Math.max(o,Math.min(r-o,s.u))),wall:s.w.id}}var wt=(n,e)=>n.levels.find(t=>t.id===e)??n.levels[0],hs=(n,e)=>n.rooms.find(t=>t.id===e);var us=n=>n.split(";").map(e=>{let[t,i]=e.split(":");return{name:t.trim(),hex:i.trim()}}),ua={siding:us("Warm white:#eceae3;Cream:#e6dcc5;Sand:#cdbfa5;Greige:#b5aea2;Light gray:#c3c7c6;Slate gray:#7b8488;Sage:#97a48c;Forest:#3f5346;Coastal blue:#8ea5b3;Navy:#2f3f52;Barn red:#7d352c;Charcoal:#3c4043"),roof:us("Charcoal:#3b4147;Black:#24272a;Weathered wood:#6d655b;Brown:#58463a;Slate:#59646c;Forest:#35483d;Clay:#8f5b45;Light gray:#9ba0a1"),floor:us("Natural oak:#c49a6c;Honey oak:#b98d5f;White oak:#d6bd99;Walnut:#7c5638;Espresso:#4d372a;Gray wash:#aaa093;Stone:#cfcac0;Slate:#7f8385"),cabinet:us("White:#f4f2ec;Cream:#e8dfcc;Forest:#3f5a4f;Sage:#93a28c;Navy:#2f4058;Fog:#b9bfbf;Charcoal:#3f4346;Natural oak:#bd9466;Walnut:#74503a;Black:#26282a"),wall:us("Soft white:#f1ede4;Bright white:#f8f8f4;Warm beige:#e2d5c0;Greige:#cbc4b7;Light gray:#d3d6d6;Sage:#b8c2ac;Mist blue:#c2d2d9;Blush:#e3c9bd;Terracotta:#c58a6d;Deep green:#4d6355;Navy:#35465c;Charcoal:#55595b"),counter:us("White quartz:#ece9e2;Cream marble:#e6dccb;Light gray:#c6c6c2;Concrete gray:#9d9b96;Sand granite:#bfae93;Brown granite:#7d6552;Soapstone:#4a5150;Black granite:#2c2d2f;Butcher block:#b98a58"),tile:us("Stone:#d9d8d2;White:#f2f2ee;Cream:#e6ddcb;Gray:#a9aba9;Slate:#6f767a;Charcoal:#45484b;Sage:#a5b3a0;Blue:#8aa5b5;Terracotta:#b9775a")},Ju=Object.keys(ua),Wc={siding:Bc,roof:zc,floor:Hc},Xc=n=>n==="cabinet"||n==="wall"||n==="counter"||n==="tile",qc=(n,e)=>Xc(e)?n[e]:n[e].color,ju=(n,e,t)=>Xc(e)?{...n,[e]:t}:{...n,[e]:{...n[e],color:t}},Ku=(n,e,t)=>Xc(e)?n:{...n,[e]:{...n[e],style:t}};function Qu(n){let e=Math.round(n*12);return`${Math.floor(e/12)}'${e%12}"`}var vi=n=>Qu(n).replace("'","'-");var Ht=(n,e,t,i)=>[[n,e],[t,e],[t,i],[n,i]],ed=n=>(e,t,i,s)=>({id:e,level:n,name:t,type:i,poly:s,from:"drawing"}),Vn=ed("L1"),bi=ed("L2"),Zt=(n,e,t,i,s=4.5,r=2.5)=>({level:n,kind:"window",at:[e,t],width:i,height:s,sill:r}),Jt=(n,e,t,i=2.67,s="door",r=6.8)=>({level:n,kind:s,at:[e,t],width:i,height:r,sill:0}),td=Ar({name:"Sample house",levels:[{id:"L1",name:"First floor",elevation:0,height:9},{id:"L2",name:"Second floor",elevation:10,height:8}],rooms:[Vn("living","Living room","living",Ht(0,0,16,16)),Vn("entry","Entry","entry",Ht(16,0,24,10)),Vn("office","Office","office",Ht(24,0,36,10)),Vn("kitchen","Kitchen","kitchen",Ht(0,16,14,28)),Vn("dining","Dining room","dining",Ht(14,16,24,28)),Vn("hall","Hall","hall",Ht(16,10,24,16)),Vn("stair","Stairs","stair",Ht(24,10,36,14)),Vn("mud","Laundry","laundry",Ht(24,14,36,21)),Vn("powder","Powder room","bath",Ht(24,21,30,28)),Vn("pantry","Storage","closet",Ht(30,21,36,28)),Vn("garage","Garage","garage",Ht(36,2,58,26)),bi("primary","Primary bedroom","bedroom",Ht(0,12,16,28)),bi("pbath","Primary bath","bath",Ht(0,0,9,12)),bi("pcloset","Walk-in closet","closet",Ht(9,0,16,12)),bi("bed2","Bedroom 2","bedroom",Ht(16,0,28,10)),bi("closet2","Closet","closet",Ht(28,0,36,10)),bi("stair2","Stairs","stair",Ht(24,10,36,14)),bi("hall2","Upstairs hall","hall",[[16,10],[24,10],[24,14],[36,14],[36,17],[16,17]]),bi("bath2","Hall bath","bath",Ht(16,17,24,28)),bi("bed3","Bedroom 3","bedroom",Ht(24,17,36,28))],open:[["living","kitchen"],["living","dining"],["living","hall"],["kitchen","dining"],["dining","hall"],["entry","hall"],["hall","stair"],["hall2","stair2"]],openings:[Zt("L1",8,0,8,5.5,2),Zt("L1",0,2.8,3,5.5,2),Zt("L1",0,13.2,3,5.5,2),Zt("L1",30,0,6,5,2.5),Zt("L1",0,22,3,4,3.5),Zt("L1",6,28,5,3.5,3.5),Jt("L1",19,28,6),Zt("L1",27,28,2,2.5,4.5),Jt("L1",20,0,3.5,"door",7.5),Jt("L1",24,5,3),Jt("L1",24,15,2.67),Jt("L1",27,21,2.33),Jt("L1",33,21,2.33),Jt("L1",36,17.5,3),Jt("L1",16,5,6,"opening",7.5),Jt("L1",47,2,16,"garage",7.5),Zt("L1",58,14,4,3,4),Jt("L1",40,26,3),Zt("L2",0,20,6),Zt("L2",8,28,6),Zt("L2",0,6,3,3,4),Zt("L2",12.5,0,3,4,3),Zt("L2",22,0,6,5,2),Zt("L2",32,0,4,4,3),Zt("L2",20,28,3,3,4),Zt("L2",30,28,6),Zt("L2",36,23,4),Jt("L2",16,14.5),Jt("L2",4.5,12),Jt("L2",12.5,12),Jt("L2",21,10),Jt("L2",28,5),Jt("L2",20,17),Jt("L2",30,17)],stairs:[{level:"L1",rect:[24,10.3,35.5,13.8],up:"e"}],roofs:[{id:"main",type:"gable",rect:[0,0,36,28],eave:18,pitch:7,overhang:1.5,ridge:"x"},{id:"front",type:"gable",rect:[16,0,28,14],eave:18,pitch:11,overhang:1.2,ridge:"y"},{id:"garage",type:"gable",rect:[36,2,58,26],eave:9.6,pitch:6,overhang:1.2,ridge:"x"},{id:"porch",type:"shed",rect:[14,-7,30,0],eave:8,pitch:3,overhang:.8,high:"n"}],decks:[{id:"porch",name:"Front porch",rect:[14,-7,30,0],z:-.3},{id:"patio",name:"Patio",rect:[10,28,28,40],z:-.4}],finishes:{siding:{style:"board",color:"#eceae3"},roof:{style:"metal",color:"#3b4147"},floor:{style:"wood",color:"#b98d5f"},cabinet:"#3f5a4f",counter:"#efece5",trim:"#fbfaf6",wall:"#f3efe6",door:"#a5552c"}});var Jp=[{id:"stud_2x4x8",name:"2x4x8 stud",unit:"ea",price:4.25,category:"Lumber & framing"},{id:"plate_2x4x12",name:"2x4x12 (top plate)",unit:"ea",price:7.5,category:"Lumber & framing"},{id:"pt_2x4x12",name:"2x4x12 pressure-treated (bottom plate)",unit:"ea",price:10.5,category:"Lumber & framing"},{id:"header_2x6x8",name:"2x6x8 (door header)",unit:"ea",price:7.25,category:"Lumber & framing"},{id:"framing_nails",name:'3-1/4" collated framing nails (2,000)',unit:"box",price:45,category:"Lumber & framing"},{id:"pa_pins",name:"Powder-actuated pins + loads (100)",unit:"set",price:38,category:"Lumber & framing"},{id:"drywall_sheet",name:'1/2" drywall 4x8',unit:"sheet",price:18,category:"Drywall"},{id:"drywall_mr_sheet",name:'1/2" moisture-resistant drywall 4x8',unit:"sheet",price:21,category:"Drywall"},{id:"insulation_r15",name:"R-15 batt insulation (bag, ~60 SF)",unit:"bag",price:65,category:"Drywall"},{id:"drywall_screws",name:'1-1/4" drywall screws, 5 lb',unit:"box",price:28,category:"Drywall"},{id:"joint_compound",name:"All-purpose joint compound, 4.5 gal",unit:"box",price:19.5,category:"Drywall"},{id:"paper_tape",name:"Paper tape, 500 ft",unit:"roll",price:6.5,category:"Drywall"},{id:"corner_bead",name:"Outside corner bead, 8 ft",unit:"ea",price:4.25,category:"Drywall"},{id:"abs_3",name:'3" ABS pipe, 10 ft',unit:"ea",price:34,category:"Plumbing"},{id:"abs_2",name:'2" ABS pipe, 10 ft',unit:"ea",price:19.5,category:"Plumbing"},{id:"abs_15",name:'1-1/2" ABS pipe, 10 ft',unit:"ea",price:14,category:"Plumbing"},{id:"abs_fittings",name:"ABS fittings kit (per fixture)",unit:"kit",price:45,category:"Plumbing"},{id:"abs_cement",name:"ABS cement, 16 oz",unit:"can",price:13,category:"Plumbing"},{id:"ptrap_2",name:'2" P-trap',unit:"ea",price:9.5,category:"Plumbing"},{id:"trap_15",name:'1-1/2" P-trap + trap adapter',unit:"ea",price:8.5,category:"Plumbing"},{id:"closet_flange",name:'3" closet flange',unit:"ea",price:14,category:"Plumbing"},{id:"wax_ring",name:"Toilet wax ring + bolts",unit:"ea",price:8,category:"Plumbing"},{id:"aav",name:"Air admittance valve",unit:"ea",price:22,category:"Plumbing"},{id:"pex_half",name:'1/2" PEX, 100 ft',unit:"roll",price:42,category:"Plumbing"},{id:"pex_34",name:'3/4" PEX, 50 ft',unit:"roll",price:48,category:"Plumbing"},{id:"pex_fittings",name:"PEX fittings + rings kit (per fixture)",unit:"kit",price:35,category:"Plumbing"},{id:"angle_stop",name:"1/4-turn angle stop",unit:"ea",price:11,category:"Plumbing"},{id:"shower_valve",name:"Shower rough-in valve",unit:"ea",price:95,category:"Plumbing"},{id:"washer_box",name:"Washer box with valves",unit:"ea",price:65,category:"Plumbing"},{id:"icemaker_box",name:"Ice maker box + line",unit:"set",price:45,category:"Plumbing"},{id:"concrete_80",name:"80 lb concrete mix",unit:"bag",price:7.25,category:"Plumbing"},{id:"gravel_50",name:"Pea gravel / sand, 50 lb",unit:"bag",price:6.5,category:"Plumbing"},{id:"wire_63",name:"6/3 NM-B copper (cut to length)",unit:"ft",price:6.25,category:"Electrical"},{id:"wire_103",name:"10/3 NM-B copper (cut to length)",unit:"ft",price:2.35,category:"Electrical"},{id:"wire_142",name:"14/2 NM-B, 250 ft",unit:"roll",price:95,category:"Electrical"},{id:"wire_122",name:"12/2 NM-B, 250 ft",unit:"roll",price:135,category:"Electrical"},{id:"breaker_20",name:"20A breaker",unit:"ea",price:12,category:"Electrical"},{id:"breaker_50",name:"50A 2-pole breaker",unit:"ea",price:22,category:"Electrical"},{id:"breaker_30",name:"30A 2-pole breaker",unit:"ea",price:18,category:"Electrical"},{id:"afci_breaker",name:"AFCI / dual-function breaker",unit:"ea",price:55,category:"Electrical"},{id:"recept_1450",name:"NEMA 14-50 range receptacle + box",unit:"set",price:28,category:"Electrical"},{id:"recept_1430",name:"NEMA 14-30 dryer receptacle + box",unit:"set",price:25,category:"Electrical"},{id:"box_1g",name:"New-work box, single gang",unit:"ea",price:1.5,category:"Electrical"},{id:"switch_sp",name:"Single-pole switch",unit:"ea",price:3.5,category:"Electrical"},{id:"duplex",name:"Duplex receptacle, tamper-resistant",unit:"ea",price:3,category:"Electrical"},{id:"gfci",name:"GFCI receptacle",unit:"ea",price:22,category:"Electrical"},{id:"cover_plate",name:"Cover plate",unit:"ea",price:1.25,category:"Electrical"},{id:"wafer_light",name:"Recessed LED wafer light",unit:"ea",price:18,category:"Electrical"},{id:"smoke_co",name:"Smoke/CO combo detector (hardwired)",unit:"ea",price:48,category:"Electrical"},{id:"elec_misc",name:"Wire nuts, staples, clamps",unit:"lot",price:30,category:"Electrical"},{id:"bath_fan",name:"Bath exhaust fan, 80 CFM",unit:"ea",price:150,category:"Ventilation"},{id:"fan_duct_kit",name:'4" duct + wall cap (bath fan)',unit:"set",price:35,category:"Ventilation"},{id:"hood_duct_kit",name:'6" range hood duct, elbows + wall cap',unit:"set",price:66,category:"Ventilation"},{id:"dryer_vent_kit",name:'4" rigid dryer duct + wall vent',unit:"set",price:46,category:"Ventilation"},{id:"tile",name:"Porcelain tile",unit:"SF",price:5,category:"Tile & flooring",finishSensitive:!0},{id:"thinset",name:"Modified thinset, 50 lb",unit:"bag",price:28,category:"Tile & flooring"},{id:"grout",name:"Grout, 25 lb",unit:"bag",price:24,category:"Tile & flooring"},{id:"leveler",name:"Self-leveler, 50 lb",unit:"bag",price:42,category:"Tile & flooring"},{id:"tile_spacers",name:"Spacers / leveling clips",unit:"bag",price:22,category:"Tile & flooring"},{id:"cement_board",name:"Cement board 3x5",unit:"sheet",price:14,category:"Tile & flooring"},{id:"membrane",name:"Waterproofing membrane",unit:"SF",price:2.2,category:"Tile & flooring"},{id:"shower_pan_kit",name:"Shower pan kit (sloped pan, curb, drain)",unit:"kit",price:380,category:"Tile & flooring",finishSensitive:!0},{id:"uncoupling",name:"Uncoupling membrane (tile over wood subfloor)",unit:"SF",price:1.9,category:"Tile & flooring"},{id:"lvp",name:"Luxury vinyl plank (LVP)",unit:"SF",price:2.75,category:"Tile & flooring",finishSensitive:!0},{id:"lvp_underlay",name:"Underlayment / vapor barrier (LVP over concrete)",unit:"SF",price:.32,category:"Tile & flooring"},{id:"transition",name:"Transition strip",unit:"ea",price:22,category:"Tile & flooring"},{id:"cabinet_lf",name:"Kitchen cabinets (per LF)",unit:"LF",price:275,category:"Cabinets & counters",finishSensitive:!0},{id:"countertop_sf",name:"Countertop, fabricated + installed",unit:"SF",price:75,category:"Cabinets & counters",finishSensitive:!0},{id:"door_30",name:'30" prehung interior door',unit:"ea",price:135,category:"Doors & trim",finishSensitive:!0},{id:"bifold",name:"Bifold door",unit:"ea",price:95,category:"Doors & trim",finishSensitive:!0},{id:"knob",name:"Door knob set",unit:"ea",price:30,category:"Doors & trim",finishSensitive:!0},{id:"casing",name:"Door casing, primed MDF",unit:"LF",price:1.25,category:"Doors & trim"},{id:"baseboard",name:"Baseboard, primed MDF",unit:"LF",price:1.5,category:"Doors & trim"},{id:"shims",name:"Door shims",unit:"bundle",price:5,category:"Doors & trim"},{id:"finish_nails",name:"Finish nails",unit:"box",price:14,category:"Doors & trim"},{id:"primer",name:"PVA drywall primer",unit:"gal",price:18,category:"Paint"},{id:"paint_5gal",name:"Wall paint, 5 gal",unit:"bucket",price:225,category:"Paint",finishSensitive:!0},{id:"caulk",name:"Paintable caulk",unit:"tube",price:5.5,category:"Paint"},{id:"toilet",name:"Toilet",unit:"ea",price:200,category:"Fixtures",finishSensitive:!0},{id:"vanity",name:"Vanity with top",unit:"ea",price:450,category:"Fixtures",finishSensitive:!0},{id:"faucet",name:"Faucet",unit:"ea",price:150,category:"Fixtures",finishSensitive:!0},{id:"shower_stall",name:"Shower stall 3x3",unit:"ea",price:650,category:"Fixtures",finishSensitive:!0},{id:"shower_trim",name:"Shower trim kit",unit:"ea",price:205,category:"Fixtures",finishSensitive:!0},{id:"tub",name:'Bathtub, 60"',unit:"ea",price:450,category:"Fixtures",finishSensitive:!0},{id:"kitchen_sink",name:"Kitchen sink",unit:"ea",price:350,category:"Fixtures",finishSensitive:!0},{id:"haul_load",name:"Dump / haul-off",unit:"load",price:350,category:"Site & disposal"},{id:"floor_protection",name:"Floor protection (Ram Board)",unit:"roll",price:65,category:"Site & disposal"},{id:"plastic_sheeting",name:"Plastic sheeting",unit:"roll",price:25,category:"Site & disposal"},{id:"painters_tape",name:"Painter's tape",unit:"roll",price:7.5,category:"Site & disposal"},{id:"tarp_heavy",name:"Heavy tarp, 20 x 30 ft",unit:"ea",price:50,category:"Site & disposal"},{id:"shingle_bundle",name:"Architectural shingles, bundle (1/3 square)",unit:"bundle",price:44,category:"Roofing",finishSensitive:!0},{id:"synthetic_underlay",name:"Synthetic underlayment, roll (10 squares)",unit:"roll",price:120,category:"Roofing"},{id:"ice_water",name:"Ice & water shield, roll (~65 LF x 3 ft)",unit:"roll",price:135,category:"Roofing"},{id:"starter_strip",name:"Starter strip shingles, bundle (~105 LF)",unit:"bundle",price:58,category:"Roofing"},{id:"ridge_cap",name:"Hip & ridge cap shingles, bundle (~31 LF)",unit:"bundle",price:78,category:"Roofing",finishSensitive:!0},{id:"drip_edge",name:"Drip edge, 10 ft",unit:"ea",price:12,category:"Roofing"},{id:"roof_nails",name:'1-1/4" coil roofing nails (7,200)',unit:"box",price:62,category:"Roofing"},{id:"ridge_vent",name:"Shingle-over ridge vent, 4 ft",unit:"ea",price:19,category:"Roofing"},{id:"box_vent",name:"Roof box vent",unit:"ea",price:34,category:"Roofing"},{id:"pipe_boot",name:"Pipe boot flashing",unit:"ea",price:24,category:"Roofing"},{id:"step_flashing",name:"Step flashing, bundle of 100",unit:"bundle",price:48,category:"Roofing"},{id:"chimney_flash_kit",name:"Chimney counter-flashing and cricket materials",unit:"set",price:140,category:"Roofing"},{id:"skylight_flash_kit",name:"Skylight flashing kit",unit:"set",price:185,category:"Roofing"},{id:"roof_sealant",name:"Roof sealant, tube",unit:"ea",price:9,category:"Roofing"},{id:"osb_716",name:'7/16" OSB roof sheathing 4x8',unit:"sheet",price:24,category:"Roofing"},{id:"metal_panels_sq",name:"Standing seam metal panels and trim, per square",unit:"SQ",price:460,category:"Roofing",finishSensitive:!0},{id:"hightemp_underlay",name:"High-temp underlayment, roll (2 squares)",unit:"roll",price:145,category:"Roofing"},{id:"dumpster_30",name:"30-yard dumpster, delivered and hauled",unit:"ea",price:690,category:"Site & disposal"},{id:"dumpster_10",name:"10-yard dumpster, delivered and hauled",unit:"ea",price:414,category:"Site & disposal"}],G=(n,e)=>({materialId:n,perUnit:e}),nd=[{id:"demo_wall",name:"Remove interior wall",vi:"Phá dỡ tường",trade:"demo",unit:"LF",labor:25,materials:[G("haul_load",.04)]},{id:"demo_bath",name:"Bathroom demolition",vi:"Phá dỡ phòng tắm",trade:"demo",unit:"EA",labor:750,materials:[G("haul_load",1)]},{id:"demo_kitchen",name:"Kitchen demolition",vi:"Phá dỡ bếp",trade:"demo",unit:"EA",labor:1e3,materials:[G("haul_load",1)]},{id:"demo_floor",name:"Remove existing flooring",vi:"Gỡ sàn cũ",trade:"demo",unit:"SF",labor:.85,materials:[G("haul_load",.0015)]},{id:"frame_wall",name:"Frame new interior wall (8 ft)",vi:"Dựng khung tường mới (8 ft)",trade:"framing",unit:"LF",labor:40,materials:[G("stud_2x4x8",1.1),G("plate_2x4x12",.17),G("pt_2x4x12",.09),G("framing_nails",.02),G("pa_pins",.02)]},{id:"finish_exterior_wall",name:"Frame, insulate and drywall exterior wall",vi:"Dựng khung, cách nhiệt và ốp thạch cao tường ngoài",trade:"framing",unit:"LF",labor:70,materials:[G("stud_2x4x8",.8),G("plate_2x4x12",.17),G("pt_2x4x12",.09),G("insulation_r15",.135),G("drywall_sheet",.275),G("drywall_screws",.015),G("joint_compound",.035),G("paper_tape",.035)]},{id:"frame_opening",name:"Frame door opening with header",vi:"Khung lỗ cửa và lanh tô",trade:"framing",unit:"EA",labor:75,materials:[G("header_2x6x8",1),G("stud_2x4x8",2)]},{id:"drywall_hang",name:"Hang drywall, new wall (both sides)",vi:"Lắp thạch cao tường mới (hai mặt)",trade:"drywall",unit:"LF",labor:27.5,materials:[G("drywall_sheet",.55),G("drywall_screws",.025)]},{id:"drywall_finish",name:"Tape, mud and texture, new wall",vi:"Băng keo, trét và tạo vân tường mới",trade:"drywall",unit:"LF",labor:46,materials:[G("joint_compound",.065),G("paper_tape",.065),G("corner_bead",.18)]},{id:"drywall_wet_room",name:"Moisture-resistant drywall, bathroom",vi:"Thạch cao chống ẩm phòng tắm",trade:"drywall",unit:"EA",labor:450,materials:[G("drywall_mr_sheet",8),G("drywall_screws",.3),G("joint_compound",.5),G("paper_tape",.5)]},{id:"drywall_patch",name:"Drywall patch and repair",vi:"Vá sửa thạch cao",trade:"drywall",unit:"EA",labor:150,materials:[G("drywall_sheet",.5),G("joint_compound",.25),G("paper_tape",.2)]},{id:"plumb_shower",name:"Shower drain, valve and supply",vi:"Ống thoát, van và cấp nước vòi sen",trade:"plumbing",unit:"EA",labor:1460,materials:[G("abs_2",1),G("abs_fittings",1),G("pex_fittings",1),G("pex_half",.2),G("shower_valve",1),G("ptrap_2",1),G("abs_cement",.25)]},{id:"plumb_tub",name:"Tub drain, valve and supply",vi:"Ống thoát, van và cấp nước bồn tắm",trade:"plumbing",unit:"EA",labor:1100,materials:[G("abs_15",1),G("abs_fittings",1),G("pex_fittings",1),G("pex_half",.2),G("shower_valve",1),G("abs_cement",.25)]},{id:"plumb_toilet",name:"Toilet drain and supply (new location)",vi:"Ống thoát và cấp nước bồn cầu (vị trí mới)",trade:"plumbing",unit:"EA",labor:915,materials:[G("abs_3",1),G("abs_fittings",1),G("pex_fittings",.5),G("pex_half",.1),G("closet_flange",1),G("abs_cement",.25)]},{id:"plumb_vanity",name:"Vanity drain and supply (new location)",vi:"Ống thoát và cấp nước lavabo (vị trí mới)",trade:"plumbing",unit:"EA",labor:790,materials:[G("abs_15",.5),G("abs_fittings",1),G("pex_fittings",1),G("pex_half",.1),G("abs_cement",.25)]},{id:"plumb_kitchen_sink",name:"Kitchen sink drain and supply",vi:"Ống thoát và cấp nước bồn rửa bếp",trade:"plumbing",unit:"EA",labor:915,materials:[G("abs_15",1),G("abs_fittings",1),G("pex_fittings",1),G("pex_half",.2),G("aav",1),G("abs_cement",.25)]},{id:"plumb_dishwasher",name:"Dishwasher hookup",vi:"Đấu nối máy rửa chén",trade:"plumbing",unit:"EA",labor:250,materials:[G("angle_stop",1)]},{id:"plumb_washer",name:"Washer box, drain and supply",vi:"Hộp máy giặt, ống thoát và cấp nước",trade:"plumbing",unit:"EA",labor:790,materials:[G("washer_box",1),G("abs_2",1),G("abs_fittings",1),G("pex_fittings",1),G("pex_half",.1),G("ptrap_2",1)]},{id:"plumb_icemaker",name:"Ice maker line for fridge",vi:"Đường nước tủ lạnh làm đá",trade:"plumbing",unit:"EA",labor:335,materials:[G("icemaker_box",1),G("pex_fittings",.5)]},{id:"plumb_supply_run",name:"Water supply run from source",vi:"Đường cấp nước chính",trade:"plumbing",unit:"LF",labor:12,materials:[G("pex_34",.02),G("pex_half",.02)]},{id:"slab_trench",name:"Cut slab, trench and patch for drains",vi:"Cắt sàn bê tông, đào rãnh và vá lại",trade:"plumbing",unit:"LF",labor:60,materials:[G("concrete_80",.6),G("gravel_50",.3),G("abs_3",.1)]},{id:"install_toilet",name:"Set toilet",vi:"Lắp bồn cầu",trade:"fixtures",unit:"EA",labor:200,materials:[G("wax_ring",1),G("angle_stop",1)]},{id:"install_vanity",name:"Install vanity and faucet",vi:"Lắp lavabo và vòi",trade:"fixtures",unit:"EA",labor:350,materials:[G("trap_15",1),G("angle_stop",2)]},{id:"install_shower_stall",name:"Install shower stall",vi:"Lắp buồng tắm đứng",trade:"fixtures",unit:"EA",labor:415,materials:[]},{id:"install_sink",name:"Install kitchen sink and faucet",vi:"Lắp bồn rửa và vòi bếp",trade:"fixtures",unit:"EA",labor:300,materials:[G("trap_15",1),G("angle_stop",2)]},{id:"supply_toilet",name:"Toilet (supplied)",vi:"Bồn cầu (cung cấp)",trade:"fixtures",unit:"EA",labor:0,materials:[G("toilet",1)]},{id:"supply_vanity",name:"Vanity and faucet (supplied)",vi:"Lavabo và vòi (cung cấp)",trade:"fixtures",unit:"EA",labor:0,materials:[G("vanity",1),G("faucet",1)]},{id:"supply_shower_stall",name:"Shower stall (supplied)",vi:"Buồng tắm đứng (cung cấp)",trade:"fixtures",unit:"EA",labor:0,materials:[G("shower_stall",1),G("shower_trim",1)]},{id:"supply_shower_trim",name:"Shower trim kit (supplied)",vi:"Bộ vòi sen (cung cấp)",trade:"fixtures",unit:"EA",labor:0,materials:[G("shower_trim",1)]},{id:"supply_tub",name:"Bathtub (supplied)",vi:"Bồn tắm (cung cấp)",trade:"fixtures",unit:"EA",labor:0,materials:[G("tub",1)]},{id:"supply_kitchen_sink",name:"Kitchen sink and faucet (supplied)",vi:"Bồn rửa và vòi bếp (cung cấp)",trade:"fixtures",unit:"EA",labor:0,materials:[G("kitchen_sink",1),G("faucet",1)]},{id:"elec_range_50a",name:"50A range circuit",vi:"Mạch điện bếp 50A",trade:"electrical",unit:"EA",labor:650,materials:[G("breaker_50",1),G("recept_1450",1)]},{id:"elec_run_63",name:"6/3 wire run for range",vi:"Dây 6/3 cho bếp",trade:"electrical",unit:"LF",labor:2,materials:[G("wire_63",1)]},{id:"elec_dryer_30a",name:"30A dryer circuit",vi:"Mạch điện máy sấy 30A",trade:"electrical",unit:"EA",labor:450,materials:[G("breaker_30",1),G("recept_1430",1)]},{id:"elec_run_103",name:"10/3 wire run for dryer",vi:"Dây 10/3 cho máy sấy",trade:"electrical",unit:"LF",labor:1.5,materials:[G("wire_103",1)]},{id:"elec_light",name:"Add light (recessed LED)",vi:"Thêm đèn (LED âm trần)",trade:"electrical",unit:"EA",labor:100,materials:[G("wafer_light",1),G("wire_142",.1)]},{id:"elec_switch",name:"Add or move switch",vi:"Thêm hoặc dời công tắc",trade:"electrical",unit:"EA",labor:90,materials:[G("box_1g",1),G("switch_sp",1),G("cover_plate",1),G("wire_142",.04)]},{id:"elec_outlet",name:"Add outlet",vi:"Thêm ổ cắm",trade:"electrical",unit:"EA",labor:85,materials:[G("box_1g",1),G("duplex",1),G("cover_plate",1),G("wire_122",.1)]},{id:"elec_gfci",name:"Add GFCI outlet",vi:"Thêm ổ cắm GFCI",trade:"electrical",unit:"EA",labor:110,materials:[G("box_1g",1),G("gfci",1),G("cover_plate",1),G("wire_122",.1)]},{id:"elec_20a_circuit",name:"New 20A circuit (kitchen, bath or appliance)",vi:"Mạch điện 20A mới (bếp, phòng tắm hoặc thiết bị)",trade:"electrical",unit:"EA",labor:250,materials:[G("breaker_20",1),G("wire_122",.2)]},{id:"elec_bedroom_circuit",name:"New AFCI bedroom circuit",vi:"Mạch AFCI phòng ngủ mới",trade:"electrical",unit:"EA",labor:200,materials:[G("afci_breaker",1),G("wire_122",.4)]},{id:"elec_smoke",name:"Smoke/CO detector, hardwired",vi:"Báo khói/CO nối điện",trade:"electrical",unit:"EA",labor:75,materials:[G("smoke_co",1),G("box_1g",1),G("wire_142",.08)]},{id:"elec_misc",name:"Electrical misc. and modifications",vi:"Điện linh tinh và điều chỉnh",trade:"electrical",unit:"EA",labor:300,materials:[G("elec_misc",1)]},{id:"vent_bath_fan",name:"Bath exhaust fan, vented outside",vi:"Quạt hút phòng tắm, thoát ra ngoài",trade:"ventilation",unit:"EA",labor:250,materials:[G("bath_fan",1),G("fan_duct_kit",1),G("switch_sp",1),G("box_1g",1),G("cover_plate",1),G("wire_142",.1)]},{id:"vent_range_hood",name:"Range hood vent to exterior",vi:"Ống thoát máy hút mùi ra ngoài",trade:"ventilation",unit:"EA",labor:415,materials:[G("hood_duct_kit",1)]},{id:"vent_dryer",name:"Dryer vent to exterior",vi:"Ống thoát máy sấy ra ngoài",trade:"ventilation",unit:"EA",labor:200,materials:[G("dryer_vent_kit",1)]},{id:"tile_floor",name:"Tile floor",vi:"Lát gạch sàn",trade:"tile",unit:"SF",labor:14,materials:[G("tile",1.1),G("thinset",.03),G("grout",.02),G("leveler",.02),G("tile_spacers",.01)]},{id:"tile_shower_wall",name:"Tile shower walls, waterproofed",vi:"Ốp gạch tường tắm, chống thấm",trade:"tile",unit:"SF",labor:20,materials:[G("tile",1.1),G("thinset",.035),G("grout",.02),G("cement_board",.07),G("membrane",1)]},{id:"shower_pan",name:"Shower pan, curb and drain, waterproofed",vi:"Đế sàn tắm, gờ chắn và ống thoát, chống thấm",trade:"tile",unit:"EA",labor:650,materials:[G("shower_pan_kit",1),G("thinset",.3)]},{id:"tile_underlayment",name:"Uncoupling membrane under tile (wood subfloor)",vi:"Màng lót dưới gạch (sàn gỗ)",trade:"tile",unit:"SF",labor:2,materials:[G("uncoupling",1.05),G("thinset",.02)]},{id:"tile_backsplash",name:"Tile backsplash",vi:"Ốp gạch tường bếp",trade:"tile",unit:"SF",labor:50,materials:[G("tile",1.1),G("thinset",.02),G("grout",.015)]},{id:"lvp_floor",name:"LVP floor",vi:"Sàn vinyl LVP",trade:"tile",unit:"SF",labor:3.15,materials:[G("lvp",1.08)]},{id:"lvp_underlayment",name:"Underlayment / vapor barrier under LVP",vi:"Lớp lót / màng chống ẩm dưới sàn LVP",trade:"tile",unit:"SF",labor:.5,materials:[G("lvp_underlay",1.05)]},{id:"floor_transition",name:"Floor transition strip",vi:"Nẹp chuyển sàn",trade:"tile",unit:"EA",labor:25,materials:[G("transition",1)]},{id:"cabinet_install",name:"Install cabinets",vi:"Lắp tủ",trade:"cabinets",unit:"LF",labor:125,materials:[]},{id:"cabinet_supply",name:"Cabinets (supplied)",vi:"Tủ bếp (cung cấp)",trade:"cabinets",unit:"LF",labor:0,materials:[G("cabinet_lf",1)]},{id:"countertop",name:"Countertops, fabricated and installed",vi:"Mặt bàn, gia công và lắp đặt",trade:"cabinets",unit:"SF",labor:0,materials:[G("countertop_sf",1)]},{id:"door_interior",name:'Install 30" prehung door with trim',vi:'Lắp cửa 30" kèm khung và nẹp',trade:"carpentry",unit:"EA",labor:167,materials:[G("door_30",1),G("knob",1),G("casing",34),G("shims",.3),G("finish_nails",.1)]},{id:"door_bifold",name:"Install bifold door with trim",vi:"Lắp cửa xếp kèm nẹp",trade:"carpentry",unit:"EA",labor:180,materials:[G("bifold",1),G("casing",17),G("finish_nails",.05)]},{id:"baseboard",name:"Baseboard",vi:"Len chân tường",trade:"carpentry",unit:"LF",labor:3.85,materials:[G("baseboard",1.05),G("caulk",.02),G("finish_nails",.005)]},{id:"paint_new_wall",name:"Prime and paint new wall (both sides)",vi:"Sơn lót và sơn tường mới (hai mặt)",trade:"painting",unit:"LF",labor:27.5,materials:[G("primer",.07),G("paint_5gal",.022),G("caulk",.1)]},{id:"paint_wall_one_side",name:"Prime and paint new wall (one side)",vi:"Sơn lót và sơn tường mới (một mặt)",trade:"painting",unit:"LF",labor:13.75,materials:[G("primer",.035),G("paint_5gal",.011),G("caulk",.05)]},{id:"paint_room",name:"Paint walls (per SF of floor area)",vi:"Sơn tường (theo SF diện tích sàn)",trade:"painting",unit:"SF",labor:2,materials:[G("primer",.006),G("paint_5gal",.0027),G("caulk",.01)]},{id:"paint_small_room",name:"Prime and paint small room (walls, ceiling, trim)",vi:"Sơn lót và sơn phòng nhỏ (tường, trần, nẹp)",trade:"painting",unit:"EA",labor:300,materials:[G("primer",.9),G("paint_5gal",.4),G("caulk",1.5)]},{id:"paint_door",name:"Paint door and casing, both sides",vi:"Sơn cửa và nẹp cửa, hai mặt",trade:"painting",unit:"EA",labor:75,materials:[G("paint_5gal",1/50)]},{id:"paint_ceiling",name:"Paint ceilings",vi:"Sơn trần",trade:"painting",unit:"SF",labor:1,materials:[G("paint_5gal",.0011)]},{id:"site_protection",name:"Floor and wall protection, dust control",vi:"Bảo vệ sàn, tường và chống bụi",trade:"general",unit:"EA",labor:400,materials:[G("floor_protection",2),G("plastic_sheeting",1),G("painters_tape",4)]},{id:"roof_protection",name:"Protect landscaping, siding and driveway",vi:"Bảo vệ cây cảnh, tường ngoài và lối xe",trade:"general",unit:"EA",labor:400,materials:[G("tarp_heavy",4)]},{id:"cleanup_final",name:"Final cleanup",vi:"Dọn dẹp hoàn công",trade:"general",unit:"EA",labor:450,materials:[]},{id:"roof_tearoff",name:"Tear off existing roofing, per layer",vi:"Gỡ mái cũ, mỗi lớp",trade:"roofing",unit:"SQ",labor:44,materials:[]},{id:"roof_dumpster",name:"Dumpster and haul-away",vi:"Thùng rác và chở đi",trade:"roofing",unit:"EA",labor:0,materials:[G("dumpster_30",1)]},{id:"roof_dumpster_10",name:"Dumpster and haul-away, 10-yard",vi:"Thùng rác 10 yard và chở đi",trade:"roofing",unit:"EA",labor:0,materials:[G("dumpster_10",1)]},{id:"roof_sheathing",name:"Replace damaged roof sheathing",vi:"Thay ván mái bị hư",trade:"roofing",unit:"sheet",labor:34,materials:[G("osb_716",1)]},{id:"roof_shingles",name:"Architectural shingles over synthetic underlayment",vi:"Ngói asphalt kiến trúc trên lớp lót tổng hợp",trade:"roofing",unit:"SQ",labor:78,materials:[G("shingle_bundle",3),G("synthetic_underlay",.1),G("roof_nails",.06)]},{id:"roof_metal",name:"Standing seam metal roof over high-temp underlayment",vi:"Mái kim loại standing seam trên lớp lót chịu nhiệt",trade:"roofing",unit:"SQ",labor:380,materials:[G("metal_panels_sq",1),G("hightemp_underlay",.5)]},{id:"roof_ice_water",name:"Ice & water shield at eaves and valleys",vi:"Màng chống thấm ở mép mái và khe mái",trade:"roofing",unit:"LF",labor:.6,materials:[G("ice_water",1/60)]},{id:"roof_starter",name:"Starter course at eaves and rakes",vi:"Hàng ngói khởi đầu ở mép mái",trade:"roofing",unit:"LF",labor:.3,materials:[G("starter_strip",1/100)]},{id:"roof_drip_edge",name:"Drip edge at eaves and rakes",vi:"Viền nhỏ giọt ở mép mái",trade:"roofing",unit:"LF",labor:.5,materials:[G("drip_edge",.11)]},{id:"roof_ridge_cap",name:"Hip and ridge cap",vi:"Ngói úp nóc và sống mái",trade:"roofing",unit:"LF",labor:1.3,materials:[G("ridge_cap",1/30)]},{id:"roof_ridge_vent",name:"Ridge vent",vi:"Thông gió nóc mái",trade:"roofing",unit:"LF",labor:2.1,materials:[G("ridge_vent",.26)]},{id:"roof_box_vent",name:"Roof box vent",vi:"Lỗ thông gió mái",trade:"roofing",unit:"EA",labor:31,materials:[G("box_vent",1),G("roof_sealant",.5)]},{id:"roof_pipe_boot",name:"Pipe boot flashing",vi:"Gioăng ống xuyên mái",trade:"roofing",unit:"EA",labor:23,materials:[G("pipe_boot",1),G("roof_sealant",.3)]},{id:"roof_wall_flashing",name:"Step flashing at walls",vi:"Tôn chống thấm chân tường",trade:"roofing",unit:"LF",labor:2.1,materials:[G("step_flashing",.012)]},{id:"roof_chimney",name:"Chimney flashing",vi:"Chống thấm quanh ống khói",trade:"roofing",unit:"EA",labor:200,materials:[G("chimney_flash_kit",1),G("roof_sealant",1)]},{id:"roof_skylight",name:"Skylight re-flash",vi:"Chống thấm lại giếng trời",trade:"roofing",unit:"EA",labor:165,materials:[G("skylight_flash_kit",1)]},{id:"roof_steep",name:"Steep roof charge (8/12 and up)",vi:"Phụ phí mái dốc (từ 8/12)",trade:"roofing",unit:"SQ",labor:18,materials:[]},{id:"roof_very_steep",name:"Very steep roof charge (10/12 and up)",vi:"Phụ phí mái rất dốc (từ 10/12)",trade:"roofing",unit:"SQ",labor:16,materials:[]},{id:"roof_high",name:"Two-story or higher access",vi:"Phụ phí nhà từ hai tầng",trade:"roofing",unit:"SQ",labor:9,materials:[]}],jp=Object.fromEntries(Jp.map(n=>[n.id,n])),$c=Object.fromEntries(nd.map(n=>[n.id,n]));var id=[{key:"d-general",en:"General conditions",vi:"Chi phí chung",amount:14500,items:["Project management, permit coordination and inspections","Temporary toilet and power, dumpsters, insurance","Daily and final cleanup"],itemsVi:["Quản lý dự án, lo giấy phép và các lần kiểm tra","Nhà vệ sinh và điện tạm, thùng rác, bảo hiểm","Dọn dẹp hằng ngày và lần cuối"]},{key:"d-site",en:"Site work",vi:"San lấp mặt bằng",amount:9500,items:["Erosion control and layout","Excavation, grading and backfill","Haul-off of spoils"],itemsVi:["Chống xói mòn và định vị","Đào, san nền và lấp đất","Chở đất thải đi"]},{key:"d-utilities",en:"Utilities & side sewer",vi:"Tiện ích và cống thoát",amount:18500,items:["Side sewer to the city connection, cleanouts per code","Water and power trenching and connections"],itemsVi:["Đường cống ra điểm nối của thành phố, lỗ thông theo quy định","Đào rãnh và đấu nối nước, điện"]},{key:"d-foundation",en:"Foundation",vi:"Móng",amount:24e3,items:["Footings and stem walls per structural plans, hold-downs and anchors","Slab on grade over insulation and vapor barrier","Footing drain and waterproofing"],itemsVi:["Móng và tường móng theo bản vẽ kết cấu, bu lông neo","Sàn bê tông trên lớp cách nhiệt và chống ẩm","Ống thoát nước chân móng và chống thấm"]},{key:"d-framing",en:"Framing",vi:"Dựng khung",amount:38e3,items:["2x6 exterior and 2x4 interior walls, shear walls and hardware","Beams, floor and roof framing, sheathing","Stair framing"],itemsVi:["Tường ngoài 2x6, tường trong 2x4, tường chịu cắt và phụ kiện","Dầm, khung sàn và mái, ván ốp","Khung cầu thang"]},{key:"d-roofing",en:"Roofing",vi:"Mái",amount:17500,items:["Roofing per plans with underlayment and flashing","Gutters and downspouts"],itemsVi:["Lợp mái theo bản vẽ, lớp lót và tôn chắn nước","Máng xối và ống xả"]},{key:"d-openings",en:"Windows & exterior doors",vi:"Cửa sổ và cửa ngoài",amount:18e3,items:["All windows per the window schedule","Entry and exterior doors, installed and flashed"],itemsVi:["Toàn bộ cửa sổ theo bảng cửa","Cửa chính và cửa ngoài, lắp đặt và chắn nước"]},{key:"d-envelope",en:"Exterior envelope",vi:"Vỏ ngoài",amount:22500,items:["Weather-resistive barrier and rainscreen","Siding, trim and soffits","Exterior paint"],itemsVi:["Lớp chống thời tiết và khe thoát nước","Siding, nẹp và trần hiên","Sơn ngoài"]},{key:"d-insulation",en:"Insulation",vi:"Cách nhiệt",amount:7500,items:["Wall and roof insulation to energy code","Air sealing"],itemsVi:["Cách nhiệt tường và mái theo quy chuẩn năng lượng","Bịt kín khe hở"]},{key:"d-plumbing",en:"Plumbing",vi:"Ống nước",amount:19500,items:["Rough-in and finish plumbing","Water heater","Fixtures: shower, toilet, sinks and faucets, hose bibs"],itemsVi:["Đi ống thô và hoàn thiện","Bình nước nóng","Thiết bị: buồng tắm, bồn cầu, bồn rửa và vòi, vòi ngoài trời"]},{key:"d-mechanical",en:"Mechanical",vi:"Sưởi và thông gió",amount:15500,items:["Heat pump heating and cooling","Ventilation and exhaust fans"],itemsVi:["Hệ thống sưởi và làm mát heat pump","Thông gió và quạt hút"]},{key:"d-electrical",en:"Electrical",vi:"Điện",amount:17500,items:["Service or subpanel, rough and finish wiring","Light fixtures per plan, smoke and CO detectors","Exterior lighting"],itemsVi:["Nguồn điện hoặc panel phụ, đi dây thô và hoàn thiện","Đèn theo bản vẽ, báo khói và CO","Đèn ngoài trời"]},{key:"d-drywall",en:"Drywall & interior paint",vi:"Drywall và sơn trong",amount:13500,items:["Hang, tape and finish drywall","Prime and paint walls and ceilings"],itemsVi:["Đóng, dán băng và trét drywall","Sơn lót và sơn tường, trần"]},{key:"d-cabinets",en:"Cabinets & countertops",vi:"Tủ và mặt bàn",amount:16e3,items:["Kitchen cabinets and countertops","Bathroom vanity"],itemsVi:["Tủ bếp và mặt bàn","Tủ vanity phòng tắm"]},{key:"d-flooring",en:"Flooring & tile",vi:"Sàn và gạch",amount:9e3,items:["Finish flooring throughout","Bathroom tile"],itemsVi:["Sàn hoàn thiện toàn bộ","Gạch phòng tắm"]},{key:"d-finish",en:"Interior finish carpentry",vi:"Mộc hoàn thiện trong nhà",amount:8750,items:["Interior and closet doors, trim","Stair treads, guardrail and handrail"],itemsVi:["Cửa trong nhà và cửa tủ âm tường, nẹp chỉ","Bậc cầu thang, lan can và tay vịn"]}],Kp=id.reduce((n,e)=>n+e.amount,0),tS=id.map(({amount:n,...e})=>({...e,share:n/Kp}));var De=(n,e)=>{let t=n[e],i=typeof t=="number"?t:typeof t=="string"?parseFloat(t):t?1:0;return Number.isFinite(i)&&i>0?i:0},It=(n,e)=>n[e]===!0||n[e]==="yes",jt=(n,e)=>n[e]==null?"":String(n[e]),da=n=>!["slab","basement"].includes(jt(n,"foundation")),sd=n=>!da(n),ee=(n,e,t)=>{t>0&&n.push({assemblyId:e,qty:t})},Si={id:"yearBuilt",label:"Year the home was built",kind:"number",default:1990,group:"Property",help:"Homes built before 1978 need lead-safe work practices."},fa={id:"foundation",label:"What's under the floor?",kind:"choice",default:"crawl",group:"Property",options:[{value:"slab",label:"Slab"},{value:"crawl",label:"Crawlspace"},{value:"basement",label:"Basement slab"}]},Rr=(n,e)=>({id:n,label:e,kind:"choice",default:"contractor",group:"Materials",options:[{value:"contractor",label:"I supply"},{value:"owner",label:"Owner supplies"}]}),Vi=(n,e="Project size")=>({id:"sizeSf",label:e,kind:"number",unit:"SF",default:n,group:"Size"}),ti=["Permit fees and plan review (billed at cost if we pull the permit)","Repair of hidden damage found after walls or floors are opened (rot, mold, code deficiencies)","Hazardous material testing or removal"],ni=["Phí giấy phép và thẩm định (tính theo chi phí thực nếu chúng tôi xin giấy phép)","Sửa chữa hư hỏng ẩn phát hiện khi mở tường hoặc sàn (mục, nấm mốc, lỗi theo quy chuẩn)","Kiểm tra hoặc xử lý vật liệu nguy hại"],Qp=150,em={id:"bathroom",name:"Bathroom remodel",vi:"Sửa phòng tắm",detailed:!0,unit:"SF",category:"Remodel",defaultPreset:{basic:280,mid:300,high:380},questions:[Vi(45,"Bathroom floor area"),{id:"showerType",label:"Shower / tub",kind:"choice",default:"tile",group:"Scope",options:[{value:"tile",label:"Tiled shower"},{value:"stall",label:"Shower stall"},{value:"tub",label:"Tub + tile"},{value:"none",label:"None"}]},{id:"showerWallSf",label:"Shower wall tile area",kind:"number",unit:"SF",default:90,group:"Scope"},{id:"floorTileSf",label:"Floor tile area",kind:"number",unit:"SF",default:45,group:"Scope"},{id:"toilets",label:"Toilets",kind:"number",default:1,group:"Scope"},{id:"vanities",label:"Vanities",kind:"number",default:1,group:"Scope"},{id:"relocate",label:"Moving any drains or fixtures?",kind:"yesno",default:!1,group:"Plumbing",help:"Moving drains adds rough plumbing, and on a slab, saw-cutting and trenching."},fa,{id:"bathFan",label:"New exhaust fan vented outside?",kind:"yesno",default:!0,group:"Electrical",help:"Required for bathrooms with a shower or tub."},{id:"lights",label:"New lights",kind:"number",default:2,group:"Electrical"},{id:"gfci",label:"GFCI outlets",kind:"number",default:1,group:"Electrical"},{id:"baseboardLf",label:"New baseboard",kind:"number",unit:"LF",default:16,group:"Finish"},{id:"door",label:"Replace door",kind:"yesno",default:!1,group:"Finish"},Rr("fixturesBy","Fixtures (toilet, vanity, shower)"),Si],scope:n=>{let e=[],t=jt(n,"fixturesBy")!=="owner",i=It(n,"relocate"),s=jt(n,"showerType");ee(e,"site_protection",1),ee(e,"demo_bath",1),ee(e,"drywall_wet_room",1),s==="tile"?(ee(e,"plumb_shower",1),ee(e,"shower_pan",1),ee(e,"tile_shower_wall",De(n,"showerWallSf")),t&&ee(e,"supply_shower_trim",1)):s==="stall"?(ee(e,"plumb_shower",1),ee(e,"install_shower_stall",1),t&&ee(e,"supply_shower_stall",1)):s==="tub"&&(ee(e,"plumb_tub",1),ee(e,"tile_shower_wall",De(n,"showerWallSf")),t&&(ee(e,"supply_tub",1),ee(e,"supply_shower_trim",1))),ee(e,"tile_floor",De(n,"floorTileSf")),da(n)&&ee(e,"tile_underlayment",De(n,"floorTileSf"));let r=De(n,"toilets"),o=De(n,"vanities");if(i){ee(e,"plumb_toilet",r),ee(e,"plumb_vanity",o);let a=jt(n,"foundation");(a==="slab"||a==="basement")&&ee(e,"slab_trench",10)}return ee(e,"install_toilet",r),ee(e,"install_vanity",o),t&&(ee(e,"supply_toilet",r),ee(e,"supply_vanity",o)),It(n,"bathFan")&&ee(e,"vent_bath_fan",1),ee(e,"elec_light",De(n,"lights")),ee(e,"elec_gfci",De(n,"gfci")),ee(e,"elec_20a_circuit",De(n,"gfci")>0?1:0),ee(e,"elec_switch",De(n,"lights")>0?1:0),ee(e,"baseboard",De(n,"baseboardLf")),De(n,"sizeSf")<Qp?ee(e,"paint_small_room",1):ee(e,"paint_room",De(n,"sizeSf")),It(n,"door")&&ee(e,"door_interior",1),ee(e,"cleanup_final",1),e},exclusions:[...ti,"Mirrors, accessories and glass shower doors unless listed"],exclusionsVi:[...ni,"Gương, phụ kiện và cửa kính phòng tắm trừ khi có ghi"]},tm={id:"kitchen",name:"Kitchen remodel",vi:"Sửa bếp",detailed:!0,unit:"SF",category:"Remodel",defaultPreset:{basic:175,mid:200,high:310},questions:[Vi(150,"Kitchen floor area"),{id:"cabinetLf",label:"Cabinet run (upper + lower)",kind:"number",unit:"LF",default:24,group:"Scope"},Rr("cabinetsBy","Cabinets"),{id:"countertopSf",label:"Countertop area",kind:"number",unit:"SF",default:45,group:"Scope"},{id:"backsplashSf",label:"Backsplash tile area",kind:"number",unit:"SF",default:30,group:"Scope"},{id:"floorType",label:"New flooring",kind:"choice",default:"lvp",group:"Scope",options:[{value:"tile",label:"Tile"},{value:"lvp",label:"LVP"},{value:"none",label:"Keep existing"}]},{id:"removeExisting",label:"Remove existing flooring",kind:"yesno",default:!0,group:"Scope"},{id:"baseboardLf",label:"New baseboard",kind:"number",unit:"LF",default:20,group:"Scope"},{id:"ceilings",label:"Paint ceilings too",kind:"yesno",default:!0,group:"Scope"},fa,{id:"dishwasher",label:"Dishwasher",kind:"yesno",default:!0,group:"Plumbing"},{id:"iceMaker",label:"Ice maker line",kind:"yesno",default:!0,group:"Plumbing"},{id:"range",label:"Range",kind:"choice",default:"electric",group:"Electrical",options:[{value:"electric",label:"Electric (new 50A)"},{value:"existing",label:"Existing hookup"},{value:"gas",label:"Gas (by others)"}]},{id:"panelDistanceFt",label:"Panel to range",kind:"number",unit:"ft",default:40,group:"Electrical"},{id:"rangeVent",label:"Range hood vented outside",kind:"yesno",default:!0,group:"Electrical"},{id:"lights",label:"New lights",kind:"number",default:6,group:"Electrical"},{id:"gfci",label:"Counter GFCI outlets",kind:"number",default:5,group:"Electrical"},Rr("fixturesBy","Sink and faucet"),Si],scope:n=>{let e=[];ee(e,"site_protection",1),ee(e,"demo_kitchen",1);let t=De(n,"cabinetLf");ee(e,"cabinet_install",t),jt(n,"cabinetsBy")!=="owner"&&ee(e,"cabinet_supply",t),ee(e,"countertop",De(n,"countertopSf")),ee(e,"tile_backsplash",De(n,"backsplashSf"));let i=jt(n,"floorType"),s=i==="tile"||i==="lvp";return s&&It(n,"removeExisting")&&ee(e,"demo_floor",De(n,"sizeSf")),i==="tile"&&(ee(e,"tile_floor",De(n,"sizeSf")),da(n)&&ee(e,"tile_underlayment",De(n,"sizeSf"))),i==="lvp"&&(ee(e,"lvp_floor",De(n,"sizeSf")),sd(n)&&ee(e,"lvp_underlayment",De(n,"sizeSf"))),i!=="none"&&ee(e,"floor_transition",2),s&&ee(e,"baseboard",De(n,"baseboardLf")),ee(e,"plumb_kitchen_sink",1),ee(e,"install_sink",1),jt(n,"fixturesBy")!=="owner"&&ee(e,"supply_kitchen_sink",1),It(n,"dishwasher")&&ee(e,"plumb_dishwasher",1),It(n,"iceMaker")&&ee(e,"plumb_icemaker",1),jt(n,"range")==="electric"&&(ee(e,"elec_range_50a",1),ee(e,"elec_run_63",De(n,"panelDistanceFt"))),It(n,"rangeVent")&&ee(e,"vent_range_hood",1),ee(e,"elec_light",De(n,"lights")),ee(e,"elec_gfci",De(n,"gfci")),ee(e,"elec_20a_circuit",2+(It(n,"dishwasher")?1:0)),ee(e,"elec_switch",2),ee(e,"drywall_patch",2),ee(e,"paint_room",De(n,"sizeSf")),It(n,"ceilings")&&ee(e,"paint_ceiling",De(n,"sizeSf")),ee(e,"cleanup_final",1),e},exclusions:[...ti,"Appliances (owner-supplied; we install hookups listed)","Gas line work"],exclusionsVi:[...ni,"Thiết bị gia dụng (chủ nhà cung cấp; chúng tôi đấu nối như đã liệt kê)","Đường ống gas"]},nm={id:"basement",name:"Basement / ADU conversion",vi:"Cải tạo tầng hầm / ADU",detailed:!0,unit:"SF",category:"Remodel",defaultPreset:{basic:78,mid:85,high:105},questions:[Vi(600,"Area being converted"),{id:"newWallLf",label:"New wall length",kind:"number",unit:"LF",default:45,group:"Walls"},{id:"demoWallLf",label:"Walls to remove",kind:"number",unit:"LF",default:10,group:"Walls"},{id:"perimeterWallLf",label:"Unfinished exterior walls to finish",kind:"number",unit:"LF",default:0,group:"Walls",help:"Concrete or bare walls that need framing, insulation and drywall. 0 if already finished."},{id:"perimeterFinish",label:"Paint and baseboard on those walls",kind:"yesno",default:!0,group:"Walls"},{id:"doors",label:'New doors (30")',kind:"number",default:5,group:"Walls"},{id:"bifolds",label:"Bifold doors",kind:"number",default:1,group:"Walls"},{id:"bedrooms",label:"Bedrooms when done",kind:"number",default:4,group:"Rooms"},{id:"newBedrooms",label:"New bedrooms being created",kind:"number",default:1,group:"Rooms"},{id:"egress",label:"Do all bedrooms have an egress window?",kind:"choice",default:"unsure",group:"Rooms",help:"Every basement bedroom needs an emergency escape opening.",options:[{value:"yes",label:"Yes"},{value:"no",label:"No"},{value:"unsure",label:"Not sure"}]},{...fa,default:"basement"},{id:"showers",label:"New showers",kind:"number",default:2,group:"Plumbing"},{id:"toilets",label:"New toilets",kind:"number",default:1,group:"Plumbing"},{id:"vanities",label:"New vanities",kind:"number",default:1,group:"Plumbing"},{id:"kitchenSink",label:"Kitchen sink",kind:"yesno",default:!0,group:"Plumbing"},{id:"washer",label:"Washer hookup",kind:"yesno",default:!0,group:"Plumbing"},{id:"iceMaker",label:"Ice maker line",kind:"yesno",default:!0,group:"Plumbing"},{id:"drainDistanceFt",label:"Distance to main drain",kind:"number",unit:"ft",default:15,group:"Plumbing"},{id:"range50a",label:"New 50A range circuit",kind:"yesno",default:!0,group:"Electrical"},{id:"dryer30a",label:"New 30A dryer circuit",kind:"yesno",default:!0,group:"Electrical"},{id:"panelDistanceFt",label:"Panel to range / dryer",kind:"number",unit:"ft",default:75,group:"Electrical"},{id:"lights",label:"New lights",kind:"number",default:20,group:"Electrical"},{id:"switches",label:"New or moved switches",kind:"number",default:5,group:"Electrical"},{id:"outlets",label:"New outlets",kind:"number",default:10,group:"Electrical"},{id:"rangeVent",label:"Range hood vented outside",kind:"yesno",default:!0,group:"Electrical"},{id:"tileSf",label:"Tile floor (kitchen + baths)",kind:"number",unit:"SF",default:100,group:"Finishes"},{id:"lvpSf",label:"LVP floor (other rooms)",kind:"number",unit:"SF",default:0,group:"Finishes"},{id:"countertopSf",label:"Kitchen countertop",kind:"number",unit:"SF",default:20,group:"Finishes"},{id:"cabinetLf",label:"Kitchen cabinets to install",kind:"number",unit:"LF",default:12,group:"Finishes"},Rr("cabinetsBy","Cabinets"),Rr("fixturesBy","Showers, toilet, vanity"),Si],scope:n=>{let e=[],t=De(n,"newWallLf"),i=De(n,"perimeterWallLf"),s=It(n,"perimeterFinish")?i:0,r=De(n,"showers"),o=De(n,"toilets"),a=De(n,"vanities"),l=jt(n,"fixturesBy")!=="owner",c=Math.max(1,Math.ceil((n.sizeSf==null?600:De(n,"sizeSf"))/600));ee(e,"site_protection",c),ee(e,"demo_wall",De(n,"demoWallLf")),ee(e,"finish_exterior_wall",i),ee(e,"frame_wall",t),ee(e,"frame_opening",De(n,"doors")+De(n,"bifolds")),ee(e,"drywall_hang",t),ee(e,"drywall_finish",t),ee(e,"drywall_patch",De(n,"demoWallLf")>0?2:0),ee(e,"paint_new_wall",t),ee(e,"paint_wall_one_side",s),ee(e,"plumb_shower",r),ee(e,"install_shower_stall",r),ee(e,"plumb_toilet",o),ee(e,"install_toilet",o),ee(e,"plumb_vanity",a),ee(e,"install_vanity",a),l&&(ee(e,"supply_shower_stall",r),ee(e,"supply_toilet",o),ee(e,"supply_vanity",a)),It(n,"kitchenSink")&&(ee(e,"plumb_kitchen_sink",1),ee(e,"install_sink",1),l&&ee(e,"supply_kitchen_sink",1),ee(e,"countertop",De(n,"countertopSf")),ee(e,"elec_20a_circuit",2)),It(n,"washer")&&ee(e,"plumb_washer",1),It(n,"iceMaker")&&ee(e,"plumb_icemaker",1);let h=De(n,"drainDistanceFt"),d=jt(n,"foundation");r+o+a+(It(n,"kitchenSink")?1:0)+(It(n,"washer")?1:0)>0&&(ee(e,"plumb_supply_run",h),(d==="slab"||d==="basement")&&ee(e,"slab_trench",h));let f=De(n,"panelDistanceFt");It(n,"range50a")&&(ee(e,"elec_range_50a",1),ee(e,"elec_run_63",f)),It(n,"dryer30a")&&(ee(e,"elec_dryer_30a",1),ee(e,"elec_run_103",f),ee(e,"vent_dryer",1)),ee(e,"elec_light",De(n,"lights")),ee(e,"elec_switch",De(n,"switches")),ee(e,"elec_outlet",De(n,"outlets")),ee(e,"elec_bedroom_circuit",De(n,"newBedrooms")),ee(e,"elec_smoke",De(n,"bedrooms")>0?De(n,"bedrooms")+1:0),ee(e,"elec_misc",1),ee(e,"vent_bath_fan",r),It(n,"rangeVent")&&ee(e,"vent_range_hood",1),ee(e,"tile_floor",De(n,"tileSf")),ee(e,"lvp_floor",De(n,"lvpSf")),ee(e,"lvp_underlayment",De(n,"lvpSf"));let g=De(n,"cabinetLf");return ee(e,"cabinet_install",g),jt(n,"cabinetsBy")!=="owner"&&ee(e,"cabinet_supply",g),ee(e,"door_interior",De(n,"doors")),ee(e,"door_bifold",De(n,"bifolds")),ee(e,"baseboard",Math.round(t*2.2)+s),ee(e,"cleanup_final",c),e},exclusions:[...ti,"Finishing existing exterior walls, ceilings and insulation unless listed","Egress window cut-in unless listed","Electrical panel or service upgrade","Sewage ejector pump if drains cannot flow by gravity","Appliances"],exclusionsVi:[...ni,"Hoàn thiện tường ngoài, trần và cách nhiệt hiện có trừ khi có ghi","Cắt lắp cửa sổ thoát hiểm trừ khi có ghi","Nâng cấp tủ điện hoặc nguồn điện","Bơm nước thải nếu không thoát tự chảy được","Thiết bị gia dụng"]},im={id:"flooring",name:"Flooring",vi:"Lát sàn",detailed:!0,unit:"SF",category:"Remodel",defaultPreset:{basic:15,mid:16,high:23},questions:[Vi(500,"Floor area"),{id:"floorType",label:"New flooring",kind:"choice",default:"lvp",group:"Scope",options:[{value:"lvp",label:"LVP"},{value:"tile",label:"Tile"}]},{id:"removeExisting",label:"Remove existing flooring",kind:"yesno",default:!0,group:"Scope"},fa,{id:"baseboardLf",label:"New baseboard",kind:"number",unit:"LF",default:150,group:"Scope"},{id:"transitions",label:"Transition strips",kind:"number",default:3,group:"Scope"},Si],scope:n=>{let e=[],t=De(n,"sizeSf");ee(e,"site_protection",1),It(n,"removeExisting")&&ee(e,"demo_floor",t);let i=jt(n,"floorType")==="tile";return ee(e,i?"tile_floor":"lvp_floor",t),i&&da(n)&&ee(e,"tile_underlayment",t),!i&&sd(n)&&ee(e,"lvp_underlayment",t),ee(e,"floor_transition",De(n,"transitions")),ee(e,"baseboard",De(n,"baseboardLf")),ee(e,"cleanup_final",1),e},exclusions:[...ti,"Subfloor repair or replacement","Floor leveling beyond minor patching","Painting new baseboard (supplied primed)","Moving furniture and appliances"],exclusionsVi:[...ni,"Sửa hoặc thay sàn nền","Cân bằng sàn ngoài việc vá nhỏ","Sơn len chân tường mới (đã sơn lót sẵn)","Di chuyển đồ đạc và thiết bị"]},sm={id:"painting",name:"Interior painting",vi:"Sơn nội thất",detailed:!0,unit:"SF",category:"Remodel",defaultPreset:{basic:5.75,mid:6.35,high:8.75},questions:[Vi(1200,"Floor area to paint"),{id:"ceilings",label:"Paint ceilings too",kind:"yesno",default:!0,group:"Scope"},{id:"patches",label:"Drywall repairs",kind:"number",default:3,group:"Scope"},{id:"doors",label:"Doors to paint",kind:"number",default:0,group:"Scope"},Si],scope:n=>{let e=[],t=De(n,"sizeSf");return ee(e,"site_protection",1),ee(e,"drywall_patch",De(n,"patches")),ee(e,"paint_room",t),ee(e,"paint_door",De(n,"doors")),It(n,"ceilings")&&ee(e,"paint_ceiling",t),ee(e,"cleanup_final",1),e},exclusions:[...ti,"Exterior painting","Moving furniture","Baseboard, casings and doors unless listed"],exclusionsVi:[...ni,"Sơn ngoại thất","Di chuyển đồ đạc","Len chân tường, nẹp và cửa trừ khi có ghi"]},rm={id:"adu",name:"New ADU / DADU",vi:"Xây ADU / DADU mới",detailed:!1,unit:"SF",category:"New construction",defaultPreset:{basic:280,mid:325,high:395},questions:[Vi(800,"Finished area"),Si],scope:()=>[],exclusions:[...ti,"Architectural and engineering design","Utility connection and capacity charges","Landscaping, fencing and driveway"],exclusionsVi:[...ni,"Thiết kế kiến trúc và kết cấu","Phí đấu nối tiện ích","Cảnh quan, hàng rào và lối xe"]},om={id:"newbuild",name:"New home build",vi:"Xây nhà mới",detailed:!1,unit:"SF",category:"New construction",defaultPreset:{basic:250,mid:325,high:450},questions:[Vi(2200,"Finished area")],scope:()=>[],exclusions:[...ti,"Land, design, engineering and impact fees","Utility connection and capacity charges","Landscaping, fencing and driveway"],exclusionsVi:[...ni,"Đất, thiết kế, kỹ thuật và phí tác động","Phí đấu nối tiện ích","Cảnh quan, hàng rào và lối xe"]},am={id:"small",name:"Small job / repairs",vi:"Việc nhỏ / sửa chữa",detailed:!0,unit:"JOB",category:"Remodel",defaultPreset:{basic:0,mid:0,high:0},questions:[Si],scope:()=>[],exclusions:ti,exclusionsVi:ni},lm={SF:"SF",LF:"LF",EA:"",JOB:""};function cm(n,e,t){return n==="JOB"?[]:[{id:"sizeSf",label:e,kind:"number",unit:lm[n]||void 0,default:t,group:"Size"}]}function Tt(n,e,t,i,s,r,o,a,l={}){let c=l.exclusions??[];return{id:n,name:e,vi:t,detailed:!1,unit:s,category:i,defaultPreset:a,questions:[...cm(s,r,o),...l.house?[Si]:[]],scope:()=>[],exclusions:[...ti,...c.map(h=>h[0])],exclusionsVi:[...ni,...c.map(h=>h[1])]}}var hm={id:"roofing",name:"Roof replacement",vi:"Thay mái",detailed:!0,unit:"SF",category:"Exterior",defaultPreset:{basic:4.5,mid:6,high:8.75},questions:[{...Vi(2e3,"Roof area (along the slope)"),group:"Roof size",help:"Not the footprint. Tap “Measure from satellite” to fill this in."},{id:"pitch",label:"Main pitch",kind:"number",unit:"/12",default:6,group:"Roof size",help:"Rise in inches per 12 inches. 8/12 and up is a steep roof."},{id:"complexity",label:"Roof shape",kind:"choice",default:"average",group:"Roof size",options:[{value:"simple",label:"Simple (gable): 10% waste"},{value:"average",label:"Average (hip): 15% waste"},{value:"cut",label:"Cut-up (many valleys): 20% waste"}]},{id:"stories",label:"Height",kind:"choice",default:"1",group:"Roof size",options:[{value:"1",label:"One story"},{value:"2",label:"Two stories"},{value:"3",label:"Three or more"}]},{id:"material",label:"New roof",kind:"choice",default:"shingle",group:"Roofing",options:[{value:"shingle",label:"Architectural shingles"},{value:"metal",label:"Standing seam metal"},{value:"membrane",label:"Low slope membrane (bid separately)"}]},{id:"layers",label:"Layers to tear off",kind:"number",default:1,group:"Roofing",help:"Look at the edge of the roof. 0 if the deck is bare."},{id:"sheathing",label:"Sheathing allowance",kind:"number",unit:"sheets",default:5,group:"Roofing",help:"Damaged decking to replace; extra sheets are billed per sheet."},{id:"eavesLf",label:"Eaves (bottom edges)",kind:"number",unit:"LF",default:140,group:"Edges"},{id:"rakesLf",label:"Rakes (gable edges)",kind:"number",unit:"LF",default:80,group:"Edges"},{id:"ridgeLf",label:"Ridges and hips",kind:"number",unit:"LF",default:50,group:"Edges"},{id:"valleysLf",label:"Valleys",kind:"number",unit:"LF",default:0,group:"Edges"},{id:"wallLf",label:"Roof meets a wall",kind:"number",unit:"LF",default:0,group:"Edges",help:"Step flashing where the roof runs into a wall."},{id:"ridgeVent",label:"Ridge vent",kind:"yesno",default:!0,group:"Vents & flashing"},{id:"ventLf",label:"Ridge vent length",kind:"number",unit:"LF",default:36,group:"Vents & flashing"},{id:"boxVents",label:"Box vents",kind:"number",default:0,group:"Vents & flashing"},{id:"pipeBoots",label:"Pipes through the roof",kind:"number",default:3,group:"Vents & flashing"},{id:"chimneys",label:"Chimneys",kind:"number",default:0,group:"Vents & flashing"},{id:"skylights",label:"Skylights",kind:"number",default:0,group:"Vents & flashing"},Si],scope:n=>{let e=[],t=De(n,"sizeSf")/100,i=jt(n,"complexity")==="simple"?.1:jt(n,"complexity")==="cut"?.2:.15,s=Math.ceil(t*(1+i)*3)/3,r=Math.min(4,Math.round(De(n,"layers"))),o=jt(n,"material")||"shingle",a=De(n,"pitch"),l=De(n,"eavesLf"),c=De(n,"rakesLf");return ee(e,"roof_protection",1),r>0&&(ee(e,"roof_tearoff",t*r),t*r<=10+1e-9?ee(e,"roof_dumpster_10",1):ee(e,"roof_dumpster",Math.max(1,Math.ceil(t*r/28)))),ee(e,"roof_sheathing",De(n,"sheathing")),o==="metal"?ee(e,"roof_metal",s):o==="shingle"&&(ee(e,"roof_shingles",s),ee(e,"roof_starter",l+c),ee(e,"roof_ridge_cap",De(n,"ridgeLf"))),o!=="membrane"&&(ee(e,"roof_ice_water",l+De(n,"valleysLf")),ee(e,"roof_drip_edge",l+c),It(n,"ridgeVent")&&ee(e,"roof_ridge_vent",De(n,"ventLf")),ee(e,"roof_box_vent",De(n,"boxVents")),ee(e,"roof_pipe_boot",De(n,"pipeBoots")),ee(e,"roof_wall_flashing",De(n,"wallLf")),ee(e,"roof_chimney",De(n,"chimneys")),ee(e,"roof_skylight",De(n,"skylights")),a>=8&&ee(e,"roof_steep",s),a>=10&&ee(e,"roof_very_steep",s),Number(jt(n,"stories")||"1")>=2&&ee(e,"roof_high",s)),ee(e,"cleanup_final",1),e},exclusions:[...ti,"Sheathing beyond the allowance listed (billed per sheet)","Rotted rafters or framing","Gutters and downspouts unless listed","Satellite measurements are confirmed on site before materials are ordered"],exclusionsVi:[...ni,"Ván mái vượt số tấm đã tính (tính theo từng tấm)","Kèo hoặc khung mái bị mục","Máng xối và ống xả trừ khi có ghi","Số đo từ vệ tinh được kiểm tra tại công trình trước khi đặt vật tư"]},um=["Replacement of rotted sheathing or framing beyond what is listed","Thay ván hoặc khung bị mục ngoài phạm vi đã liệt kê"],dm=[Tt("wholehouse","Whole-house remodel","Sửa toàn bộ nhà","Remodel","SF","Area being remodeled",1500,{basic:65,mid:95,high:150},{house:!0}),Tt("garage","Garage conversion","Chuyển đổi garage","Remodel","SF","Garage area",400,{basic:150,mid:200,high:275},{house:!0}),Tt("drywall","Drywall hang & finish","Thạch cao (lắp và hoàn thiện)","Remodel","SF","Board area (walls + ceilings)",1200,{basic:1.8,mid:2.3,high:3}),Tt("doors","Interior doors & trim","Cửa trong nhà và nẹp","Remodel","EA","Number of doors",6,{basic:150,mid:200,high:340}),Tt("windows","Window replacement","Thay cửa sổ","Remodel","EA","Number of windows",8,{basic:900,mid:1300,high:2200},{house:!0}),Tt("countertops","Countertops","Mặt bàn đá","Remodel","SF","Countertop area",50,{basic:60,mid:85,high:140}),Tt("demolition","Interior demolition","Phá dỡ bên trong","Remodel","SF","Area to demo",500,{basic:3.5,mid:5,high:8},{house:!0}),Tt("insulation","Insulation","Cách nhiệt","Remodel","SF","Area to insulate",1e3,{basic:1.5,mid:2.5,high:4}),Tt("siding","Siding","Ốp tường ngoài (siding)","Exterior","SF","Wall area",1800,{basic:9,mid:12,high:18},{house:!0,exclusions:[um]}),Tt("extpaint","Exterior painting","Sơn ngoại thất","Exterior","SF","Wall area to paint",2e3,{basic:3,mid:4,high:6},{house:!0}),Tt("deck","Deck","Sàn deck","Exterior","SF","Deck area",300,{basic:45,mid:65,high:100}),Tt("fence","Fence","Hàng rào","Exterior","LF","Fence length",150,{basic:45,mid:60,high:90}),Tt("gutters","Gutters","Máng xối","Exterior","LF","Gutter length",150,{basic:12,mid:16,high:25}),Tt("concrete","Concrete flatwork","Đổ bê tông (sân, lối đi)","Exterior","SF","Concrete area",500,{basic:12,mid:16,high:24}),Tt("landscape","Landscaping / hardscape","Cảnh quan / sân vườn","Exterior","SF","Area",800,{basic:15,mid:25,high:45}),Tt("retaining","Retaining wall","Tường chắn đất","Exterior","LF","Wall length",40,{basic:150,mid:250,high:400}),Tt("panel","Electrical panel upgrade","Nâng cấp tủ điện","Systems & trades","JOB","",1,{basic:3500,mid:4500,high:6500},{house:!0}),Tt("rewire","Whole-house rewire","Đi lại toàn bộ điện","Systems & trades","SF","Home size",1800,{basic:9,mid:12,high:16},{house:!0}),Tt("repipe","Repipe (PEX)","Thay toàn bộ ống nước (PEX)","Systems & trades","SF","Home size",1800,{basic:4,mid:6,high:9},{house:!0}),Tt("waterheater","Water heater","Bình nước nóng","Systems & trades","EA","Number of water heaters",1,{basic:2200,mid:3200,high:5500}),Tt("hvac","Heat pump / HVAC system","Hệ thống sưởi/điều hòa (heat pump)","Systems & trades","EA","Number of systems",1,{basic:9e3,mid:13e3,high:2e4},{house:!0}),Tt("addition","Home addition","Xây thêm phòng","New construction","SF","Added area",400,{basic:300,mid:375,high:500},{house:!0}),Tt("commercial","Commercial tenant improvement","Cải tạo mặt bằng thương mại","New construction","SF","Space size",2e3,{basic:60,mid:90,high:150})],Yc=[em,tm,nm,im,sm,hm,...dm,rm,om,am],fS=new Map(Yc.map(n=>[n.id,n.questions])),pS=Tt("other","Other work","Công việc khác","Your own work","JOB","",1,{basic:0,mid:0,high:0});var mS=[...Yc],gS=Object.fromEntries(Yc.map(n=>[n.id,n]));function An(n,e,t){return n.eave+n.pitch/12*Math.min(...ad(n).map(i=>i(e,t)))}function ad(n){let[e,t,i,s]=n.rect,r={w:o=>o-e,e:o=>i-o,s:(o,a)=>a-t,n:(o,a)=>s-a};return n.type==="flat"?[()=>0]:n.type==="hip"?[r.w,r.e,r.s,r.n]:n.type==="shed"?[r[_m[n.high??"n"]]]:n.ridge==="x"?[r.s,r.n]:[r.w,r.e]}var _m={n:"s",s:"n",e:"w",w:"e"},Ns=(n,[e,t],i=0)=>e>=n.rect[0]-i&&e<=n.rect[2]+i&&t>=n.rect[1]-i&&t<=n.rect[3]+i;function Zc(n,e){let[t,i,s,r]=e.rect,o=c=>{let h=0;for(let d=0;d<10;d++){let u=c((d+.5)/10);n.rooms.some(f=>{let g=wt(n,f.level);return g.elevation+g.height>e.eave-.6&&zt(u,f.poly)})&&h++}return h>=5?0:e.overhang},a=c=>t+(s-t)*c,l=c=>i+(r-i)*c;return{w:o(c=>[t-.5,l(c)]),e:o(c=>[s+.5,l(c)]),s:o(c=>[a(c),i-.5]),n:o(c=>[a(c),r+.5])}}function pa(n){let e=ei(n)||1,t=[(n.b[0]-n.a[0])/e,(n.b[1]-n.a[1])/e];return{L:e,d:t,n:[-t[1],t[0]]}}function Jc(n,e){let{L:t,d:i,n:s}=pa(e),r=hs(n,e.rooms[0]),o=[e.a[0]+i[0]*t/2,e.a[1]+i[1]*t/2];return r&&zt([o[0]+s[0]*.2,o[1]+s[1]*.2],r.poly)?-1:1}var xm=(n,e)=>n.levels[n.levels.findIndex(t=>t.id===e)+1];function Cr(n,e,t){let i=xm(n,e);return i&&n.rooms.find(s=>s.level===i.id&&zt(t,s.poly))}function ma(n,e){let{L:t,d:i,n:s}=pa(e),r=wt(n,e.level),o=r.elevation+r.height,a=T=>[[0,T],[t,T]],l=e.rooms.some(T=>hs(n,T)?.vaulted);if(e.kind==="interior"&&!l)return a(o);let c=e.kind==="exterior"?[-Jc(n,e)]:[1,-1],h=(T,v)=>[e.a[0]+i[0]*T+s[0]*v*.3,e.a[1]+i[1]*T+s[1]*v*.3],d=Math.max(.1,t/2),u=c.map(T=>Cr(n,e.level,h(d,T))??Cr(n,e.level,h(t*.1,T))??Cr(n,e.level,h(t*.9,T))).find(Boolean);if(u)return a(e.kind==="exterior"?wt(n,u.level).elevation:o);let f=n.roofs.filter(T=>[.02,.25,.5,.75,.98].some(v=>c.some(w=>Ns(T,h(t*v,w),.05)))&&T.eave>r.elevation+3);if(!f.length)return a(o);let g=f.flatMap(T=>ad(T).map(v=>{let w=y=>T.eave+T.pitch/12*v(e.a[0]+i[0]*y,e.a[1]+i[1]*y);return{b:w(0),m:(w(t)-w(0))/t}})),x=[0,t],p=T=>{T>.01&&T<t-.01&&x.push(T-.002,T+.002)};g.forEach((T,v)=>g.slice(v+1).forEach(w=>{if(Math.abs(T.m-w.m)>1e-9){let y=(w.b-T.b)/(T.m-w.m);y>.01&&y<t-.01&&x.push(y)}}));for(let T of f)for(let[v,w]of[[0,0],[2,0],[1,1],[3,1]])Math.abs(i[w])>1e-6&&p((T.rect[v]-e.a[w])/i[w]);let m=T=>{let v=[e.a[0]+i[0]*T,e.a[1]+i[1]*T],w=f.filter(y=>Ns(y,v,.01)).map(y=>An(y,v[0],v[1]));return w.length?Math.max(...w):o},M=[...new Set(x)].sort((T,v)=>T-v).map(T=>[T,m(T)]);return M.filter((T,v)=>{if(!v||v===M.length-1)return!0;let w=M[v-1],y=M[v+1];return Math.abs(w[1]+(y[1]-w[1])*(T[0]-w[0])/(y[0]-w[0])-T[1])>.001})}var ld=n=>(n.u1-n.u0)*((n.t0+n.t1)/2-n.z);function Fs(n,e){let{elevation:t}=wt(n,e.level),i=ei(e);return n.openings.filter(s=>s.wall===e.id).map(s=>{let r=yi(e,s.at).u;return{u0:Math.max(0,r-s.width/2),u1:Math.min(i,r+s.width/2),z0:t+s.sill,z1:t+s.sill+s.height}})}function Us(n,e,t={}){let i=t.base??wt(n,e.level).elevation,s=t.top??ma(n,e),r=Fs(n,e);if(t.cap!==void 0){let c=t.cap,h=[];s.forEach((d,u)=>{let f=s[u-1];f&&(f[1]-c)*(d[1]-c)<0&&h.push([f[0]+(c-f[1])*(d[0]-f[0])/(d[1]-f[1]),c]),h.push([d[0],Math.min(d[1],c)])}),s=h}let o=[...s.map(c=>c[0]),...r.flatMap(c=>[c.u0,c.u1])].sort((c,h)=>c-h).filter((c,h,d)=>!h||c-d[h-1]>1e-6),a=c=>{for(let h=1;h<s.length;h++)if(c<=s[h][0]+1e-9){let[d,u]=[s[h-1],s[h]];return u[0]-d[0]<1e-9?u[1]:d[1]+(u[1]-d[1])*(c-d[0])/(u[0]-d[0])}return s[s.length-1][1]},l=[];for(let c=0;c<o.length-1;c++){let[h,d]=[o[c],o[c+1]],u=(h+d)/2,[f,g]=[a(h),a(d)],x=i;for(let p of r.filter(m=>u>m.u0&&u<m.u1).sort((m,M)=>m.z0-M.z0))p.z0-x>Hi&&p.z0<Math.min(f,g)&&l.push({u0:h,u1:d,z:x,t0:p.z0,t1:p.z0}),x=Math.max(x,p.z1);(f+g)/2-x>Hi&&l.push({u0:h,u1:d,z:x,t0:Math.max(x,f),t1:Math.max(x,g)})}return l}function Rn(n){let e=[...new Set(n.map(r=>r[0]))].sort((r,o)=>r-o),t=[...new Set(n.map(r=>r[1]))].sort((r,o)=>r-o),i=Hn(n),s=0;for(let r=0;r<e.length;r++)for(let o=r+1;o<e.length;o++)for(let a=0;a<t.length;a++)for(let l=a+1;l<t.length;l++){let c=(e[o]-e[r])*(t[l]-t[a]);if(c<=s)continue;let h=!0;for(let d=r;h&&d<o;d++)for(let u=a;h&&u<l;u++)h=zt([(e[d]+e[d+1])/2,(t[u]+t[u+1])/2],n);h&&(i=[e[r],t[a],e[o],t[l]],s=c)}return i}var cd=n=>Math.round(n*10)/10,Pr=(n,e)=>e.type==="stair"&&n.levels[0]?.id!==e.level,ym=n=>Math.sqrt(1+(n.pitch/12)**2);function Ir(n,e){let t=n.rooms.find(g=>g.id===e);if(!t)return null;let i=wt(n,t.level),s=i.elevation+i.height,r=n.walls.filter(g=>g.rooms.includes(e)),o=n.openings.filter(g=>r.some(x=>x.id===g.wall)),[a,l,c,h]=Hn(t.poly),d=ha(t.poly),u=[(a+c)/2,(l+h)/2],f=t.vaulted?n.roofs.filter(g=>Ns(g,u)).sort((g,x)=>An(x,...u)-An(g,...u))[0]:void 0;return{id:e,name:t.name,type:t.type,level:t.level,width:cd(c-a),depth:cd(h-l),ceiling:i.height,floorSf:Pr(n,t)?0:Math.round(d),wallSf:Math.round(r.reduce((g,x)=>g+Us(n,x,t.vaulted?{}:{cap:s}).reduce((p,m)=>p+ld(m),0),0)),ceilingSf:Math.round(d*(f?ym(f):1)),baseboardLf:Math.round(Math.max(0,r.reduce((g,x)=>g+ei(x),0)-o.filter(g=>g.kind!=="window"&&g.sill<.5).reduce((g,x)=>g+x.width,0))),doors:o.filter(g=>g.kind==="door").length,windows:o.filter(g=>g.kind==="window").length}}function hd(n,e){return e.type==="garage"||e.type==="utility"?"concrete":e.type==="bath"||e.type==="laundry"?"tile":n.finishes.floor.style}var jc=["entry","living","dining","kitchen","office","loft","bedroom","bath","laundry","garage","other"],vm={living:6,kitchen:6,dining:4.5,bedroom:4.5};function ud(n){let e=i=>n.levels.findIndex(s=>s.id===i),t=n.rooms.filter(i=>jc.includes(i.type)).sort((i,s)=>e(i.level)-e(s.level)||jc.indexOf(i.type)-jc.indexOf(s.type));return(t.length?t:n.rooms).map(i=>({room:i.id,for:vm[i.type]??3.5}))}var Kc=n=>n.reduce((e,t)=>e+t.for,0);function ga(n,e){let t=e;for(let i=0;i<n.length;i++){if(t<n[i].for)return{stop:n[i],turn:Math.max(0,t/n[i].for),index:i};t-=n[i].for}return{stop:n[n.length-1],turn:1,index:n.length-1}}function dd(n,e){let t=[...n].reverse().find(i=>e>=i.at)??n[0];return{id:t.id,level:t.level,many:n.filter(i=>i.id===t.id).length>1,done:e>t.at+t.for&&t===n[n.length-1]}}var fd=n=>`${n.replace(/[\\/:*?"<>|]+/g," ").replace(/\s+/g," ").trim()||"house"}.mp4`;var ts={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ns={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},qd=0,Uh=1,$d=2;var Ss=1,Yd=2,fr=3,hi=0,en=1,_n=2,kt=0,pr=1,kh=2,Oh=3,Bh=4,vl=5;var Nn=100,Zd=101,Jd=102,jd=103,Kd=104,Ms=200,Qd=201,ef=202,tf=203,zh=204,Hh=205,Ro=206,nf=207,Co=208,sf=209,rf=210,of=211,af=212,lf=213,cf=214,Ha=0,Va=1,Ga=2,Qs=3,Wa=4,Xa=5,qa=6,$a=7,Vh=0,hf=1,uf=2,Yn=0,Po=1,Io=2,Lo=3,Do=4,No=5,Fo=6,ws=7;var Gh=300,is=301,Es=302,bl=303,Sl=304,Uo=306,Ln=1e3,si=1001,Ya=1002,Ft=1003,df=1004;var ko=1005;var Qt=1006,Ml=1007;var ss=1008;var cn=1009,Wh=1010,Xh=1011,mr=1012,wl=1013,Zn=1014,Fn=1015,qt=1016,El=1017,Tl=1018,rs=1020,qh=35902,$h=35899,Yh=1021,Zh=1022,xn=1023,ri=1026,ui=1027,Al=1028,Rl=1029,os=1030,Cl=1031;var Pl=1033,Oo=33776,Bo=33777,zo=33778,Ho=33779,Il=35840,Ll=35841,Dl=35842,Nl=35843,Fl=36196,Ul=37492,kl=37496,Ol=37488,Bl=37489,Vo=37490,zl=37491,Hl=37808,Vl=37809,Gl=37810,Wl=37811,Xl=37812,ql=37813,$l=37814,Yl=37815,Zl=37816,Jl=37817,jl=37818,Kl=37819,Ql=37820,ec=37821,tc=36492,nc=36494,ic=36495,sc=36283,rc=36284,Go=36285,oc=36286;var Gr=2300,Za=2301,Ba=2302,Mh=2303,wh=2400,Eh=2401,Th=2402;var ff=3200,Jh=3201;var Wo=0,pf=1,Li="",fn="srgb",Wr="srgb-linear",Xr="linear",mt="srgb";var za=7680;var mf=519,gf=512,_f=513,xf=514,ac=515,yf=516,vf=517,lc=518,bf=519,Sf=35044;var jh="300 es",qn=2e3,er=2001;function bm(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Sm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function qr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Mf(){let n=qr("canvas");return n.style.display="block",n}var pd={},tr=null;function Kh(...n){let e="THREE."+n.shift();tr?tr("log",e,...n):console.log(e,...n)}function wf(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Qe(...n){n=wf(n);let e="THREE."+n.shift();if(tr)tr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function et(...n){n=wf(n);let e="THREE."+n.shift();if(tr)tr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function gs(...n){let e=n.join(" ");e in pd||(pd[e]=!0,Qe(...n))}function Ef(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Tf={[Ha]:Va,[Ga]:qa,[Wa]:$a,[Qs]:Xa,[Va]:Ha,[qa]:Ga,[$a]:Wa,[Xa]:Qs},$n=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],md=1234567,Br=Math.PI/180,nr=180/Math.PI;function Ts(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]+"-"+sn[e&255]+sn[e>>8&255]+"-"+sn[e>>16&15|64]+sn[e>>24&255]+"-"+sn[t&63|128]+sn[t>>8&255]+"-"+sn[t>>16&255]+sn[t>>24&255]+sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]).toLowerCase()}function ot(n,e,t){return Math.max(e,Math.min(t,n))}function Qh(n,e){return(n%e+e)%e}function Mm(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function wm(n,e,t){return n!==e?(t-n)/(e-n):0}function zr(n,e,t){return(1-t)*n+t*e}function Em(n,e,t,i){return zr(n,e,1-Math.exp(-t*i))}function Tm(n,e=1){return e-Math.abs(Qh(n,e*2)-e)}function Am(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Rm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Cm(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Pm(n,e){return n+Math.random()*(e-n)}function Im(n){return n*(.5-Math.random())}function Lm(n){n!==void 0&&(md=n);let e=md+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Dm(n){return n*Br}function Nm(n){return n*nr}function Fm(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Um(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function km(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Om(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),h=o((e+i)/2),d=r((e-i)/2),u=o((e-i)/2),f=r((i-e)/2),g=o((i-e)/2);switch(s){case"XYX":n.set(a*h,l*d,l*u,a*c);break;case"YZY":n.set(l*u,a*h,l*d,a*c);break;case"ZXZ":n.set(l*d,l*u,a*h,a*c);break;case"XZX":n.set(a*h,l*g,l*f,a*c);break;case"YXY":n.set(l*f,a*h,l*g,a*c);break;case"ZYZ":n.set(l*g,l*f,a*h,a*c);break;default:Qe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function js(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function dn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var Di={DEG2RAD:Br,RAD2DEG:nr,generateUUID:Ts,clamp:ot,euclideanModulo:Qh,mapLinear:Mm,inverseLerp:wm,lerp:zr,damp:Em,pingpong:Tm,smoothstep:Am,smootherstep:Rm,randInt:Cm,randFloat:Pm,randFloatSpread:Im,seededRandom:Lm,degToRad:Dm,radToDeg:Nm,isPowerOfTwo:Fm,ceilPowerOfTwo:Um,floorPowerOfTwo:km,setQuaternionFromProperEuler:Om,normalize:dn,denormalize:js},de=class n{static{n.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ot(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},mn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],u=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(d!==x||l!==u||c!==f||h!==g){let p=l*u+c*f+h*g+d*x;p<0&&(u=-u,f=-f,g=-g,x=-x,p=-p);let m=1-a;if(p<.9995){let M=Math.acos(p),T=Math.sin(M);m=Math.sin(m*M)/T,a=Math.sin(a*M)/T,l=l*m+u*a,c=c*m+f*a,h=h*m+g*a,d=d*m+x*a}else{l=l*m+u*a,c=c*m+f*a,h=h*m+g*a,d=d*m+x*a;let M=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=M,c*=M,h*=M,d*=M}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[o],u=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+h*d+l*f-c*u,e[t+1]=l*g+h*u+c*d-a*f,e[t+2]=c*g+h*f+a*u-l*d,e[t+3]=h*g-a*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),d=a(r/2),u=l(i/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:Qe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=i+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>d){let f=2*Math.sqrt(1+i-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-i-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class n{static{n.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*t-r*s),d=2*(r*i-o*t);return this.x=t+l*c+o*d-a*h,this.y=i+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Qc.copy(this).projectOnVector(e),this.sub(Qc)}reflect(e){return this.sub(Qc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ot(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Qc=new U,gd=new mn,it=class n{static{n.prototype.isMatrix3=!0}constructor(e,t,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],g=i[8],x=s[0],p=s[3],m=s[6],M=s[1],T=s[4],v=s[7],w=s[2],y=s[5],C=s[8];return r[0]=o*x+a*M+l*w,r[3]=o*p+a*T+l*y,r[6]=o*m+a*v+l*C,r[1]=c*x+h*M+d*w,r[4]=c*p+h*T+d*y,r[7]=c*m+h*v+d*C,r[2]=u*x+f*M+g*w,r[5]=u*p+f*T+g*y,r[8]=u*m+f*v+g*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=h*o-a*c,u=a*l-h*r,f=c*r-o*l,g=t*d+i*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=d*x,e[1]=(s*c-h*i)*x,e[2]=(a*i-s*o)*x,e[3]=u*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=f*x,e[7]=(i*l-c*t)*x,e[8]=(o*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return gs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(eh.makeScale(e,t)),this}rotate(e){return gs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(eh.makeRotation(-e)),this}translate(e,t){return gs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(eh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},eh=new it,_d=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xd=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bm(){let n={enabled:!0,workingColorSpace:Wr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===mt&&(s.r=Ri(s.r),s.g=Ri(s.g),s.b=Ri(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===mt&&(s.r=Ks(s.r),s.g=Ks(s.g),s.b=Ks(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Li?Xr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return gs("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return gs("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Wr]:{primaries:e,whitePoint:i,transfer:Xr,toXYZ:_d,fromXYZ:xd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:fn},outputColorSpaceConfig:{drawingBufferColorSpace:fn}},[fn]:{primaries:e,whitePoint:i,transfer:mt,toXYZ:_d,fromXYZ:xd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:fn}}}),n}var ut=Bm();function Ri(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ks(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ks,Ja=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ks===void 0&&(ks=qr("canvas")),ks.width=e.width,ks.height=e.height;let s=ks.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=ks}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=qr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ri(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ri(t[i]/255)*255):t[i]=Ri(t[i]);return{data:t,width:e.width,height:e.height}}else return Qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},zm=0,ir=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:zm++}),this.uuid=Ts(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(th(s[o].image)):r.push(th(s[o]))}else r=th(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function th(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ja.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Qe("Texture: Unable to serialize Texture."),{})}var Hm=0,nh=new U,gn=class n extends $n{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=si,s=si,r=Qt,o=ss,a=xn,l=cn,c=n.DEFAULT_ANISOTROPY,h=Li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hm++}),this.uuid=Ts(),this.name="",this.source=new ir(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(nh).x}get height(){return this.source.getSize(nh).y}get depth(){return this.source.getSize(nh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Qe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Gh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ln:e.x=e.x-Math.floor(e.x);break;case si:e.x=e.x<0?0:1;break;case Ya:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ln:e.y=e.y-Math.floor(e.y);break;case si:e.y=e.y<0?0:1;break;case Ya:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=Gh;gn.DEFAULT_ANISOTROPY=1;var At=class n{static{n.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],x=l[2],p=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,v=(f+1)/2,w=(m+1)/2,y=(h+u)/4,C=(d+x)/4,_=(g+p)/4;return T>v&&T>w?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=y/i,r=C/i):v>w?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=y/s,r=_/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=C/r,s=_/r),this.set(i,s,r,t),this}let M=Math.sqrt((p-g)*(p-g)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(p-g)/M,this.y=(d-x)/M,this.z=(u-h)/M,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this.w=ot(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this.w=ot(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ja=class extends $n{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:i.depth},r=new gn(s),o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Qt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ir(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ut=class extends ja{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},$r=class extends gn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ka=class extends gn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Oe=class n{static{n.prototype.isMatrix4=!0}constructor(e,t,i,s,r,o,a,l,c,h,d,u,f,g,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,h,d,u,f,g,x,p)}set(e,t,i,s,r,o,a,l,c,h,d,u,f,g,x,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Os.setFromMatrixColumn(e,0).length(),r=1/Os.setFromMatrixColumn(e,1).length(),o=1/Os.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=o*h,f=o*d,g=a*h,x=a*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+g*c,t[5]=u-x*c,t[9]=-a*l,t[2]=x-u*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){let u=l*h,f=l*d,g=c*h,x=c*d;t[0]=u+x*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=x+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*h,f=l*d,g=c*h,x=c*d;t[0]=u-x*a,t[4]=-o*d,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=x-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*h,f=o*d,g=a*h,x=a*d;t[0]=l*h,t[4]=g*c-f,t[8]=u*c+x,t[1]=l*d,t[5]=x*c+u,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,f=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=x-u*d,t[8]=g*d+f,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*d+g,t[10]=u-x*d}else if(e.order==="XZY"){let u=o*l,f=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+x,t[5]=o*h,t[9]=f*d-g,t[2]=g*d-f,t[6]=a*h,t[10]=x*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Vm,e,Gm)}lookAt(e,t,i){let s=this.elements;return vn.subVectors(e,t),vn.lengthSq()===0&&(vn.z=1),vn.normalize(),Gi.crossVectors(i,vn),Gi.lengthSq()===0&&(Math.abs(i.z)===1?vn.x+=1e-4:vn.z+=1e-4,vn.normalize(),Gi.crossVectors(i,vn)),Gi.normalize(),_a.crossVectors(vn,Gi),s[0]=Gi.x,s[4]=_a.x,s[8]=vn.x,s[1]=Gi.y,s[5]=_a.y,s[9]=vn.y,s[2]=Gi.z,s[6]=_a.z,s[10]=vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],g=i[2],x=i[6],p=i[10],m=i[14],M=i[3],T=i[7],v=i[11],w=i[15],y=s[0],C=s[4],_=s[8],E=s[12],I=s[1],F=s[5],B=s[9],X=s[13],b=s[2],R=s[6],L=s[10],P=s[14],O=s[3],N=s[7],k=s[11],H=s[15];return r[0]=o*y+a*I+l*b+c*O,r[4]=o*C+a*F+l*R+c*N,r[8]=o*_+a*B+l*L+c*k,r[12]=o*E+a*X+l*P+c*H,r[1]=h*y+d*I+u*b+f*O,r[5]=h*C+d*F+u*R+f*N,r[9]=h*_+d*B+u*L+f*k,r[13]=h*E+d*X+u*P+f*H,r[2]=g*y+x*I+p*b+m*O,r[6]=g*C+x*F+p*R+m*N,r[10]=g*_+x*B+p*L+m*k,r[14]=g*E+x*X+p*P+m*H,r[3]=M*y+T*I+v*b+w*O,r[7]=M*C+T*F+v*R+w*N,r[11]=M*_+T*B+v*L+w*k,r[15]=M*E+T*X+v*P+w*H,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],g=e[3],x=e[7],p=e[11],m=e[15],M=l*f-c*u,T=a*f-c*d,v=a*u-l*d,w=o*f-c*h,y=o*u-l*h,C=o*d-a*h;return t*(x*M-p*T+m*v)-i*(g*M-p*w+m*y)+s*(g*T-x*w+m*C)-r*(g*v-x*y+p*C)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],g=e[12],x=e[13],p=e[14],m=e[15],M=t*a-i*o,T=t*l-s*o,v=t*c-r*o,w=i*l-s*a,y=i*c-r*a,C=s*c-r*l,_=h*x-d*g,E=h*p-u*g,I=h*m-f*g,F=d*p-u*x,B=d*m-f*x,X=u*m-f*p,b=M*X-T*B+v*F+w*I-y*E+C*_;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/b;return e[0]=(a*X-l*B+c*F)*R,e[1]=(s*B-i*X-r*F)*R,e[2]=(x*C-p*y+m*w)*R,e[3]=(u*y-d*C-f*w)*R,e[4]=(l*I-o*X-c*E)*R,e[5]=(t*X-s*I+r*E)*R,e[6]=(p*v-g*C-m*T)*R,e[7]=(h*C-u*v+f*T)*R,e[8]=(o*B-a*I+c*_)*R,e[9]=(i*I-t*B-r*_)*R,e[10]=(g*y-x*v+m*M)*R,e[11]=(d*v-h*y-f*M)*R,e[12]=(a*E-o*F-l*_)*R,e[13]=(t*F-i*E+s*_)*R,e[14]=(x*T-g*w-p*M)*R,e[15]=(h*w-d*T+u*M)*R,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,d=a+a,u=r*c,f=r*h,g=r*d,x=o*h,p=o*d,m=a*d,M=l*c,T=l*h,v=l*d,w=i.x,y=i.y,C=i.z;return s[0]=(1-(x+m))*w,s[1]=(f+v)*w,s[2]=(g-T)*w,s[3]=0,s[4]=(f-v)*y,s[5]=(1-(u+m))*y,s[6]=(p+M)*y,s[7]=0,s[8]=(g+T)*C,s[9]=(p-M)*C,s[10]=(1-(u+x))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=Os.set(s[0],s[1],s[2]).length(),a=Os.set(s[4],s[5],s[6]).length(),l=Os.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Gn.copy(this);let c=1/o,h=1/a,d=1/l;return Gn.elements[0]*=c,Gn.elements[1]*=c,Gn.elements[2]*=c,Gn.elements[4]*=h,Gn.elements[5]*=h,Gn.elements[6]*=h,Gn.elements[8]*=d,Gn.elements[9]*=d,Gn.elements[10]*=d,t.setFromRotationMatrix(Gn),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,s,r,o,a=qn,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(i-s),u=(t+e)/(t-e),f=(i+s)/(i-s),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===qn)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===er)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=qn,l=!1){let c=this.elements,h=2/(t-e),d=2/(i-s),u=-(t+e)/(t-e),f=-(i+s)/(i-s),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===qn)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===er)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Os=new U,Gn=new Oe,Vm=new U(0,0,0),Gm=new U(1,1,1),Gi=new U,_a=new U,vn=new U,yd=new Oe,vd=new mn,Ci=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ot(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ot(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ot(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ot(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return yd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vd.setFromEuler(this),this.setFromQuaternion(vd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ci.DEFAULT_ORDER="XYZ";var sr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Wm=0,bd=new U,Bs=new mn,Mi=new Oe,xa=new U,Lr=new U,Xm=new U,qm=new mn,Sd=new U(1,0,0),Md=new U(0,1,0),wd=new U(0,0,1),Ed={type:"added"},$m={type:"removed"},zs={type:"childadded",child:null},ih={type:"childremoved",child:null},an=class n extends $n{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wm++}),this.uuid=Ts(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new U,t=new Ci,i=new mn,s=new U(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Oe},normalMatrix:{value:new it}}),this.matrix=new Oe,this.matrixWorld=new Oe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new sr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Bs.setFromAxisAngle(e,t),this.quaternion.multiply(Bs),this}rotateOnWorldAxis(e,t){return Bs.setFromAxisAngle(e,t),this.quaternion.premultiply(Bs),this}rotateX(e){return this.rotateOnAxis(Sd,e)}rotateY(e){return this.rotateOnAxis(Md,e)}rotateZ(e){return this.rotateOnAxis(wd,e)}translateOnAxis(e,t){return bd.copy(e).applyQuaternion(this.quaternion),this.position.add(bd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Sd,e)}translateY(e){return this.translateOnAxis(Md,e)}translateZ(e){return this.translateOnAxis(wd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Mi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?xa.copy(e):xa.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mi.lookAt(Lr,xa,this.up):Mi.lookAt(xa,Lr,this.up),this.quaternion.setFromRotationMatrix(Mi),s&&(Mi.extractRotation(s.matrixWorld),Bs.setFromRotationMatrix(Mi),this.quaternion.premultiply(Bs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(et("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ed),zs.child=e,this.dispatchEvent(zs),zs.child=null):et("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent($m),ih.child=e,this.dispatchEvent(ih),ih.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Mi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Mi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Mi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ed),zs.child=e,this.dispatchEvent(zs),zs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,e,Xm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,qm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),d=o(e.shapes),u=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};an.DEFAULT_UP=new U(0,1,0);an.DEFAULT_MATRIX_AUTO_UPDATE=!0;an.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Pn=class extends an{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ym={type:"move"},rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,i),m=this._getHandJoint(c,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ym)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Pn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Af={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wi={h:0,s:0,l:0},ya={h:0,s:0,l:0};function sh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var tt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=fn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=ut.workingColorSpace){return this.r=e,this.g=t,this.b=i,ut.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=ut.workingColorSpace){if(e=Qh(e,1),t=ot(t,0,1),i=ot(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=sh(o,r,e+1/3),this.g=sh(o,r,e),this.b=sh(o,r,e-1/3)}return ut.colorSpaceToWorking(this,s),this}setStyle(e,t=fn){function i(r){r!==void 0&&parseFloat(r)<1&&Qe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Qe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=fn){let i=Af[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ri(e.r),this.g=Ri(e.g),this.b=Ri(e.b),this}copyLinearToSRGB(e){return this.r=Ks(e.r),this.g=Ks(e.g),this.b=Ks(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=fn){return ut.workingToColorSpace(rn.copy(this),e),Math.round(ot(rn.r*255,0,255))*65536+Math.round(ot(rn.g*255,0,255))*256+Math.round(ot(rn.b*255,0,255))}getHexString(e=fn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(rn.copy(this),t);let i=rn.r,s=rn.g,r=rn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(rn.copy(this),t),e.r=rn.r,e.g=rn.g,e.b=rn.b,e}getStyle(e=fn){ut.workingToColorSpace(rn.copy(this),e);let t=rn.r,i=rn.g,s=rn.b;return e!==fn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Wi),this.setHSL(Wi.h+e,Wi.s+t,Wi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Wi),e.getHSL(ya);let i=zr(Wi.h,ya.h,t),s=zr(Wi.s,ya.s,t),r=zr(Wi.l,ya.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new tt;tt.NAMES=Af;var Yr=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new tt(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},_s=class extends an{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ci,this.environmentIntensity=1,this.environmentRotation=new Ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Wn=new U,wi=new U,rh=new U,Ei=new U,Hs=new U,Vs=new U,Td=new U,oh=new U,ah=new U,lh=new U,ch=new At,hh=new At,uh=new At,Yi=class n{constructor(e=new U,t=new U,i=new U){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Wn.subVectors(e,t),s.cross(Wn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Wn.subVectors(s,t),wi.subVectors(i,t),rh.subVectors(e,t);let o=Wn.dot(Wn),a=Wn.dot(wi),l=Wn.dot(rh),c=wi.dot(wi),h=wi.dot(rh),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-a*h)*u,g=(o*h-a*l)*u;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ei)===null?!1:Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Ei)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ei.x),l.addScaledVector(o,Ei.y),l.addScaledVector(a,Ei.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return ch.setScalar(0),hh.setScalar(0),uh.setScalar(0),ch.fromBufferAttribute(e,t),hh.fromBufferAttribute(e,i),uh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(ch,r.x),o.addScaledVector(hh,r.y),o.addScaledVector(uh,r.z),o}static isFrontFacing(e,t,i,s){return Wn.subVectors(i,t),wi.subVectors(e,t),Wn.cross(wi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Wn.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),Wn.cross(wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Hs.subVectors(s,i),Vs.subVectors(r,i),oh.subVectors(e,i);let l=Hs.dot(oh),c=Vs.dot(oh);if(l<=0&&c<=0)return t.copy(i);ah.subVectors(e,s);let h=Hs.dot(ah),d=Vs.dot(ah);if(h>=0&&d<=h)return t.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(i).addScaledVector(Hs,o);lh.subVectors(e,r);let f=Hs.dot(lh),g=Vs.dot(lh);if(g>=0&&f<=g)return t.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(Vs,a);let p=h*g-f*d;if(p<=0&&d-h>=0&&f-g>=0)return Td.subVectors(r,s),a=(d-h)/(d-h+(f-g)),t.copy(s).addScaledVector(Td,a);let m=1/(p+x+u);return o=x*m,a=u*m,t.copy(i).addScaledVector(Hs,o).addScaledVector(Vs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},oi=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Xn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Xn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Xn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Xn):Xn.fromBufferAttribute(r,o),Xn.applyMatrix4(e.matrixWorld),this.expandByPoint(Xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),va.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),va.copy(i.boundingBox)),va.applyMatrix4(e.matrixWorld),this.union(va)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Xn),Xn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Dr),ba.subVectors(this.max,Dr),Gs.subVectors(e.a,Dr),Ws.subVectors(e.b,Dr),Xs.subVectors(e.c,Dr),Xi.subVectors(Ws,Gs),qi.subVectors(Xs,Ws),ds.subVectors(Gs,Xs);let t=[0,-Xi.z,Xi.y,0,-qi.z,qi.y,0,-ds.z,ds.y,Xi.z,0,-Xi.x,qi.z,0,-qi.x,ds.z,0,-ds.x,-Xi.y,Xi.x,0,-qi.y,qi.x,0,-ds.y,ds.x,0];return!dh(t,Gs,Ws,Xs,ba)||(t=[1,0,0,0,1,0,0,0,1],!dh(t,Gs,Ws,Xs,ba))?!1:(Sa.crossVectors(Xi,qi),t=[Sa.x,Sa.y,Sa.z],dh(t,Gs,Ws,Xs,ba))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Xn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ti),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ti=[new U,new U,new U,new U,new U,new U,new U,new U],Xn=new U,va=new oi,Gs=new U,Ws=new U,Xs=new U,Xi=new U,qi=new U,ds=new U,Dr=new U,ba=new U,Sa=new U,fs=new U;function dh(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){fs.fromArray(n,r);let a=s.x*Math.abs(fs.x)+s.y*Math.abs(fs.y)+s.z*Math.abs(fs.z),l=e.dot(fs),c=t.dot(fs),h=i.dot(fs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Bt=new U,Ma=new de,Zm=0,on=class extends $n{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Sf,this.updateRanges=[],this.gpuType=Fn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ma.fromBufferAttribute(this,t),Ma.applyMatrix3(e),this.setXY(t,Ma.x,Ma.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix3(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=js(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=dn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=js(t,this.array)),t}setX(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=js(t,this.array)),t}setY(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=js(t,this.array)),t}setZ(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=js(t,this.array)),t}setW(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=dn(t,this.array),i=dn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=dn(t,this.array),i=dn(i,this.array),s=dn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=dn(t,this.array),i=dn(i,this.array),s=dn(s,this.array),r=dn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}};var Zr=class extends on{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Jr=class extends on{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var st=class extends on{constructor(e,t,i){super(new Float32Array(e),t,i)}},Jm=new oi,Nr=new U,fh=new U,Zi=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Jm.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Nr.subVectors(e,this.center);let t=Nr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Nr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Nr.copy(e.center).add(fh)),this.expandByPoint(Nr.copy(e.center).sub(fh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},jm=0,Cn=new Oe,ph=new an,qs=new U,bn=new oi,Fr=new oi,Xt=new U,Rt=class n extends $n{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jm++}),this.uuid=Ts(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(bm(e)?Jr:Zr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new it().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Cn.makeRotationFromQuaternion(e),this.applyMatrix4(Cn),this}rotateX(e){return Cn.makeRotationX(e),this.applyMatrix4(Cn),this}rotateY(e){return Cn.makeRotationY(e),this.applyMatrix4(Cn),this}rotateZ(e){return Cn.makeRotationZ(e),this.applyMatrix4(Cn),this}translate(e,t,i){return Cn.makeTranslation(e,t,i),this.applyMatrix4(Cn),this}scale(e,t,i){return Cn.makeScale(e,t,i),this.applyMatrix4(Cn),this}lookAt(e){return ph.lookAt(e),ph.updateMatrix(),this.applyMatrix4(ph.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qs).negate(),this.translate(qs.x,qs.y,qs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new st(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];bn.setFromBufferAttribute(r),this.morphTargetsRelative?(Xt.addVectors(this.boundingBox.min,bn.min),this.boundingBox.expandByPoint(Xt),Xt.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(Xt)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&et('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let i=this.boundingSphere.center;if(bn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Fr.setFromBufferAttribute(a),this.morphTargetsRelative?(Xt.addVectors(bn.min,Fr.min),bn.expandByPoint(Xt),Xt.addVectors(bn.max,Fr.max),bn.expandByPoint(Xt)):(bn.expandByPoint(Fr.min),bn.expandByPoint(Fr.max))}bn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Xt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Xt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Xt.fromBufferAttribute(a,c),l&&(qs.fromBufferAttribute(e,c),Xt.add(qs)),s=Math.max(s,i.distanceToSquared(Xt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&et('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){et("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new on(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[];for(let _=0;_<i.count;_++)a[_]=new U,l[_]=new U;let c=new U,h=new U,d=new U,u=new de,f=new de,g=new de,x=new U,p=new U;function m(_,E,I){c.fromBufferAttribute(i,_),h.fromBufferAttribute(i,E),d.fromBufferAttribute(i,I),u.fromBufferAttribute(r,_),f.fromBufferAttribute(r,E),g.fromBufferAttribute(r,I),h.sub(c),d.sub(c),f.sub(u),g.sub(u);let F=1/(f.x*g.y-g.x*f.y);isFinite(F)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(F),p.copy(d).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(F),a[_].add(x),a[E].add(x),a[I].add(x),l[_].add(p),l[E].add(p),l[I].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let _=0,E=M.length;_<E;++_){let I=M[_],F=I.start,B=I.count;for(let X=F,b=F+B;X<b;X+=3)m(e.getX(X+0),e.getX(X+1),e.getX(X+2))}let T=new U,v=new U,w=new U,y=new U;function C(_){w.fromBufferAttribute(s,_),y.copy(w);let E=a[_];T.copy(E),T.sub(w.multiplyScalar(w.dot(E))).normalize(),v.crossVectors(y,E);let F=v.dot(l[_])<0?-1:1;o.setXYZW(_,T.x,T.y,T.z,F)}for(let _=0,E=M.length;_<E;++_){let I=M[_],F=I.start,B=I.count;for(let X=F,b=F+B;X<b;X+=3)C(e.getX(X+0)),C(e.getX(X+1)),C(e.getX(X+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new on(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let s=new U,r=new U,o=new U,a=new U,l=new U,c=new U,h=new U,d=new U;if(e)for(let u=0,f=e.count;u<f;u+=3){let g=e.getX(u+0),x=e.getX(u+1),p=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,p),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,p),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Xt.fromBufferAttribute(e,t),Xt.normalize(),e.setXYZ(t,Xt.x,Xt.y,Xt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),f=0,g=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let m=0;m<h;m++)u[g++]=c[f++]}return new on(u,h,d)}if(this.index===null)return Qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=e(u,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var mh=new U,Km=new U,Qm=new it,pn=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=mh.subVectors(i,t).cross(Km.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(mh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Qm.getNormalMatrix(e),s=this.coplanarPoint(mh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},eg=0,Pi=class extends $n{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:eg++}),this.uuid=Ts(),this.name="",this.type="Material",this.blending=pr,this.side=hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zh,this.blendDst=Hh,this.blendEquation=Nn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new tt(0,0,0),this.blendAlpha=0,this.depthFunc=Qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=za,this.stencilZFail=za,this.stencilZPass=za,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Qe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new tt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new pn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new de().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new de().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ai=new U,gh=new U,wa=new U,Ea=new U,xs=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ai)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ai.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ai.copy(this.origin).addScaledVector(this.direction,t),Ai.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){gh.copy(e).add(t).multiplyScalar(.5),wa.copy(t).sub(e).normalize(),Ea.copy(this.origin).sub(gh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(wa),a=Ea.dot(this.direction),l=-Ea.dot(wa),c=Ea.lengthSq(),h=Math.abs(1-o*o),d,u,f,g;if(h>0)if(d=o*l-a,u=o*a-l,g=r*h,d>=0)if(u>=-g)if(u<=g){let x=1/h;d*=x,u*=x,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(gh).addScaledVector(wa,u),f}intersectSphere(e,t){if(e.radius<0)return null;Ai.subVectors(e.center,this.origin);let i=Ai.dot(this.direction),s=Ai.dot(Ai)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ai)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=e.x-o.x,u=e.y-o.y,f=e.z-o.z,g=t.x-o.x,x=t.y-o.y,p=t.z-o.z,m=i.x-o.x,M=i.y-o.y,T=i.z-o.z,v=Math.abs(l),w=Math.abs(c),y=Math.abs(h),C,_,E,I,F,B,X,b,R,L,P,O;if(v>=w&&v>=y?(E=l,B=d,R=g,O=m,l>=0?(C=c,_=h,I=u,F=f,X=x,b=p,L=M,P=T):(C=h,_=c,I=f,F=u,X=p,b=x,L=T,P=M)):w>=y?(E=c,B=u,R=x,O=M,c>=0?(C=h,_=l,I=f,F=d,X=p,b=g,L=T,P=m):(C=l,_=h,I=d,F=f,X=g,b=p,L=m,P=T)):(E=h,B=f,R=p,O=T,h>=0?(C=l,_=c,I=d,F=u,X=g,b=x,L=m,P=M):(C=c,_=l,I=u,F=d,X=x,b=g,L=M,P=m)),E===0)return null;let N=C/E,k=_/E,H=1/E,Q=I-N*B,Y=F-k*B,be=X-N*R,ue=b-k*R,me=L-N*O,$=P-k*O,Z=me*ue-$*be,re=Q*$-Y*me,oe=be*Y-ue*Q;if(s){if(Z<0||re<0||oe<0)return null}else if((Z<0||re<0||oe<0)&&(Z>0||re>0||oe>0))return null;let he=Z+re+oe;if(he===0)return null;let Se=H*(Z*B+re*R+oe*O);return(he>0?Se<0:Se>0)?null:this.at(Se/he,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ji=class extends Pi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ci,this.combine=Vh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ad=new Oe,ps=new xs,Ta=new Zi,Rd=new U,Aa=new U,Ra=new U,Ca=new U,_h=new U,Pa=new U,Cd=new U,Ia=new U,Ct=class extends an{constructor(e=new Rt,t=new Ji){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Pa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(_h.fromBufferAttribute(d,e),o?Pa.addScaledVector(_h,h):Pa.addScaledVector(_h.sub(t),h))}t.add(Pa)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ta.copy(i.boundingSphere),Ta.applyMatrix4(r),ps.copy(e.ray).recast(e.near),!(Ta.containsPoint(ps.origin)===!1&&(ps.intersectSphere(Ta,Rd)===null||ps.origin.distanceToSquared(Rd)>(e.far-e.near)**2))&&(Ad.copy(r).invert(),ps.copy(e.ray).applyMatrix4(Ad),!(i.boundingBox!==null&&ps.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ps)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let p=u[g],m=o[p.materialIndex],M=Math.max(p.start,f.start),T=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let v=M,w=T;v<w;v+=3){let y=a.getX(v),C=a.getX(v+1),_=a.getX(v+2);s=La(this,m,e,i,c,h,d,y,C,_),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){let M=a.getX(p),T=a.getX(p+1),v=a.getX(p+2);s=La(this,o,e,i,c,h,d,M,T,v),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let p=u[g],m=o[p.materialIndex],M=Math.max(p.start,f.start),T=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let v=M,w=T;v<w;v+=3){let y=v,C=v+1,_=v+2;s=La(this,m,e,i,c,h,d,y,C,_),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){let M=p,T=p+1,v=p+2;s=La(this,o,e,i,c,h,d,M,T,v),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function tg(n,e,t,i,s,r,o,a){let l;if(e.side===en?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===hi,a),l===null)return null;Ia.copy(a),Ia.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Ia);return c<t.near||c>t.far?null:{distance:c,point:Ia.clone(),object:n}}function La(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,Aa),n.getVertexPosition(l,Ra),n.getVertexPosition(c,Ca);let h=tg(n,e,t,i,Aa,Ra,Ca,Cd);if(h){let d=new U;Yi.getBarycoord(Cd,Aa,Ra,Ca,d),s&&(h.uv=Yi.getInterpolatedAttribute(s,a,l,c,d,new de)),r&&(h.uv1=Yi.getInterpolatedAttribute(r,a,l,c,d,new de)),o&&(h.normal=Yi.getInterpolatedAttribute(o,a,l,c,d,new U),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new U,materialIndex:0};Yi.getNormal(Aa,Ra,Ca,u.normal),h.face=u,h.barycoord=d}return h}var Ii=class extends gn{constructor(e=null,t=1,i=1,s,r,o,a,l,c=Ft,h=Ft,d,u){super(null,o,a,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var jr=class extends on{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},$s=new Oe,Pd=new Oe,Da=[],Id=new oi,ng=new Oe,Ur=new Ct,kr=new Zi,Kr=class extends Ct{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new jr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,ng)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new oi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,$s),Id.copy(e.boundingBox).applyMatrix4($s),this.boundingBox.union(Id)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Zi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,$s),kr.copy(e.boundingSphere).applyMatrix4($s),this.boundingSphere.union(kr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Ur.geometry=this.geometry,Ur.material=this.material,Ur.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),kr.copy(this.boundingSphere),kr.applyMatrix4(i),e.ray.intersectsSphere(kr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,$s),Pd.multiplyMatrices(i,$s),Ur.matrixWorld=Pd,Ur.raycast(e,Da);for(let o=0,a=Da.length;o<a;o++){let l=Da[o];l.instanceId=r,l.object=this,t.push(l)}Da.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new jr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ii(new Float32Array(s*this.count),s,this.count,Al,Fn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ms=new Zi,ig=new de(.5,.5),Na=new U,or=class{constructor(e=new pn,t=new pn,i=new pn,s=new pn,r=new pn,o=new pn){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=qn,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],g=r[8],x=r[9],p=r[10],m=r[11],M=r[12],T=r[13],v=r[14],w=r[15];if(s[0].setComponents(c-o,f-h,m-g,w-M).normalize(),s[1].setComponents(c+o,f+h,m+g,w+M).normalize(),s[2].setComponents(c+a,f+d,m+x,w+T).normalize(),s[3].setComponents(c-a,f-d,m-x,w-T).normalize(),i)s[4].setComponents(l,u,p,v).normalize(),s[5].setComponents(c-l,f-u,m-p,w-v).normalize();else if(s[4].setComponents(c-l,f-u,m-p,w-v).normalize(),t===qn)s[5].setComponents(c+l,f+u,m+p,w+v).normalize();else if(t===er)s[5].setComponents(l,u,p,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ms.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ms.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ms)}intersectsSprite(e){ms.center.set(0,0,0);let t=ig.distanceTo(e.center);return ms.radius=.7071067811865476+t,ms.applyMatrix4(e.matrixWorld),this.intersectsSphere(ms)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Na.x=s.normal.x>0?e.max.x:e.min.x,Na.y=s.normal.y>0?e.max.y:e.min.y,Na.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Na)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Qr=class extends gn{constructor(e=[],t=is,i,s,r,o,a,l,c,h){super(e,t,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},eo=class extends gn{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ai=class extends gn{constructor(e,t,i=Zn,s,r,o,a=Ft,l=Ft,c,h=ri,d=1){if(h!==ri&&h!==ui)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ir(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Qa=class extends ai{constructor(e,t=Zn,i=is,s,r,o=Ft,a=Ft,l,c=ri){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,i,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},to=class extends gn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Dn=class n extends Rt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new st(c,3)),this.setAttribute("normal",new st(h,3)),this.setAttribute("uv",new st(d,2));function g(x,p,m,M,T,v,w,y,C,_,E){let I=v/C,F=w/_,B=v/2,X=w/2,b=y/2,R=C+1,L=_+1,P=0,O=0,N=new U;for(let k=0;k<L;k++){let H=k*F-X;for(let Q=0;Q<R;Q++){let Y=Q*I-B;N[x]=Y*M,N[p]=H*T,N[m]=b,c.push(N.x,N.y,N.z),N[x]=0,N[p]=0,N[m]=y>0?1:-1,h.push(N.x,N.y,N.z),d.push(Q/C),d.push(1-k/_),P+=1}}for(let k=0;k<_;k++)for(let H=0;H<C;H++){let Q=u+H+R*k,Y=u+H+R*(k+1),be=u+(H+1)+R*(k+1),ue=u+(H+1)+R*k;l.push(Q,Y,ue),l.push(Y,be,ue),O+=6}a.addGroup(f,O,E),f+=O,u+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},ys=class n extends Rt{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=t/2,d=Math.PI/2*e,u=t,f=2*d+u,g=i*2+r,x=s+1,p=new U,m=new U;for(let M=0;M<=g;M++){let T=0,v=0,w=0,y=0;if(M<=i){let E=M/i,I=E*Math.PI/2;v=-h-e*Math.cos(I),w=e*Math.sin(I),y=-e*Math.cos(I),T=E*d}else if(M<=i+r){let E=(M-i)/r;v=-h+E*t,w=e,y=0,T=d+E*u}else{let E=(M-i-r)/i,I=E*Math.PI/2;v=h+e*Math.sin(I),w=e*Math.cos(I),y=e*Math.sin(I),T=d+u+E*d}let C=Math.max(0,Math.min(1,T/f)),_=0;M===0?_=.5/s:M===g&&(_=-.5/s);for(let E=0;E<=s;E++){let I=E/s,F=I*Math.PI*2,B=Math.sin(F),X=Math.cos(F);m.x=-w*X,m.y=v,m.z=w*B,a.push(m.x,m.y,m.z),p.set(-w*X,y,w*B),p.normalize(),l.push(p.x,p.y,p.z),c.push(I+_,C)}if(M>0){let E=(M-1)*x;for(let I=0;I<s;I++){let F=E+I,B=E+I+1,X=M*x+I,b=M*x+I+1;o.push(F,B,X),o.push(B,b,X)}}}this.setIndex(o),this.setAttribute("position",new st(a,3)),this.setAttribute("normal",new st(l,3)),this.setAttribute("uv",new st(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},no=class n extends Rt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new U,h=new de;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let f=i+d/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/e+1)/2,h.y=(o[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new st(o,3)),this.setAttribute("normal",new st(a,3)),this.setAttribute("uv",new st(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ln=class n extends Rt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],g=0,x=[],p=i/2,m=0;M(),o===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new st(d,3)),this.setAttribute("normal",new st(u,3)),this.setAttribute("uv",new st(f,2));function M(){let v=new U,w=new U,y=0,C=(t-e)/i;for(let _=0;_<=r;_++){let E=[],I=_/r,F=I*(t-e)+e;for(let B=0;B<=s;B++){let X=B/s,b=X*l+a,R=Math.sin(b),L=Math.cos(b);w.x=F*R,w.y=-I*i+p,w.z=F*L,d.push(w.x,w.y,w.z),v.set(R,C,L).normalize(),u.push(v.x,v.y,v.z),f.push(X,1-I),E.push(g++)}x.push(E)}for(let _=0;_<s;_++)for(let E=0;E<r;E++){let I=x[E][_],F=x[E+1][_],B=x[E+1][_+1],X=x[E][_+1];(e>0||E!==0)&&(h.push(I,F,X),y+=3),(t>0||E!==r-1)&&(h.push(F,B,X),y+=3)}c.addGroup(m,y,0),m+=y}function T(v){let w=g,y=new de,C=new U,_=0,E=v===!0?e:t,I=v===!0?1:-1;for(let B=1;B<=s;B++)d.push(0,p*I,0),u.push(0,I,0),f.push(.5,.5),g++;let F=g;for(let B=0;B<=s;B++){let b=B/s*l+a,R=Math.cos(b),L=Math.sin(b);C.x=E*L,C.y=p*I,C.z=E*R,d.push(C.x,C.y,C.z),u.push(0,I,0),y.x=R*.5+.5,y.y=L*.5*I+.5,f.push(y.x,y.y),g++}for(let B=0;B<s;B++){let X=w+B,b=F+B;v===!0?h.push(b,b+1,X):h.push(b+1,b,X),_+=3}c.addGroup(m,_,v===!0?1:2),m+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var el=class n extends Rt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new st(r,3)),this.setAttribute("normal",new st(r.slice(),3)),this.setAttribute("uv",new st(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let T=new U,v=new U,w=new U;for(let y=0;y<t.length;y+=3)f(t[y+0],T),f(t[y+1],v),f(t[y+2],w),l(T,v,w,M)}function l(M,T,v,w){let y=w+1,C=[];for(let _=0;_<=y;_++){C[_]=[];let E=M.clone().lerp(v,_/y),I=T.clone().lerp(v,_/y),F=y-_;for(let B=0;B<=F;B++)B===0&&_===y?C[_][B]=E:C[_][B]=E.clone().lerp(I,B/F)}for(let _=0;_<y;_++)for(let E=0;E<2*(y-_)-1;E++){let I=Math.floor(E/2);E%2===0?(u(C[_][I+1]),u(C[_+1][I]),u(C[_][I])):(u(C[_][I+1]),u(C[_+1][I+1]),u(C[_+1][I]))}}function c(M){let T=new U;for(let v=0;v<r.length;v+=3)T.x=r[v+0],T.y=r[v+1],T.z=r[v+2],T.normalize().multiplyScalar(M),r[v+0]=T.x,r[v+1]=T.y,r[v+2]=T.z}function h(){let M=new U;for(let T=0;T<r.length;T+=3){M.x=r[T+0],M.y=r[T+1],M.z=r[T+2];let v=p(M)/2/Math.PI+.5,w=m(M)/Math.PI+.5;o.push(v,1-w)}g(),d()}function d(){for(let M=0;M<o.length;M+=6){let T=o[M+0],v=o[M+2],w=o[M+4],y=Math.max(T,v,w),C=Math.min(T,v,w);y>.9&&C<.1&&(T<.2&&(o[M+0]+=1),v<.2&&(o[M+2]+=1),w<.2&&(o[M+4]+=1))}}function u(M){r.push(M.x,M.y,M.z)}function f(M,T){let v=M*3;T.x=e[v+0],T.y=e[v+1],T.z=e[v+2]}function g(){let M=new U,T=new U,v=new U,w=new U,y=new de,C=new de,_=new de;for(let E=0,I=0;E<r.length;E+=9,I+=6){M.set(r[E+0],r[E+1],r[E+2]),T.set(r[E+3],r[E+4],r[E+5]),v.set(r[E+6],r[E+7],r[E+8]),y.set(o[I+0],o[I+1]),C.set(o[I+2],o[I+3]),_.set(o[I+4],o[I+5]),w.copy(M).add(T).add(v).divideScalar(3);let F=p(w);x(y,I+0,M,F),x(C,I+2,T,F),x(_,I+4,v,F)}}function x(M,T,v,w){w<0&&M.x===1&&(o[T]=M.x-1),v.x===0&&v.z===0&&(o[T]=w/2/Math.PI+.5)}function p(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var Sn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Qe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],u=i[s+1]-h,f=(o-h)/u;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new de:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new U,s=[],r=[],o=[],a=new U,l=new Oe;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new U)}r[0]=new U,o[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ot(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(ot(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ar=class extends Sn{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new de){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},tl=class extends ar{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function eu(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,f*=h,s(o,a,u,f)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var Ld=new U,Dd=new U,xh=new eu,yh=new eu,vh=new eu,nl=class extends Sn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new U){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Dd.subVectors(s[0],s[1]).add(s[0]),c=Dd);let d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Ld.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ld),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),xh.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,x,p),yh.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,x,p),vh.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,x,p)}else this.curveType==="catmullrom"&&(xh.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),yh.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),vh.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return i.set(xh.calc(l),yh.calc(l),vh.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Nd(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*n+t}function sg(n,e){let t=1-n;return t*t*e}function rg(n,e){return 2*(1-n)*n*e}function og(n,e){return n*n*e}function Hr(n,e,t,i){return sg(n,e)+rg(n,t)+og(n,i)}function ag(n,e){let t=1-n;return t*t*t*e}function lg(n,e){let t=1-n;return 3*t*t*n*e}function cg(n,e){return 3*(1-n)*n*n*e}function hg(n,e){return n*n*n*e}function Vr(n,e,t,i,s){return ag(n,e)+lg(n,t)+cg(n,i)+hg(n,s)}var io=class extends Sn{constructor(e=new de,t=new de,i=new de,s=new de){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new de){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Vr(e,s.x,r.x,o.x,a.x),Vr(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},il=class extends Sn{constructor(e=new U,t=new U,i=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new U){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Vr(e,s.x,r.x,o.x,a.x),Vr(e,s.y,r.y,o.y,a.y),Vr(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},so=class extends Sn{constructor(e=new de,t=new de){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new de){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new de){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sl=class extends Sn{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ro=class extends Sn{constructor(e=new de,t=new de,i=new de){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new de){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Hr(e,s.x,r.x,o.x),Hr(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},rl=class extends Sn{constructor(e=new U,t=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new U){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Hr(e,s.x,r.x,o.x),Hr(e,s.y,r.y,o.y),Hr(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},oo=class extends Sn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new de){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return i.set(Nd(a,l.x,c.x,h.x,d.x),Nd(a,l.y,c.y,h.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new de().fromArray(s))}return this}},Ah=Object.freeze({__proto__:null,ArcCurve:tl,CatmullRomCurve3:nl,CubicBezierCurve:io,CubicBezierCurve3:il,EllipseCurve:ar,LineCurve:so,LineCurve3:sl,QuadraticBezierCurve:ro,QuadraticBezierCurve3:rl,SplineCurve:oo}),ol=class extends Sn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ah[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Ah[s.type]().fromJSON(s))}return this}},ao=class extends ol{constructor(e){super(),this.type="Path",this.currentPoint=new de,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new so(this.currentPoint.clone(),new de(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new ro(this.currentPoint.clone(),new de(e,t),new de(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new io(this.currentPoint.clone(),new de(e,t),new de(i,s),new de(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new oo(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,o,a,l),this}absellipse(e,t,i,s,r,o,a,l){let c=new ar(e,t,i,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},vs=class extends ao{constructor(e){super(e),this.uuid=Ts(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new ao().fromJSON(s))}return this}};function ug(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Rf(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=gg(n,e,r,t)),n.length>80*t){a=n[0],l=n[1];let h=a,d=l;for(let u=t;u<s;u+=t){let f=n[u],g=n[u+1];f<a&&(a=f),g<l&&(l=g),f>h&&(h=f),g>d&&(d=g)}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return lo(r,o,t,a,l,c,0),o}function Rf(n,e,t,i,s){let r;if(s===Ag(n,e,t,i)>0)for(let o=e;o<t;o+=i)r=Fd(o/i|0,n[o],n[o+1],r);else for(let o=t-i;o>=e;o-=i)r=Fd(o/i|0,n[o],n[o+1],r);return r&&lr(r,r.next)&&(ho(r),r=r.next),r}function bs(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(lr(t,t.next)||Lt(t.prev,t,t.next)===0)){if(ho(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function lo(n,e,t,i,s,r,o){if(!n)return;!o&&r&&bg(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?fg(n,i,s,r):dg(n)){e.push(l.i,n.i,c.i),ho(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=pg(bs(n),e),lo(n,e,t,i,s,r,2)):o===2&&mg(n,e,t,i,s,r):lo(bs(n),e,t,i,s,r,1);break}}}function dg(n){let e=n.prev,t=n,i=n.next;if(Lt(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,l=t.y,c=i.y,h=Math.min(s,r,o),d=Math.min(a,l,c),u=Math.max(s,r,o),f=Math.max(a,l,c),g=i.next;for(;g!==e;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=f&&Or(s,a,r,l,o,c,g.x,g.y)&&Lt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function fg(n,e,t,i){let s=n.prev,r=n,o=n.next;if(Lt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,u=o.y,f=Math.min(a,l,c),g=Math.min(h,d,u),x=Math.max(a,l,c),p=Math.max(h,d,u),m=Rh(f,g,e,t,i),M=Rh(x,p,e,t,i),T=n.prevZ,v=n.nextZ;for(;T&&T.z>=m&&v&&v.z<=M;){if(T.x>=f&&T.x<=x&&T.y>=g&&T.y<=p&&T!==s&&T!==o&&Or(a,h,l,d,c,u,T.x,T.y)&&Lt(T.prev,T,T.next)>=0||(T=T.prevZ,v.x>=f&&v.x<=x&&v.y>=g&&v.y<=p&&v!==s&&v!==o&&Or(a,h,l,d,c,u,v.x,v.y)&&Lt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;T&&T.z>=m;){if(T.x>=f&&T.x<=x&&T.y>=g&&T.y<=p&&T!==s&&T!==o&&Or(a,h,l,d,c,u,T.x,T.y)&&Lt(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;v&&v.z<=M;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=p&&v!==s&&v!==o&&Or(a,h,l,d,c,u,v.x,v.y)&&Lt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function pg(n,e){let t=n;do{let i=t.prev,s=t.next.next;!lr(i,s)&&Pf(i,t,t.next,s)&&co(i,s)&&co(s,i)&&(e.push(i.i,t.i,s.i),ho(t),ho(t.next),t=n=s),t=t.next}while(t!==n);return bs(t)}function mg(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&wg(o,a)){let l=If(o,a);o=bs(o,o.next),l=bs(l,l.next),lo(o,e,t,i,s,r,0),lo(l,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function gg(n,e,t,i){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,l=r<o-1?e[r+1]*i:n.length,c=Rf(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Mg(c))}s.sort(_g);for(let r=0;r<s.length;r++)t=xg(s[r],t);return t}function _g(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function xg(n,e){let t=yg(n,e);if(!t)return e;let i=If(t,n);return bs(i,i.next),bs(t,t.next)}function yg(n,e){let t=e,i=n.x,s=n.y,r=-1/0,o;if(lr(n,t))return t;do{if(lr(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=i&&d>r&&(r=d,o=t.x<t.next.x?t:t.next,d===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Cf(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let d=Math.abs(s-t.y)/(i-t.x);co(t,n)&&(d<h||d===h&&(t.x>o.x||t.x===o.x&&vg(o,t)))&&(o=t,h=d)}t=t.next}while(t!==a);return o}function vg(n,e){return Lt(n.prev,n,e.prev)<0&&Lt(e.next,n,n.next)<0}function bg(n,e,t,i){let s=n;do s.z===0&&(s.z=Rh(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Sg(s)}function Sg(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,t*=2}while(e>1);return n}function Rh(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Mg(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Cf(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function Or(n,e,t,i,s,r,o,a){return!(n===o&&e===a)&&Cf(n,e,t,i,s,r,o,a)}function wg(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Eg(n,e)&&(co(n,e)&&co(e,n)&&Tg(n,e)&&(Lt(n.prev,n,e.prev)||Lt(n,e.prev,e))||lr(n,e)&&Lt(n.prev,n,n.next)>0&&Lt(e.prev,e,e.next)>0)}function Lt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function lr(n,e){return n.x===e.x&&n.y===e.y}function Pf(n,e,t,i){let s=Ua(Lt(n,e,t)),r=Ua(Lt(n,e,i)),o=Ua(Lt(t,i,n)),a=Ua(Lt(t,i,e));return!!(s!==r&&o!==a||s===0&&Fa(n,t,e)||r===0&&Fa(n,i,e)||o===0&&Fa(t,n,i)||a===0&&Fa(t,e,i))}function Fa(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Ua(n){return n>0?1:n<0?-1:0}function Eg(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Pf(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function co(n,e){return Lt(n.prev,n,n.next)<0?Lt(n,e,n.next)>=0&&Lt(n,n.prev,e)>=0:Lt(n,e,n.prev)<0||Lt(n,n.next,e)<0}function Tg(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function If(n,e){let t=Ch(n.i,n.x,n.y),i=Ch(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Fd(n,e,t,i){let s=Ch(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ho(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Ch(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ag(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Ph=class{static triangulate(e,t,i=2){return ug(e,t,i)}},In=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Ud(e),kd(i,e);let o=e.length;t.forEach(Ud);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,kd(i,t[l]);let a=Ph.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Ud(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function kd(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var uo=class n extends Rt{constructor(e=new vs([new de(.5,.5),new de(-.5,.5),new de(-.5,-.5),new de(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new st(s,3)),this.setAttribute("uv",new st(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:Rg,T,v=!1,w,y,C,_;if(m){T=m.getSpacedPoints(h),v=!0,u=!1;let ie=m.isCatmullRomCurve3?m.closed:!1;w=m.computeFrenetFrames(h,ie),y=new U,C=new U,_=new U}u||(p=0,f=0,g=0,x=0);let E=a.extractPoints(c),I=E.shape,F=E.holes;if(!In.isClockWise(I)){I=I.reverse();for(let ie=0,ce=F.length;ie<ce;ie++){let fe=F[ie];In.isClockWise(fe)&&(F[ie]=fe.reverse())}}function X(ie){let fe=10000000000000001e-36,ge=ie[0];for(let Me=1;Me<=ie.length;Me++){let ke=Me%ie.length,Fe=ie[ke],Je=Fe.x-ge.x,Ke=Fe.y-ge.y,z=Je*Je+Ke*Ke,ft=Math.max(Math.abs(Fe.x),Math.abs(Fe.y),Math.abs(ge.x),Math.abs(ge.y)),rt=fe*ft*ft;if(z<=rt){ie.splice(ke,1),Me--;continue}ge=Fe}}X(I),F.forEach(X);let b=F.length,R=I;for(let ie=0;ie<b;ie++){let ce=F[ie];I=I.concat(ce)}function L(ie,ce,fe){return ce||et("ExtrudeGeometry: vec does not exist"),ie.clone().addScaledVector(ce,fe)}let P=I.length;function O(ie,ce,fe){let ge,Me,ke,Fe=ie.x-ce.x,Je=ie.y-ce.y,Ke=fe.x-ie.x,z=fe.y-ie.y,ft=Fe*Fe+Je*Je,rt=Fe*z-Je*Ke;if(Math.abs(rt)>Number.EPSILON){let D=Math.sqrt(ft),S=Math.sqrt(Ke*Ke+z*z),q=ce.x-Je/D,J=ce.y+Fe/D,ne=fe.x-z/S,ye=fe.y+Ke/S,we=((ne-q)*z-(ye-J)*Ke)/(Fe*z-Je*Ke);ge=q+Fe*we-ie.x,Me=J+Je*we-ie.y;let se=ge*ge+Me*Me;if(se<=2)return new de(ge,Me);ke=Math.sqrt(se/2)}else{let D=!1;Fe>Number.EPSILON?Ke>Number.EPSILON&&(D=!0):Fe<-Number.EPSILON?Ke<-Number.EPSILON&&(D=!0):Math.sign(Je)===Math.sign(z)&&(D=!0),D?(ge=-Je,Me=Fe,ke=Math.sqrt(ft)):(ge=Fe,Me=Je,ke=Math.sqrt(ft/2))}return new de(ge/ke,Me/ke)}let N=[];for(let ie=0,ce=R.length,fe=ce-1,ge=ie+1;ie<ce;ie++,fe++,ge++)fe===ce&&(fe=0),ge===ce&&(ge=0),N[ie]=O(R[ie],R[fe],R[ge]);let k=[],H,Q=N.concat();for(let ie=0,ce=b;ie<ce;ie++){let fe=F[ie];H=[];for(let ge=0,Me=fe.length,ke=Me-1,Fe=ge+1;ge<Me;ge++,ke++,Fe++)ke===Me&&(ke=0),Fe===Me&&(Fe=0),H[ge]=O(fe[ge],fe[ke],fe[Fe]);k.push(H),Q=Q.concat(H)}let Y;if(p===0)Y=In.triangulateShape(R,F);else{let ie=[],ce=[];for(let fe=0;fe<p;fe++){let ge=fe/p,Me=f*Math.cos(ge*Math.PI/2),ke=g*Math.sin(ge*Math.PI/2)+x;for(let Fe=0,Je=R.length;Fe<Je;Fe++){let Ke=L(R[Fe],N[Fe],ke);re(Ke.x,Ke.y,-Me),ge===0&&ie.push(Ke)}for(let Fe=0,Je=b;Fe<Je;Fe++){let Ke=F[Fe];H=k[Fe];let z=[];for(let ft=0,rt=Ke.length;ft<rt;ft++){let D=L(Ke[ft],H[ft],ke);re(D.x,D.y,-Me),ge===0&&z.push(D)}ge===0&&ce.push(z)}}Y=In.triangulateShape(ie,ce)}let be=Y.length,ue=g+x;for(let ie=0;ie<P;ie++){let ce=u?L(I[ie],Q[ie],ue):I[ie];v?(C.copy(w.normals[0]).multiplyScalar(ce.x),y.copy(w.binormals[0]).multiplyScalar(ce.y),_.copy(T[0]).add(C).add(y),re(_.x,_.y,_.z)):re(ce.x,ce.y,0)}for(let ie=1;ie<=h;ie++)for(let ce=0;ce<P;ce++){let fe=u?L(I[ce],Q[ce],ue):I[ce];v?(C.copy(w.normals[ie]).multiplyScalar(fe.x),y.copy(w.binormals[ie]).multiplyScalar(fe.y),_.copy(T[ie]).add(C).add(y),re(_.x,_.y,_.z)):re(fe.x,fe.y,d/h*ie)}for(let ie=p-1;ie>=0;ie--){let ce=ie/p,fe=f*Math.cos(ce*Math.PI/2),ge=g*Math.sin(ce*Math.PI/2)+x;for(let Me=0,ke=R.length;Me<ke;Me++){let Fe=L(R[Me],N[Me],ge);re(Fe.x,Fe.y,d+fe)}for(let Me=0,ke=F.length;Me<ke;Me++){let Fe=F[Me];H=k[Me];for(let Je=0,Ke=Fe.length;Je<Ke;Je++){let z=L(Fe[Je],H[Je],ge);v?re(z.x,z.y+T[h-1].y,T[h-1].x+fe):re(z.x,z.y,d+fe)}}}me(),$();function me(){let ie=s.length/3;if(u){let ce=0,fe=P*ce;for(let ge=0;ge<be;ge++){let Me=Y[ge];oe(Me[2]+fe,Me[1]+fe,Me[0]+fe)}ce=h+p*2,fe=P*ce;for(let ge=0;ge<be;ge++){let Me=Y[ge];oe(Me[0]+fe,Me[1]+fe,Me[2]+fe)}}else{for(let ce=0;ce<be;ce++){let fe=Y[ce];oe(fe[2],fe[1],fe[0])}for(let ce=0;ce<be;ce++){let fe=Y[ce];oe(fe[0]+P*h,fe[1]+P*h,fe[2]+P*h)}}i.addGroup(ie,s.length/3-ie,0)}function $(){let ie=s.length/3,ce=0;Z(R,ce),ce+=R.length;for(let fe=0,ge=F.length;fe<ge;fe++){let Me=F[fe];Z(Me,ce),ce+=Me.length}i.addGroup(ie,s.length/3-ie,1)}function Z(ie,ce){let fe=ie.length;for(;--fe>=0;){let ge=fe,Me=fe-1;Me<0&&(Me=ie.length-1);for(let ke=0,Fe=h+p*2;ke<Fe;ke++){let Je=P*ke,Ke=P*(ke+1),z=ce+ge+Je,ft=ce+Me+Je,rt=ce+Me+Ke,D=ce+ge+Ke;he(z,ft,rt,D)}}}function re(ie,ce,fe){l.push(ie),l.push(ce),l.push(fe)}function oe(ie,ce,fe){Se(ie),Se(ce),Se(fe);let ge=s.length/3,Me=M.generateTopUV(i,s,ge-3,ge-2,ge-1);Be(Me[0]),Be(Me[1]),Be(Me[2])}function he(ie,ce,fe,ge){Se(ie),Se(ce),Se(ge),Se(ce),Se(fe),Se(ge);let Me=s.length/3,ke=M.generateSideWallUV(i,s,Me-6,Me-3,Me-2,Me-1);Be(ke[0]),Be(ke[1]),Be(ke[3]),Be(ke[1]),Be(ke[2]),Be(ke[3])}function Se(ie){s.push(l[ie*3+0]),s.push(l[ie*3+1]),s.push(l[ie*3+2])}function Be(ie){r.push(ie.x),r.push(ie.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Cg(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ah[s.type]().fromJSON(s)),new n(i,e.options)}},Rg={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new de(r,o),new de(a,l),new de(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],d=e[i*3+2],u=e[s*3],f=e[s*3+1],g=e[s*3+2],x=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new de(o,1-l),new de(c,1-d),new de(u,1-g),new de(x,1-m)]:[new de(a,1-l),new de(h,1-d),new de(f,1-g),new de(p,1-m)]}};function Cg(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var fo=class n extends el{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var po=class n extends Rt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,d=e/a,u=t/l,f=[],g=[],x=[],p=[];for(let m=0;m<h;m++){let M=m*u-o;for(let T=0;T<c;T++){let v=T*d-r;g.push(v,-M,0),x.push(0,0,1),p.push(T/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<a;M++){let T=M+c*m,v=M+c*(m+1),w=M+1+c*(m+1),y=M+1+c*m;f.push(T,v,y),f.push(v,w,y)}this.setIndex(f),this.setAttribute("position",new st(g,3)),this.setAttribute("normal",new st(x,3)),this.setAttribute("uv",new st(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var mo=class n extends Rt{constructor(e=new vs([new de(0,.5),new de(-.5,-.5),new de(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new st(s,3)),this.setAttribute("normal",new st(r,3)),this.setAttribute("uv",new st(o,2));function c(h){let d=s.length/3,u=h.extractPoints(t),f=u.shape,g=u.holes;In.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,m=g.length;p<m;p++){let M=g[p];In.isClockWise(M)===!0&&(g[p]=M.reverse())}let x=In.triangulateShape(f,g);for(let p=0,m=g.length;p<m;p++){let M=g[p];f=f.concat(M)}for(let p=0,m=f.length;p<m;p++){let M=f[p];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let p=0,m=x.length;p<m;p++){let M=x[p],T=M[0]+d,v=M[1]+d,w=M[2]+d;i.push(T,v,w),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Pg(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];i.push(o)}return new n(i,e.curveSegments)}};function Pg(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var li=class n extends Rt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new U,u=new U,f=[],g=[],x=[],p=[];for(let m=0;m<=i;m++){let M=[],T=m/i,v=o+T*a,w=e*Math.cos(v),y=Math.sqrt(e*e-w*w),C=0;m===0&&o===0?C=.5/t:m===i&&l===Math.PI&&(C=-.5/t);for(let _=0;_<=t;_++){let E=_/t,I=s+E*r;d.x=-y*Math.cos(I),d.y=w,d.z=y*Math.sin(I),g.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),p.push(E+C,1-T),M.push(c++)}h.push(M)}for(let m=0;m<i;m++)for(let M=0;M<t;M++){let T=h[m][M+1],v=h[m][M],w=h[m+1][M],y=h[m+1][M+1];(m!==0||o>0)&&f.push(T,v,y),(m!==i-1||l<Math.PI)&&f.push(v,w,y)}this.setIndex(f),this.setAttribute("position",new st(g,3)),this.setAttribute("normal",new st(x,3)),this.setAttribute("uv",new st(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var go=class n extends Rt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new U,f=new U,g=new U;for(let x=0;x<=i;x++){let p=o+x/i*a;for(let m=0;m<=s;m++){let M=m/s*r;f.x=(e+t*Math.cos(p))*Math.cos(M),f.y=(e+t*Math.cos(p))*Math.sin(M),f.z=t*Math.sin(p),c.push(f.x,f.y,f.z),u.x=e*Math.cos(M),u.y=e*Math.sin(M),g.subVectors(f,u).normalize(),h.push(g.x,g.y,g.z),d.push(m/s),d.push(x/i)}}for(let x=1;x<=i;x++)for(let p=1;p<=s;p++){let m=(s+1)*x+p-1,M=(s+1)*(x-1)+p-1,T=(s+1)*(x-1)+p,v=(s+1)*x+p;l.push(m,M,v),l.push(M,T,v)}this.setIndex(l),this.setAttribute("position",new st(c,3)),this.setAttribute("normal",new st(h,3)),this.setAttribute("uv",new st(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function As(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Od(s))s.isRenderTargetTexture?(Qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Od(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function hn(n){let e={};for(let t=0;t<n.length;t++){let i=As(n[t]);for(let s in i)e[s]=i[s]}return e}function Od(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Ig(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function tu(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}var Un={clone:As,merge:hn},Lg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pt=class extends Pi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lg,this.fragmentShader=Dg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=As(e.uniforms),this.uniformsGroups=Ig(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new tt().setHex(s.value);break;case"v2":this.uniforms[i].value=new de().fromArray(s.value);break;case"v3":this.uniforms[i].value=new U().fromArray(s.value);break;case"v4":this.uniforms[i].value=new At().fromArray(s.value);break;case"m3":this.uniforms[i].value=new it().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Oe().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},cr=class extends Pt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ci=class extends Pi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wo,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ci,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},_o=class extends ci{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new de(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ot(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new tt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new tt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new tt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var xo=class extends Pi{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wo,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}};var hr=class extends Pi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ff,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},al=class extends Pi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ys(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function bh(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var ji=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ll=class extends ji{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wh,endingEnd:wh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Eh:r=e,a=2*t-i;break;case Th:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Eh:o=e,l=2*i-t;break;case Th:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(i-t)/(s-t),x=g*g,p=x*g,m=-u*p+2*u*x-u*g,M=(1+u)*p+(-1.5-2*u)*x+(-.5+u)*g+1,T=(-1-f)*p+(1.5+f)*x+.5*g,v=f*p-f*x;for(let w=0;w!==a;++w)r[w]=m*o[h+w]+M*o[c+w]+T*o[l+w]+v*o[d+w];return r}},cl=class extends ji{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(s-t),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},hl=class extends ji{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ul=class extends ji{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(i-t)/(s-t),x=1-g;for(let p=0;p!==a;++p)r[p]=o[c+p]*x+o[l+p]*g;return r}let u=a*2,f=e-1;for(let g=0;g!==a;++g){let x=o[c+g],p=o[l+g],m=f*u+g*2,M=d[m],T=d[m+1],v=e*u+g*2,w=h[v],y=h[v+1],C=Fg(i,t,M,w,s);r[g]=Lf(C,x,T,y,p)}return r}};function Lf(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Ng(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Fg(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let a=Lf(r,e,t,i,s)-n;if(Math.abs(a)<1e-10)break;let l=Ng(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Mn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ys(t,this.TimeBufferType),this.values=Ys(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ys(e.times,Array),values:Ys(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),bh(e.settings)&&(i.settings={inTangents:Ys(e.settings.inTangents,Array),outTangents:Ys(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new hl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new cl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ll(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ul(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Gr:t=this.InterpolantFactoryMethodDiscrete;break;case Za:t=this.InterpolantFactoryMethodLinear;break;case Ba:t=this.InterpolantFactoryMethodSmooth;break;case Mh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Qe("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Gr;case this.InterpolantFactoryMethodLinear:return Za;case this.InterpolantFactoryMethodSmooth:return Ba;case this.InterpolantFactoryMethodBezier:return Mh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;bh(this.settings)&&(Bd(this.settings.inTangents,e),Bd(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(et("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(et("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){et("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){et("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Sm(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){et("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ba,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let d=a*i,u=d-i,f=d+i;for(let g=0;g!==i;++g){let x=t[d+g];if(x!==t[u+g]||x!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*i,u=o*i;for(let f=0;f!==i;++f)t[u+f]=t[d+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,bh(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Bd(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Mn.prototype.ValueTypeName="";Mn.prototype.TimeBufferType=Float32Array;Mn.prototype.ValueBufferType=Float32Array;Mn.prototype.DefaultInterpolation=Za;var Ki=class extends Mn{constructor(e,t,i){super(e,t,i)}};Ki.prototype.ValueTypeName="bool";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=Gr;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var dl=class extends Mn{constructor(e,t,i,s){super(e,t,i,s)}};dl.prototype.ValueTypeName="color";var fl=class extends Mn{constructor(e,t,i,s){super(e,t,i,s)}};fl.prototype.ValueTypeName="number";var pl=class extends ji{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)mn.slerpFlat(r,0,o,c-a,o,c,l);return r}},yo=class extends Mn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new pl(this.times,this.values,this.getValueSize(),e)}};yo.prototype.ValueTypeName="quaternion";yo.prototype.InterpolantFactoryMethodSmooth=void 0;var Qi=class extends Mn{constructor(e,t,i){super(e,t,i)}};Qi.prototype.ValueTypeName="string";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=Gr;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var ml=class extends Mn{constructor(e,t,i,s){super(e,t,i,s)}};ml.prototype.ValueTypeName="vector";var gl=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Df=new gl,_l=class{constructor(e){this.manager=e!==void 0?e:Df,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};_l.DEFAULT_MATERIAL_NAME="__DEFAULT";var ur=class extends an{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new tt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},vo=class extends ur{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.groundColor=new tt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Sh=new Oe,zd=new U,Hd=new U,bo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.mapType=cn,this.map=null,this.mapPass=null,this.matrix=new Oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new or,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new At(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;zd.setFromMatrixPosition(e.matrixWorld),t.position.copy(zd),Hd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Hd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Sh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Sh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===er||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Sh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ka=new U,Oa=new mn,ii=new U,So=class extends an{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Oe,this.projectionMatrix=new Oe,this.projectionMatrixInverse=new Oe,this.coordinateSystem=qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ka,Oa,ii),ii.x===1&&ii.y===1&&ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ka,Oa,ii.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(ka,Oa,ii),ii.x===1&&ii.y===1&&ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ka,Oa,ii.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},$i=new U,Vd=new de,Gd=new de,Kt=class extends So{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=nr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Br*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return nr*2*Math.atan(Math.tan(Br*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){$i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set($i.x,$i.y).multiplyScalar(-e/$i.z),$i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set($i.x,$i.y).multiplyScalar(-e/$i.z)}getViewSize(e,t){return this.getViewBounds(e,Vd,Gd),t.subVectors(Gd,Vd)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Br*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Ih=class extends bo{constructor(){super(new Kt(90,1,.5,500)),this.isPointLightShadow=!0}},Mo=class extends ur{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Ih}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},es=class extends So{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Lh=class extends bo{constructor(){super(new es(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},wo=class extends ur{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.target=new an,this.shadow=new Lh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Zs=-90,Js=1,xl=class extends an{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Kt(Zs,Js,e,t);s.layers=this.layers,this.add(s);let r=new Kt(Zs,Js,e,t);r.layers=this.layers,this.add(r);let o=new Kt(Zs,Js,e,t);o.layers=this.layers,this.add(o);let a=new Kt(Zs,Js,e,t);a.layers=this.layers,this.add(a);let l=new Kt(Zs,Js,e,t);l.layers=this.layers,this.add(l);let c=new Kt(Zs,Js,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===qn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===er)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},yl=class extends Kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Eo=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Ug.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Ug(){this._document.hidden===!1&&this.reset()}var nu="\\[\\]\\.:\\/",kg=new RegExp("["+nu+"]","g"),iu="[^"+nu+"]",Og="[^"+nu.replace("\\.","")+"]",Bg=/((?:WC+[\/:])*)/.source.replace("WC",iu),zg=/(WCOD+)?/.source.replace("WCOD",Og),Hg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",iu),Vg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",iu),Gg=new RegExp("^"+Bg+zg+Hg+Vg+"$"),Wg=["material","materials","bones","map"],Dh=class{constructor(e,t,i){let s=i||Et.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Et=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(kg,"")}static parseTrackName(e){let t=Gg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Wg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Qe("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){et("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){et("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){et("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){et("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){et("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;et("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Et.Composite=Dh;Et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Et.prototype.GetterByBindingType=[Et.prototype._getValue_direct,Et.prototype._getValue_array,Et.prototype._getValue_arrayElement,Et.prototype._getValue_toArray];Et.prototype.SetterByBindingTypeAndVersioning=[[Et.prototype._setValue_direct,Et.prototype._setValue_direct_setNeedsUpdate,Et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_array,Et.prototype._setValue_array_setNeedsUpdate,Et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_arrayElement,Et.prototype._setValue_arrayElement_setNeedsUpdate,Et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_fromArray,Et.prototype._setValue_fromArray_setNeedsUpdate,Et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var JS=new Float32Array(1);var Wd=new Oe,To=class{constructor(e,t,i=0,s=1/0){this.ray=new xs(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new sr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):et("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Wd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Wd),this}intersectObject(e,t=!0,i=[]){return Nh(e,this,i,t),i.sort(Xd),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Nh(e[s],this,i,t);return i.sort(Xd),i}};function Xd(n,e){return n.distance-e.distance}function Nh(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Nh(r[o],e,t,!0)}}var dr=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=ot(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(ot(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Fh=class n{static{n.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};var Ao=class extends $n{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function su(n,e,t,i){let s=Xg(i);switch(t){case Yh:return n*e;case Al:return n*e/s.components*s.byteLength;case Rl:return n*e/s.components*s.byteLength;case os:return n*e*2/s.components*s.byteLength;case Cl:return n*e*2/s.components*s.byteLength;case Zh:return n*e*3/s.components*s.byteLength;case xn:return n*e*4/s.components*s.byteLength;case Pl:return n*e*4/s.components*s.byteLength;case Oo:case Bo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case zo:case Ho:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ll:case Nl:return Math.max(n,16)*Math.max(e,8)/4;case Il:case Dl:return Math.max(n,8)*Math.max(e,8)/2;case Fl:case Ul:case Ol:case Bl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case kl:case Vo:case zl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Hl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Vl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Gl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Wl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Xl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case ql:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case $l:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Yl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Zl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Jl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case jl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Kl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ql:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case ec:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case tc:case nc:case ic:return Math.ceil(n/4)*Math.ceil(e/4)*16;case sc:case rc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Go:case oc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Xg(n){switch(n){case cn:case Wh:return{byteLength:1,components:1};case mr:case Xh:case qt:return{byteLength:2,components:1};case El:case Tl:return{byteLength:2,components:4};case Zn:case wl:case Fn:return{byteLength:4,components:1};case qh:case $h:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?Qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function tp(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function $g(n){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,d=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,c){let h=l.array,d=l.updateRanges;if(n.bindBuffer(c,a),d.length===0)n.bufferSubData(c,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){let g=d[u],x=d[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){let x=d[f];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Yg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zg=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Jg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,e0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,t0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,n0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,i0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,s0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,r0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,o0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,a0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,l0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,c0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,h0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,u0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,d0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,f0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,p0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,m0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,g0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,_0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,x0=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,y0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,v0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,b0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,S0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,M0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,w0="gl_FragColor = linearToOutputTexel( gl_FragColor );",E0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,T0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,A0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,R0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,C0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,P0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,I0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,L0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,D0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,N0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,F0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,U0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,k0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,O0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,B0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,z0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,H0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,V0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,G0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,W0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,X0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,q0=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,$0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Y0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Z0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,J0=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,j0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,K0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Q0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,t_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,n_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,i_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,s_=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,r_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,o_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,a_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,l_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,c_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,h_=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,u_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,d_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,f_=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,p_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,m_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,__=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,x_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,y_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,v_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,b_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,S_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,M_=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,w_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,E_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,T_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,A_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,R_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,C_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,P_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,I_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,L_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,D_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,N_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,F_=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,U_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,k_=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,O_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,B_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,z_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,H_=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,V_=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,G_=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,W_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,X_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,q_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,$_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Y_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Z_=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,j_=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,K_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Q_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ex=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,tx=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,nx=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,ix=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ox=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ax=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,lx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,cx=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hx=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ux=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dx=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,fx=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,px=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,mx=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,gx=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,_x=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xx=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,yx=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vx=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,bx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Sx=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Mx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,wx=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ex=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Tx=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ax=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ct={alphahash_fragment:Yg,alphahash_pars_fragment:Zg,alphamap_fragment:Jg,alphamap_pars_fragment:jg,alphatest_fragment:Kg,alphatest_pars_fragment:Qg,aomap_fragment:e0,aomap_pars_fragment:t0,batching_pars_vertex:n0,batching_vertex:i0,begin_vertex:s0,beginnormal_vertex:r0,bsdfs:o0,iridescence_fragment:a0,bumpmap_pars_fragment:l0,clipping_planes_fragment:c0,clipping_planes_pars_fragment:h0,clipping_planes_pars_vertex:u0,clipping_planes_vertex:d0,color_fragment:f0,color_pars_fragment:p0,color_pars_vertex:m0,color_vertex:g0,common:_0,cube_uv_reflection_fragment:x0,defaultnormal_vertex:y0,displacementmap_pars_vertex:v0,displacementmap_vertex:b0,emissivemap_fragment:S0,emissivemap_pars_fragment:M0,colorspace_fragment:w0,colorspace_pars_fragment:E0,envmap_fragment:T0,envmap_common_pars_fragment:A0,envmap_pars_fragment:R0,envmap_pars_vertex:C0,envmap_physical_pars_fragment:z0,envmap_vertex:P0,fog_vertex:I0,fog_pars_vertex:L0,fog_fragment:D0,fog_pars_fragment:N0,gradientmap_pars_fragment:F0,lightmap_pars_fragment:U0,lights_lambert_fragment:k0,lights_lambert_pars_fragment:O0,lights_pars_begin:B0,lights_toon_fragment:H0,lights_toon_pars_fragment:V0,lights_phong_fragment:G0,lights_phong_pars_fragment:W0,lights_physical_fragment:X0,lights_physical_pars_fragment:q0,lights_fragment_begin:$0,lights_fragment_maps:Y0,lights_fragment_end:Z0,lightprobes_pars_fragment:J0,logdepthbuf_fragment:j0,logdepthbuf_pars_fragment:K0,logdepthbuf_pars_vertex:Q0,logdepthbuf_vertex:e_,map_fragment:t_,map_pars_fragment:n_,map_particle_fragment:i_,map_particle_pars_fragment:s_,metalnessmap_fragment:r_,metalnessmap_pars_fragment:o_,morphinstance_vertex:a_,morphcolor_vertex:l_,morphnormal_vertex:c_,morphtarget_pars_vertex:h_,morphtarget_vertex:u_,normal_fragment_begin:d_,normal_fragment_maps:f_,normal_pars_fragment:p_,normal_pars_vertex:m_,normal_vertex:g_,normalmap_pars_fragment:__,clearcoat_normal_fragment_begin:x_,clearcoat_normal_fragment_maps:y_,clearcoat_pars_fragment:v_,iridescence_pars_fragment:b_,opaque_fragment:S_,packing:M_,premultiplied_alpha_fragment:w_,project_vertex:E_,dithering_fragment:T_,dithering_pars_fragment:A_,roughnessmap_fragment:R_,roughnessmap_pars_fragment:C_,shadowmap_pars_fragment:P_,shadowmap_pars_vertex:I_,shadowmap_vertex:L_,shadowmask_pars_fragment:D_,skinbase_vertex:N_,skinning_pars_vertex:F_,skinning_vertex:U_,skinnormal_vertex:k_,specularmap_fragment:O_,specularmap_pars_fragment:B_,tonemapping_fragment:z_,tonemapping_pars_fragment:H_,transmission_fragment:V_,transmission_pars_fragment:G_,uv_pars_fragment:W_,uv_pars_vertex:X_,uv_vertex:q_,worldpos_vertex:$_,background_vert:Y_,background_frag:Z_,backgroundCube_vert:J_,backgroundCube_frag:j_,cube_vert:K_,cube_frag:Q_,depth_vert:ex,depth_frag:tx,distance_vert:nx,distance_frag:ix,equirect_vert:sx,equirect_frag:rx,linedashed_vert:ox,linedashed_frag:ax,meshbasic_vert:lx,meshbasic_frag:cx,meshlambert_vert:hx,meshlambert_frag:ux,meshmatcap_vert:dx,meshmatcap_frag:fx,meshnormal_vert:px,meshnormal_frag:mx,meshphong_vert:gx,meshphong_frag:_x,meshphysical_vert:xx,meshphysical_frag:yx,meshtoon_vert:vx,meshtoon_frag:bx,points_vert:Sx,points_frag:Mx,shadow_vert:wx,shadow_frag:Ex,sprite_vert:Tx,sprite_frag:Ax},Pe={common:{diffuse:{value:new tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new U},probesMax:{value:new U},probesResolution:{value:new U}},points:{diffuse:{value:new tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new tt(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},fi={basic:{uniforms:hn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:hn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new tt(0)},envMapIntensity:{value:1}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:hn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new tt(0)},specular:{value:new tt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:hn([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:hn([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new tt(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:hn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:hn([Pe.points,Pe.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:hn([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:hn([Pe.common,Pe.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:hn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:hn([Pe.sprite,Pe.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distance:{uniforms:hn([Pe.common,Pe.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distance_vert,fragmentShader:ct.distance_frag},shadow:{uniforms:hn([Pe.lights,Pe.fog,{color:{value:new tt(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};fi.physical={uniforms:hn([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new tt(0)},specularColor:{value:new tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};var cc={r:0,b:0,g:0},Rx=new Oe,np=new it;np.set(-1,0,0,0,1,0,0,0,1);function Cx(n,e,t,i,s,r){let o=new tt(0),a=s===!0?0:1,l,c,h=null,d=0,u=null;function f(M){let T=M.isScene===!0?M.background:null;if(T&&T.isTexture){let v=M.backgroundBlurriness>0;T=e.get(T,v)}return T}function g(M){let T=!1,v=f(M);v===null?p(o,a):v&&v.isColor&&(p(v,1),T=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(M,T){let v=f(T);v&&(v.isCubeTexture||v.mapping===Uo)?(c===void 0&&(c=new Ct(new Dn(1,1,1),new Pt({name:"BackgroundCubeMaterial",uniforms:As(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,y,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Rx.makeRotationFromEuler(T.backgroundRotation)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(np),c.material.toneMapped=ut.getTransfer(v.colorSpace)!==mt,(h!==v||d!==v.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=v,d=v.version,u=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Ct(new po(2,2),new Pt({name:"BackgroundMaterial",uniforms:As(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=ut.getTransfer(v.colorSpace)!==mt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||d!==v.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=v,d=v.version,u=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,T){M.getRGB(cc,tu(n)),t.buffers.color.setClear(cc.r,cc.g,cc.b,T,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,T=1){o.set(M),a=T,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(M){a=M,p(o,a)},render:g,addToRenderList:x,dispose:m}}function Px(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(F,B,X,b,R){let L=!1,P=d(F,b,X,B);r!==P&&(r=P,c(r.object)),L=f(F,b,X,R),L&&g(F,b,X,R),R!==null&&e.update(R,n.ELEMENT_ARRAY_BUFFER),(L||o)&&(o=!1,v(F,B,X,b),R!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(R).buffer))}function l(){return n.createVertexArray()}function c(F){return n.bindVertexArray(F)}function h(F){return n.deleteVertexArray(F)}function d(F,B,X,b){let R=b.wireframe===!0,L=i[B.id];L===void 0&&(L={},i[B.id]=L);let P=F.isInstancedMesh===!0?F.id:0,O=L[P];O===void 0&&(O={},L[P]=O);let N=O[X.id];N===void 0&&(N={},O[X.id]=N);let k=N[R];return k===void 0&&(k=u(l()),N[R]=k),k}function u(F){let B=[],X=[],b=[];for(let R=0;R<t;R++)B[R]=0,X[R]=0,b[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:X,attributeDivisors:b,object:F,attributes:{},index:null}}function f(F,B,X,b){let R=r.attributes,L=B.attributes,P=0,O=X.getAttributes();for(let N in O)if(O[N].location>=0){let H=R[N],Q=L[N];if(Q===void 0&&(N==="instanceMatrix"&&F.instanceMatrix&&(Q=F.instanceMatrix),N==="instanceColor"&&F.instanceColor&&(Q=F.instanceColor)),H===void 0||H.attribute!==Q||Q&&H.data!==Q.data)return!0;P++}return r.attributesNum!==P||r.index!==b}function g(F,B,X,b){let R={},L=B.attributes,P=0,O=X.getAttributes();for(let N in O)if(O[N].location>=0){let H=L[N];H===void 0&&(N==="instanceMatrix"&&F.instanceMatrix&&(H=F.instanceMatrix),N==="instanceColor"&&F.instanceColor&&(H=F.instanceColor));let Q={};Q.attribute=H,H&&H.data&&(Q.data=H.data),R[N]=Q,P++}r.attributes=R,r.attributesNum=P,r.index=b}function x(){let F=r.newAttributes;for(let B=0,X=F.length;B<X;B++)F[B]=0}function p(F){m(F,0)}function m(F,B){let X=r.newAttributes,b=r.enabledAttributes,R=r.attributeDivisors;X[F]=1,b[F]===0&&(n.enableVertexAttribArray(F),b[F]=1),R[F]!==B&&(n.vertexAttribDivisor(F,B),R[F]=B)}function M(){let F=r.newAttributes,B=r.enabledAttributes;for(let X=0,b=B.length;X<b;X++)B[X]!==F[X]&&(n.disableVertexAttribArray(X),B[X]=0)}function T(F,B,X,b,R,L,P){P===!0?n.vertexAttribIPointer(F,B,X,R,L):n.vertexAttribPointer(F,B,X,b,R,L)}function v(F,B,X,b){x();let R=b.attributes,L=X.getAttributes(),P=B.defaultAttributeValues;for(let O in L){let N=L[O];if(N.location>=0){let k=R[O];if(k===void 0&&(O==="instanceMatrix"&&F.instanceMatrix&&(k=F.instanceMatrix),O==="instanceColor"&&F.instanceColor&&(k=F.instanceColor)),k!==void 0){let H=k.normalized,Q=k.itemSize,Y=e.get(k);if(Y===void 0)continue;let be=Y.buffer,ue=Y.type,me=Y.bytesPerElement,$=ue===n.INT||ue===n.UNSIGNED_INT||k.gpuType===wl;if(k.isInterleavedBufferAttribute){let Z=k.data,re=Z.stride,oe=k.offset;if(Z.isInstancedInterleavedBuffer){for(let he=0;he<N.locationSize;he++)m(N.location+he,Z.meshPerAttribute);F.isInstancedMesh!==!0&&b._maxInstanceCount===void 0&&(b._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let he=0;he<N.locationSize;he++)p(N.location+he);n.bindBuffer(n.ARRAY_BUFFER,be);for(let he=0;he<N.locationSize;he++)T(N.location+he,Q/N.locationSize,ue,H,re*me,(oe+Q/N.locationSize*he)*me,$)}else{if(k.isInstancedBufferAttribute){for(let Z=0;Z<N.locationSize;Z++)m(N.location+Z,k.meshPerAttribute);F.isInstancedMesh!==!0&&b._maxInstanceCount===void 0&&(b._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let Z=0;Z<N.locationSize;Z++)p(N.location+Z);n.bindBuffer(n.ARRAY_BUFFER,be);for(let Z=0;Z<N.locationSize;Z++)T(N.location+Z,Q/N.locationSize,ue,H,Q*me,Q/N.locationSize*Z*me,$)}}else if(P!==void 0){let H=P[O];if(H!==void 0)switch(H.length){case 2:n.vertexAttrib2fv(N.location,H);break;case 3:n.vertexAttrib3fv(N.location,H);break;case 4:n.vertexAttrib4fv(N.location,H);break;default:n.vertexAttrib1fv(N.location,H)}}}}M()}function w(){E();for(let F in i){let B=i[F];for(let X in B){let b=B[X];for(let R in b){let L=b[R];for(let P in L)h(L[P].object),delete L[P];delete b[R]}}delete i[F]}}function y(F){if(i[F.id]===void 0)return;let B=i[F.id];for(let X in B){let b=B[X];for(let R in b){let L=b[R];for(let P in L)h(L[P].object),delete L[P];delete b[R]}}delete i[F.id]}function C(F){for(let B in i){let X=i[B];for(let b in X){let R=X[b];if(R[F.id]===void 0)continue;let L=R[F.id];for(let P in L)h(L[P].object),delete L[P];delete R[F.id]}}}function _(F){for(let B in i){let X=i[B],b=F.isInstancedMesh===!0?F.id:0,R=X[b];if(R!==void 0){for(let L in R){let P=R[L];for(let O in P)h(P[O].object),delete P[O];delete R[L]}delete X[b],Object.keys(X).length===0&&delete i[B]}}}function E(){I(),o=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:I,dispose:w,releaseStatesOfGeometry:y,releaseStatesOfObject:_,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:p,disableUnusedAttributes:M}}function Ix(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];t.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Lx(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==xn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let _=C===qt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==cn&&C!==Fn&&!_&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Qe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&u===!1&&Qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),y=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:M,maxVaryings:T,maxFragmentUniforms:v,maxSamples:w,samples:y}}function Dx(n){let e=this,t=null,i=0,s=!1,r=!1,o=new pn,a=new it,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,x=d.clipIntersection,p=d.clipShadows,m=n.get(d);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let M=r?0:i,T=M*4,v=m.clippingState||null;l.value=v,v=h(g,u,T,f);for(let w=0;w!==T;++w)v[w]=t[w];m.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,u,f,g){let x=d!==null?d.length:0,p=null;if(x!==0){if(p=l.value,g!==!0||p===null){let m=f+x*4,M=u.matrixWorldInverse;a.getNormalMatrix(M),(p===null||p.length<m)&&(p=new Float32Array(m));for(let T=0,v=f;T!==x;++T,v+=4)o.copy(d[T]).applyMatrix4(M,a),o.normal.toArray(p,v),p[v+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}var _r=4,Nx=6,Fx=20,Ux=256,Xo=new es,Nf=new tt,ru=null,ou=0,au=0,lu=!1,kx=new U,Rs=new U,yr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=kx}=r;ru=this._renderer.getRenderTarget(),ou=this._renderer.getActiveCubeFace(),au=this._renderer.getActiveMipmapLevel(),lu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(ru,ou,au),this._renderer.xr.enabled=lu,e.scissorTest=!1,gr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===is||e.mapping===Es?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ru=this._renderer.getRenderTarget(),ou=this._renderer.getActiveCubeFace(),au=this._renderer.getActiveMipmapLevel(),lu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Qt,minFilter:Qt,generateMipmaps:!1,type:qt,format:xn,colorSpace:Wr,depthBuffer:!1},s=Ff(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ff(e,t,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Ox(r)),this._blurMaterial=zx(r,e,t),this._ggxMaterial=Bx(r,e,t)}return s}_compileMaterial(e){let t=new Ct(new Rt,e);this._renderer.compile(t,Xo)}_sceneToCubeUV(e,t,i,s,r){let l=new Kt(90,1,t,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor(Nf),d.toneMapping=Yn,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ct(new Dn,new Ji({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1})));let x=this._backgroundBox,p=x.material,m=!1,M=e.background;M?M.isColor&&(p.color.copy(M),e.background=null,m=!0):(p.color.copy(Nf),m=!0);for(let T=0;T<6;T++){let v=T%3;v===0?(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[T],r.y,r.z)):v===1?(l.up.set(0,0,c[T]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[T],r.z)):(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[T]));let w=this._cubeSize;gr(s,v*w,T>2?w:0,w,w),d.setRenderTarget(s),m&&d.render(x,l),d.render(e,l)}d.toneMapping=f,d.autoClear=u,e.background=M}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===is||e.mapping===Es;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=kf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Uf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;gr(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,Xo)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=i}_applyGGXFilter(e,t,i){let s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[i];a.material=o;let l=o.uniforms,c=i/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),d=Math.sqrt(c*c-h*h),u=c*1.25,f=d*u,{_lodMax:g}=this,x=this._sizeLods[i],p=3*x*(i>g-_r?i-g+_r:0),m=4*(this._cubeSize-x);l.envMap.value=e.texture,l.roughness.value=f,l.mipInt.value=g-t,gr(r,p,m,3*x,2*x),s.setRenderTarget(r),s.render(a,Xo),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=g-i,gr(e,p,m,3*x,2*x),s.setRenderTarget(e),s.render(a,Xo)}_blur(e,t,i,s){let r=this._pingPongRenderTarget,o=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(e,r,t,i,o),this._blurPass(r,e,i,i,o)}_blurPass(e,t,i,s,r){let o=this._renderer,a=this._blurMaterial,l=this._lodMeshes[s];l.material=a;let c=a.uniforms;c.envMap.value=e.texture,c.sigma.value=r,c.mipInt.value=this._lodMax-i;let h=this._sizeLods[s],d=3*h*(s>this._lodMax-_r?s-this._lodMax+_r:0),u=4*(this._cubeSize-h);gr(t,d,u,3*h,2*h),o.setRenderTarget(t),o.render(l,Xo)}};function Ox(n){let e=[],t=[],i=n,s=n-_r+1+Nx;for(let r=0;r<s;r++){let o=Math.pow(2,i);e.push(o);let a=1/(o-2),l=-a,c=1+a,h=[l,l,c,l,c,c,l,l,c,c,l,c],d=6,u=6,f=3,g=new Float32Array(f*u*d),x=new Float32Array(f*u*d);for(let m=0;m<d;m++){let M=m%3*2/3-1,T=m>2?0:-1,v=[M,T,0,M+2/3,T,0,M+2/3,T+1,0,M,T,0,M+2/3,T+1,0,M,T+1,0];g.set(v,f*u*m);for(let w=0;w<u;w++){let y=h[w*2]*2-1,C=h[w*2+1]*2-1;m===0?Rs.set(1,C,y):m===1?Rs.set(-y,1,-C):m===2?Rs.set(-y,C,1):m===3?Rs.set(-1,C,-y):m===4?Rs.set(-y,-1,C):Rs.set(y,C,-1),Rs.toArray(x,(m*u+w)*f)}}let p=new Rt;p.setAttribute("position",new on(g,f)),p.setAttribute("outputDirection",new on(x,f)),t.push(new Ct(p,null)),i>_r&&i--}return{lodMeshes:t,sizeLods:e}}function Ff(n,e,t){let i=new Ut(n,e,t);return i.texture.mapping=Uo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function gr(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Bx(n,e,t){return new Pt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Ux,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:fc(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:kt,depthTest:!1,depthWrite:!1})}function zx(n,e,t){return new Pt({name:"SphericalGaussianBlur",defines:{SAMPLES:Fx,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:fc(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

				vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, outputDirection ) );
				vec3 bitangent = cross( outputDirection, tangent );

				// Truncate the kernel at three standard deviations or at the antipode.
				float thetaMax = min( 3.0 * sigma, PI );
				float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

				vec3 accumColor = vec3( 0.0 );
				float accumWeight = 0.0;

				for ( int i = 0; i < SAMPLES; i ++ ) {

					// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
					float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
					float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
					float phi = float( i ) * GOLDEN_ANGLE;

					vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
					vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

					// Correct the planar sample density to solid angle.
					float weight = sin( theta ) / theta;

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:kt,depthTest:!1,depthWrite:!1})}function Uf(){return new Pt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:fc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:kt,depthTest:!1,depthWrite:!1})}function kf(){return new Pt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:fc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:kt,depthTest:!1,depthWrite:!1})}function fc(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var uc=class extends Ut{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Qr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Dn(5,5,5),r=new Pt({name:"CubemapFromEquirect",uniforms:As(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:en,blending:kt});r.uniforms.tEquirect.value=t;let o=new Ct(s,r),a=t.minFilter;return t.minFilter===ss&&(t.minFilter=Qt),new xl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}};function Hx(n){let e=new WeakMap,t=new WeakMap,i=null;function s(u,f=!1){return u==null?null:f?o(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===bl||f===Sl)if(e.has(u)){let g=e.get(u).texture;return a(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let x=new uc(g.height);return x.fromEquirectangularTexture(n,u),e.set(u,x),u.addEventListener("dispose",c),a(x.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture){let f=u.mapping,g=f===bl||f===Sl,x=f===is||f===Es;if(g||x){let p=t.get(u),m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new yr(n)),p=g?i.fromEquirectangular(u,p):i.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),p.texture;if(p!==void 0)return p.texture;{let M=u.image;return g&&M&&M.height>0||x&&M&&l(M)?(i===null&&(i=new yr(n)),p=g?i.fromEquirectangular(u):i.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function a(u,f){return f===bl?u.mapping=is:f===Sl&&(u.mapping=Es),u}function l(u){let f=0,g=6;for(let x=0;x<g;x++)u[x]!==void 0&&f++;return f===g}function c(u){let f=u.target;f.removeEventListener("dispose",c);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function Vx(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&gs("WebGLRenderer: "+i+" extension not supported."),s}}}function Gx(n,e,t,i){let s={},r=new WeakMap;function o(d){let u=d.target;u.index!==null&&e.remove(u.index);for(let g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",o),delete s[u.id];let f=r.get(u);f&&(e.remove(f),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,t.memory.geometries++),u}function l(d){let u=d.attributes;for(let f in u)e.update(u[f],n.ARRAY_BUFFER)}function c(d){let u=[],f=d.index,g=d.attributes.position,x=0;if(g===void 0)return;if(f!==null){let M=f.array;x=f.version;for(let T=0,v=M.length;T<v;T+=3){let w=M[T+0],y=M[T+1],C=M[T+2];u.push(w,y,y,C,C,w)}}else{let M=g.array;x=g.version;for(let T=0,v=M.length/3-1;T<v;T+=3){let w=T+0,y=T+1,C=T+2;u.push(w,y,y,C,C,w)}}let p=new(g.count>=65535?Jr:Zr)(u,1);p.version=x;let m=r.get(d);m&&e.remove(m),r.set(d,p)}function h(d){let u=r.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function Wx(n,e,t){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,u){n.drawElements(i,u,r,d*o),t.update(u,i,1)}function c(d,u,f){f!==0&&(n.drawElementsInstanced(i,u,r,d*o,f),t.update(u,i,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,f);let x=0;for(let p=0;p<f;p++)x+=u[p];t.update(x,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Xx(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:et("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function qx(n,e,t){let i=new WeakMap,s=new At;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==d){let E=function(){C.dispose(),i.delete(a),a.removeEventListener("dispose",E)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],T=0;f===!0&&(T=1),g===!0&&(T=2),x===!0&&(T=3);let v=a.attributes.position.count*T,w=1;v>e.maxTextureSize&&(w=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let y=new Float32Array(v*w*4*d),C=new $r(y,v,w,d);C.type=Fn,C.needsUpdate=!0;let _=T*4;for(let I=0;I<d;I++){let F=p[I],B=m[I],X=M[I],b=v*w*4*I;for(let R=0;R<F.count;R++){let L=R*_;f===!0&&(s.fromBufferAttribute(F,R),y[b+L+0]=s.x,y[b+L+1]=s.y,y[b+L+2]=s.z,y[b+L+3]=0),g===!0&&(s.fromBufferAttribute(B,R),y[b+L+4]=s.x,y[b+L+5]=s.y,y[b+L+6]=s.z,y[b+L+7]=0),x===!0&&(s.fromBufferAttribute(X,R),y[b+L+8]=s.x,y[b+L+9]=s.y,y[b+L+10]=s.z,y[b+L+11]=X.itemSize===4?s.w:1)}}u={count:d,texture:C,size:new de(v,w)},i.set(a,u),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function $x(n,e,t,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var Yx={[Po]:"LINEAR_TONE_MAPPING",[Io]:"REINHARD_TONE_MAPPING",[Lo]:"CINEON_TONE_MAPPING",[Do]:"ACES_FILMIC_TONE_MAPPING",[Fo]:"AGX_TONE_MAPPING",[ws]:"NEUTRAL_TONE_MAPPING",[No]:"CUSTOM_TONE_MAPPING"};function Zx(n,e,t,i,s,r){let o=new Ut(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=new Rt;c.setAttribute("position",new st([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new st([0,2,0,0,2,0],2));let h=new cr({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new Ct(c,h),u=new es(-1,1,1,-1,0,1),f=null,g=null,x=!1,p,m=null,M=[],T=!1;this.setSize=function(v,w){o.setSize(v,w),a!==null&&a.setSize(v,w),l!==null&&l.setSize(v,w);for(let y=0;y<M.length;y++){let C=M[y];C.setSize&&C.setSize(v,w)}},this.setEffects=function(v){M=v,T=M.length>0&&M[0].isRenderPass===!0;let w=o.width,y=o.height;M.length>0&&a===null&&(a=new Ut(w,y,{type:qt,depthBuffer:!1,stencilBuffer:!1}),l=new Ut(w,y,{type:qt,depthBuffer:!1,stencilBuffer:!1}));for(let C=0;C<M.length;C++){let _=M[C];_.setSize&&_.setSize(w,y)}},this.begin=function(v,w){if(x||v.toneMapping===Yn&&M.length===0)return!1;if(m=w,w!==null){let y=w.width,C=w.height;(o.width!==y||o.height!==C)&&this.setSize(y,C)}return T===!1&&v.setRenderTarget(o),p=v.toneMapping,v.toneMapping=Yn,!0},this.hasRenderPass=function(){return T},this.end=function(v,w){v.toneMapping=p,x=!0;let y=o,C=a;for(let _=0;_<M.length;_++){let E=M[_];E.enabled!==!1&&(E.render(v,C,y,w),E.needsSwap!==!1&&(y=C,C=C===a?l:a))}if(f!==v.outputColorSpace||g!==v.toneMapping){f=v.outputColorSpace,g=v.toneMapping,h.defines={},ut.getTransfer(f)===mt&&(h.defines.SRGB_TRANSFER="");let _=Yx[g];_&&(h.defines[_]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=y.texture,v.setRenderTarget(m),v.render(d,u),m=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}var ip=new gn,uu=new ai(1,1),sp=new $r,rp=new Ka,op=new Qr,Of=[],Bf=[],zf=new Float32Array(16),Hf=new Float32Array(9),Vf=new Float32Array(4);function vr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Of[s];if(r===void 0&&(r=new Float32Array(s),Of[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Vt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Gt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function pc(n,e){let t=Bf[e];t===void 0&&(t=new Int32Array(e),Bf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Jx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function jx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;n.uniform2fv(this.addr,e),Gt(t,e)}}function Kx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Vt(t,e))return;n.uniform3fv(this.addr,e),Gt(t,e)}}function Qx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;n.uniform4fv(this.addr,e),Gt(t,e)}}function ey(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Vt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Gt(t,e)}else{if(Vt(t,i))return;Vf.set(i),n.uniformMatrix2fv(this.addr,!1,Vf),Gt(t,i)}}function ty(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Vt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Gt(t,e)}else{if(Vt(t,i))return;Hf.set(i),n.uniformMatrix3fv(this.addr,!1,Hf),Gt(t,i)}}function ny(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Vt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Gt(t,e)}else{if(Vt(t,i))return;zf.set(i),n.uniformMatrix4fv(this.addr,!1,zf),Gt(t,i)}}function iy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function sy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;n.uniform2iv(this.addr,e),Gt(t,e)}}function ry(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;n.uniform3iv(this.addr,e),Gt(t,e)}}function oy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;n.uniform4iv(this.addr,e),Gt(t,e)}}function ay(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function ly(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;n.uniform2uiv(this.addr,e),Gt(t,e)}}function cy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;n.uniform3uiv(this.addr,e),Gt(t,e)}}function hy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;n.uniform4uiv(this.addr,e),Gt(t,e)}}function uy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(uu.compareFunction=t.isReversedDepthBuffer()?lc:ac,r=uu):r=ip,t.setTexture2D(e||r,s)}function dy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||rp,s)}function fy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||op,s)}function py(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||sp,s)}function my(n){switch(n){case 5126:return Jx;case 35664:return jx;case 35665:return Kx;case 35666:return Qx;case 35674:return ey;case 35675:return ty;case 35676:return ny;case 5124:case 35670:return iy;case 35667:case 35671:return sy;case 35668:case 35672:return ry;case 35669:case 35673:return oy;case 5125:return ay;case 36294:return ly;case 36295:return cy;case 36296:return hy;case 35678:case 36198:case 36298:case 36306:case 35682:return uy;case 35679:case 36299:case 36307:return dy;case 35680:case 36300:case 36308:case 36293:return fy;case 36289:case 36303:case 36311:case 36292:return py}}function gy(n,e){n.uniform1fv(this.addr,e)}function _y(n,e){let t=vr(e,this.size,2);n.uniform2fv(this.addr,t)}function xy(n,e){let t=vr(e,this.size,3);n.uniform3fv(this.addr,t)}function yy(n,e){let t=vr(e,this.size,4);n.uniform4fv(this.addr,t)}function vy(n,e){let t=vr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function by(n,e){let t=vr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Sy(n,e){let t=vr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function My(n,e){n.uniform1iv(this.addr,e)}function wy(n,e){n.uniform2iv(this.addr,e)}function Ey(n,e){n.uniform3iv(this.addr,e)}function Ty(n,e){n.uniform4iv(this.addr,e)}function Ay(n,e){n.uniform1uiv(this.addr,e)}function Ry(n,e){n.uniform2uiv(this.addr,e)}function Cy(n,e){n.uniform3uiv(this.addr,e)}function Py(n,e){n.uniform4uiv(this.addr,e)}function Iy(n,e,t){let i=this.cache,s=e.length,r=pc(t,s);Vt(i,r)||(n.uniform1iv(this.addr,r),Gt(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=uu:o=ip;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Ly(n,e,t){let i=this.cache,s=e.length,r=pc(t,s);Vt(i,r)||(n.uniform1iv(this.addr,r),Gt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||rp,r[o])}function Dy(n,e,t){let i=this.cache,s=e.length,r=pc(t,s);Vt(i,r)||(n.uniform1iv(this.addr,r),Gt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||op,r[o])}function Ny(n,e,t){let i=this.cache,s=e.length,r=pc(t,s);Vt(i,r)||(n.uniform1iv(this.addr,r),Gt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||sp,r[o])}function Fy(n){switch(n){case 5126:return gy;case 35664:return _y;case 35665:return xy;case 35666:return yy;case 35674:return vy;case 35675:return by;case 35676:return Sy;case 5124:case 35670:return My;case 35667:case 35671:return wy;case 35668:case 35672:return Ey;case 35669:case 35673:return Ty;case 5125:return Ay;case 36294:return Ry;case 36295:return Cy;case 36296:return Py;case 35678:case 36198:case 36298:case 36306:case 35682:return Iy;case 35679:case 36299:case 36307:return Ly;case 35680:case 36300:case 36308:case 36293:return Dy;case 36289:case 36303:case 36311:case 36292:return Ny}}var du=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=my(t.type)}},fu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Fy(t.type)}},pu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},cu=/(\w+)(\])?(\[|\.)?/g;function Gf(n,e){n.seq.push(e),n.map[e.id]=e}function Uy(n,e,t){let i=n.name,s=i.length;for(cu.lastIndex=0;;){let r=cu.exec(i),o=cu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Gf(t,c===void 0?new du(a,n,e):new fu(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new pu(a),Gf(t,d)),t=d}}}var xr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);Uy(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Wf(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var ky=37297,Oy=0;function By(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Xf=new it;function zy(n){ut._getMatrix(Xf,ut.workingColorSpace,n);let e=`mat3( ${Xf.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(n)){case Xr:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return Qe("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function qf(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+By(n.getShaderSource(e),a)}else return r}function Hy(n,e){let t=zy(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var Vy={[Po]:"Linear",[Io]:"Reinhard",[Lo]:"Cineon",[Do]:"ACESFilmic",[Fo]:"AgX",[ws]:"Neutral",[No]:"Custom"};function Gy(n,e){let t=Vy[e];return t===void 0?(Qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var hc=new U;function Wy(){ut.getLuminanceCoefficients(hc);let n=hc.x.toFixed(4),e=hc.y.toFixed(4),t=hc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Xy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($o).join(`
`)}function qy(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function $y(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function $o(n){return n!==""}function $f(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Yf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Yy=/^[ \t]*#include +<([\w\d./]+)>/gm;function mu(n){return n.replace(Yy,Jy)}var Zy=new Map;function Jy(n,e){let t=ct[e];if(t===void 0){let i=Zy.get(e);if(i!==void 0)t=ct[i],Qe('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return mu(t)}var jy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zf(n){return n.replace(jy,Ky)}function Ky(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Jf(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Qy={[Ss]:"SHADOWMAP_TYPE_PCF",[fr]:"SHADOWMAP_TYPE_VSM"};function ev(n){return Qy[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var tv={[is]:"ENVMAP_TYPE_CUBE",[Es]:"ENVMAP_TYPE_CUBE",[Uo]:"ENVMAP_TYPE_CUBE_UV"};function nv(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":tv[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var iv={[Es]:"ENVMAP_MODE_REFRACTION"};function sv(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":iv[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var rv={[Vh]:"ENVMAP_BLENDING_MULTIPLY",[hf]:"ENVMAP_BLENDING_MIX",[uf]:"ENVMAP_BLENDING_ADD"};function ov(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":rv[n.combine]||"ENVMAP_BLENDING_NONE"}function av(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function lv(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=ev(t),c=nv(t),h=sv(t),d=ov(t),u=av(t),f=Xy(t),g=qy(r),x=s.createProgram(),p,m,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter($o).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter($o).join(`
`),m.length>0&&(m+=`
`)):(p=[Jf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($o).join(`
`),m=[Jf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Yn?"#define TONE_MAPPING":"",t.toneMapping!==Yn?ct.tonemapping_pars_fragment:"",t.toneMapping!==Yn?Gy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,Hy("linearToOutputTexel",t.outputColorSpace),Wy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter($o).join(`
`)),o=mu(o),o=$f(o,t),o=Yf(o,t),a=mu(a),a=$f(a,t),a=Yf(a,t),o=Zf(o),a=Zf(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===jh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===jh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let T=M+p+o,v=M+m+a,w=Wf(s,s.VERTEX_SHADER,T),y=Wf(s,s.FRAGMENT_SHADER,v);s.attachShader(x,w),s.attachShader(x,y),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function C(F){if(n.debug.checkShaderErrors){let B=s.getProgramInfoLog(x)||"",X=s.getShaderInfoLog(w)||"",b=s.getShaderInfoLog(y)||"",R=B.trim(),L=X.trim(),P=b.trim(),O=!0,N=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,w,y);else{let k=qf(s,w,"vertex"),H=qf(s,y,"fragment");et("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+R+`
`+k+`
`+H)}else R!==""?Qe("WebGLProgram: Program Info Log:",R):(L===""||P==="")&&(N=!1);N&&(F.diagnostics={runnable:O,programLog:R,vertexShader:{log:L,prefix:p},fragmentShader:{log:P,prefix:m}})}s.deleteShader(w),s.deleteShader(y),_=new xr(s,x),E=$y(s,x)}let _;this.getUniforms=function(){return _===void 0&&C(this),_};let E;this.getAttributes=function(){return E===void 0&&C(this),E};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(x,ky)),I},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Oy++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=y,this}var cv=0,gu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new _u(e),t.set(e,i)),i}},_u=class{constructor(e){this.id=cv++,this.code=e,this.usedTimes=0}};function hv(n){return n===os||n===Vo||n===Go}function uv(n,e,t,i,s,r){let o=new sr,a=new gu,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u=i.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(_){return l.add(_),_===0?"uv":`uv${_}`}function x(_,E,I,F,B,X){let b=F.fog,R=B.geometry,L=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?F.environment:null,P=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,O=e.get(_.envMap||L,P),N=O&&O.mapping===Uo?O.image.height:null,k=f[_.type];_.precision!==null&&(u=i.getMaxPrecision(_.precision),u!==_.precision&&Qe("WebGLProgram.getParameters:",_.precision,"not supported, using",u,"instead."));let H=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,Q=H!==void 0?H.length:0,Y=0;R.morphAttributes.position!==void 0&&(Y=1),R.morphAttributes.normal!==void 0&&(Y=2),R.morphAttributes.color!==void 0&&(Y=3);let be,ue,me,$;if(k){let bt=fi[k];be=bt.vertexShader,ue=bt.fragmentShader}else{be=_.vertexShader,ue=_.fragmentShader;let bt=a.getVertexShaderStage(_),gt=a.getFragmentShaderStage(_);a.update(_,bt,gt),me=bt.id,$=gt.id}let Z=n.getRenderTarget(),re=n.state.buffers.depth.getReversed(),oe=B.isInstancedMesh===!0,he=B.isBatchedMesh===!0,Se=!!_.map,Be=!!_.matcap,ie=!!O,ce=!!_.aoMap,fe=!!_.lightMap,ge=!!_.bumpMap&&_.wireframe===!1,Me=!!_.normalMap,ke=!!_.displacementMap,Fe=!!_.emissiveMap,Je=!!_.metalnessMap,Ke=!!_.roughnessMap,z=_.anisotropy>0,ft=_.clearcoat>0,rt=_.dispersion>0,D=_.retroreflectivity>0,S=_.iridescence>0,q=_.sheen>0,J=_.transmission>0,ne=z&&!!_.anisotropyMap,ye=ft&&!!_.clearcoatMap,we=ft&&!!_.clearcoatNormalMap,se=ft&&!!_.clearcoatRoughnessMap,le=S&&!!_.iridescenceMap,Ae=S&&!!_.iridescenceThicknessMap,$e=q&&!!_.sheenColorMap,Te=q&&!!_.sheenRoughnessMap,Ee=!!_.specularMap,Ge=!!_.specularColorMap,Ze=!!_.specularIntensityMap,nt=J&&!!_.transmissionMap,W=J&&!!_.thicknessMap,Re=!!_.gradientMap,ae=!!_.alphaMap,Ce=_.alphaTest>0,Ue=!!_.alphaHash,pe=!!_.extensions,je=Yn;_.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(je=n.toneMapping);let qe={shaderID:k,shaderType:_.type,shaderName:_.name,vertexShader:be,fragmentShader:ue,defines:_.defines,customVertexShaderID:me,customFragmentShaderID:$,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:u,batching:he,batchingColor:he&&B._colorsTexture!==null,instancing:oe,instancingColor:oe&&B.instanceColor!==null,instancingMorph:oe&&B.morphTexture!==null,outputColorSpace:Z===null?n.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:ut.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Se,matcap:Be,envMap:ie,envMapMode:ie&&O.mapping,envMapCubeUVHeight:N,aoMap:ce,lightMap:fe,bumpMap:ge,normalMap:Me,displacementMap:ke,emissiveMap:Fe,normalMapObjectSpace:Me&&_.normalMapType===pf,normalMapTangentSpace:Me&&_.normalMapType===Wo,packedNormalMap:Me&&_.normalMapType===Wo&&hv(_.normalMap.format),metalnessMap:Je,roughnessMap:Ke,anisotropy:z,anisotropyMap:ne,clearcoat:ft,clearcoatMap:ye,clearcoatNormalMap:we,clearcoatRoughnessMap:se,dispersion:rt,retroreflection:D,iridescence:S,iridescenceMap:le,iridescenceThicknessMap:Ae,sheen:q,sheenColorMap:$e,sheenRoughnessMap:Te,specularMap:Ee,specularColorMap:Ge,specularIntensityMap:Ze,transmission:J,transmissionMap:nt,thicknessMap:W,gradientMap:Re,opaque:_.transparent===!1&&_.blending===pr&&_.alphaToCoverage===!1,alphaMap:ae,alphaTest:Ce,alphaHash:Ue,combine:_.combine,mapUv:Se&&g(_.map.channel),aoMapUv:ce&&g(_.aoMap.channel),lightMapUv:fe&&g(_.lightMap.channel),bumpMapUv:ge&&g(_.bumpMap.channel),normalMapUv:Me&&g(_.normalMap.channel),displacementMapUv:ke&&g(_.displacementMap.channel),emissiveMapUv:Fe&&g(_.emissiveMap.channel),metalnessMapUv:Je&&g(_.metalnessMap.channel),roughnessMapUv:Ke&&g(_.roughnessMap.channel),anisotropyMapUv:ne&&g(_.anisotropyMap.channel),clearcoatMapUv:ye&&g(_.clearcoatMap.channel),clearcoatNormalMapUv:we&&g(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:se&&g(_.clearcoatRoughnessMap.channel),iridescenceMapUv:le&&g(_.iridescenceMap.channel),iridescenceThicknessMapUv:Ae&&g(_.iridescenceThicknessMap.channel),sheenColorMapUv:$e&&g(_.sheenColorMap.channel),sheenRoughnessMapUv:Te&&g(_.sheenRoughnessMap.channel),specularMapUv:Ee&&g(_.specularMap.channel),specularColorMapUv:Ge&&g(_.specularColorMap.channel),specularIntensityMapUv:Ze&&g(_.specularIntensityMap.channel),transmissionMapUv:nt&&g(_.transmissionMap.channel),thicknessMapUv:W&&g(_.thicknessMap.channel),alphaMapUv:ae&&g(_.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(Me||z),vertexNormals:!!R.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!R.attributes.uv&&(Se||ae),fog:!!b,useFog:_.fog===!0,fogExp2:!!b&&b.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||R.attributes.normal===void 0&&Me===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:re,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:Y,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:X.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:je,decodeVideoTexture:Se&&_.map.isVideoTexture===!0&&ut.getTransfer(_.map.colorSpace)===mt,decodeVideoTextureEmissive:Fe&&_.emissiveMap.isVideoTexture===!0&&ut.getTransfer(_.emissiveMap.colorSpace)===mt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===_n,flipSided:_.side===en,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:pe&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pe&&_.extensions.multiDraw===!0||he)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return qe.vertexUv1s=l.has(1),qe.vertexUv2s=l.has(2),qe.vertexUv3s=l.has(3),l.clear(),qe}function p(_){let E=[];if(_.shaderID?E.push(_.shaderID):(E.push(_.customVertexShaderID),E.push(_.customFragmentShaderID)),_.defines!==void 0)for(let I in _.defines)E.push(I),E.push(_.defines[I]);return _.isRawShaderMaterial===!1&&(m(E,_),M(E,_),E.push(n.outputColorSpace)),E.push(_.customProgramCacheKey),E.join()}function m(_,E){_.push(E.precision),_.push(E.outputColorSpace),_.push(E.envMapMode),_.push(E.envMapCubeUVHeight),_.push(E.mapUv),_.push(E.alphaMapUv),_.push(E.lightMapUv),_.push(E.aoMapUv),_.push(E.bumpMapUv),_.push(E.normalMapUv),_.push(E.displacementMapUv),_.push(E.emissiveMapUv),_.push(E.metalnessMapUv),_.push(E.roughnessMapUv),_.push(E.anisotropyMapUv),_.push(E.clearcoatMapUv),_.push(E.clearcoatNormalMapUv),_.push(E.clearcoatRoughnessMapUv),_.push(E.iridescenceMapUv),_.push(E.iridescenceThicknessMapUv),_.push(E.sheenColorMapUv),_.push(E.sheenRoughnessMapUv),_.push(E.specularMapUv),_.push(E.specularColorMapUv),_.push(E.specularIntensityMapUv),_.push(E.transmissionMapUv),_.push(E.thicknessMapUv),_.push(E.combine),_.push(E.fogExp2),_.push(E.sizeAttenuation),_.push(E.morphTargetsCount),_.push(E.morphAttributeCount),_.push(E.numSunLights),_.push(E.numDirLights),_.push(E.numPointLights),_.push(E.numSpotLights),_.push(E.numSpotLightMaps),_.push(E.numHemiLights),_.push(E.numRectAreaLights),_.push(E.numSunLightShadows),_.push(E.numDirLightShadows),_.push(E.numPointLightShadows),_.push(E.numSpotLightShadows),_.push(E.numSpotLightShadowsWithMaps),_.push(E.numLightProbes),_.push(E.shadowMapType),_.push(E.toneMapping),_.push(E.numClippingPlanes),_.push(E.numClipIntersection),_.push(E.depthPacking)}function M(_,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function T(_){let E=f[_.type],I;if(E){let F=fi[E];I=Un.clone(F.uniforms)}else I=_.uniforms;return I}function v(_,E){let I=h.get(E);return I!==void 0?++I.usedTimes:(I=new lv(n,E,_,s),c.push(I),h.set(E,I)),I}function w(_){if(--_.usedTimes===0){let E=c.indexOf(_);c[E]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function y(_){a.remove(_)}function C(){a.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:T,acquireProgram:v,releaseProgram:w,releaseShaderCache:y,programs:c,dispose:C}}function dv(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function fv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function jf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Kf(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,g,x,p,m){let M=n[e];return M===void 0?(M={id:u.id,object:u,geometry:f,material:g,materialVariant:o(u),groupOrder:x,renderOrder:u.renderOrder,z:p,group:m},n[e]=M):(M.id=u.id,M.object=u,M.geometry=f,M.material=g,M.materialVariant=o(u),M.groupOrder=x,M.renderOrder=u.renderOrder,M.z=p,M.group=m),e++,M}function l(u,f,g,x,p,m,M){M.reversedDepth===!0&&(p=-p);let T=a(u,f,g,x,p,m);g.transmission>0?i.push(T):g.transparent===!0?s.push(T):t.push(T)}function c(u,f,g,x,p,m){let M=a(u,f,g,x,p,m);g.transmission>0?i.unshift(M):g.transparent===!0?s.unshift(M):t.unshift(M)}function h(u,f){t.length>1&&t.sort(u||fv),i.length>1&&i.sort(f||jf),s.length>1&&s.sort(f||jf)}function d(){for(let u=e,f=n.length;u<f;u++){let g=n[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function pv(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Kf,n.set(i,[o])):s>=r.length?(o=new Kf,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function mv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new tt};break;case"SpotLight":t={position:new U,direction:new U,color:new tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new tt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new tt,groundColor:new tt};break;case"RectAreaLight":t={color:new tt,position:new U,halfWidth:new U,halfHeight:new U};break}return n[e.id]=t,t}}}function gv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var _v=0;function xv(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function yv(n){let e=new mv,t=gv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new U);let s=new U,r=new Oe,o=new Oe;function a(c){let h=0,d=0,u=0;for(let B=0;B<9;B++)i.probe[B].set(0,0,0);let f=0,g=0,x=0,p=0,m=0,M=0,T=0,v=0,w=0,y=0,C=0,_=0,E=0,I=0;c.sort(xv);for(let B=0,X=c.length;B<X;B++){let b=c[B],R=b.color,L=b.intensity,P=b.distance,O=null;if(b.shadow&&b.shadow.map&&(b.shadow.map.texture.format===os?O=b.shadow.map.texture:O=b.shadow.map.depthTexture||b.shadow.map.texture),b.isAmbientLight)h+=R.r*L,d+=R.g*L,u+=R.b*L;else if(b.isLightProbe){for(let N=0;N<9;N++)i.probe[N].addScaledVector(b.sh.coefficients[N],L);I++}else if(b.isSunLight){let N=e.get(b);if(N.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let k=b.shadow,H=t.get(b);H.shadowIntensity=k.intensity,H.shadowBias=k.bias,H.shadowNormalBias=k.normalBias,H.shadowRadius=k.radius,H.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),i.sunShadow[g]=H,i.sunShadowMap[g]=O;let Q=k.getViewportCount();for(let Y=0;Y<Q;Y++)i.sunShadowMatrix[x+Y]=k.getMatrix(Y),i.sunShadowCascade[x+Y]=k._cascadeData[Y];x+=Q,g++}i.sun[f]=N,f++}else if(b.isDirectionalLight){let N=e.get(b);if(N.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let k=b.shadow,H=t.get(b);H.shadowIntensity=k.intensity,H.shadowBias=k.bias,H.shadowNormalBias=k.normalBias,H.shadowRadius=k.radius,H.shadowMapSize=k.mapSize,i.directionalShadow[p]=H,i.directionalShadowMap[p]=O,i.directionalShadowMatrix[p]=b.shadow.matrix,w++}i.directional[p]=N,p++}else if(b.isSpotLight){let N=e.get(b);N.position.setFromMatrixPosition(b.matrixWorld),N.color.copy(R).multiplyScalar(L),N.distance=P,N.coneCos=Math.cos(b.angle),N.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),N.decay=b.decay,i.spot[M]=N;let k=b.shadow;if(b.map&&(i.spotLightMap[_]=b.map,_++,k.updateMatrices(b),b.castShadow&&E++),i.spotLightMatrix[M]=k.matrix,b.castShadow){let H=t.get(b);H.shadowIntensity=k.intensity,H.shadowBias=k.bias,H.shadowNormalBias=k.normalBias,H.shadowRadius=k.radius,H.shadowMapSize=k.mapSize,i.spotShadow[M]=H,i.spotShadowMap[M]=O,C++}M++}else if(b.isRectAreaLight){let N=e.get(b);N.color.copy(R).multiplyScalar(L),N.halfWidth.set(b.width*.5,0,0),N.halfHeight.set(0,b.height*.5,0),i.rectArea[T]=N,T++}else if(b.isPointLight){let N=e.get(b);if(N.color.copy(b.color).multiplyScalar(b.intensity),N.distance=b.distance,N.decay=b.decay,b.castShadow){let k=b.shadow,H=t.get(b);H.shadowIntensity=k.intensity,H.shadowBias=k.bias,H.shadowNormalBias=k.normalBias,H.shadowRadius=k.radius,H.shadowMapSize=k.mapSize,H.shadowCameraNear=k.camera.near,H.shadowCameraFar=k.camera.far,i.pointShadow[m]=H,i.pointShadowMap[m]=O,i.pointShadowMatrix[m]=b.shadow.matrix,y++}i.point[m]=N,m++}else if(b.isHemisphereLight){let N=e.get(b);N.skyColor.copy(b.color).multiplyScalar(L),N.groundColor.copy(b.groundColor).multiplyScalar(L),i.hemi[v]=N,v++}}T>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Pe.LTC_FLOAT_1,i.rectAreaLTC2=Pe.LTC_FLOAT_2):(i.rectAreaLTC1=Pe.LTC_HALF_1,i.rectAreaLTC2=Pe.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let F=i.hash;(F.sunLength!==f||F.directionalLength!==p||F.pointLength!==m||F.spotLength!==M||F.rectAreaLength!==T||F.hemiLength!==v||F.numSunShadows!==g||F.numDirectionalShadows!==w||F.numPointShadows!==y||F.numSpotShadows!==C||F.numSpotMaps!==_||F.numLightProbes!==I)&&(i.sun.length=f,i.directional.length=p,i.spot.length=M,i.rectArea.length=T,i.point.length=m,i.hemi.length=v,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=y,i.pointShadowMap.length=y,i.pointShadowMatrix.length=y,i.spotShadow.length=C,i.spotShadowMap.length=C,i.spotLightMatrix.length=C+_-E,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=I,F.sunLength=f,F.directionalLength=p,F.pointLength=m,F.spotLength=M,F.rectAreaLength=T,F.hemiLength=v,F.numSunShadows=g,F.numDirectionalShadows=w,F.numPointShadows=y,F.numSpotShadows=C,F.numSpotMaps=_,F.numLightProbes=I,i.version=_v++)}function l(c,h){let d=0,u=0,f=0,g=0,x=0,p=0,m=h.matrixWorldInverse;for(let M=0,T=c.length;M<T;M++){let v=c[M];if(v.isSunLight){let w=i.sun[d];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(m),d++}else if(v.isDirectionalLight){let w=i.directional[u];w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),u++}else if(v.isSpotLight){let w=i.spot[g];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),g++}else if(v.isRectAreaLight){let w=i.rectArea[x];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),w.halfWidth.set(v.width*.5,0,0),w.halfHeight.set(0,v.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),x++}else if(v.isPointLight){let w=i.point[f];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let w=i.hemi[p];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(m),p++}}}return{setup:a,setupView:l,state:i}}function Qf(n){let e=new yv(n),t=[],i=[],s=[];function r(u){d.camera=u,t.length=0,i.length=0,s.length=0}function o(u){t.push(u)}function a(u){i.push(u)}function l(u){s.push(u)}function c(){e.setup(t)}function h(u){e.setupView(t,u)}let d={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:c,setupLightsView:h,pushLight:o,pushShadow:a,pushLightProbeGrid:l}}function vv(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Qf(n),e.set(s,[a])):r>=o.length?(a=new Qf(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var bv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Mv=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],wv=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],ep=new Oe,qo=new U,hu=new U;function Ev(n,e,t){let i=new or,s=new de,r=new de,o=new At,a=new hr,l=new al,c={},h=t.maxTextureSize,d={[hi]:en,[en]:hi,[_n]:_n},u=new Pt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:bv,fragmentShader:Sv}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new Rt;g.setAttribute("position",new on(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ct(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ss;let m=this.type;this.render=function(y,C,_){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||y.length===0)return;this.type===Yd&&(Qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ss);let E=n.getRenderTarget(),I=n.getActiveCubeFace(),F=n.getActiveMipmapLevel(),B=n.state;B.setBlending(kt),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let X=m!==this.type;X&&C.traverse(function(b){b.material&&(Array.isArray(b.material)?b.material.forEach(R=>R.needsUpdate=!0):b.material.needsUpdate=!0)});for(let b=0,R=y.length;b<R;b++){let L=y[b],P=L.shadow;if(P===void 0){Qe("WebGLShadowMap:",L,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;s.copy(P.mapSize);let O=P.getFrameExtents();s.multiply(O),r.copy(P.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/O.x),s.x=r.x*O.x,P.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/O.y),s.y=r.y*O.y,P.mapSize.y=r.y));let N=n.state.buffers.depth.getReversed();if(P.camera._reversedDepth=N,P.map===null||X===!0){if(P.map!==null&&(P.map.depthTexture!==null&&(P.map.depthTexture.dispose(),P.map.depthTexture=null),P.map.dispose()),this.type===fr){if(L.isPointLight){Qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}P.map=new Ut(s.x,s.y,{format:os,type:qt,minFilter:Qt,magFilter:Qt,generateMipmaps:!1}),P.map.texture.name=L.name+".shadowMap",P.map.depthTexture=new ai(s.x,s.y,Fn),P.map.depthTexture.name=L.name+".shadowMapDepth",P.map.depthTexture.format=ri,P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=Ft,P.map.depthTexture.magFilter=Ft}else L.isPointLight?(P.map=new uc(s.x),P.map.depthTexture=new Qa(s.x,Zn)):(P.map=new Ut(s.x,s.y),P.map.depthTexture=new ai(s.x,s.y,Zn)),P.map.depthTexture.name=L.name+".shadowMap",P.map.depthTexture.format=ri,this.type===Ss?(P.map.depthTexture.compareFunction=N?lc:ac,P.map.depthTexture.minFilter=Qt,P.map.depthTexture.magFilter=Qt):(P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=Ft,P.map.depthTexture.magFilter=Ft);P.camera.updateProjectionMatrix()}P.map.isWebGLCubeRenderTarget!==!0&&(P.map.width!==s.x||P.map.height!==s.y)&&P.map.setSize(s.x,s.y);let k=P.map.isWebGLCubeRenderTarget?6:P.getViewportCount();L.isPointLight!==!0&&P.updateMatrices(L,_);for(let H=0;H<k;H++){let Q=P.getCamera(H);if(L.isPointLight){let Y=P.camera,be=P.matrix,ue=L.distance||Y.far;ue!==Y.far&&(Y.far=ue,Y.updateProjectionMatrix()),qo.setFromMatrixPosition(L.matrixWorld),Y.position.copy(qo),hu.copy(Y.position),hu.add(Mv[H]),Y.up.copy(wv[H]),Y.lookAt(hu),Y.updateMatrixWorld(),be.makeTranslation(-qo.x,-qo.y,-qo.z),ep.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),P._frustum.setFromProjectionMatrix(ep,Y.coordinateSystem,Y.reversedDepth)}if(P.map.isWebGLCubeRenderTarget)n.setRenderTarget(P.map,H),n.clear();else{H===0&&(n.setRenderTarget(P.map),n.clear());let Y=P.getViewport(H);o.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),B.viewport(o)}i=P.getFrustum(H),v(C,_,Q,L,this.type)}P.isPointLightShadow!==!0&&this.type===fr&&M(P,_),P.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(E,I,F)};function M(y,C){let _=e.update(x);u.defines.VSM_SAMPLES!==y.blurSamples&&(u.defines.VSM_SAMPLES=y.blurSamples,f.defines.VSM_SAMPLES=y.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),y.mapPass===null?y.mapPass=new Ut(s.x,s.y,{format:os,type:qt}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),u.uniforms.shadow_pass.value=y.map.depthTexture,u.uniforms.resolution.value.set(y.map.width,y.map.height),u.uniforms.radius.value=y.radius,n.setRenderTarget(y.mapPass),n.clear(),n.renderBufferDirect(C,null,_,u,x,null),f.uniforms.shadow_pass.value=y.mapPass.texture,f.uniforms.resolution.value.set(y.map.width,y.map.height),f.uniforms.radius.value=y.radius,n.setRenderTarget(y.map),n.clear(),n.renderBufferDirect(C,null,_,f,x,null)}function T(y,C,_,E){let I=null,F=_.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(F!==void 0)I=F;else if(I=_.isPointLight===!0?l:a,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let B=I.uuid,X=C.uuid,b=c[B];b===void 0&&(b={},c[B]=b);let R=b[X];R===void 0&&(R=I.clone(),b[X]=R,C.addEventListener("dispose",w)),I=R}if(I.visible=C.visible,I.wireframe=C.wireframe,E===fr?I.side=C.shadowSide!==null?C.shadowSide:C.side:I.side=C.shadowSide!==null?C.shadowSide:d[C.side],I.alphaMap=C.alphaMap,I.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,I.map=C.map,I.clipShadows=C.clipShadows,I.clippingPlanes=C.clippingPlanes,I.clipIntersection=C.clipIntersection,I.displacementMap=C.displacementMap,I.displacementScale=C.displacementScale,I.displacementBias=C.displacementBias,I.wireframeLinewidth=C.wireframeLinewidth,I.linewidth=C.linewidth,_.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let B=n.properties.get(I);B.light=_}return I}function v(y,C,_,E,I){if(y.visible===!1)return;if(y.layers.test(C.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&I===fr)&&(!y.frustumCulled||y.intersectsFrustum(i))){y.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,y.matrixWorld);let X=e.update(y),b=y.material;if(Array.isArray(b)){let R=X.groups;for(let L=0,P=R.length;L<P;L++){let O=R[L],N=b[O.materialIndex];if(N&&N.visible){let k=T(y,N,E,I);y.onBeforeShadow(n,y,C,_,X,k,O),n.renderBufferDirect(_,null,X,k,y,O),y.onAfterShadow(n,y,C,_,X,k,O)}}}else if(b.visible){let R=T(y,b,E,I);y.onBeforeShadow(n,y,C,_,X,R,null),n.renderBufferDirect(_,null,X,R,y,null),y.onAfterShadow(n,y,C,_,X,R,null)}}let B=y.children;for(let X=0,b=B.length;X<b;X++)v(B[X],C,_,E,I)}function w(y){y.target.removeEventListener("dispose",w);for(let _ in c){let E=c[_],I=y.target.uuid;I in E&&(E[I].dispose(),delete E[I])}}}function Tv(n,e){function t(){let W=!1,Re=new At,ae=null,Ce=new At(0,0,0,0);return{setMask:function(Ue){ae!==Ue&&!W&&(n.colorMask(Ue,Ue,Ue,Ue),ae=Ue)},setLocked:function(Ue){W=Ue},setClear:function(Ue,pe,je,qe,bt){bt===!0&&(Ue*=qe,pe*=qe,je*=qe),Re.set(Ue,pe,je,qe),Ce.equals(Re)===!1&&(n.clearColor(Ue,pe,je,qe),Ce.copy(Re))},reset:function(){W=!1,ae=null,Ce.set(-1,0,0,0)}}}function i(){let W=!1,Re=!1,ae=null,Ce=null,Ue=null;return{setReversed:function(pe){if(Re!==pe){let je=e.get("EXT_clip_control");pe?je.clipControlEXT(je.LOWER_LEFT_EXT,je.ZERO_TO_ONE_EXT):je.clipControlEXT(je.LOWER_LEFT_EXT,je.NEGATIVE_ONE_TO_ONE_EXT),Re=pe;let qe=Ue;Ue=null,this.setClear(qe)}},getReversed:function(){return Re},setTest:function(pe){pe?Z(n.DEPTH_TEST):re(n.DEPTH_TEST)},setMask:function(pe){ae!==pe&&!W&&(n.depthMask(pe),ae=pe)},setFunc:function(pe){if(Re&&(pe=Tf[pe]),Ce!==pe){switch(pe){case Ha:n.depthFunc(n.NEVER);break;case Va:n.depthFunc(n.ALWAYS);break;case Ga:n.depthFunc(n.LESS);break;case Qs:n.depthFunc(n.LEQUAL);break;case Wa:n.depthFunc(n.EQUAL);break;case Xa:n.depthFunc(n.GEQUAL);break;case qa:n.depthFunc(n.GREATER);break;case $a:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ce=pe}},setLocked:function(pe){W=pe},setClear:function(pe){Ue!==pe&&(Ue=pe,Re&&(pe=1-pe),n.clearDepth(pe))},reset:function(){W=!1,ae=null,Ce=null,Ue=null,Re=!1}}}function s(){let W=!1,Re=null,ae=null,Ce=null,Ue=null,pe=null,je=null,qe=null,bt=null;return{setTest:function(gt){W||(gt?Z(n.STENCIL_TEST):re(n.STENCIL_TEST))},setMask:function(gt){Re!==gt&&!W&&(n.stencilMask(gt),Re=gt)},setFunc:function(gt,Bn,Kn){(ae!==gt||Ce!==Bn||Ue!==Kn)&&(n.stencilFunc(gt,Bn,Kn),ae=gt,Ce=Bn,Ue=Kn)},setOp:function(gt,Bn,Kn){(pe!==gt||je!==Bn||qe!==Kn)&&(n.stencilOp(gt,Bn,Kn),pe=gt,je=Bn,qe=Kn)},setLocked:function(gt){W=gt},setClear:function(gt){bt!==gt&&(n.clearStencil(gt),bt=gt)},reset:function(){W=!1,Re=null,ae=null,Ce=null,Ue=null,pe=null,je=null,qe=null,bt=null}}}let r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},d={},u={},f=new WeakMap,g=[],x=null,p=!1,m=null,M=null,T=null,v=null,w=null,y=null,C=null,_=new tt(0,0,0),E=0,I=!1,F=null,B=null,X=null,b=null,R=null,L=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,O=0,N=n.getParameter(n.VERSION);N.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(N)[1]),P=O>=1):N.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),P=O>=2);let k=null,H={},Q=n.getParameter(n.SCISSOR_BOX),Y=n.getParameter(n.VIEWPORT),be=new At().fromArray(Q),ue=new At().fromArray(Y);function me(W,Re,ae,Ce){let Ue=new Uint8Array(4),pe=n.createTexture();n.bindTexture(W,pe),n.texParameteri(W,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(W,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let je=0;je<ae;je++)W===n.TEXTURE_3D||W===n.TEXTURE_2D_ARRAY?n.texImage3D(Re,0,n.RGBA,1,1,Ce,0,n.RGBA,n.UNSIGNED_BYTE,Ue):n.texImage2D(Re+je,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ue);return pe}let $={};$[n.TEXTURE_2D]=me(n.TEXTURE_2D,n.TEXTURE_2D,1),$[n.TEXTURE_CUBE_MAP]=me(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[n.TEXTURE_2D_ARRAY]=me(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),$[n.TEXTURE_3D]=me(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Z(n.DEPTH_TEST),o.setFunc(Qs),ge(!1),Me(Uh),Z(n.CULL_FACE),ce(kt);function Z(W){h[W]!==!0&&(n.enable(W),h[W]=!0)}function re(W){h[W]!==!1&&(n.disable(W),h[W]=!1)}function oe(W,Re){return u[W]!==Re?(n.bindFramebuffer(W,Re),u[W]=Re,W===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Re),W===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Re),!0):!1}function he(W,Re){let ae=g,Ce=!1;if(W){ae=f.get(Re),ae===void 0&&(ae=[],f.set(Re,ae));let Ue=W.textures;if(ae.length!==Ue.length||ae[0]!==n.COLOR_ATTACHMENT0){for(let pe=0,je=Ue.length;pe<je;pe++)ae[pe]=n.COLOR_ATTACHMENT0+pe;ae.length=Ue.length,Ce=!0}}else ae[0]!==n.BACK&&(ae[0]=n.BACK,Ce=!0);Ce&&n.drawBuffers(ae)}function Se(W){return x!==W?(n.useProgram(W),x=W,!0):!1}let Be={[Nn]:n.FUNC_ADD,[Zd]:n.FUNC_SUBTRACT,[Jd]:n.FUNC_REVERSE_SUBTRACT};Be[jd]=n.MIN,Be[Kd]=n.MAX;let ie={[Ms]:n.ZERO,[Qd]:n.ONE,[ef]:n.SRC_COLOR,[zh]:n.SRC_ALPHA,[rf]:n.SRC_ALPHA_SATURATE,[Co]:n.DST_COLOR,[Ro]:n.DST_ALPHA,[tf]:n.ONE_MINUS_SRC_COLOR,[Hh]:n.ONE_MINUS_SRC_ALPHA,[sf]:n.ONE_MINUS_DST_COLOR,[nf]:n.ONE_MINUS_DST_ALPHA,[of]:n.CONSTANT_COLOR,[af]:n.ONE_MINUS_CONSTANT_COLOR,[lf]:n.CONSTANT_ALPHA,[cf]:n.ONE_MINUS_CONSTANT_ALPHA};function ce(W,Re,ae,Ce,Ue,pe,je,qe,bt,gt){if(W===kt){p===!0&&(re(n.BLEND),p=!1);return}if(p===!1&&(Z(n.BLEND),p=!0),W!==vl){if(W!==m||gt!==I){if((M!==Nn||w!==Nn)&&(n.blendEquation(n.FUNC_ADD),M=Nn,w=Nn),gt)switch(W){case pr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case kh:n.blendFunc(n.ONE,n.ONE);break;case Oh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Bh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:et("WebGLState: Invalid blending: ",W);break}else switch(W){case pr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case kh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Oh:et("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bh:et("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:et("WebGLState: Invalid blending: ",W);break}T=null,v=null,y=null,C=null,_.set(0,0,0),E=0,m=W,I=gt}return}Ue=Ue||Re,pe=pe||ae,je=je||Ce,(Re!==M||Ue!==w)&&(n.blendEquationSeparate(Be[Re],Be[Ue]),M=Re,w=Ue),(ae!==T||Ce!==v||pe!==y||je!==C)&&(n.blendFuncSeparate(ie[ae],ie[Ce],ie[pe],ie[je]),T=ae,v=Ce,y=pe,C=je),(qe.equals(_)===!1||bt!==E)&&(n.blendColor(qe.r,qe.g,qe.b,bt),_.copy(qe),E=bt),m=W,I=!1}function fe(W,Re){W.side===_n?re(n.CULL_FACE):Z(n.CULL_FACE);let ae=W.side===en;Re&&(ae=!ae),ge(ae),W.blending===pr&&W.transparent===!1?ce(kt):ce(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),o.setFunc(W.depthFunc),o.setTest(W.depthTest),o.setMask(W.depthWrite),r.setMask(W.colorWrite);let Ce=W.stencilWrite;a.setTest(Ce),Ce&&(a.setMask(W.stencilWriteMask),a.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),a.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),Fe(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?Z(n.SAMPLE_ALPHA_TO_COVERAGE):re(n.SAMPLE_ALPHA_TO_COVERAGE)}function ge(W){F!==W&&(W?n.frontFace(n.CW):n.frontFace(n.CCW),F=W)}function Me(W){W!==qd?(Z(n.CULL_FACE),W!==B&&(W===Uh?n.cullFace(n.BACK):W===$d?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):re(n.CULL_FACE),B=W}function ke(W){W!==X&&(P&&n.lineWidth(W),X=W)}function Fe(W,Re,ae){W?(Z(n.POLYGON_OFFSET_FILL),(b!==Re||R!==ae)&&(b=Re,R=ae,o.getReversed()&&(Re=-Re),n.polygonOffset(Re,ae))):re(n.POLYGON_OFFSET_FILL)}function Je(W){W?Z(n.SCISSOR_TEST):re(n.SCISSOR_TEST)}function Ke(W){W===void 0&&(W=n.TEXTURE0+L-1),k!==W&&(n.activeTexture(W),k=W)}function z(W,Re,ae){ae===void 0&&(k===null?ae=n.TEXTURE0+L-1:ae=k);let Ce=H[ae];Ce===void 0&&(Ce={type:void 0,texture:void 0},H[ae]=Ce),(Ce.type!==W||Ce.texture!==Re)&&(k!==ae&&(n.activeTexture(ae),k=ae),n.bindTexture(W,Re||$[W]),Ce.type=W,Ce.texture=Re)}function ft(){let W=H[k];W!==void 0&&W.type!==void 0&&(n.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function rt(){try{n.compressedTexImage2D(...arguments)}catch(W){et("WebGLState:",W)}}function D(){try{n.compressedTexImage3D(...arguments)}catch(W){et("WebGLState:",W)}}function S(){try{n.texSubImage2D(...arguments)}catch(W){et("WebGLState:",W)}}function q(){try{n.texSubImage3D(...arguments)}catch(W){et("WebGLState:",W)}}function J(){try{n.compressedTexSubImage2D(...arguments)}catch(W){et("WebGLState:",W)}}function ne(){try{n.compressedTexSubImage3D(...arguments)}catch(W){et("WebGLState:",W)}}function ye(){try{n.texStorage2D(...arguments)}catch(W){et("WebGLState:",W)}}function we(){try{n.texStorage3D(...arguments)}catch(W){et("WebGLState:",W)}}function se(){try{n.texImage2D(...arguments)}catch(W){et("WebGLState:",W)}}function le(){try{n.texImage3D(...arguments)}catch(W){et("WebGLState:",W)}}function Ae(W){return d[W]!==void 0?d[W]:n.getParameter(W)}function $e(W,Re){d[W]!==Re&&(n.pixelStorei(W,Re),d[W]=Re)}function Te(W){be.equals(W)===!1&&(n.scissor(W.x,W.y,W.z,W.w),be.copy(W))}function Ee(W){ue.equals(W)===!1&&(n.viewport(W.x,W.y,W.z,W.w),ue.copy(W))}function Ge(W,Re){let ae=c.get(Re);ae===void 0&&(ae=new WeakMap,c.set(Re,ae));let Ce=ae.get(W);Ce===void 0&&(Ce=n.getUniformBlockIndex(Re,W.name),ae.set(W,Ce))}function Ze(W,Re){let Ce=c.get(Re).get(W);l.get(Re)!==Ce&&(n.uniformBlockBinding(Re,Ce,W.__bindingPointIndex),l.set(Re,Ce))}function nt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},k=null,H={},u={},f=new WeakMap,g=[],x=null,p=!1,m=null,M=null,T=null,v=null,w=null,y=null,C=null,_=new tt(0,0,0),E=0,I=!1,F=null,B=null,X=null,b=null,R=null,be.set(0,0,n.canvas.width,n.canvas.height),ue.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Z,disable:re,bindFramebuffer:oe,drawBuffers:he,useProgram:Se,setBlending:ce,setMaterial:fe,setFlipSided:ge,setCullFace:Me,setLineWidth:ke,setPolygonOffset:Fe,setScissorTest:Je,activeTexture:Ke,bindTexture:z,unbindTexture:ft,compressedTexImage2D:rt,compressedTexImage3D:D,texImage2D:se,texImage3D:le,pixelStorei:$e,getParameter:Ae,updateUBOMapping:Ge,uniformBlockBinding:Ze,texStorage2D:ye,texStorage3D:we,texSubImage2D:S,texSubImage3D:q,compressedTexSubImage2D:J,compressedTexSubImage3D:ne,scissor:Te,viewport:Ee,reset:nt}}function Av(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new de,h=new WeakMap,d=new Set,u,f=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(D,S){return g?new OffscreenCanvas(D,S):qr("canvas")}function p(D,S,q){let J=1,ne=rt(D);if((ne.width>q||ne.height>q)&&(J=q/Math.max(ne.width,ne.height)),J<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let ye=Math.floor(J*ne.width),we=Math.floor(J*ne.height);u===void 0&&(u=x(ye,we));let se=S?x(ye,we):u;return se.width=ye,se.height=we,se.getContext("2d").drawImage(D,0,0,ye,we),Qe("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+ye+"x"+we+")."),se}else return"data"in D&&Qe("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),D;return D}function m(D){return D.generateMipmaps}function M(D){n.generateMipmap(D)}function T(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(D,S,q,J,ne,ye=!1){if(D!==null){if(n[D]!==void 0)return n[D];Qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let we;J&&(we=e.get("EXT_texture_norm16"),we||Qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let se=S;if(S===n.RED&&(q===n.FLOAT&&(se=n.R32F),q===n.HALF_FLOAT&&(se=n.R16F),q===n.UNSIGNED_BYTE&&(se=n.R8),q===n.UNSIGNED_SHORT&&we&&(se=we.R16_EXT),q===n.SHORT&&we&&(se=we.R16_SNORM_EXT)),S===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(se=n.R8UI),q===n.UNSIGNED_SHORT&&(se=n.R16UI),q===n.UNSIGNED_INT&&(se=n.R32UI),q===n.BYTE&&(se=n.R8I),q===n.SHORT&&(se=n.R16I),q===n.INT&&(se=n.R32I)),S===n.RG&&(q===n.FLOAT&&(se=n.RG32F),q===n.HALF_FLOAT&&(se=n.RG16F),q===n.UNSIGNED_BYTE&&(se=n.RG8),q===n.UNSIGNED_SHORT&&we&&(se=we.RG16_EXT),q===n.SHORT&&we&&(se=we.RG16_SNORM_EXT)),S===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(se=n.RG8UI),q===n.UNSIGNED_SHORT&&(se=n.RG16UI),q===n.UNSIGNED_INT&&(se=n.RG32UI),q===n.BYTE&&(se=n.RG8I),q===n.SHORT&&(se=n.RG16I),q===n.INT&&(se=n.RG32I)),S===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(se=n.RGB8UI),q===n.UNSIGNED_SHORT&&(se=n.RGB16UI),q===n.UNSIGNED_INT&&(se=n.RGB32UI),q===n.BYTE&&(se=n.RGB8I),q===n.SHORT&&(se=n.RGB16I),q===n.INT&&(se=n.RGB32I)),S===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(se=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(se=n.RGBA16UI),q===n.UNSIGNED_INT&&(se=n.RGBA32UI),q===n.BYTE&&(se=n.RGBA8I),q===n.SHORT&&(se=n.RGBA16I),q===n.INT&&(se=n.RGBA32I)),S===n.RGB&&(q===n.UNSIGNED_SHORT&&we&&(se=we.RGB16_EXT),q===n.SHORT&&we&&(se=we.RGB16_SNORM_EXT),q===n.UNSIGNED_INT_5_9_9_9_REV&&(se=n.RGB9_E5),q===n.UNSIGNED_INT_10F_11F_11F_REV&&(se=n.R11F_G11F_B10F)),S===n.RGBA){let le=ye?Xr:ut.getTransfer(ne);q===n.FLOAT&&(se=n.RGBA32F),q===n.HALF_FLOAT&&(se=n.RGBA16F),q===n.UNSIGNED_BYTE&&(se=le===mt?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT&&we&&(se=we.RGBA16_EXT),q===n.SHORT&&we&&(se=we.RGBA16_SNORM_EXT),q===n.UNSIGNED_SHORT_4_4_4_4&&(se=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(se=n.RGB5_A1)}return(se===n.R16F||se===n.R32F||se===n.RG16F||se===n.RG32F||se===n.RGBA16F||se===n.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function w(D,S){let q;return D?S===null||S===Zn||S===rs?q=n.DEPTH24_STENCIL8:S===Fn?q=n.DEPTH32F_STENCIL8:S===mr&&(q=n.DEPTH24_STENCIL8,Qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Zn||S===rs?q=n.DEPTH_COMPONENT24:S===Fn?q=n.DEPTH_COMPONENT32F:S===mr&&(q=n.DEPTH_COMPONENT16),q}function y(D,S){return m(D)===!0||D.isFramebufferTexture&&D.minFilter!==Ft&&D.minFilter!==Qt?Math.log2(Math.max(S.width,S.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?S.mipmaps.length:1}function C(D){let S=D.target;S.removeEventListener("dispose",C),E(S),S.isVideoTexture&&h.delete(S),S.isHTMLTexture&&d.delete(S)}function _(D){let S=D.target;S.removeEventListener("dispose",_),F(S)}function E(D){let S=i.get(D);if(S.__webglInit===void 0)return;let q=D.source,J=f.get(q);if(J){let ne=J[S.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&I(D),Object.keys(J).length===0&&f.delete(q)}i.remove(D)}function I(D){let S=i.get(D);n.deleteTexture(S.__webglTexture);let q=D.source,J=f.get(q);delete J[S.__cacheKey],o.memory.textures--}function F(D){let S=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(S.__webglFramebuffer[J]))for(let ne=0;ne<S.__webglFramebuffer[J].length;ne++)n.deleteFramebuffer(S.__webglFramebuffer[J][ne]);else n.deleteFramebuffer(S.__webglFramebuffer[J]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[J])}else{if(Array.isArray(S.__webglFramebuffer))for(let J=0;J<S.__webglFramebuffer.length;J++)n.deleteFramebuffer(S.__webglFramebuffer[J]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let J=0;J<S.__webglColorRenderbuffer.length;J++)S.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[J]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let q=D.textures;for(let J=0,ne=q.length;J<ne;J++){let ye=i.get(q[J]);ye.__webglTexture&&(n.deleteTexture(ye.__webglTexture),o.memory.textures--),i.remove(q[J])}i.remove(D)}let B=0;function X(){B=0}function b(){return B}function R(D){B=D}function L(){let D=B;return D>=s.maxTextures&&Qe("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),B+=1,D}function P(D){let S=[];return S.push(D.wrapS),S.push(D.wrapT),S.push(D.wrapR||0),S.push(D.magFilter),S.push(D.minFilter),S.push(D.anisotropy),S.push(D.internalFormat),S.push(D.format),S.push(D.type),S.push(D.generateMipmaps),S.push(D.premultiplyAlpha),S.push(D.flipY),S.push(D.unpackAlignment),S.push(D.colorSpace),S.join()}function O(D,S){let q=i.get(D);if(D.isVideoTexture&&z(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&q.__version!==D.version){let J=D.image;if(J===null)Qe("WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)Qe("WebGLRenderer: Texture marked for update but image is incomplete");else{re(q,D,S);return}}else D.isExternalTexture&&(q.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+S)}function N(D,S){let q=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&q.__version!==D.version){re(q,D,S);return}else D.isExternalTexture&&(q.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+S)}function k(D,S){let q=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&q.__version!==D.version){re(q,D,S);return}t.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+S)}function H(D,S){let q=i.get(D);if(D.isCubeDepthTexture!==!0&&D.version>0&&q.__version!==D.version){oe(q,D,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+S)}let Q={[Ln]:n.REPEAT,[si]:n.CLAMP_TO_EDGE,[Ya]:n.MIRRORED_REPEAT},Y={[Ft]:n.NEAREST,[df]:n.NEAREST_MIPMAP_NEAREST,[ko]:n.NEAREST_MIPMAP_LINEAR,[Qt]:n.LINEAR,[Ml]:n.LINEAR_MIPMAP_NEAREST,[ss]:n.LINEAR_MIPMAP_LINEAR},be={[gf]:n.NEVER,[bf]:n.ALWAYS,[_f]:n.LESS,[ac]:n.LEQUAL,[xf]:n.EQUAL,[lc]:n.GEQUAL,[yf]:n.GREATER,[vf]:n.NOTEQUAL};function ue(D,S){if(S.type===Fn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Qt||S.magFilter===Ml||S.magFilter===ko||S.magFilter===ss||S.minFilter===Qt||S.minFilter===Ml||S.minFilter===ko||S.minFilter===ss)&&Qe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(D,n.TEXTURE_WRAP_S,Q[S.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,Q[S.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,Q[S.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,Y[S.magFilter]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,Y[S.minFilter]),S.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,be[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ft||S.minFilter!==ko&&S.minFilter!==ss||S.type===Fn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let q=e.get("EXT_texture_filter_anisotropic");n.texParameterf(D,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function me(D,S){let q=!1;D.__webglInit===void 0&&(D.__webglInit=!0,S.addEventListener("dispose",C));let J=S.source,ne=f.get(J);ne===void 0&&(ne={},f.set(J,ne));let ye=P(S);if(ye!==D.__cacheKey){ne[ye]===void 0&&(ne[ye]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,q=!0),ne[ye].usedTimes++;let we=ne[D.__cacheKey];we!==void 0&&(ne[D.__cacheKey].usedTimes--,we.usedTimes===0&&I(S)),D.__cacheKey=ye,D.__webglTexture=ne[ye].texture}return q}function $(D,S,q){return Math.floor(Math.floor(D/q)/S)}function Z(D,S,q,J){let ye=D.updateRanges;if(ye.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,q,J,S.data);else{ye.sort(($e,Te)=>$e.start-Te.start);let we=0;for(let $e=1;$e<ye.length;$e++){let Te=ye[we],Ee=ye[$e],Ge=Te.start+Te.count,Ze=$(Ee.start,S.width,4),nt=$(Te.start,S.width,4);Ee.start<=Ge+1&&Ze===nt&&$(Ee.start+Ee.count-1,S.width,4)===Ze?Te.count=Math.max(Te.count,Ee.start+Ee.count-Te.start):(++we,ye[we]=Ee)}ye.length=we+1;let se=t.getParameter(n.UNPACK_ROW_LENGTH),le=t.getParameter(n.UNPACK_SKIP_PIXELS),Ae=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let $e=0,Te=ye.length;$e<Te;$e++){let Ee=ye[$e],Ge=Math.floor(Ee.start/4),Ze=Math.ceil(Ee.count/4),nt=Ge%S.width,W=Math.floor(Ge/S.width),Re=Ze,ae=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,nt),t.pixelStorei(n.UNPACK_SKIP_ROWS,W),t.texSubImage2D(n.TEXTURE_2D,0,nt,W,Re,ae,q,J,S.data)}D.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,se),t.pixelStorei(n.UNPACK_SKIP_PIXELS,le),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ae)}}function re(D,S,q){let J=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(J=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(J=n.TEXTURE_3D);let ne=me(D,S),ye=S.source;t.bindTexture(J,D.__webglTexture,n.TEXTURE0+q);let we=i.get(ye);if(ye.version!==we.__version||ne===!0){if(t.activeTexture(n.TEXTURE0+q),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let ae=ut.getPrimaries(ut.workingColorSpace),Ce=S.colorSpace===Li?null:ut.getPrimaries(S.colorSpace),Ue=S.colorSpace===Li||ae===Ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue)}t.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment);let le=p(S.image,!1,s.maxTextureSize);le=ft(S,le);let Ae=r.convert(S.format,S.colorSpace),$e=r.convert(S.type),Te=v(S.internalFormat,Ae,$e,S.normalized,S.colorSpace,S.isVideoTexture);ue(J,S);let Ee,Ge=S.mipmaps,Ze=S.isVideoTexture!==!0,nt=we.__version===void 0||ne===!0,W=ye.dataReady,Re=y(S,le);if(S.isDepthTexture)Te=w(S.format===ui,S.type),nt&&(Ze?t.texStorage2D(n.TEXTURE_2D,1,Te,le.width,le.height):t.texImage2D(n.TEXTURE_2D,0,Te,le.width,le.height,0,Ae,$e,null));else if(S.isDataTexture)if(Ge.length>0){Ze&&nt&&t.texStorage2D(n.TEXTURE_2D,Re,Te,Ge[0].width,Ge[0].height);for(let ae=0,Ce=Ge.length;ae<Ce;ae++)Ee=Ge[ae],Ze?W&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,Ee.width,Ee.height,Ae,$e,Ee.data):t.texImage2D(n.TEXTURE_2D,ae,Te,Ee.width,Ee.height,0,Ae,$e,Ee.data);S.generateMipmaps=!1}else Ze?(nt&&t.texStorage2D(n.TEXTURE_2D,Re,Te,le.width,le.height),W&&Z(S,le,Ae,$e)):t.texImage2D(n.TEXTURE_2D,0,Te,le.width,le.height,0,Ae,$e,le.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Ze&&nt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Re,Te,Ge[0].width,Ge[0].height,le.depth);for(let ae=0,Ce=Ge.length;ae<Ce;ae++)if(Ee=Ge[ae],S.format!==xn)if(Ae!==null)if(Ze){if(W)if(S.layerUpdates.size>0){let Ue=su(Ee.width,Ee.height,S.format,S.type);for(let pe of S.layerUpdates){let je=Ee.data.subarray(pe*Ue/Ee.data.BYTES_PER_ELEMENT,(pe+1)*Ue/Ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,pe,Ee.width,Ee.height,1,Ae,je)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,Ee.width,Ee.height,le.depth,Ae,Ee.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ae,Te,Ee.width,Ee.height,le.depth,0,Ee.data,0,0);else Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ze?W&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,Ee.width,Ee.height,le.depth,Ae,$e,Ee.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ae,Te,Ee.width,Ee.height,le.depth,0,Ae,$e,Ee.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{Ze&&nt&&t.texStorage2D(n.TEXTURE_2D,Re,Te,Ge[0].width,Ge[0].height);for(let ae=0,Ce=Ge.length;ae<Ce;ae++)Ee=Ge[ae],S.format!==xn?Ae!==null?Ze?W&&t.compressedTexSubImage2D(n.TEXTURE_2D,ae,0,0,Ee.width,Ee.height,Ae,Ee.data):t.compressedTexImage2D(n.TEXTURE_2D,ae,Te,Ee.width,Ee.height,0,Ee.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ze?W&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,Ee.width,Ee.height,Ae,$e,Ee.data):t.texImage2D(n.TEXTURE_2D,ae,Te,Ee.width,Ee.height,0,Ae,$e,Ee.data)}else if(S.isDataArrayTexture)if(Ze){if(nt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Re,Te,le.width,le.height,le.depth),W)if(S.layerUpdates.size>0){let ae=su(le.width,le.height,S.format,S.type);for(let Ce of S.layerUpdates){let Ue=le.data.subarray(Ce*ae/le.data.BYTES_PER_ELEMENT,(Ce+1)*ae/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ce,le.width,le.height,1,Ae,$e,Ue)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,Ae,$e,le.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Te,le.width,le.height,le.depth,0,Ae,$e,le.data);else if(S.isData3DTexture)Ze?(nt&&t.texStorage3D(n.TEXTURE_3D,Re,Te,le.width,le.height,le.depth),W&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,Ae,$e,le.data)):t.texImage3D(n.TEXTURE_3D,0,Te,le.width,le.height,le.depth,0,Ae,$e,le.data);else if(S.isFramebufferTexture){if(nt)if(Ze)t.texStorage2D(n.TEXTURE_2D,Re,Te,le.width,le.height);else{let ae=le.width,Ce=le.height;for(let Ue=0;Ue<Re;Ue++)t.texImage2D(n.TEXTURE_2D,Ue,Te,ae,Ce,0,Ae,$e,null),ae>>=1,Ce>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in n){let ae=n.canvas;if(ae.hasAttribute("layoutsubtree")||ae.setAttribute("layoutsubtree","true"),le.parentNode!==ae){ae.appendChild(le),d.add(S),ae.onpaint=Ce=>{let Ue=Ce.changedElements;for(let pe of d)Ue.includes(pe.image)&&(pe.needsUpdate=!0)},ae.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,le);else{let Ue=n.RGBA,pe=n.RGBA,je=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ue,pe,je,le)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ge.length>0){if(Ze&&nt){let ae=rt(Ge[0]);t.texStorage2D(n.TEXTURE_2D,Re,Te,ae.width,ae.height)}for(let ae=0,Ce=Ge.length;ae<Ce;ae++)Ee=Ge[ae],Ze?W&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,Ae,$e,Ee):t.texImage2D(n.TEXTURE_2D,ae,Te,Ae,$e,Ee);S.generateMipmaps=!1}else if(Ze){if(nt){let ae=rt(le);t.texStorage2D(n.TEXTURE_2D,Re,Te,ae.width,ae.height)}W&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ae,$e,le)}else t.texImage2D(n.TEXTURE_2D,0,Te,Ae,$e,le);m(S)&&M(J),we.__version=ye.version,S.onUpdate&&S.onUpdate(S)}D.__version=S.version}function oe(D,S,q){if(S.image.length!==6)return;let J=me(D,S),ne=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+q);let ye=i.get(ne);if(ne.version!==ye.__version||J===!0){t.activeTexture(n.TEXTURE0+q);let we=ut.getPrimaries(ut.workingColorSpace),se=S.colorSpace===Li?null:ut.getPrimaries(S.colorSpace),le=S.colorSpace===Li||we===se?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);let Ae=S.isCompressedTexture||S.image[0].isCompressedTexture,$e=S.image[0]&&S.image[0].isDataTexture,Te=[];for(let pe=0;pe<6;pe++)!Ae&&!$e?Te[pe]=p(S.image[pe],!0,s.maxCubemapSize):Te[pe]=$e?S.image[pe].image:S.image[pe],Te[pe]=ft(S,Te[pe]);let Ee=Te[0],Ge=r.convert(S.format,S.colorSpace),Ze=r.convert(S.type),nt=v(S.internalFormat,Ge,Ze,S.normalized,S.colorSpace),W=S.isVideoTexture!==!0,Re=ye.__version===void 0||J===!0,ae=ne.dataReady,Ce=y(S,Ee);ue(n.TEXTURE_CUBE_MAP,S);let Ue;if(Ae){W&&Re&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ce,nt,Ee.width,Ee.height);for(let pe=0;pe<6;pe++){Ue=Te[pe].mipmaps;for(let je=0;je<Ue.length;je++){let qe=Ue[je];S.format!==xn?Ge!==null?W?ae&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,je,0,0,qe.width,qe.height,Ge,qe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,je,nt,qe.width,qe.height,0,qe.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):W?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,je,0,0,qe.width,qe.height,Ge,Ze,qe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,je,nt,qe.width,qe.height,0,Ge,Ze,qe.data)}}}else{if(Ue=S.mipmaps,W&&Re){Ue.length>0&&Ce++;let pe=rt(Te[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ce,nt,pe.width,pe.height)}for(let pe=0;pe<6;pe++)if($e){W?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,Te[pe].width,Te[pe].height,Ge,Ze,Te[pe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,nt,Te[pe].width,Te[pe].height,0,Ge,Ze,Te[pe].data);for(let je=0;je<Ue.length;je++){let bt=Ue[je].image[pe].image;W?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,je+1,0,0,bt.width,bt.height,Ge,Ze,bt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,je+1,nt,bt.width,bt.height,0,Ge,Ze,bt.data)}}else{W?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,Ge,Ze,Te[pe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,nt,Ge,Ze,Te[pe]);for(let je=0;je<Ue.length;je++){let qe=Ue[je];W?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,je+1,0,0,Ge,Ze,qe.image[pe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,je+1,nt,Ge,Ze,qe.image[pe])}}}m(S)&&M(n.TEXTURE_CUBE_MAP),ye.__version=ne.version,S.onUpdate&&S.onUpdate(S)}D.__version=S.version}function he(D,S,q,J,ne,ye){let we=r.convert(q.format,q.colorSpace),se=r.convert(q.type),le=v(q.internalFormat,we,se,q.normalized,q.colorSpace),Ae=i.get(S),$e=i.get(q);if($e.__renderTarget=S,!Ae.__hasExternalTextures){let Te=Math.max(1,S.width>>ye),Ee=Math.max(1,S.height>>ye);ne===n.TEXTURE_3D||ne===n.TEXTURE_2D_ARRAY?t.texImage3D(ne,ye,le,Te,Ee,S.depth,0,we,se,null):t.texImage2D(ne,ye,le,Te,Ee,0,we,se,null)}t.bindFramebuffer(n.FRAMEBUFFER,D),Ke(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,J,ne,$e.__webglTexture,0,Je(S)):(ne===n.TEXTURE_2D||ne>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,J,ne,$e.__webglTexture,ye),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Se(D,S,q){if(n.bindRenderbuffer(n.RENDERBUFFER,D),S.depthBuffer){let J=S.depthTexture,ne=J&&J.isDepthTexture?J.type:null,ye=w(S.stencilBuffer,ne),we=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ke(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Je(S),ye,S.width,S.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Je(S),ye,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,ye,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,we,n.RENDERBUFFER,D)}else{let J=S.textures;for(let ne=0;ne<J.length;ne++){let ye=J[ne],we=r.convert(ye.format,ye.colorSpace),se=r.convert(ye.type),le=v(ye.internalFormat,we,se,ye.normalized,ye.colorSpace);Ke(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Je(S),le,S.width,S.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Je(S),le,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,le,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Be(D,S,q){let J=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,D),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ne=i.get(S.depthTexture);if(ne.__renderTarget=S,(!ne.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),J){if(ne.__webglInit===void 0&&(ne.__webglInit=!0,S.depthTexture.addEventListener("dispose",C)),ne.__webglTexture===void 0){ne.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,ne.__webglTexture),ue(n.TEXTURE_CUBE_MAP,S.depthTexture);let Ae=r.convert(S.depthTexture.format),$e=r.convert(S.depthTexture.type),Te;S.depthTexture.format===ri?Te=n.DEPTH_COMPONENT24:S.depthTexture.format===ui&&(Te=n.DEPTH24_STENCIL8);for(let Ee=0;Ee<6;Ee++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Te,S.width,S.height,0,Ae,$e,null)}}else O(S.depthTexture,0);let ye=ne.__webglTexture,we=Je(S),se=J?n.TEXTURE_CUBE_MAP_POSITIVE_X+q:n.TEXTURE_2D,le=S.depthTexture.format===ui?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(S.depthTexture.format===ri)Ke(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,le,se,ye,0,we):n.framebufferTexture2D(n.FRAMEBUFFER,le,se,ye,0);else if(S.depthTexture.format===ui)Ke(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,le,se,ye,0,we):n.framebufferTexture2D(n.FRAMEBUFFER,le,se,ye,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ie(D){let S=i.get(D),q=D.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==D.depthTexture){let J=D.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),J){let ne=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,J.removeEventListener("dispose",ne)};J.addEventListener("dispose",ne),S.__depthDisposeCallback=ne}S.__boundDepthTexture=J}if(D.depthTexture&&!S.__autoAllocateDepthBuffer)if(q)for(let J=0;J<6;J++)Be(S.__webglFramebuffer[J],D,J);else{let J=D.texture.mipmaps;J&&J.length>0?Be(S.__webglFramebuffer[0],D,0):Be(S.__webglFramebuffer,D,0)}else if(q){S.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[J]),S.__webglDepthbuffer[J]===void 0)S.__webglDepthbuffer[J]=n.createRenderbuffer(),Se(S.__webglDepthbuffer[J],D,!1);else{let ne=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ye=S.__webglDepthbuffer[J];n.bindRenderbuffer(n.RENDERBUFFER,ye),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,ye)}}else{let J=D.texture.mipmaps;if(J&&J.length>0?t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),Se(S.__webglDepthbuffer,D,!1);else{let ne=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ye=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ye),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,ye)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ce(D,S,q){let J=i.get(D);S!==void 0&&he(J.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&ie(D)}function fe(D){let S=D.texture,q=i.get(D),J=i.get(S);D.addEventListener("dispose",_);let ne=D.textures,ye=D.isWebGLCubeRenderTarget===!0,we=ne.length>1;if(we||(J.__webglTexture===void 0&&(J.__webglTexture=n.createTexture()),J.__version=S.version,o.memory.textures++),ye){q.__webglFramebuffer=[];for(let se=0;se<6;se++)if(S.mipmaps&&S.mipmaps.length>0){q.__webglFramebuffer[se]=[];for(let le=0;le<S.mipmaps.length;le++)q.__webglFramebuffer[se][le]=n.createFramebuffer()}else q.__webglFramebuffer[se]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){q.__webglFramebuffer=[];for(let se=0;se<S.mipmaps.length;se++)q.__webglFramebuffer[se]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(we)for(let se=0,le=ne.length;se<le;se++){let Ae=i.get(ne[se]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=n.createTexture(),o.memory.textures++)}if(D.samples>0&&Ke(D)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let se=0;se<ne.length;se++){let le=ne[se];q.__webglColorRenderbuffer[se]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[se]);let Ae=r.convert(le.format,le.colorSpace),$e=r.convert(le.type),Te=v(le.internalFormat,Ae,$e,le.normalized,le.colorSpace,D.isXRRenderTarget===!0),Ee=Je(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ee,Te,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+se,n.RENDERBUFFER,q.__webglColorRenderbuffer[se])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),Se(q.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ye){t.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),ue(n.TEXTURE_CUBE_MAP,S);for(let se=0;se<6;se++)if(S.mipmaps&&S.mipmaps.length>0)for(let le=0;le<S.mipmaps.length;le++)he(q.__webglFramebuffer[se][le],D,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+se,le);else he(q.__webglFramebuffer[se],D,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);m(S)&&M(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(we){for(let se=0,le=ne.length;se<le;se++){let Ae=ne[se],$e=i.get(Ae),Te=n.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Te=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Te,$e.__webglTexture),ue(Te,Ae),he(q.__webglFramebuffer,D,Ae,n.COLOR_ATTACHMENT0+se,Te,0),m(Ae)&&M(Te)}t.unbindTexture()}else{let se=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(se=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(se,J.__webglTexture),ue(se,S),S.mipmaps&&S.mipmaps.length>0)for(let le=0;le<S.mipmaps.length;le++)he(q.__webglFramebuffer[le],D,S,n.COLOR_ATTACHMENT0,se,le);else he(q.__webglFramebuffer,D,S,n.COLOR_ATTACHMENT0,se,0);m(S)&&M(se),t.unbindTexture()}D.depthBuffer&&ie(D)}function ge(D){let S=D.textures;for(let q=0,J=S.length;q<J;q++){let ne=S[q];if(m(ne)){let ye=T(D),we=i.get(ne).__webglTexture;t.bindTexture(ye,we),M(ye),t.unbindTexture()}}}let Me=[],ke=[];function Fe(D){if(D.samples>0){if(Ke(D)===!1){let S=D.textures,q=D.width,J=D.height,ne=n.COLOR_BUFFER_BIT,ye=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,we=i.get(D),se=S.length>1;if(se)for(let Ae=0;Ae<S.length;Ae++)t.bindFramebuffer(n.FRAMEBUFFER,we.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,we.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer);let le=D.texture.mipmaps;le&&le.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,we.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let Ae=0;Ae<S.length;Ae++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ne|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ne|=n.STENCIL_BUFFER_BIT)),se){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,we.__webglColorRenderbuffer[Ae]);let $e=i.get(S[Ae]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,$e,0)}n.blitFramebuffer(0,0,q,J,0,0,q,J,ne,n.NEAREST),l===!0&&(Me.length=0,ke.length=0,Me.push(n.COLOR_ATTACHMENT0+Ae),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&(Me.push(ye),ke.push(ye),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,ke)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Me))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),se)for(let Ae=0;Ae<S.length;Ae++){t.bindFramebuffer(n.FRAMEBUFFER,we.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.RENDERBUFFER,we.__webglColorRenderbuffer[Ae]);let $e=i.get(S[Ae]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,we.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.TEXTURE_2D,$e,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let S=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function Je(D){return Math.min(s.maxSamples,D.samples)}function Ke(D){let S=i.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function z(D){let S=o.render.frame;h.get(D)!==S&&(h.set(D,S),D.update())}function ft(D,S){let q=D.colorSpace,J=D.format,ne=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||q!==Wr&&q!==Li&&(ut.getTransfer(q)===mt?(J!==xn||ne!==cn)&&Qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):et("WebGLTextures: Unsupported texture color space:",q)),S}function rt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=L,this.resetTextureUnits=X,this.getTextureUnits=b,this.setTextureUnits=R,this.setTexture2D=O,this.setTexture2DArray=N,this.setTexture3D=k,this.setTextureCube=H,this.rebindTextures=ce,this.setupRenderTarget=fe,this.updateRenderTargetMipmap=ge,this.updateMultisampleRenderTarget=Fe,this.setupDepthRenderbuffer=ie,this.setupFrameBufferTexture=he,this.useMultisampledRTT=Ke,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function Rv(n,e){function t(i,s=Li){let r,o=ut.getTransfer(s);if(i===cn)return n.UNSIGNED_BYTE;if(i===El)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Tl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===qh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===$h)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Wh)return n.BYTE;if(i===Xh)return n.SHORT;if(i===mr)return n.UNSIGNED_SHORT;if(i===wl)return n.INT;if(i===Zn)return n.UNSIGNED_INT;if(i===Fn)return n.FLOAT;if(i===qt)return n.HALF_FLOAT;if(i===Yh)return n.ALPHA;if(i===Zh)return n.RGB;if(i===xn)return n.RGBA;if(i===ri)return n.DEPTH_COMPONENT;if(i===ui)return n.DEPTH_STENCIL;if(i===Al)return n.RED;if(i===Rl)return n.RED_INTEGER;if(i===os)return n.RG;if(i===Cl)return n.RG_INTEGER;if(i===Pl)return n.RGBA_INTEGER;if(i===Oo||i===Bo||i===zo||i===Ho)if(o===mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Oo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Oo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Bo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===zo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ho)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Il||i===Ll||i===Dl||i===Nl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Il)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ll)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Dl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Nl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Fl||i===Ul||i===kl||i===Ol||i===Bl||i===Vo||i===zl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Fl||i===Ul)return o===mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===kl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ol)return r.COMPRESSED_R11_EAC;if(i===Bl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Vo)return r.COMPRESSED_RG11_EAC;if(i===zl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Hl||i===Vl||i===Gl||i===Wl||i===Xl||i===ql||i===$l||i===Yl||i===Zl||i===Jl||i===jl||i===Kl||i===Ql||i===ec)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Hl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Vl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Gl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Wl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Xl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ql)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===$l)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Yl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Zl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Jl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===jl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Kl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ql)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ec)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===tc||i===nc||i===ic)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===tc)return o===mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===nc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ic)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===sc||i===rc||i===Go||i===oc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===sc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===rc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Go)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===oc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===rs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Cv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Pv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,xu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new to(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Pt({vertexShader:Cv,fragmentShader:Pv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ct(new po(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yu=class extends $n{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null,x=typeof XRWebGLBinding<"u",p=new xu,m={},M=t.getContextAttributes(),T=null,v=null,w=[],y=[],C=new de,_=null,E=null,I=new Kt;I.viewport=new At;let F=new Kt;F.viewport=new At;let B=[I,F],X=new yl,b=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let Z=w[$];return Z===void 0&&(Z=new rr,w[$]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function($){let Z=w[$];return Z===void 0&&(Z=new rr,w[$]=Z),Z.getGripSpace()},this.getHand=function($){let Z=w[$];return Z===void 0&&(Z=new rr,w[$]=Z),Z.getHandSpace()};function L($){let Z=y.indexOf($.inputSource);if(Z===-1)return;let re=w[Z];re!==void 0&&(re.update($.inputSource,$.frame,c||o),re.dispatchEvent({type:$.type,data:$.inputSource}))}function P(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",P),s.removeEventListener("inputsourceschange",O);for(let $=0;$<w.length;$++){let Z=y[$];Z!==null&&(y[$]=null,w[$].disconnect(Z))}b=null,R=null,p.reset();for(let $ in m)delete m[$];if(e.setRenderTarget(T),f=null,u=null,d=null,s=null,v=null,me.stop(),i.isPresenting=!1,e.setPixelRatio(_),e.setSize(C.width,C.height,!1),E!==null){let $=E.camera;$.fov=E.fov,$.zoom=E.zoom,$.updateProjectionMatrix(),E=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&Qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,i.isPresenting===!0&&Qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",P),s.addEventListener("inputsourceschange",O),M.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(C),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let re=null,oe=null,he=null;M.depth&&(he=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=M.stencil?ui:ri,oe=M.stencil?rs:Zn);let Se={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Se),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),v=new Ut(u.textureWidth,u.textureHeight,{format:xn,type:cn,depthTexture:new ai(u.textureWidth,u.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let re={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,re),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Ut(f.framebufferWidth,f.framebufferHeight,{format:xn,type:cn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),me.setContext(s),me.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function O($){for(let Z=0;Z<$.removed.length;Z++){let re=$.removed[Z],oe=y.indexOf(re);oe>=0&&(y[oe]=null,w[oe].disconnect(re))}for(let Z=0;Z<$.added.length;Z++){let re=$.added[Z],oe=y.indexOf(re);if(oe===-1){for(let Se=0;Se<w.length;Se++)if(Se>=y.length){y.push(re),oe=Se;break}else if(y[Se]===null){y[Se]=re,oe=Se;break}if(oe===-1)break}let he=w[oe];he&&he.connect(re)}}let N=new U,k=new U;function H($,Z,re){N.setFromMatrixPosition(Z.matrixWorld),k.setFromMatrixPosition(re.matrixWorld);let oe=N.distanceTo(k),he=Z.projectionMatrix.elements,Se=re.projectionMatrix.elements,Be=he[14]/(he[10]-1),ie=he[14]/(he[10]+1),ce=(he[9]+1)/he[5],fe=(he[9]-1)/he[5],ge=(he[8]-1)/he[0],Me=(Se[8]+1)/Se[0],ke=Be*ge,Fe=Be*Me,Je=oe/(-ge+Me),Ke=Je*-ge;if(Z.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Ke),$.translateZ(Je),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),he[10]===-1)$.projectionMatrix.copy(Z.projectionMatrix),$.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{let z=Be+Je,ft=ie+Je,rt=ke-Ke,D=Fe+(oe-Ke),S=ce*ie/ft*z,q=fe*ie/ft*z;$.projectionMatrix.makePerspective(rt,D,S,q,z,ft),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function Q($,Z){Z===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(Z.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let Z=$.near,re=$.far;p.texture!==null&&(p.depthNear>0&&(Z=p.depthNear),p.depthFar>0&&(re=p.depthFar)),X.near=F.near=I.near=Z,X.far=F.far=I.far=re,(b!==X.near||R!==X.far)&&(s.updateRenderState({depthNear:X.near,depthFar:X.far}),b=X.near,R=X.far),X.layers.mask=$.layers.mask|6,I.layers.mask=X.layers.mask&-5,F.layers.mask=X.layers.mask&-3;let oe=$.parent,he=X.cameras;Q(X,oe);for(let Se=0;Se<he.length;Se++)Q(he[Se],oe);he.length===2?H(X,I,F):X.projectionMatrix.copy(I.projectionMatrix),E===null&&$.isPerspectiveCamera&&(E={camera:$,fov:$.fov,zoom:$.zoom}),Y($,X,oe)};function Y($,Z,re){re===null?$.matrix.copy(Z.matrixWorld):($.matrix.copy(re.matrixWorld),$.matrix.invert(),$.matrix.multiply(Z.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(Z.projectionMatrix),$.projectionMatrixInverse.copy(Z.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=nr*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function($){l=$,u!==null&&(u.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(X)},this.getCameraTexture=function($){return m[$]};let be=null;function ue($,Z){if(h=Z.getViewerPose(c||o),g=Z,h!==null){let re=h.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let oe=!1;re.length!==X.cameras.length&&(X.cameras.length=0,oe=!0);for(let ie=0;ie<re.length;ie++){let ce=re[ie],fe=null;if(f!==null)fe=f.getViewport(ce);else{let Me=d.getViewSubImage(u,ce);fe=Me.viewport,ie===0&&(e.setRenderTargetTextures(v,Me.colorTexture,Me.depthStencilTexture),e.setRenderTarget(v))}let ge=B[ie];ge===void 0&&(ge=new Kt,ge.layers.enable(ie),ge.viewport=new At,B[ie]=ge),ge.matrix.fromArray(ce.transform.matrix),ge.matrix.decompose(ge.position,ge.quaternion,ge.scale),ge.projectionMatrix.fromArray(ce.projectionMatrix),ge.projectionMatrixInverse.copy(ge.projectionMatrix).invert(),ge.viewport.set(fe.x,fe.y,fe.width,fe.height),ie===0&&(X.matrix.copy(ge.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),oe===!0&&X.cameras.push(ge)}let he=s.enabledFeatures;if(he&&he.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=i.getBinding();let ie=d.getDepthInformation(re[0]);ie&&ie.isValid&&ie.texture&&p.init(ie,s.renderState)}if(he&&he.includes("camera-access")&&x){e.state.unbindTexture(),d=i.getBinding();for(let ie=0;ie<re.length;ie++){let ce=re[ie].camera;if(ce){let fe=m[ce];fe||(fe=new to,m[ce]=fe);let ge=d.getCameraImage(ce);fe.sourceTexture=ge}}}}for(let re=0;re<w.length;re++){let oe=y[re],he=w[re];oe!==null&&he!==void 0&&he.update(oe,Z,c||o)}be&&be($,Z),Z.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Z}),g=null}let me=new tp;me.setAnimationLoop(ue),this.setAnimationLoop=function($){be=$},this.dispose=function(){}}},Iv=new Oe,ap=new it;ap.set(-1,0,0,0,1,0,0,0,1);function Lv(n,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,tu(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,M,T,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),d(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&f(p,m,v)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),x(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,M,T):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===en&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===en&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let M=e.get(m),T=M.envMap,v=M.envMapRotation;T&&(p.envMap.value=T,p.envMapRotation.value.setFromMatrix4(Iv.makeRotationFromEuler(v)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(ap),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,M,T){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*M,p.scale.value=T*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,M){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===en&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let M=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Dv(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,w){let y=w.program;i.uniformBlockBinding(v,y)}function c(v,w){let y=s[v.id];y===void 0&&(p(v),y=h(v),s[v.id]=y,v.addEventListener("dispose",M));let C=w.program;i.updateUBOMapping(v,C);let _=e.render.frame;r[v.id]!==_&&(u(v),r[v.id]=_)}function h(v){let w=d();v.__bindingPointIndex=w;let y=n.createBuffer(),C=v.__size,_=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,C,_),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,w,y),y}function d(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return et("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){let w=s[v.id],y=v.uniforms,C=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let _=0,E=y.length;_<E;_++){let I=y[_];if(Array.isArray(I))for(let F=0,B=I.length;F<B;F++)f(I[F],_,F,C);else f(I,_,0,C)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(v,w,y,C){if(x(v,w,y,C)===!0){let _=v.__offset,E=v.value;if(Array.isArray(E)){let I=0;for(let F=0;F<E.length;F++){let B=E[F],X=m(B);g(B,v.__data,I),typeof B!="number"&&typeof B!="boolean"&&!B.isMatrix3&&!ArrayBuffer.isView(B)&&(I+=X.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(E,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,_,v.__data)}}function g(v,w,y){typeof v=="number"||typeof v=="boolean"?w[0]=v:v.isMatrix3?(w[0]=v.elements[0],w[1]=v.elements[1],w[2]=v.elements[2],w[3]=0,w[4]=v.elements[3],w[5]=v.elements[4],w[6]=v.elements[5],w[7]=0,w[8]=v.elements[6],w[9]=v.elements[7],w[10]=v.elements[8],w[11]=0):ArrayBuffer.isView(v)?w.set(new v.constructor(v.buffer,v.byteOffset,w.length)):v.toArray(w,y)}function x(v,w,y,C){let _=v.value,E=w+"_"+y;if(C[E]===void 0)return typeof _=="number"||typeof _=="boolean"?C[E]=_:ArrayBuffer.isView(_)?C[E]=_.slice():C[E]=_.clone(),!0;{let I=C[E];if(typeof _=="number"||typeof _=="boolean"){if(I!==_)return C[E]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(I.equals(_)===!1)return I.copy(_),!0}}return!1}function p(v){let w=v.uniforms,y=0,C=16;for(let E=0,I=w.length;E<I;E++){let F=Array.isArray(w[E])?w[E]:[w[E]];for(let B=0,X=F.length;B<X;B++){let b=F[B],R=Array.isArray(b.value)?b.value:[b.value];for(let L=0,P=R.length;L<P;L++){let O=R[L],N=m(O),k=y%C,H=k%N.boundary,Q=k+H;y+=H,Q!==0&&C-Q<N.storage&&(y+=C-Q),b.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),b.__offset=y,y+=N.storage}}}let _=y%C;return _>0&&(y+=C-_),v.__size=y,v.__cache={},this}function m(v){let w={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(w.boundary=4,w.storage=4):v.isVector2?(w.boundary=8,w.storage=8):v.isVector3||v.isColor?(w.boundary=16,w.storage=12):v.isVector4?(w.boundary=16,w.storage=16):v.isMatrix3?(w.boundary=48,w.storage=48):v.isMatrix4?(w.boundary=64,w.storage=64):v.isTexture?Qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(w.boundary=16,w.storage=v.byteLength):Qe("WebGLRenderer: Unsupported uniform value type.",v),w}function M(v){let w=v.target;w.removeEventListener("dispose",M);let y=o.indexOf(w.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function T(){for(let v in s)n.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:l,update:c,dispose:T}}var Nv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),di=null;function Fv(){return di===null&&(di=new Ii(Nv,16,16,os,qt),di.name="DFG_LUT",di.minFilter=Qt,di.magFilter=Qt,di.wrapS=si,di.wrapT=si,di.generateMipmaps=!1,di.needsUpdate=!0),di}var dc=class{constructor(e={}){let{canvas:t=Mf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=cn}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;let x=f,p=new Set([Pl,Cl,Rl]),m=new Set([cn,Zn,mr,rs,El,Tl]),M=new Uint32Array(4),T=new Int32Array(4),v=new U,w=null,y=null,C=[],_=[],E=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,F=!1,B=null,X=null,b=null,R=null;this._outputColorSpace=fn;let L=0,P=0,O=null,N=-1,k=null,H=new At,Q=new At,Y=null,be=new tt(0),ue=0,me=t.width,$=t.height,Z=1,re=null,oe=null,he=new At(0,0,me,$),Se=new At(0,0,me,$),Be=!1,ie=new or,ce=!1,fe=!1,ge=new Oe,Me=new U,ke=new At,Fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Je=!1;function Ke(){return O===null?Z:1}let z=i;function ft(A,V){return t.getContext(A,V)}let rt,D,S,q,J,ne,ye,we,se,le,Ae,$e,Te,Ee,Ge,Ze,nt,W,Re,ae,Ce,Ue,pe;try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"186"}`),t.addEventListener("webglcontextlost",bt,!1),t.addEventListener("webglcontextrestored",gt,!1),t.addEventListener("webglcontextcreationerror",Bn,!1),z===null){let V="webgl2";if(z=ft(V,A),z===null)throw ft(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}je()}catch(A){throw t.removeEventListener("webglcontextlost",bt,!1),t.removeEventListener("webglcontextrestored",gt,!1),t.removeEventListener("webglcontextcreationerror",Bn,!1),et("WebGLRenderer: "+A.message),A}function je(){rt=new Vx(z),rt.init(),Ce=new Rv(z,rt),D=new Lx(z,rt,e,Ce),S=new Tv(z,rt),D.reversedDepthBuffer&&u&&S.buffers.depth.setReversed(!0),X=z.createFramebuffer(),b=z.createFramebuffer(),R=z.createFramebuffer(),q=new Xx(z),J=new dv,ne=new Av(z,rt,S,J,D,Ce,q),ye=new Hx(I),we=new $g(z),Ue=new Px(z,we),se=new Gx(z,we,q,Ue),le=new $x(z,se,we,Ue,q),W=new qx(z,D,ne),Ge=new Dx(J),Ae=new uv(I,ye,rt,D,Ue,Ge),$e=new Lv(I,J),Te=new pv,Ee=new vv(rt),nt=new Cx(I,ye,S,le,g,l),Ze=new Ev(I,le,D),pe=new Dv(z,q,D,S),Re=new Ix(z,rt,q),ae=new Wx(z,rt,q),q.programs=Ae.programs,I.capabilities=D,I.extensions=rt,I.properties=J,I.renderLists=Te,I.shadowMap=Ze,I.state=S,I.info=q}x!==cn&&(E=new Zx(x,t.width,t.height,a,s,r));let qe=new yu(I,z);this.xr=qe,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let A=rt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=rt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(A){A!==void 0&&(Z=A,this.setSize(me,$,!1))},this.getSize=function(A){return A.set(me,$)},this.setSize=function(A,V,te=!0){if(qe.isPresenting){Qe("WebGLRenderer: Can't change size while VR device is presenting.");return}me=A,$=V,t.width=Math.floor(A*Z),t.height=Math.floor(V*Z),te===!0&&(t.style.width=A+"px",t.style.height=V+"px"),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,A,V)},this.getDrawingBufferSize=function(A){return A.set(me*Z,$*Z).floor()},this.setDrawingBufferSize=function(A,V,te){me=A,$=V,Z=te,t.width=Math.floor(A*te),t.height=Math.floor(V*te),this.setViewport(0,0,A,V)},this.setEffects=function(A){if(x===cn){et("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let V=0;V<A.length;V++)if(A[V].isOutputPass===!0){Qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(H)},this.getViewport=function(A){return A.copy(he)},this.setViewport=function(A,V,te,j){A.isVector4?he.set(A.x,A.y,A.z,A.w):he.set(A,V,te,j),S.viewport(H.copy(he).multiplyScalar(Z).round())},this.getScissor=function(A){return A.copy(Se)},this.setScissor=function(A,V,te,j){A.isVector4?Se.set(A.x,A.y,A.z,A.w):Se.set(A,V,te,j),S.scissor(Q.copy(Se).multiplyScalar(Z).round())},this.getScissorTest=function(){return Be},this.setScissorTest=function(A){S.setScissorTest(Be=A)},this.setOpaqueSort=function(A){re=A},this.setTransparentSort=function(A){oe=A},this.getClearColor=function(A){return A.copy(nt.getClearColor())},this.setClearColor=function(){nt.setClearColor(...arguments)},this.getClearAlpha=function(){return nt.getClearAlpha()},this.setClearAlpha=function(){nt.setClearAlpha(...arguments)},this.clear=function(A=!0,V=!0,te=!0){let j=0;if(A){let K=!1;if(O!==null){let Ne=O.texture.format;K=p.has(Ne)}if(K){let Ne=O.texture.type,Ve=m.has(Ne),Le=nt.getClearColor(),We=nt.getClearAlpha(),Ye=Le.r,lt=Le.g,dt=Le.b;Ve?(M[0]=Ye,M[1]=lt,M[2]=dt,M[3]=We,z.clearBufferuiv(z.COLOR,0,M)):(T[0]=Ye,T[1]=lt,T[2]=dt,T[3]=We,z.clearBufferiv(z.COLOR,0,T))}else j|=z.COLOR_BUFFER_BIT}V&&(j|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),te&&(j|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&z.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),B=A},this.dispose=function(){t.removeEventListener("webglcontextlost",bt,!1),t.removeEventListener("webglcontextrestored",gt,!1),t.removeEventListener("webglcontextcreationerror",Bn,!1),nt.dispose(),Te.dispose(),Ee.dispose(),J.dispose(),ye.dispose(),le.dispose(),Ue.dispose(),pe.dispose(),Ae.dispose(),qe.dispose(),qe.removeEventListener("sessionstart",ku),qe.removeEventListener("sessionend",Ou),ls.stop()};function bt(A){A.preventDefault(),Kh("WebGLRenderer: Context Lost."),F=!0}function gt(){Kh("WebGLRenderer: Context Restored."),F=!1;let A=q.autoReset,V=Ze.enabled,te=Ze.autoUpdate,j=Ze.needsUpdate,K=Ze.type;je(),q.autoReset=A,Ze.enabled=V,Ze.autoUpdate=te,Ze.needsUpdate=j,Ze.type=K}function Bn(A){et("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Kn(A){let V=A.target;V.removeEventListener("dispose",Kn),Dp(V)}function Dp(A){Np(A),J.remove(A)}function Np(A){let V=J.get(A).programs;V!==void 0&&(V.forEach(function(te){Ae.releaseProgram(te)}),A.isShaderMaterial&&Ae.releaseShaderCache(A))}this.renderBufferDirect=function(A,V,te,j,K,Ne){V===null&&(V=Fe);let Ve=K.isMesh&&K.matrixWorld.determinantAffine()<0,Le=kp(A,V,te,j,K);S.setMaterial(j,Ve);let We=te.index,Ye=1;if(j.wireframe===!0){if(We=se.getWireframeAttribute(te),We===void 0)return;Ye=2}let lt=te.drawRange,dt=te.attributes.position,Xe=lt.start*Ye,_t=(lt.start+lt.count)*Ye;Ne!==null&&(Xe=Math.max(Xe,Ne.start*Ye),_t=Math.min(_t,(Ne.start+Ne.count)*Ye)),We!==null?(Xe=Math.max(Xe,0),_t=Math.min(_t,We.count)):dt!=null&&(Xe=Math.max(Xe,0),_t=Math.min(_t,dt.count));let Ot=_t-Xe;if(Ot<0||Ot===1/0)return;Ue.setup(K,j,Le,te,We);let Mt,vt=Re;if(We!==null&&(Mt=we.get(We),vt=ae,vt.setIndex(Mt)),K.isMesh)j.wireframe===!0?(S.setLineWidth(j.wireframeLinewidth*Ke()),vt.setMode(z.LINES)):vt.setMode(z.TRIANGLES);else if(K.isLine){let nn=j.linewidth;nn===void 0&&(nn=1),S.setLineWidth(nn*Ke()),K.isLineSegments?vt.setMode(z.LINES):K.isLineLoop?vt.setMode(z.LINE_LOOP):vt.setMode(z.LINE_STRIP)}else K.isPoints?vt.setMode(z.POINTS):K.isSprite&&vt.setMode(z.TRIANGLES);if(K.isBatchedMesh)if(rt.get("WEBGL_multi_draw"))vt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let nn=K._multiDrawStarts,He=K._multiDrawCounts,un=K._multiDrawCount,pt=We?we.get(We).bytesPerElement:1,En=J.get(j).currentProgram.getUniforms();for(let Qn=0;Qn<un;Qn++)En.setValue(z,"_gl_DrawID",Qn),vt.render(nn[Qn]/pt,He[Qn])}else if(K.isInstancedMesh)vt.renderInstances(Xe,Ot,K.count);else if(te.isInstancedBufferGeometry){let nn=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,He=Math.min(te.instanceCount,nn);vt.renderInstances(Xe,Ot,He)}else vt.render(Xe,Ot)};function Uu(A,V,te,j){B!==null&&A.isNodeMaterial&&B.setObject(j,A),ce===!0&&Ge.setState(A,te,!1),A.transparent===!0&&A.side===_n&&A.forceSinglePass===!1?(A.side=en,A.needsUpdate=!0,la(A,V,j),A.side=hi,A.needsUpdate=!0,la(A,V,j),A.side=_n):la(A,V,j)}this.compile=function(A,V,te=null){te===null&&(te=A),B!==null&&B.renderStart(A,V,te),y=Ee.get(te),y.init(V),_.push(y),te.traverseVisible(function(K){K.isLight&&K.layers.test(V.layers)&&(y.pushLight(K),K.castShadow&&y.pushShadow(K))}),A!==te&&A.traverseVisible(function(K){K.isLight&&K.layers.test(V.layers)&&(y.pushLight(K),K.castShadow&&y.pushShadow(K))}),y.setupLights(),B!==null&&B.updateLights(y.state.lightsArray),fe=this.localClippingEnabled,ce=Ge.init(this.clippingPlanes,fe),ce===!0&&Ge.setGlobalState(this.clippingPlanes,V),B!==null&&Ze.render(y.state.shadowsArray,te,V);let j=new Set;return A.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Ne=K.material;if(Ne)if(Array.isArray(Ne))for(let Ve=0;Ve<Ne.length;Ve++){let Le=Ne[Ve];Uu(Le,te,V,K),j.add(Le)}else Uu(Ne,te,V,K),j.add(Ne)}),y=_.pop(),B!==null&&B.renderEnd(),j},this.compileAsync=function(A,V,te=null){let j=this.compile(A,V,te);return new Promise(K=>{function Ne(){if(j.forEach(function(Ve){let We=J.get(Ve).currentProgram;(We===void 0||We.isReady())&&j.delete(Ve)}),j.size===0){K(A);return}setTimeout(Ne,10)}rt.get("KHR_parallel_shader_compile")!==null?Ne():setTimeout(Ne,10)})};let Fc=null;function Fp(A){Fc&&Fc(A)}function ku(){ls.stop()}function Ou(){ls.start()}let ls=new tp;ls.setAnimationLoop(Fp),typeof self<"u"&&ls.setContext(self),this.setAnimationLoop=function(A){Fc=A,qe.setAnimationLoop(A),A===null?ls.stop():ls.start()},qe.addEventListener("sessionstart",ku),qe.addEventListener("sessionend",Ou),this.render=function(A,V){if(V!==void 0&&V.isCamera!==!0){et("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;B!==null&&B.renderStart(A,V);let te=qe.enabled===!0&&qe.isPresenting===!0,j=E!==null&&(O===null||te)&&E.begin(I,O);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),qe.enabled===!0&&qe.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(qe.cameraAutoUpdate===!0&&qe.updateCamera(V),V=qe.getCamera()),A.isScene===!0&&A.onBeforeRender(I,A,V,O),y=Ee.get(A,_.length),y.init(V),y.state.textureUnits=ne.getTextureUnits(),_.push(y),ge.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),ie.setFromProjectionMatrix(ge,qn,V.reversedDepth),fe=this.localClippingEnabled,ce=Ge.init(this.clippingPlanes,fe),w=Te.get(A,C.length),w.init(),C.push(w),qe.enabled===!0&&qe.isPresenting===!0){let Ve=I.xr.getDepthSensingMesh();Ve!==null&&Uc(Ve,V,-1/0,I.sortObjects)}Uc(A,V,0,I.sortObjects),w.finish(),B!==null&&B.updateLights(y.state.lightsArray),I.sortObjects===!0&&w.sort(re,oe),Je=qe.enabled===!1||qe.isPresenting===!1||qe.hasDepthSensing()===!1,Je&&nt.addToRenderList(w,A),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),ce===!0&&Ge.beginShadows();let K=y.state.shadowsArray;if(Ze.render(K,A,V),ce===!0&&Ge.endShadows(),(j&&E.hasRenderPass())===!1){let Ve=w.opaque,Le=w.transmissive;if(y.setupLights(),V.isArrayCamera){let We=V.cameras;if(Le.length>0)for(let Ye=0,lt=We.length;Ye<lt;Ye++){let dt=We[Ye];zu(Ve,Le,A,dt)}Je&&nt.render(A);for(let Ye=0,lt=We.length;Ye<lt;Ye++){let dt=We[Ye];Bu(w,A,dt,dt.viewport)}}else Le.length>0&&zu(Ve,Le,A,V),Je&&nt.render(A),Bu(w,A,V)}O!==null&&P===0&&(ne.updateMultisampleRenderTarget(O),ne.updateRenderTargetMipmap(O)),j&&E.end(I),A.isScene===!0&&A.onAfterRender(I,A,V),Ue.resetDefaultState(),N=-1,k=null,_.pop(),_.length>0?(y=_[_.length-1],ne.setTextureUnits(y.state.textureUnits),ce===!0&&Ge.setGlobalState(I.clippingPlanes,y.state.camera)):y=null,C.pop(),C.length>0?w=C[C.length-1]:w=null,B!==null&&B.renderEnd()};function Uc(A,V,te,j){if(A.visible===!1)return;if(A.layers.test(V.layers)){if(A.isGroup)te=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(V);else if(A.isLightProbeGrid)y.pushLightProbeGrid(A);else if(A.isLight)y.pushLight(A),A.castShadow&&y.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||A.intersectsFrustum(ie)){j&&ke.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ge);let Ve=le.update(A),Le=A.material;Le.visible&&w.push(A,Ve,Le,te,ke.z,null,V)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||A.intersectsFrustum(ie))){let Ve=le.update(A),Le=A.material;if(j&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ke.copy(A.boundingSphere.center)):(Ve.boundingSphere===null&&Ve.computeBoundingSphere(),ke.copy(Ve.boundingSphere.center)),ke.applyMatrix4(A.matrixWorld).applyMatrix4(ge)),Array.isArray(Le)){let We=Ve.groups;for(let Ye=0,lt=We.length;Ye<lt;Ye++){let dt=We[Ye],Xe=Le[dt.materialIndex];Xe&&Xe.visible&&w.push(A,Ve,Xe,te,ke.z,dt,V)}}else Le.visible&&w.push(A,Ve,Le,te,ke.z,null,V)}}let Ne=A.children;for(let Ve=0,Le=Ne.length;Ve<Le;Ve++)Uc(Ne[Ve],V,te,j)}function Bu(A,V,te,j){let{opaque:K,transmissive:Ne,transparent:Ve}=A;y.setupLightsView(te),ce===!0&&Ge.setGlobalState(I.clippingPlanes,te),j&&S.viewport(H.copy(j)),K.length>0&&aa(K,V,te),Ne.length>0&&aa(Ne,V,te),Ve.length>0&&aa(Ve,V,te),S.buffers.depth.setTest(!0),S.buffers.depth.setMask(!0),S.buffers.color.setMask(!0),S.setPolygonOffset(!1)}function zu(A,V,te,j){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[j.id]===void 0){let Xe=rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[j.id]=new Ut(1,1,{generateMipmaps:!0,type:Xe?qt:cn,minFilter:ss,samples:Math.max(4,D.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ut.workingColorSpace})}let Ne=y.state.transmissionRenderTarget[j.id],Ve=j.viewport||H;Ne.setSize(Ve.z*I.transmissionResolutionScale,Ve.w*I.transmissionResolutionScale);let Le=I.getRenderTarget(),We=I.getActiveCubeFace(),Ye=I.getActiveMipmapLevel();I.setRenderTarget(Ne),I.getClearColor(be),ue=I.getClearAlpha(),ue<1&&I.setClearColor(16777215,.5),I.clear(),Je&&nt.render(te);let lt=I.toneMapping;I.toneMapping=Yn;let dt=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),y.setupLightsView(j),ce===!0&&Ge.setGlobalState(I.clippingPlanes,j),aa(A,te,j),ne.updateMultisampleRenderTarget(Ne),ne.updateRenderTargetMipmap(Ne),rt.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let _t=0,Ot=V.length;_t<Ot;_t++){let Mt=V[_t],{object:vt,geometry:nn,material:He,group:un}=Mt;if(He.side===_n&&vt.layers.test(j.layers)){let pt=He.side;He.side=en,He.needsUpdate=!0,Hu(vt,te,j,nn,He,un),He.side=pt,He.needsUpdate=!0,Xe=!0}}Xe===!0&&(ne.updateMultisampleRenderTarget(Ne),ne.updateRenderTargetMipmap(Ne))}I.setRenderTarget(Le,We,Ye),I.setClearColor(be,ue),dt!==void 0&&(j.viewport=dt),I.toneMapping=lt}function aa(A,V,te){let j=V.isScene===!0?V.overrideMaterial:null;for(let K=0,Ne=A.length;K<Ne;K++){let Ve=A[K],{object:Le,geometry:We,group:Ye}=Ve,lt=Ve.material;lt.allowOverride===!0&&j!==null&&(lt=j),Le.layers.test(te.layers)&&Hu(Le,V,te,We,lt,Ye)}}function Hu(A,V,te,j,K,Ne){B!==null&&K.isNodeMaterial&&B.setObject(A,K),A.onBeforeRender(I,V,te,j,K,Ne),A.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),K.onBeforeRender(I,V,te,j,A,Ne),K.transparent===!0&&K.side===_n&&K.forceSinglePass===!1?(K.side=en,K.needsUpdate=!0,I.renderBufferDirect(te,V,j,K,A,Ne),K.side=hi,K.needsUpdate=!0,I.renderBufferDirect(te,V,j,K,A,Ne),K.side=_n):I.renderBufferDirect(te,V,j,K,A,Ne),A.onAfterRender(I,V,te,j,K,Ne)}function la(A,V,te){V.isScene!==!0&&(V=Fe);let j=J.get(A),K=y.state.lights,Ne=y.state.shadowsArray,Ve=K.state.version,Le=Ae.getParameters(A,K.state,Ne,V,te,y.state.lightProbeGridArray),We=Ae.getProgramCacheKey(Le),Ye=j.programs;j.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?V.environment:null,j.fog=V.fog;let lt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;j.envMap=ye.get(A.envMap||j.environment,lt),j.envMapRotation=j.environment!==null&&A.envMap===null?V.environmentRotation:A.envMapRotation,Ye===void 0&&(A.addEventListener("dispose",Kn),Ye=new Map,j.programs=Ye);let dt=Ye.get(We);if(dt!==void 0){if(j.currentProgram===dt&&j.lightsStateVersion===Ve)return Gu(A,Le),dt}else Le.uniforms=Ae.getUniforms(A),B!==null&&A.isNodeMaterial&&B.build(A,te,Le),A.onBeforeCompile(Le,I),dt=Ae.acquireProgram(Le,We),Ye.set(We,dt),j.uniforms=Le.uniforms;let Xe=j.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Xe.clippingPlanes=Ge.uniform),Gu(A,Le),j.needsLights=Bp(A),j.lightsStateVersion=Ve,j.needsLights&&(Xe.ambientLightColor.value=K.state.ambient,Xe.lightProbe.value=K.state.probe,Xe.sunLights.value=K.state.sun,Xe.sunLightShadows.value=K.state.sunShadow,Xe.directionalLights.value=K.state.directional,Xe.directionalLightShadows.value=K.state.directionalShadow,Xe.spotLights.value=K.state.spot,Xe.spotLightShadows.value=K.state.spotShadow,Xe.rectAreaLights.value=K.state.rectArea,Xe.ltc_1.value=K.state.rectAreaLTC1,Xe.ltc_2.value=K.state.rectAreaLTC2,Xe.pointLights.value=K.state.point,Xe.pointLightShadows.value=K.state.pointShadow,Xe.hemisphereLights.value=K.state.hemi,Xe.sunShadowMatrix.value=K.state.sunShadowMatrix,Xe.sunShadowCascade.value=K.state.sunShadowCascade,Xe.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Xe.spotLightMatrix.value=K.state.spotLightMatrix,Xe.spotLightMap.value=K.state.spotLightMap,Xe.pointShadowMatrix.value=K.state.pointShadowMatrix),j.lightProbeGrid=y.state.lightProbeGridArray.length>0,j.currentProgram=dt,j.uniformsList=null,dt}function Vu(A){if(A.uniformsList===null){let V=A.currentProgram.getUniforms();A.uniformsList=xr.seqWithValue(V.seq,A.uniforms)}return A.uniformsList}function Gu(A,V){let te=J.get(A);te.outputColorSpace=V.outputColorSpace,te.batching=V.batching,te.batchingColor=V.batchingColor,te.instancing=V.instancing,te.instancingColor=V.instancingColor,te.instancingMorph=V.instancingMorph,te.skinning=V.skinning,te.morphTargets=V.morphTargets,te.morphNormals=V.morphNormals,te.morphColors=V.morphColors,te.morphTargetsCount=V.morphTargetsCount,te.numClippingPlanes=V.numClippingPlanes,te.numIntersection=V.numClipIntersection,te.vertexAlphas=V.vertexAlphas,te.vertexTangents=V.vertexTangents,te.toneMapping=V.toneMapping}function Up(A,V){if(A.length===0)return null;if(A.length===1)return A[0].texture!==null?A[0]:null;v.setFromMatrixPosition(V.matrixWorld);for(let te=0,j=A.length;te<j;te++){let K=A[te];if(K.texture!==null&&K.boundingBox.containsPoint(v))return K}return null}function kp(A,V,te,j,K){V.isScene!==!0&&(V=Fe),ne.resetTextureUnits();let Ne=V.fog,Ve=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?V.environment:null,Le=O===null?I.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:ut.workingColorSpace,We=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,Ye=ye.get(j.envMap||Ve,We),lt=j.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,dt=!!te.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Xe=!!te.morphAttributes.position,_t=!!te.morphAttributes.normal,Ot=!!te.morphAttributes.color,Mt=Yn;j.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(Mt=I.toneMapping);let vt=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,nn=vt!==void 0?vt.length:0,He=J.get(j),un=y.state.lights;if(ce===!0&&(fe===!0||A!==k)){let St=A===k&&j.id===N;Ge.setState(j,A,St)}let pt=!1;j.version===He.__version?(He.needsLights&&He.lightsStateVersion!==un.state.version||He.outputColorSpace!==Le||K.isBatchedMesh&&He.batching===!1||!K.isBatchedMesh&&He.batching===!0||K.isBatchedMesh&&He.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&He.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&He.instancing===!1||!K.isInstancedMesh&&He.instancing===!0||K.isSkinnedMesh&&He.skinning===!1||!K.isSkinnedMesh&&He.skinning===!0||K.isInstancedMesh&&He.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&He.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&He.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&He.instancingMorph===!1&&K.morphTexture!==null||He.envMap!==Ye||j.fog===!0&&He.fog!==Ne||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==Ge.numPlanes||He.numIntersection!==Ge.numIntersection)||He.vertexAlphas!==lt||He.vertexTangents!==dt||He.morphTargets!==Xe||He.morphNormals!==_t||He.morphColors!==Ot||He.toneMapping!==Mt||He.morphTargetsCount!==nn||!!He.lightProbeGrid!=y.state.lightProbeGridArray.length>0)&&(pt=!0):(pt=!0,He.__version=j.version);let En=He.currentProgram;pt===!0&&(En=la(j,V,K),B&&j.isNodeMaterial&&B.onUpdateProgram(j,En,He));let Qn=!1,Oi=!1,Ls=!1,yt=En.getUniforms(),Nt=He.uniforms;if(S.useProgram(En.program)&&(Qn=!0,Oi=!0,Ls=!0),j.id!==N&&(N=j.id,Oi=!0),He.needsLights){let St=Up(y.state.lightProbeGridArray,K);He.lightProbeGrid!==St&&(He.lightProbeGrid=St,Oi=!0)}if(Qn||k!==A){S.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),yt.setValue(z,"projectionMatrix",A.projectionMatrix),yt.setValue(z,"viewMatrix",A.matrixWorldInverse);let zi=yt.map.cameraPosition;zi!==void 0&&zi.setValue(z,Me.setFromMatrixPosition(A.matrixWorld)),D.logarithmicDepthBuffer&&yt.setValue(z,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&yt.setValue(z,"isOrthographic",A.isOrthographicCamera===!0),k!==A&&(k=A,Oi=!0,Ls=!0)}if(He.needsLights&&(un.state.sunShadowMap.length>0&&yt.setValue(z,"sunShadowMap",un.state.sunShadowMap,ne),un.state.directionalShadowMap.length>0&&yt.setValue(z,"directionalShadowMap",un.state.directionalShadowMap,ne),un.state.spotShadowMap.length>0&&yt.setValue(z,"spotShadowMap",un.state.spotShadowMap,ne),un.state.pointShadowMap.length>0&&yt.setValue(z,"pointShadowMap",un.state.pointShadowMap,ne)),K.isSkinnedMesh){yt.setOptional(z,K,"bindMatrix"),yt.setOptional(z,K,"bindMatrixInverse");let St=K.skeleton;St&&(St.boneTexture===null&&St.computeBoneTexture(),yt.setValue(z,"boneTexture",St.boneTexture,ne))}K.isBatchedMesh&&(yt.setOptional(z,K,"batchingTexture"),yt.setValue(z,"batchingTexture",K._matricesTexture,ne),yt.setOptional(z,K,"batchingIdTexture"),yt.setValue(z,"batchingIdTexture",K._indirectTexture,ne),yt.setOptional(z,K,"batchingColorTexture"),K._colorsTexture!==null&&yt.setValue(z,"batchingColorTexture",K._colorsTexture,ne));let Bi=te.morphAttributes;if((Bi.position!==void 0||Bi.normal!==void 0||Bi.color!==void 0)&&W.update(K,te,En),(Oi||He.receiveShadow!==K.receiveShadow)&&(He.receiveShadow=K.receiveShadow,yt.setValue(z,"receiveShadow",K.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&V.environment!==null&&(Nt.envMapIntensity.value=V.environmentIntensity),Nt.dfgLUT!==void 0&&(Nt.dfgLUT.value=Fv()),Oi){if(yt.setValue(z,"toneMappingExposure",I.toneMappingExposure),He.needsLights&&Op(Nt,Ls),Ne&&j.fog===!0&&$e.refreshFogUniforms(Nt,Ne),$e.refreshMaterialUniforms(Nt,j,Z,$,y.state.transmissionRenderTarget[A.id]),He.needsLights&&He.lightProbeGrid){let St=He.lightProbeGrid;Nt.probesSH.value=St.texture,Nt.probesMin.value.copy(St.boundingBox.min),Nt.probesMax.value.copy(St.boundingBox.max),Nt.probesResolution.value.copy(St.resolution)}xr.upload(z,Vu(He),Nt,ne)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(xr.upload(z,Vu(He),Nt,ne),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&yt.setValue(z,"center",K.center),yt.setValue(z,"modelViewMatrix",K.modelViewMatrix),yt.setValue(z,"normalMatrix",K.normalMatrix),yt.setValue(z,"modelMatrix",K.matrixWorld),j.uniformsGroups!==void 0){let St=j.uniformsGroups;for(let zi=0,Ds=St.length;zi<Ds;zi++){let Xu=St[zi];pe.update(Xu,En),pe.bind(Xu,En)}}return En}function Op(A,V){A.ambientLightColor.needsUpdate=V,A.lightProbe.needsUpdate=V,A.sunLights.needsUpdate=V,A.sunLightShadows.needsUpdate=V,A.directionalLights.needsUpdate=V,A.directionalLightShadows.needsUpdate=V,A.pointLights.needsUpdate=V,A.pointLightShadows.needsUpdate=V,A.spotLights.needsUpdate=V,A.spotLightShadows.needsUpdate=V,A.rectAreaLights.needsUpdate=V,A.hemisphereLights.needsUpdate=V}function Bp(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(A,V,te){let j=J.get(A);j.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),J.get(A.texture).__webglTexture=V,J.get(A.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:te,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,V){let te=J.get(A);te.__webglFramebuffer=V,te.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(A,V=0,te=0){O=A,L=V,P=te;let j=null,K=!1,Ne=!1;if(A){let Le=J.get(A);if(Le.__useDefaultFramebuffer!==void 0){S.bindFramebuffer(z.FRAMEBUFFER,Le.__webglFramebuffer),H.copy(A.viewport),Q.copy(A.scissor),Y=A.scissorTest,S.viewport(H),S.scissor(Q),S.setScissorTest(Y),N=-1;return}else if(Le.__webglFramebuffer===void 0)ne.setupRenderTarget(A);else if(Le.__hasExternalTextures)ne.rebindTextures(A,J.get(A.texture).__webglTexture,J.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let lt=A.depthTexture;if(Le.__boundDepthTexture!==lt){if(lt!==null&&J.has(lt)&&(A.width!==lt.image.width||A.height!==lt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ne.setupDepthRenderbuffer(A)}}let We=A.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(Ne=!0);let Ye=J.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ye[V])?j=Ye[V][te]:j=Ye[V],K=!0):A.samples>0&&ne.useMultisampledRTT(A)===!1?j=J.get(A).__webglMultisampledFramebuffer:Array.isArray(Ye)?j=Ye[te]:j=Ye,H.copy(A.viewport),Q.copy(A.scissor),Y=A.scissorTest}else H.copy(he).multiplyScalar(Z).floor(),Q.copy(Se).multiplyScalar(Z).floor(),Y=Be;if(te!==0&&(j=X),S.bindFramebuffer(z.FRAMEBUFFER,j)&&S.drawBuffers(A,j),S.viewport(H),S.scissor(Q),S.setScissorTest(Y),K){let Le=J.get(A.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+V,Le.__webglTexture,te)}else if(Ne){let Le=V;for(let We=0;We<A.textures.length;We++){let Ye=J.get(A.textures[We]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+We,Ye.__webglTexture,te,Le)}}else if(A!==null&&te!==0){let Le=J.get(A.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Le.__webglTexture,te)}N=-1};function Wu(A){let V=J.get(A);return(V.__readFormat!==A.format||V.__readType!==A.type)&&(V.__readFormat=A.format,V.__readType=A.type,V.__formatReadable=D.textureFormatReadable(A.format),V.__typeReadable=D.textureTypeReadable(A.type)),V}this.readRenderTargetPixels=function(A,V,te,j,K,Ne,Ve,Le=0){if(!(A&&A.isWebGLRenderTarget)){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let We=J.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ve!==void 0&&(We=We[Ve]),We){S.bindFramebuffer(z.FRAMEBUFFER,We);try{let Ye=A.textures[Le],lt=Ye.format,dt=Ye.type;A.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Le);let Xe=Wu(Ye);if(Xe.__formatReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Xe.__typeReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=A.width-j&&te>=0&&te<=A.height-K&&z.readPixels(V,te,j,K,Ce.convert(lt),Ce.convert(dt),Ne)}finally{let Ye=O!==null?J.get(O).__webglFramebuffer:null;S.bindFramebuffer(z.FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(A,V,te,j,K,Ne,Ve,Le=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let We=J.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ve!==void 0&&(We=We[Ve]),We)if(V>=0&&V<=A.width-j&&te>=0&&te<=A.height-K){S.bindFramebuffer(z.FRAMEBUFFER,We);let Ye=A.textures[Le],lt=Ye.format,dt=Ye.type;A.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Le);let Xe=Wu(Ye);if(Xe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Xe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _t=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,_t),z.bufferData(z.PIXEL_PACK_BUFFER,Ne.byteLength,z.STREAM_READ),z.readPixels(V,te,j,K,Ce.convert(lt),Ce.convert(dt),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let Ot=O!==null?J.get(O).__webglFramebuffer:null;S.bindFramebuffer(z.FRAMEBUFFER,Ot);let Mt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Ef(z,Mt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,_t),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Ne),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(_t),z.deleteSync(Mt),Ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,V=null,te=0){let j=Math.pow(2,-te),K=Math.floor(A.image.width*j),Ne=Math.floor(A.image.height*j),Ve=V!==null?V.x:0,Le=V!==null?V.y:0;ne.setTexture2D(A,0),z.copyTexSubImage2D(z.TEXTURE_2D,te,0,0,Ve,Le,K,Ne),S.unbindTexture()},this.copyTextureToTexture=function(A,V,te=null,j=null,K=0,Ne=0){let Ve,Le,We,Ye,lt,dt,Xe,_t,Ot,Mt=A.isCompressedTexture?A.mipmaps[Ne]:A.image;if(te!==null)Ve=te.max.x-te.min.x,Le=te.max.y-te.min.y,We=te.isBox3?te.max.z-te.min.z:1,Ye=te.min.x,lt=te.min.y,dt=te.isBox3?te.min.z:0;else{let Nt=Math.pow(2,-K);Ve=Math.floor(Mt.width*Nt),Le=Math.floor(Mt.height*Nt),A.isDataArrayTexture?We=Mt.depth:A.isData3DTexture?We=Math.floor(Mt.depth*Nt):We=1,Ye=0,lt=0,dt=0}j!==null?(Xe=j.x,_t=j.y,Ot=j.z):(Xe=0,_t=0,Ot=0);let vt=Ce.convert(V.format),nn=Ce.convert(V.type),He;V.isData3DTexture?(ne.setTexture3D(V,0),He=z.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(ne.setTexture2DArray(V,0),He=z.TEXTURE_2D_ARRAY):(ne.setTexture2D(V,0),He=z.TEXTURE_2D),S.activeTexture(z.TEXTURE0),S.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,V.flipY),S.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),S.pixelStorei(z.UNPACK_ALIGNMENT,V.unpackAlignment);let un=S.getParameter(z.UNPACK_ROW_LENGTH),pt=S.getParameter(z.UNPACK_IMAGE_HEIGHT),En=S.getParameter(z.UNPACK_SKIP_PIXELS),Qn=S.getParameter(z.UNPACK_SKIP_ROWS),Oi=S.getParameter(z.UNPACK_SKIP_IMAGES);S.pixelStorei(z.UNPACK_ROW_LENGTH,Mt.width),S.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Mt.height),S.pixelStorei(z.UNPACK_SKIP_PIXELS,Ye),S.pixelStorei(z.UNPACK_SKIP_ROWS,lt),S.pixelStorei(z.UNPACK_SKIP_IMAGES,dt);let Ls=A.isDataArrayTexture||A.isData3DTexture,yt=V.isDataArrayTexture||V.isData3DTexture;if(A.isDepthTexture){let Nt=J.get(A),Bi=J.get(V),St=J.get(Nt.__renderTarget),zi=J.get(Bi.__renderTarget);S.bindFramebuffer(z.READ_FRAMEBUFFER,St.__webglFramebuffer),S.bindFramebuffer(z.DRAW_FRAMEBUFFER,zi.__webglFramebuffer);for(let Ds=0;Ds<We;Ds++)Ls&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,J.get(A).__webglTexture,K,dt+Ds),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,J.get(V).__webglTexture,Ne,Ot+Ds)),z.blitFramebuffer(Ye,lt,Ve,Le,Xe,_t,Ve,Le,z.DEPTH_BUFFER_BIT,z.NEAREST);S.bindFramebuffer(z.READ_FRAMEBUFFER,null),S.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(K!==0||A.isRenderTargetTexture||J.has(A)){let Nt=J.get(A),Bi=J.get(V);S.bindFramebuffer(z.READ_FRAMEBUFFER,b),S.bindFramebuffer(z.DRAW_FRAMEBUFFER,R);for(let St=0;St<We;St++)Ls?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Nt.__webglTexture,K,dt+St):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Nt.__webglTexture,K),yt?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Bi.__webglTexture,Ne,Ot+St):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Bi.__webglTexture,Ne),K!==0?z.blitFramebuffer(Ye,lt,Ve,Le,Xe,_t,Ve,Le,z.COLOR_BUFFER_BIT,z.NEAREST):yt?z.copyTexSubImage3D(He,Ne,Xe,_t,Ot+St,Ye,lt,Ve,Le):z.copyTexSubImage2D(He,Ne,Xe,_t,Ye,lt,Ve,Le);S.bindFramebuffer(z.READ_FRAMEBUFFER,null),S.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else yt?A.isDataTexture||A.isData3DTexture?z.texSubImage3D(He,Ne,Xe,_t,Ot,Ve,Le,We,vt,nn,Mt.data):V.isCompressedArrayTexture?z.compressedTexSubImage3D(He,Ne,Xe,_t,Ot,Ve,Le,We,vt,Mt.data):z.texSubImage3D(He,Ne,Xe,_t,Ot,Ve,Le,We,vt,nn,Mt):A.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Ne,Xe,_t,Ve,Le,vt,nn,Mt.data):A.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Ne,Xe,_t,Mt.width,Mt.height,vt,Mt.data):z.texSubImage2D(z.TEXTURE_2D,Ne,Xe,_t,Ve,Le,vt,nn,Mt);S.pixelStorei(z.UNPACK_ROW_LENGTH,un),S.pixelStorei(z.UNPACK_IMAGE_HEIGHT,pt),S.pixelStorei(z.UNPACK_SKIP_PIXELS,En),S.pixelStorei(z.UNPACK_SKIP_ROWS,Qn),S.pixelStorei(z.UNPACK_SKIP_IMAGES,Oi),Ne===0&&V.generateMipmaps&&z.generateMipmap(He),S.unbindTexture()},this.initRenderTarget=function(A){J.get(A).__webglFramebuffer===void 0&&ne.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?ne.setTextureCube(A,0):A.isData3DTexture?ne.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?ne.setTexture2DArray(A,0):ne.setTexture2D(A,0),S.unbindTexture()},this.resetState=function(){L=0,P=0,O=null,S.reset(),Ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}};var lp={type:"change"},bu={type:"start"},hp={type:"end"},mc=new xs,cp=new pn,Uv=Math.cos(70*Di.DEG2RAD),Wt=new U,yn=2*Math.PI,xt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},vu=1e-6,gc=class extends Ao{constructor(e,t=null){super(e,t),this.state=xt.NONE,this.target=new U,this.cursor=new U,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ts.ROTATE,MIDDLE:ts.DOLLY,RIGHT:ts.PAN},this.touches={ONE:ns.ROTATE,TWO:ns.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new U,this._lastQuaternion=new mn,this._lastTargetPosition=new U,this._quat=new mn().setFromUnitVectors(e.up,new U(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new dr,this._sphericalDelta=new dr,this._scale=1,this._panOffset=new U,this._rotateStart=new de,this._rotateEnd=new de,this._rotateDelta=new de,this._panStart=new de,this._panEnd=new de,this._panDelta=new de,this._dollyStart=new de,this._dollyEnd=new de,this._dollyDelta=new de,this._dollyDirection=new U,this._mouse=new de,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Ov.bind(this),this._onPointerDown=kv.bind(this),this._onPointerUp=Bv.bind(this),this._onContextMenu=qv.bind(this),this._onMouseWheel=Vv.bind(this),this._onKeyDown=Gv.bind(this),this._onTouchStart=Wv.bind(this),this._onTouchMove=Xv.bind(this),this._onMouseDown=zv.bind(this),this._onMouseMove=Hv.bind(this),this._interceptControlDown=$v.bind(this),this._interceptControlUp=Yv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=xt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents();let e=this.domElement.getRootNode();e.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),e.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(lp),this.update(),this.state=xt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;Wt.copy(t).sub(this.target),Wt.applyQuaternion(this._quat),this._spherical.setFromVector3(Wt),this.autoRotate&&this.state===xt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=yn:i>Math.PI&&(i-=yn),s<-Math.PI?s+=yn:s>Math.PI&&(s-=yn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Wt.setFromSpherical(this._spherical),Wt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Wt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Wt.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new U(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new U(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Wt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(mc.origin.copy(this.object.position),mc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(mc.direction))<Uv?this.object.lookAt(this.target):(cp.setFromNormalAndCoplanarPoint(this.object.up,this.target),mc.intersectPlane(cp,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>vu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>vu||this._lastTargetPosition.distanceToSquared(this.target)>vu?(this.dispatchEvent(lp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?yn/60*this.autoRotateSpeed*e:yn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Wt.setFromMatrixColumn(t,0),Wt.multiplyScalar(-e),this._panOffset.add(Wt)}_panUp(e,t){this.screenSpacePanning===!0?Wt.setFromMatrixColumn(t,1):(Wt.setFromMatrixColumn(t,0),Wt.crossVectors(this.object.up,Wt)),Wt.multiplyScalar(e),this._panOffset.add(Wt)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Wt.copy(s).sub(this.target);let r=Wt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=e-i.left,r=t-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(yn*this._rotateDelta.x/t.clientHeight),this._rotateUp(yn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(yn*this._rotateDelta.x/t.clientHeight),this._rotateUp(yn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new de,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function kv(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Ov(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function Bv(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(hp),this.state=xt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function zv(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ts.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=xt.DOLLY;break;case ts.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=xt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=xt.ROTATE}break;case ts.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=xt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=xt.PAN}break;default:this.state=xt.NONE}this.state!==xt.NONE&&this.dispatchEvent(bu)}function Hv(n){switch(this.state){case xt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case xt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case xt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function Vv(n){this.enabled===!1||this.enableZoom===!1||this.state!==xt.NONE||(n.preventDefault(),this.dispatchEvent(bu),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(hp))}function Gv(n){this.enabled!==!1&&this._handleKeyDown(n)}function Wv(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case ns.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=xt.TOUCH_ROTATE;break;case ns.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=xt.TOUCH_PAN;break;default:this.state=xt.NONE}break;case 2:switch(this.touches.TWO){case ns.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=xt.TOUCH_DOLLY_PAN;break;case ns.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=xt.TOUCH_DOLLY_ROTATE;break;default:this.state=xt.NONE}break;default:this.state=xt.NONE}this.state!==xt.NONE&&this.dispatchEvent(bu)}function Xv(n){switch(this._trackPointer(n),this.state){case xt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case xt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case xt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case xt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=xt.NONE}}function qv(n){this.enabled!==!1&&n.preventDefault()}function $v(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Yv(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var br={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var wn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Zv=new es(-1,1,1,-1,0,1),Su=class extends Rt{constructor(){super(),this.setAttribute("position",new st([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new st([0,2,0,0,2,0],2))}},Jv=new Su,as=class{constructor(e){this._mesh=new Ct(Jv,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Zv)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Sr=class extends wn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Pt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Un.clone(e.uniforms),this.material=new Pt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new as(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Zo=class extends wn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},_c=class extends wn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var xc=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new de);this._width=i.width,this._height=i.height,t=new Ut(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:qt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Sr(br),this.copyPass.material.blending=kt,this.timer=new Eo}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Zo!==void 0&&(o instanceof Zo?i=!0:o instanceof _c&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new de);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Jo={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new de},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new Oe},cameraProjectionMatrixInverse:{value:new Oe},cameraWorldMatrix:{value:new Oe},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new U(-1,-1,-1)},sceneBoxMax:{value:new U(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif

		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).DEPTH_SWIZZLING;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).DEPTH_SWIZZLING;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}

		void main() {
			float depth = getDepth(vUv.xy);

			#ifdef USE_REVERSED_DEPTH_BUFFER
				if (depth <= 0.0) {
					discard;
					return;
				}
			#else
				if (depth >= 1.0) {
					discard;
					return;
				}
			#endif
			
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {

				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w);
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				vec3 viewDir = normalize(-viewPos.xyz);
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));

				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));

				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},jo={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},yc={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function up(n=5){let e=Math.floor(n)%2===0?Math.floor(n)+1:Math.floor(n),t=jv(e),i=t.length,s=new Uint8Array(i*4);for(let o=0;o<i;++o){let a=t[o],l=2*Math.PI*a/i,c=new U(Math.cos(l),Math.sin(l),0).normalize();s[o*4]=(c.x*.5+.5)*255,s[o*4+1]=(c.y*.5+.5)*255,s[o*4+2]=127,s[o*4+3]=255}let r=new Ii(s,e,e);return r.wrapS=Ln,r.wrapT=Ln,r.needsUpdate=!0,r}function jv(n){let e=Math.floor(n)%2===0?Math.floor(n)+1:Math.floor(n),t=e*e,i=Array(t).fill(0),s=Math.floor(e/2),r=e-1;for(let o=1;o<=t;){if(s===-1&&r===e?(r=e-2,s=0):(r===e&&(r=0),s<0&&(s=e-1)),i[s*e+r]!==0){r-=2,s++;continue}else i[s*e+r]=o++;r++,s--}return i}var Ko={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:Mu(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new de},cameraProjectionMatrixInverse:{value:new Oe},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;

		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
		#if DEPTH_VALUE_SOURCE == 1
			return textureLod(tDepth, uv.xy, 0.0).a;
		#else
			return textureLod(tDepth, uv.xy, 0.0).r;
		#endif
		}

		float fetchDepth(const ivec2 uv) {
			#if DEPTH_VALUE_SOURCE == 1
				return texelFetch(tDepth, uv.xy, 0).a;
			#else
				return texelFetch(tDepth, uv.xy, 0).r;
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);

			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;

			denoised += w * neighborColor;
			totalWeight += w;
		}

		void main() {
			float depth = getDepth(vUv.xy);
			vec3 viewNormal = getViewNormal(vUv);
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);

			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}

			if (totalWeight > 0.) {
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function Mu(n,e,t){let i=Kv(n,e,t),s="vec3[SAMPLES](";for(let r=0;r<n;r++){let o=i[r];s+=`vec3(${o.x}, ${o.y}, ${o.z})${r<n-1?",":")"}`}return s}function Kv(n,e,t){let i=[];for(let s=0;s<n;s++){let r=2*Math.PI*e*s/n,o=Math.pow(s/(n-1),t);i.push(new U(Math.cos(r),Math.sin(r),o))}return i}var vc=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let i,s,r,o=.5*(Math.sqrt(3)-1),a=(e+t)*o,l=Math.floor(e+a),c=Math.floor(t+a),h=(3-Math.sqrt(3))/6,d=(l+c)*h,u=l-d,f=c-d,g=e-u,x=t-f,p,m;g>x?(p=1,m=0):(p=0,m=1);let M=g-p+h,T=x-m+h,v=g-1+2*h,w=x-1+2*h,y=l&255,C=c&255,_=this.perm[y+this.perm[C]]%12,E=this.perm[y+p+this.perm[C+m]]%12,I=this.perm[y+1+this.perm[C+1]]%12,F=.5-g*g-x*x;F<0?i=0:(F*=F,i=F*F*this._dot(this.grad3[_],g,x));let B=.5-M*M-T*T;B<0?s=0:(B*=B,s=B*B*this._dot(this.grad3[E],M,T));let X=.5-v*v-w*w;return X<0?r=0:(X*=X,r=X*X*this._dot(this.grad3[I],v,w)),70*(i+s+r)}noise3d(e,t,i){let s,r,o,a,c=(e+t+i)*.3333333333333333,h=Math.floor(e+c),d=Math.floor(t+c),u=Math.floor(i+c),f=1/6,g=(h+d+u)*f,x=h-g,p=d-g,m=u-g,M=e-x,T=t-p,v=i-m,w,y,C,_,E,I;M>=T?T>=v?(w=1,y=0,C=0,_=1,E=1,I=0):M>=v?(w=1,y=0,C=0,_=1,E=0,I=1):(w=0,y=0,C=1,_=1,E=0,I=1):T<v?(w=0,y=0,C=1,_=0,E=1,I=1):M<v?(w=0,y=1,C=0,_=0,E=1,I=1):(w=0,y=1,C=0,_=1,E=1,I=0);let F=M-w+f,B=T-y+f,X=v-C+f,b=M-_+2*f,R=T-E+2*f,L=v-I+2*f,P=M-1+3*f,O=T-1+3*f,N=v-1+3*f,k=h&255,H=d&255,Q=u&255,Y=this.perm[k+this.perm[H+this.perm[Q]]]%12,be=this.perm[k+w+this.perm[H+y+this.perm[Q+C]]]%12,ue=this.perm[k+_+this.perm[H+E+this.perm[Q+I]]]%12,me=this.perm[k+1+this.perm[H+1+this.perm[Q+1]]]%12,$=.6-M*M-T*T-v*v;$<0?s=0:($*=$,s=$*$*this._dot3(this.grad3[Y],M,T,v));let Z=.6-F*F-B*B-X*X;Z<0?r=0:(Z*=Z,r=Z*Z*this._dot3(this.grad3[be],F,B,X));let re=.6-b*b-R*R-L*L;re<0?o=0:(re*=re,o=re*re*this._dot3(this.grad3[ue],b,R,L));let oe=.6-P*P-O*O-N*N;return oe<0?a=0:(oe*=oe,a=oe*oe*this._dot3(this.grad3[me],P,O,N)),32*(s+r+o+a)}noise4d(e,t,i,s){let r=this.grad4,o=this.simplex,a=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,h,d,u,f,g,x=(e+t+i+s)*l,p=Math.floor(e+x),m=Math.floor(t+x),M=Math.floor(i+x),T=Math.floor(s+x),v=(p+m+M+T)*c,w=p-v,y=m-v,C=M-v,_=T-v,E=e-w,I=t-y,F=i-C,B=s-_,X=E>I?32:0,b=E>F?16:0,R=I>F?8:0,L=E>B?4:0,P=I>B?2:0,O=F>B?1:0,N=X+b+R+L+P+O,k=o[N][0]>=3?1:0,H=o[N][1]>=3?1:0,Q=o[N][2]>=3?1:0,Y=o[N][3]>=3?1:0,be=o[N][0]>=2?1:0,ue=o[N][1]>=2?1:0,me=o[N][2]>=2?1:0,$=o[N][3]>=2?1:0,Z=o[N][0]>=1?1:0,re=o[N][1]>=1?1:0,oe=o[N][2]>=1?1:0,he=o[N][3]>=1?1:0,Se=E-k+c,Be=I-H+c,ie=F-Q+c,ce=B-Y+c,fe=E-be+2*c,ge=I-ue+2*c,Me=F-me+2*c,ke=B-$+2*c,Fe=E-Z+3*c,Je=I-re+3*c,Ke=F-oe+3*c,z=B-he+3*c,ft=E-1+4*c,rt=I-1+4*c,D=F-1+4*c,S=B-1+4*c,q=p&255,J=m&255,ne=M&255,ye=T&255,we=a[q+a[J+a[ne+a[ye]]]]%32,se=a[q+k+a[J+H+a[ne+Q+a[ye+Y]]]]%32,le=a[q+be+a[J+ue+a[ne+me+a[ye+$]]]]%32,Ae=a[q+Z+a[J+re+a[ne+oe+a[ye+he]]]]%32,$e=a[q+1+a[J+1+a[ne+1+a[ye+1]]]]%32,Te=.6-E*E-I*I-F*F-B*B;Te<0?h=0:(Te*=Te,h=Te*Te*this._dot4(r[we],E,I,F,B));let Ee=.6-Se*Se-Be*Be-ie*ie-ce*ce;Ee<0?d=0:(Ee*=Ee,d=Ee*Ee*this._dot4(r[se],Se,Be,ie,ce));let Ge=.6-fe*fe-ge*ge-Me*Me-ke*ke;Ge<0?u=0:(Ge*=Ge,u=Ge*Ge*this._dot4(r[le],fe,ge,Me,ke));let Ze=.6-Fe*Fe-Je*Je-Ke*Ke-z*z;Ze<0?f=0:(Ze*=Ze,f=Ze*Ze*this._dot4(r[Ae],Fe,Je,Ke,z));let nt=.6-ft*ft-rt*rt-D*D-S*S;return nt<0?g=0:(nt*=nt,g=nt*nt*this._dot4(r[$e],ft,rt,D,S)),27*(h+d+u+f+g)}_dot(e,t,i){return e[0]*t+e[1]*i}_dot3(e,t,i,s){return e[0]*t+e[1]*i+e[2]*s}_dot4(e,t,i,s,r){return e[0]*t+e[1]*i+e[2]*s+e[3]*r}};var Qo=class n extends wn{constructor(e,t,i=512,s=512,r,o,a){super(),this.width=i,this.height=s,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=up(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new Ut(this.width,this.height,{type:qt,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new Pt({defines:Object.assign({},Jo.defines),uniforms:Un.clone(Jo.uniforms),vertexShader:Jo.vertexShader,fragmentShader:Jo.fragmentShader,blending:kt,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new xo,this.normalMaterial.blending=kt,this.pdMaterial=new Pt({defines:Object.assign({},Ko.defines),uniforms:Un.clone(Ko.uniforms),vertexShader:Ko.vertexShader,fragmentShader:Ko.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new Pt({defines:Object.assign({},jo.defines),uniforms:Un.clone(jo.uniforms),vertexShader:jo.vertexShader,fragmentShader:jo.fragmentShader,blending:kt}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new Pt({uniforms:Un.clone(br.uniforms),vertexShader:br.vertexShader,fragmentShader:br.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Co,blendDst:Ms,blendEquation:Nn,blendSrcAlpha:Ro,blendDstAlpha:Ms,blendEquationAlpha:Nn}),this.blendMaterial=new Pt({uniforms:Un.clone(yc.uniforms),vertexShader:yc.vertexShader,fragmentShader:yc.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:vl,blendSrc:Co,blendDst:Ms,blendEquation:Nn,blendSrcAlpha:Ro,blendDstAlpha:Ms,blendEquationAlpha:Nn}),this._fsQuad=new as(null),this._originalClearColor=new tt,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){e!==void 0?(this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1):(this.depthTexture=new ai,this.depthTexture.format=ui,this.depthTexture.type=rs,this.normalRenderTarget=new Ut(this.width,this.height,{minFilter:Ft,magFilter:Ft,type:qt,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);let i=this.normalTexture?1:0,s=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=i,this.gtaoMaterial.defines.DEPTH_SWIZZLING=s,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=i,this.pdMaterial.defines.DEPTH_SWIZZLING=s,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Mu(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,i){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case n.OUTPUT.Off:break;case n.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=kt,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case n.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=kt,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case n.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=kt,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case n.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case n.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=kt,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case n.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=kt,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,i,s,r){e.getClearColor(this._originalClearColor);let o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(i),e.autoClear=!1,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(o)}_renderOverride(e,t,i,s,r){e.getClearColor(this._originalClearColor);let o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(i),e.autoClear=!1,s=t.clearColor||s,r=t.clearAlpha||r,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(o)}_overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(i){(i.isPoints||i.isLine||i.isLine2)&&i.visible&&(i.visible=!1,t.push(i))})}_restoreVisibility(){let e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){let t=new vc,i=e*e*4,s=new Uint8Array(i);for(let o=0;o<e;o++)for(let a=0;a<e;a++){let l=o,c=a;s[(o*e+a)*4]=(t.noise(l,c)*.5+.5)*255,s[(o*e+a)*4+1]=(t.noise(l+e,c)*.5+.5)*255,s[(o*e+a)*4+2]=(t.noise(l,c+e)*.5+.5)*255,s[(o*e+a)*4+3]=(t.noise(l+e,c+e)*.5+.5)*255}let r=new Ii(s,e,e,xn,cn);return r.wrapS=Ln,r.wrapT=Ln,r.needsUpdate=!0,r}};Qo.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var ea={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var bc=class extends wn{constructor(){super(),this.isOutputPass=!0,this.uniforms=Un.clone(ea.uniforms),this.material=new cr({name:ea.name,uniforms:this.uniforms,vertexShader:ea.vertexShader,fragmentShader:ea.fragmentShader}),this._fsQuad=new as(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ut.getTransfer(this._outputColorSpace)===mt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Po?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Io?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Lo?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Do?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Fo?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ws?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===No&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Sc=class extends wn{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new tt}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var Mc=.3,wc=(n,e,t=0)=>n[0]<e[2]+t&&n[2]>e[0]-t&&n[1]<e[3]+t&&n[3]>e[1]-t;function Qv(n){return n.openings.filter(e=>e.wall&&e.kind!=="window").map(e=>{let t=n.walls.find(o=>o.id===e.wall),i=Math.abs(t.a[1]-t.b[1])<.05,s=e.width/2+.1,r=e.kind==="garage"?1:2.6;return{level:e.level,rect:i?[e.at[0]-s,e.at[1]-r,e.at[0]+s,e.at[1]+r]:[e.at[0]-r,e.at[1]-s,e.at[0]+r,e.at[1]+s]}})}var wu=class{constructor(e,t,i){this.s=e;this.room=t;let s=Rn(t.poly),r=.4;this.r=[s[0]+Mc,s[1]+Mc,s[2]-Mc,s[3]-Mc],this.keep=i.filter(a=>a.level===t.level&&wc(a.rect,s)).map(a=>a.rect),this.keep.push(...e.stairs.filter(a=>a.level===t.level&&t.type!=="stair").map(a=>a.rect)),this.windows=e.openings.filter(a=>a.kind==="window"&&a.level===t.level&&a.wall).map(a=>[a.at[0]-a.width/2,a.at[1]-a.width/2,a.at[0]+a.width/2,a.at[1]+a.width/2]);let o=a=>{let l=a==="n"||a==="s"?0:1,c=a==="n"?s[3]:a==="s"?s[1]:a==="e"?s[2]:s[0];return e.walls.filter(d=>d.level===t.level&&d.rooms.includes(t.id)&&Math.abs(d.a[1-l]-c)<r&&Math.abs(d.b[1-l]-c)<r).reduce((d,u)=>d+Math.max(0,Math.min(Math.max(u.a[l],u.b[l]),s[l+2])-Math.max(Math.min(u.a[l],u.b[l]),s[l])),0)>(s[l+2]-s[l])*.9};this.solid={n:o("n"),s:o("s"),e:o("e"),w:o("w")}}s;room;out=[];r;keep;windows;solid;get w(){return this.r[2]-this.r[0]}get d(){return this.r[3]-this.r[1]}sides(){return["n","w","e","s"].filter(e=>this.solid[e]).sort((e,t)=>this.len(t)-this.len(e))}len(e){return e==="n"||e==="s"?this.w:this.d}at(e,t,i,s,r=0){let[o,a,l,c]=this.r;return e==="n"?[o+t,c-r-s,o+t+i,c-r]:e==="s"?[o+t,a+r,o+t+i,a+r+s]:e==="w"?[o+r,a+t,o+r+s,a+t+i]:[l-r-s,a+t,l-r,a+t+i]}free(e,t=0,i=!0){let[s,r,o,a]=this.r;return e[0]>=s-1e-6&&e[1]>=r-1e-6&&e[2]<=o+1e-6&&e[3]<=a+1e-6&&!this.keep.some(l=>wc(e,l))&&!this.out.some(l=>!l.flat&&!(i&&l.high)&&wc(e,l.rect,t-1e-6))}window(e){return this.windows.some(t=>wc(e,t))}put(e,t,i,s={}){return this.out.push({kind:e,room:this.room.id,level:this.room.level,rect:t,z:wt(this.s,this.room.level).elevation,face:i,...s}),t}wall(e,t,i,s={}){for(let r of s.sides??this.sides()){let o=this.len(r)-t;if(o<-1e-6)continue;let a=[];for(let l=0;l<=o*2;l++)a.push(l/2);(!a.length||a[a.length-1]<o)&&a.push(o),a.sort((l,c)=>s.corner?Math.min(l,o-l)-Math.min(c,o-c):Math.abs(l-o/2)-Math.abs(c-o/2));for(let l of a){let c=this.at(r,l,t,i),h=this.at(r,l,t,i+(s.room??0));if(this.free(h)&&!(s.tall&&this.window(c)))return this.put(e,c,Mr[r],s.extra),{side:r,t:l,rect:c}}}return null}center(e,t,i,s,r={}){let o=(this.r[0]+this.r[2])/2,a=(this.r[1]+this.r[3])/2;for(let[l,c]of[[0,0],[1,0],[-1,0],[0,1],[0,-1],[2,0],[-2,0],[0,2],[0,-2]]){let h=[o-t/2+l,a-i/2+c,o+t/2+l,a+i/2+c];if(this.free(h,r.flat?0:1.2))return this.put(e,h,s,r)}return null}},Mr={n:"s",s:"n",e:"w",w:"e"};function eb(n){let e=n.sides(),[t]=e;if(!t)return;let i=e.find(s=>s!==t&&s!==Mr[t]);n.wall("fridge",3,2.6,{sides:[...i?[i]:[],t],tall:!0,corner:!0,room:1}),n.wall("range",2.5,2.1,{sides:[t,...i?[i]:[]],tall:!0,room:1.5});for(let s of[t,...i?[i]:[]]){let r=n.len(s),o=null,a=[];for(let h=0;h<=r+.2;h+=.25){let d=h+.25<=r+1e-6&&n.free(n.at(s,h,.25,2.1));d&&o===null&&(o=h),!d&&o!==null&&(h-o>=1&&a.push([o,h]),o=null)}let l=a.map(([h,d])=>({t0:h,t1:d,rect:n.at(s,h,d-h,2.1)})),c=l.findIndex(h=>h.t1-h.t0>=2.5&&n.window(h.rect));l.forEach((h,d)=>n.put("base",h.rect,Mr[s],!n.out.some(u=>u.sink)&&(d===c||c<0&&s===(i??t)&&h.t1-h.t0>=2.5)?{sink:!0}:{}));for(let h of l){let d=null;for(let u=h.t0;u<=h.t1+.2;u+=.25){let f=u+.25<=h.t1+1e-6&&!n.window(n.at(s,u,.25,1.1));f&&d===null&&(d=u),!f&&d!==null&&(u-d>=1&&n.put("upper",n.at(s,d,u-d,1.1),Mr[s],{high:!0}),d=null)}}}if(Math.min(n.w,n.d)>=10.5){let s=n.w>=n.d,r=Math.min(7,(s?n.w:n.d)-7);r>=3.5&&n.center("island",s?r:3,s?3:r,s?"s":"w",{})}}function dp(n){let e=n.wall("tv",Math.min(6,n.w-1,n.d-1),1.4,{tall:!0,room:7})??n.wall("tv",4,1.4,{room:6});if(e){let t=e.t+(e.side==="n"||e.side==="s"?e.rect[2]-e.rect[0]:e.rect[3]-e.rect[1])/2,i=Math.min(10.5,(e.side==="n"||e.side==="s"?n.d:n.w)-3.2),s=(u,f,g)=>n.at(e.side,Math.max(0,Math.min(n.len(e.side)-u,t-u/2)),u,f,g),r=[0,.75,1.5,2.25].flatMap(u=>[7,6,5].map(f=>({off:i-u,q:s(f,3,i-u)}))).find(u=>u.off>6&&n.free(u.q)),o=r?.off??i;r&&n.put("sofa",r.q,e.side);let a=s(3.6,1.9,o-3.4);n.free(a)&&n.put("coffee",a,e.side);let l=s(Math.min(9,n.len(e.side)),Math.min(7,o),Math.max(1.6,o-5.6));n.put("rug",[Math.max(l[0],n.r[0]),Math.max(l[1],n.r[1]),Math.min(l[2],n.r[2]),Math.min(l[3],n.r[3])],e.side,{flat:!0});let c=e.side==="n"||e.side==="s",h=a,d=c?[h[2]+1.6,(h[1]+h[3])/2-1.3,h[2]+4.2,(h[1]+h[3])/2+1.3]:[(h[0]+h[2])/2-1.3,h[3]+1.6,(h[0]+h[2])/2+1.3,h[3]+4.2];n.free(d)&&n.put("chair",d,c?"w":"s")}n.wall("plant",1.6,1.6,{corner:!0})}function tb(n){let t=n.w*n.d>140?6.4:n.w*n.d>95?5.2:3.4,i=n.wall("bed",t,6.9,{tall:!0})??n.wall("bed",t,6.9)??n.wall("bed",3.3,6.5);if(i){for(let a of[i.t-1.9,i.t+t+.2]){let l=n.at(i.side,a,1.7,1.4);a>=0&&a+1.7<=n.len(i.side)&&n.free(l)&&n.put("night",l,Mr[i.side])}let s=Math.min(n.len(i.side),t+3),r=Math.max(0,Math.min(n.len(i.side)-s,i.t+t/2-s/2)),o=i.side==="n"||i.side==="s"?n.d:n.w;n.put("rug",n.at(i.side,r,s,Math.min(6,o-2.2),2),Mr[i.side],{flat:!0})}n.wall("dresser",4.5,1.6,{tall:!0,room:1.5})??n.wall("dresser",3,1.5),n.wall("plant",1.4,1.4,{corner:!0})}function nb(n){if(n.w*n.d>=45){let e=n.sides().sort((t,i)=>n.len(t)-n.len(i));n.wall("tub",5,2.6,{sides:e,corner:!0})??n.wall("shower",3,3,{corner:!0}),n.w*n.d>=85&&n.wall("shower",4,3,{corner:!0,tall:!0})}n.wall("vanity",n.w*n.d>=85?5:n.w*n.d>=45?3:2,1.8,{room:1.6}),n.wall("toilet",1.7,2.3,{corner:!0,room:1.2})??n.wall("toilet",1.7,2.3)}var ib={kitchen:eb,living:dp,bedroom:tb,bath:nb,loft:dp,dining:n=>{let e=n.w>=n.d,t=Math.min(7,(e?n.w:n.d)-5);if(t>=3){let i=n.center("table",e?t:3.2,e?3.2:t,e?"n":"e");i&&n.put("rug",[Math.max(n.r[0],i[0]-2),Math.max(n.r[1],i[1]-2),Math.min(n.r[2],i[2]+2),Math.min(n.r[3],i[3]+2)],"n",{flat:!0})}n.wall("plant",1.6,1.6,{corner:!0})},office:n=>{n.wall("desk",5,2.4,{room:2.6})??n.wall("desk",4,2,{room:2}),n.wall("shelf",4,1.1,{tall:!0,corner:!0}),n.wall("plant",1.5,1.5,{corner:!0})},laundry:n=>{n.wall("washer",4.8,2.5,{room:2}),n.wall("base",4,2,{room:1.5,extra:{sink:!0}})},closet:n=>{let e=n.sides();for(let t of e.slice(0,2)){let i=n.len(t);n.wall("rod",Math.min(i,6),1.8,{sides:[t],tall:!0})??n.wall("rod",Math.min(i,3),1.8,{sides:[t],tall:!0})}},entry:n=>{n.wall("bench",3.5,1.3,{corner:!0}),n.wall("plant",1.4,1.4,{corner:!0})},garage:n=>{let e=n.w,t=n.d>=17,i=e>=19;if(t)for(let s of i?[e*.27,e*.73]:[e/2]){let r=[n.r[0]+s-3,n.r[1]+2,n.r[0]+s+3,n.r[1]+16.5];if(n.free(r)){n.put("car",r,"s");break}}n.wall("shelf",6,1.6,{sides:["n","e","w"],tall:!0}),n.wall("heater",1.9,1.9,{corner:!0,sides:["n","e","w"]})},utility:n=>{n.wall("heater",1.9,1.9,{corner:!0}),n.wall("shelf",3,1.3,{tall:!0})}};function Eu(n){let e=Qv(n);return n.rooms.flatMap(t=>{let i=ib[t.type];if(!i)return[];let s=new wu(n,t,e);return s.w<2||s.d<2?[]:(i(s),s.out)})}function Tu(n,e){let t=n.rooms.find(p=>p.id===e)??n.rooms[0],[i,s,r,o]=Rn(t.poly),a=wt(n,t.level).elevation,l=Math.min(1.6,(r-i)/4,(o-s)/4),c=Eu({...n,rooms:[t]}).filter(p=>!p.flat&&!p.high),h=[[i+l,s+l],[r-l,s+l],[i+l,o-l],[r-l,o-l]];h.push([(i+r)/2,s+l],[(i+r)/2,o-l],[i+l,(s+o)/2],[r-l,(s+o)/2]);let d=n.openings.filter(p=>p.kind==="door"&&p.level===t.level&&p.wall),u=(i+r)/2,f=(s+o)/2,g=([p,m])=>{let M=c.some(v=>p>v.rect[0]-.7&&p<v.rect[2]+.7&&m>v.rect[1]-.7&&m<v.rect[3]+.7),T=d.some(v=>Math.hypot(p-v.at[0],m-v.at[1])<v.width+.6);return Math.hypot(p-u,m-f)-(M?100:0)-(T?30:0)+Math.min(6,...c.map(v=>Math.hypot(p-(v.rect[0]+v.rect[2])/2,m-(v.rect[1]+v.rect[3])/2)))*.3},x=h.sort((p,m)=>g(m)-g(p))[0];return{eye:[x[0],x[1],a+5.2],to:[u+(u-x[0])*.6,f+(f-x[1])*.6,a+3.4]}}var ta=11,Ie=()=>(ta=ta*16807%2147483647)/2147483647,ia=n=>{ta=n},ze=512,Jn=n=>{let e=Math.round(Math.max(0,Math.min(1,n))*255);return`rgb(${e},${e},${e})`};function sb(n){let e=()=>{let o=document.createElement("canvas");return o.width=o.height=ze,o},t=e(),i=e(),s=t.getContext("2d"),r=i.getContext("2d");return s.fillStyle="#fff",r.fillStyle="#808080",s.fillRect(0,0,ze,ze),r.fillRect(0,0,ze,ze),n(s,r),[t,i]}function tn(n,e,t,i=2,s=2){for(let r=0;r<e;r++)n.fillStyle=`rgba(${Ie()<.5?"0,0,0":"255,255,255"},${t*Ie()})`,n.fillRect(Ie()*ze,Ie()*ze,i*(.5+Ie()),s*(.5+Ie()))}function rb(n,e,t){for(let i=0;i<e;i++){let s=30+Ie()*90,r=s+Ie()*(ze-2*s),o=s+Ie()*(ze-2*s),a=n.createRadialGradient(r,o,0,r,o,s),l=Ie()<.5?"0,0,0":"255,255,255";a.addColorStop(0,`rgba(${l},${t})`),a.addColorStop(1,`rgba(${l},0)`),n.fillStyle=a,n.fillRect(r-s,o-s,2*s,2*s)}}var Ni=(n,e,t,i,s,r,o,a)=>{n.fillStyle=Jn(o),n.fillRect(t,i,s,r),e.fillStyle=Jn(a),e.fillRect(t,i,s,r)};function Au(n,e,t){let i=Ie()*e,s=0,r=[];for(;s<ze-n;){let o=Math.min(n+Ie()*(e-n),ze-s);r.push(s,ze-s-o<n?ze-s:o),s+=ze-s-o<n?ze:o}for(let o=0;o<r.length;o+=2){let a=(r[o]+i)%ze,l=ta;t(a,r[o+1]),a+r[o+1]>ze&&(ta=l,t(a-ze,r[o+1]))}}var Cu={lap:{ft:[8,4],bump:1.3,rough:.75,draw:(n,e)=>{let i=ze/8;for(let s=0;s<8;s++){let r=e.createLinearGradient(0,s*i,0,(s+1)*i);r.addColorStop(0,"#404040"),r.addColorStop(.94,"#e8e8e8"),r.addColorStop(1,"#101010"),e.fillStyle=r,e.fillRect(0,s*i,ze,i),n.fillStyle=Jn(.95+Ie()*.05),n.fillRect(0,s*i,ze,i),n.fillStyle="rgba(0,0,0,.24)",n.fillRect(0,(s+1)*i-4,ze,4),n.fillStyle="rgba(0,0,0,.07)",n.fillRect(0,s*i,ze,6);let o=Ie()*ze;n.fillStyle="rgba(0,0,0,.22)",n.fillRect(o,s*i,1.5,i)}tn(n,2500,.05,14,1)}},board:{ft:[4,4],bump:2.4,rough:.75,draw:(n,e)=>{let i=ze/3;n.fillStyle=Jn(.96),n.fillRect(0,0,ze,ze);for(let s=0;s<3;s++){let r=s*i+i/2;Ni(n,e,r-11,0,22,ze,1,.95),n.fillStyle="rgba(0,0,0,.30)",n.fillRect(r+11,0,5,ze),n.fillStyle="rgba(0,0,0,.12)",n.fillRect(r-14,0,3,ze)}tn(n,2200,.05,1,16)}},shake:{ft:[4,4],bump:2.4,rough:.9,draw:(n,e)=>{let i=ze/7;for(let s=0;s<7;s++)Au(26,70,(r,o)=>{let a=.82+Ie()*.18,l=e.createLinearGradient(0,s*i,0,(s+1)*i);l.addColorStop(0,"#484848"),l.addColorStop(1,"#e6e6e6"),n.fillStyle=Jn(a),n.fillRect(r,s*i,o,i),e.fillStyle=l,e.fillRect(r,s*i,o,i),Ni(n,e,r+o-2,s*i,2.5,i,.45,.05)}),n.fillStyle="rgba(0,0,0,.4)",n.fillRect(0,(s+1)*i-4,ze,4);tn(n,3500,.07,1,12)}},stucco:{ft:[6,6],bump:1.4,rough:.95,draw:(n,e)=>{tn(n,9e3,.05,4,4),tn(e,16e3,.5,4,4)}},brick:{ft:[2.67,2.67],bump:2,rough:.9,draw:(n,e)=>{n.fillStyle=Jn(.86),n.fillRect(0,0,ze,ze),e.fillStyle="#303030",e.fillRect(0,0,ze,ze);let t=12,i=ze/t,s=ze/4;for(let r=0;r<t;r++)for(let o=-1;o<5;o++)Ni(n,e,o*s+(r%2?s/2:0)+3,r*i+3,s-6,i-6,.62+Ie()*.34,.8+Ie()*.15);tn(n,6e3,.12)}},shingle:{ft:[6,5],bump:2,rough:.95,draw:(n,e)=>{let i=ze/12;for(let s=0;s<12;s++)Au(22,68,(r,o)=>{let a=.62+Ie()*.38,l=e.createLinearGradient(0,s*i,0,(s+1)*i);l.addColorStop(0,"#505050"),l.addColorStop(1,Ie()<.5?"#b0b0b0":"#f0f0f0"),n.fillStyle=Jn(a),n.fillRect(r,s*i,o,i),e.fillStyle=l,e.fillRect(r,s*i,o,i)}),n.fillStyle="rgba(0,0,0,.42)",n.fillRect(0,(s+1)*i-4,ze,4);tn(n,16e3,.2,2,2)}},seam:{ft:[4.5,4.5],bump:3,rough:.5,metal:.2,draw:(n,e)=>{let i=ze/3;for(let s=0;s<3;s++){let r=s*i+i/2;Ni(n,e,r-5,0,10,ze,1,1),n.fillStyle="rgba(0,0,0,.4)",n.fillRect(r+5,0,5,ze),n.fillStyle="rgba(0,0,0,.08)",n.fillRect(r+i/2-14,0,3,ze),n.fillRect(r+i/2+14,0,3,ze)}tn(n,800,.03,2,40)}},wood:{ft:[7.5,3.75],bump:.5,rough:.42,draw:(n,e)=>{let i=ze/9;for(let s=0;s<9;s++)Au(170,330,(r,o)=>{n.fillStyle=Jn(.78+Ie()*.22),n.fillRect(r,s*i,o,i);for(let a=0;a<26;a++)n.fillStyle=`rgba(60,30,10,${.03+Ie()*.09})`,n.fillRect(r+Ie()*o*.5,s*i+Ie()*i,o*(.2+Ie()*.5),.8+Ie()*1.6);Ni(n,e,r+o-1,s*i,2,i,.42,.1)}),n.fillStyle="rgba(40,20,5,.5)",n.fillRect(0,s*i,ze,1.6),e.fillStyle="#101010",e.fillRect(0,s*i,ze,2)}},tile:{ft:[4,4],bump:1,rough:.25,draw:(n,e)=>{n.fillStyle=Jn(.74),n.fillRect(0,0,ze,ze),e.fillStyle="#202020",e.fillRect(0,0,ze,ze);let t=ze/4;for(let i=0;i<2;i++)for(let s=0;s<4;s++)Ni(n,e,i*2*t+(s%2?t:0)-(s%2&&i?ze:0)*0+2,s*t+2,2*t-4,t-4,.94+Ie()*.06,.8);Ni(n,e,2,t+2,t-4,t-4,.96,.8),Ni(n,e,2,3*t+2,t-4,t-4,.97,.8),tn(n,2500,.04,12,3)}},carpet:{ft:[2,2],bump:1.4,rough:1,draw:(n,e)=>{tn(n,26e3,.16,2,3),tn(e,26e3,.7,2,3)}},concrete:{ft:[8,8],bump:.4,rough:.85,draw:(n,e)=>{rb(n,90,.022),tn(n,9e3,.1),tn(e,7e3,.3)}},fabric:{ft:[1,1],bump:.7,rough:.95,draw:(n,e)=>{for(let t=0;t<64;t++)for(let i=0;i<64;i++)(t+i)%2&&Ni(n,e,t*8,i*8,8,8,.93,.7);tn(n,6e3,.06)}},oak:{ft:[3,1.2],bump:.3,rough:.5,draw:n=>{for(let e=0;e<520;e++)n.fillStyle=`rgba(70,35,10,${.02+Ie()*.07})`,n.fillRect(Ie()*ze-100,Ie()*ze,80+Ie()*400,.8+Ie()*2.4)}},stone:{ft:[6,6],bump:0,rough:.16,draw:n=>{n.lineCap="round";for(let e=0;e<26;e++){let t=Ie()*ze,i=Ie()*ze;n.strokeStyle=`rgba(90,90,100,${.04+Ie()*.1})`,n.lineWidth=.6+Ie()*3,n.beginPath(),n.moveTo(t,i);for(let s=0;s<12;s++)t+=(Ie()-.35)*60,i+=(Ie()-.4)*46,n.lineTo(t,i);n.stroke()}}},grass:{ft:[14,14],bump:1.5,rough:1,draw:(n,e)=>{n.fillStyle="#7f9458",n.fillRect(0,0,ze,ze);for(let t=0;t<26e3;t++)n.fillStyle=`hsla(${72+Ie()*34},${26+Ie()*20}%,${24+Ie()*32}%,.55)`,n.fillRect(Ie()*ze,Ie()*ze,1.6,3+Ie()*5);tn(e,2e4,.7,2,5)}},asphalt:{ft:[10,10],bump:.6,rough:.95,draw:(n,e)=>{tn(n,18e3,.14),tn(e,12e3,.4)}},leaf:{ft:[2.4,2.4],bump:3,rough:.9,draw:(n,e)=>{n.fillStyle=Jn(.45),n.fillRect(0,0,ze,ze),e.fillStyle="#000",e.fillRect(0,0,ze,ze);for(let t=0;t<1500;t++){let i=Ie()*ze,s=Ie()*ze,r=.5+Ie()*.5,o=Ie()*7;for(let[a,l]of[[n,r],[e,r]])a.fillStyle=Jn(l),a.beginPath(),a.ellipse(i,s,5+r*9,3+r*5,o,0,7),a.fill()}}}},Ru=new Map;function fp(n,e){if(!Ru.has(n)){ia(n.length*977+n.charCodeAt(0));let[t,i]=sb(Cu[n].draw);Ru.set(n,[t,i].map((s,r)=>{let o=new eo(s);return o.wrapS=o.wrapT=Ln,o.anisotropy=e,r||(o.colorSpace=fn),o}))}return Ru.get(n)}var wr={uT:{value:1e6},uCap:{value:0},uCapColor:{value:new tt("#33403b")}},ob=`
  float kT = clamp((uT - aT) / 0.9, 0.0, 1.0); kT = kT * kT * (3.0 - 2.0 * kT);
  transformed.y += (1.0 - kT) * 2.6;
  if (uT < aT) transformed = vec3(0.0, -9999.0, 0.0);`,ab={siding:.11,roof:.2,concrete:.24,drive:.3,dirt:.35,floor:.12,"floor-tile":.08,"floor-concrete":.18,wall:.045,ceiling:.03,stud:.25,joist:.25,bark:.3,shrub:.3,tree:.3,tree2:.3},lb=`
float gH(vec3 p){ return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
float gN(vec3 p){ vec3 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(mix(gH(i), gH(i+vec3(1,0,0)), f.x), mix(gH(i+vec3(0,1,0)), gH(i+vec3(1,1,0)), f.x), f.y), mix(mix(gH(i+vec3(0,0,1)), gH(i+vec3(1,0,1)), f.x), mix(gH(i+vec3(0,1,1)), gH(i+vec3(1,1,1)), f.x), f.y), f.z); }`;function na(n,e=!0,t=0){return n.onBeforeCompile=i=>{Object.assign(i.uniforms,wr),e&&(i.uniforms.uGrain={value:t},i.vertexShader=`varying vec3 vG;
${i.vertexShader}`.replace("#include <project_vertex>",`#include <project_vertex>
 vG = (modelMatrix * vec4(transformed, 1.0)).xyz;`),i.fragmentShader=`uniform float uGrain;
varying vec3 vG;
${lb}
${i.fragmentShader}`.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb *= 1.0 + uGrain * ((gN(vG * 0.28) - 0.5) + 0.6 * (gN(vG * 1.9) - 0.5));`)),i.vertexShader=`attribute float aT;
uniform float uT;
${i.vertexShader}`.replace("#include <begin_vertex>",`#include <begin_vertex>
${ob}`),e&&(i.fragmentShader=`uniform float uCap;
uniform vec3 uCapColor;
${i.fragmentShader}`.replace("#include <opaque_fragment>",`#include <opaque_fragment>
 if (uCap > 0.5 && !gl_FrontFacing) gl_FragColor = vec4(uCapColor, 1.0);`))},n.customProgramCacheKey=()=>e?"studwise-cap":"studwise",n}function pp(n,e){let t={lap:"lap",board:"board",shingle:"shake",stucco:"stucco",brick:"brick"}[e.siding.style],i={wood:"wood",lvp:"wood",tile:"tile",carpet:"carpet",concrete:"concrete"};return{siding:{tex:t,color:e.siding.color},roof:{tex:e.roof.style==="metal"?"seam":"shingle",color:e.roof.color},floor:{tex:i[e.floor.style],color:e.floor.color},"floor-tile":{tex:"tile",color:e.tile},"floor-concrete":{tex:"concrete",color:"#b5b3ad"},cabinet:{color:e.cabinet,o:{roughness:.5}},counter:e.counter.toLowerCase()==="#b98a58"?{tex:"oak",color:e.counter}:{tex:"stone",color:e.counter},trim:{color:e.trim,o:{roughness:.55}},wall:{color:e.wall,o:{roughness:.92}},ceiling:{color:"#fbfaf7",o:{roughness:.95}},door:{tex:"oak",color:e.door},leaf:{color:"#f5f3ee",o:{roughness:.5}},stud:{tex:"oak",color:"#dcb179"},joist:{tex:"oak",color:"#cfa067"},concrete:{tex:"concrete",color:"#bdbab3"},drive:{tex:"asphalt",color:"#a9a7a1"},dirt:{tex:"asphalt",color:"#6d5642"},frame:{color:"#23282b",o:{roughness:.45}},sash:{color:e.trim,o:{roughness:.5}},steel:{color:"#c9cdd0",o:{roughness:.28,metalness:.85}},brass:{color:"#c9aa6b",o:{roughness:.3,metalness:.9}},black:{color:"#17191a",o:{roughness:.32}},white:{color:"#fbfbf9",o:{roughness:.18}},linen:{tex:"fabric",color:"#f1ede3"},sofa:{tex:"fabric",color:"#8f9c92"},throw:{tex:"fabric",color:"#b9714f"},rug:{tex:"carpet",color:"#d9cfbb"},oak:{tex:"oak",color:"#b98a58"},walnut:{tex:"oak",color:"#7d5637"},plant:{tex:"leaf",color:"#6d9a54"},pot:{color:"#d7d2c6",o:{roughness:.8}},bark:{tex:"oak",color:"#7b6148"},tree:{tex:"leaf",color:"#7fa35a"},tree2:{tex:"leaf",color:"#93ad62"},shrub:{tex:"leaf",color:"#6f9450"},paint:{color:"#5c7f86",o:{roughness:.22,metalness:.45}},rubber:{color:"#1d1e1f",o:{roughness:.9}},lamp:{color:"#fff3d6",o:{emissive:"#ffdf9e",emissiveIntensity:.9}}}[n]??{color:"#ff00ff"}}var mp=["siding","roof","floor","floor-tile","cabinet","counter","trim","wall","door","sash"];function gp(n,e,t){if(n==="glass")return na(new _o({color:"#c4d9de",roughness:.04,metalness:0,transparent:!0,opacity:.32,depthWrite:!1,envMapIntensity:1.7,specularIntensity:1}),!1);let i=new ci;return Pu(i,n,e,t),na(i,!0,ab[n]??0)}function Pu(n,e,t,i){let s=pp(e,t),r=s.tex?Cu[s.tex]:void 0;if(s.tex){let[o,a]=fp(s.tex,i);n.map=o,n.bumpMap=r.bump?a:null,n.bumpScale=r.bump}n.color.set(s.color),n.setValues({roughness:r?.rough??.7,metalness:r?.metal??0,...s.o}),n.needsUpdate=!0}var _p=(n,e)=>{let t=pp(n,e).tex;return t?Cu[t].ft:[4,4]},xp=n=>fp("grass",n);var cb={s:0,e:Math.PI/2,n:Math.PI,w:-Math.PI/2};function yp(n,e){let[t,i,s,r]=e.rect,o=e.face==="e"||e.face==="w",a=o?r-i:s-t,l=o?s-t:r-i,c=n.at((t+s)/2,(i+r)/2,e.z+.04),h=new Oe().makeTranslation(...c).multiply(new Oe().makeRotationY(cb[e.face])),d=(y,C,_,E,I,F,B)=>n.geometry(y,new Dn(I,B,F),new Oe().makeTranslation(C,E+B/2,_).premultiply(h)),u=(y,C,_,E,I,F,B,X=.14)=>n.round(y,h,C,E+B/2,_,I,B,F,X),f=(y,C,_,E,I,F,B=I,X=24)=>n.geometry(y,new ln(B,I,F,X),new Oe().makeTranslation(C,E+F/2,_).premultiply(h)),g=(y,C,_,E,I,F=1,B=1,X=1)=>n.geometry(y,new li(I,18,12),new Oe().compose(new U(C,_,E),new mn,new U(F,B,X)).premultiply(h)),x=(y,C,_,E,I,F=!1)=>{let B=Math.max(1,Math.round((C-y)/1.5)),X=(C-y)/B;for(let b=0;b<B;b++){let R=y+(b+.5)*X,L=.05,P=(O,N,k)=>{if(d("cabinet",R,I+.03,O+L/2,X-L,.07,N-L),N>1){d("cabinet",R,I+.075,O+L/2,X-L,.04,.17),d("cabinet",R,I+.075,O+N-L/2-.17,X-L,.04,.17);for(let H of[-1,1])d("cabinet",R+H*(X/2-L/2-.085),I+.075,O+L/2,.17,.04,N-L)}k==="h"?d("brass",R,I+.13,O+N/2-.02,Math.min(.55,X*.5),.05,.045):d("brass",R+(b%2?-1:1)*(X/2-.16),I+.15,O+(_>3?.2:N-.75),.045,.05,.5)};F?(P(_+E-.65,.65,"h"),P(_,E-.65,"v")):P(_,E,"v")}},p=(y,C,_,E)=>{d("black",(y+C)/2,E-.12,0,C-y,_-.3,.34),d("cabinet",(y+C)/2,E,.34,C-y,_-.12,2.52),x(y,C,.34,2.5,E+_/2-.06,!0),u("counter",(y+C)/2,E+.04,2.86,C-y+.02,_+.1,.13,.03)},m=(y,C,_,E="steel")=>{f(E,y,C,_,.035,.62),d(E,y,C+.19,_+.6,.055,.42,.055),d(E,y,C+.38,_+.5,.055,.055,.11)},M=(y,C,_,E,I=.16,F=.15)=>{for(let B of[-1,1])for(let X of[-1,1])d(y,B*(C/2-F),X*(_/2-F),0,I,I,E)},T=(y,C,_,E,I,F,B)=>n.round(y,h,C,_,E,I,F,B,Math.min(F,B)/2.2),v=(y,C,_,E="linen")=>{let I=new Oe().makeTranslation(y,0,C).multiply(new Oe().makeRotationY(_)).premultiply(h),F=(B,X,b,R,L,P,O,N=.05)=>n.round(B,I,X,b,R,L,P,O,N);F(E,0,1.52,0,1.45,.2,1.4,.09),F("walnut",0,2.55,-.66,1.4,.75,.1);for(let B of[-1,1])F("walnut",B*.62,1.45,-.66,.11,2.9,.11),F("walnut",B*.62,.72,.6,.11,1.44,.11)},w=y=>{let C=n.layer;n.layer=C.replace(/^in:/,"high:"),y(),n.layer=C};switch(e.kind){case"base":p(-a/2,a/2,l,0),e.sink?(d("steel",0,0,2.975,Math.min(2.4,a-.4),l-.75,.03),d("black",0,0,2.985,Math.min(2.2,a-.55),l-.95,.025),m(0,-l/2+.3,2.99)):a>3&&(f("white",-a/2+.7,-.3,2.99,.22,.75,.17),f("oak",-a/2+1.3,-.35,2.99,.14,.5));break;case"upper":d("cabinet",0,0,4.6,a,l,2.7),x(-a/2,a/2,4.6,2.7,l/2),d("lamp",0,.1,4.57,a-.3,.12,.03);break;case"range":u("steel",0,0,.1,a-.04,l,2.86,.04),d("black",0,l/2+.01,.75,a-.5,.05,1.25),d("steel",0,l/2+.14,2.2,a-.3,.07,.07),d("black",0,.02,2.95,a-.08,l-.1,.05);for(let y of[-1,1])for(let C of[-1,1])f("frame",y*.6,C*.48,3,.36,.05);for(let y=0;y<5;y++)f("steel",-.9+y*.45,l/2+.03,2.6,.07,.12);w(()=>{u("steel",0,-l/2+.85,5.5,a,1.7,.45,.04),d("steel",0,-l/2+.55,5.9,1,.9,2.1)});break;case"fridge":u("steel",0,-.05,.08,a-.06,l-.1,5.85,.06),d("black",0,l/2-.085,.1,.03,.03,5.7),d("black",0,l/2-.085,2.1,a-.1,.03,.03);for(let y of[-1,1])d("steel",y*.16,l/2+.06,2.6,.07,.07,2.6);d("steel",0,l/2+.06,1.7,a-.7,.07,.07);break;case"island":p(-a/2,a/2,l-.9,.35),u("counter",0,0,2.86,a+.1,l+.1,.16,.03);{let y=Math.max(2,Math.floor(a/2));for(let C=0;C<y;C++){let _=(C+.5)*(a/y)-a/2,E=-l/2-.35;u("linen",_,E,2.15,1.15,1.1,.22,.1);for(let I of[-1,1])for(let F of[-1,1])d("walnut",_+I*.42,E+F*.4,0,.09,.09,2.18)}for(let C of a>5?[-1,1]:[0])w(()=>{f("frame",C*a*.24,0,6.4,.02,1.6,.02,6),f("brass",C*a*.24,0,5.85,.52,.55,.14),g("lamp",C*a*.24,5.85,0,.18)})}break;case"sofa":u("sofa",0,0,.35,a,l,1,.22),u("sofa",0,-l/2+.42,.6,a,.84,2.2,.3);for(let y of[-1,1])u("sofa",y*(a/2-.35),.05,.5,.7,l-.1,1.55,.26);{let y=Math.round((a-1.4)/2.3)||1,C=(a-1.4)/y;for(let _=0;_<y;_++){let E=-a/2+.7+(_+.5)*C;u("sofa",E,.35,1.25,C-.06,l-.95,.5,.2),u("sofa",E,-l/2+1,1.65,C-.1,.55,1.35,.24)}}T("throw",-a/2+1.35,2.35,0,1.3,1.2,.5),T("linen",a/2-1.35,2.35,0,1.3,1.2,.5),M("walnut",a,l,.4,.18,.4);break;case"chair":u("linen",0,.1,.6,a,l-.2,.9,.24),u("linen",0,-l/2+.35,.8,a,.7,2.1,.28);for(let y of[-1,1])u("linen",y*(a/2-.24),.1,.7,.48,l-.3,1.35,.2);u("linen",0,.25,1.35,a-1,l-.9,.42,.18),T("throw",0,2.3,-.35,1.2,1,.4),M("walnut",a,l,.65,.14,.35);break;case"tv":d("oak",0,0,.5,a,l,1.45),d("walnut",0,0,1.95,a+.06,l+.06,.08);{let y=Math.round(a/1.5);for(let C=0;C<y;C++)d("oak",-a/2+(C+.5)*(a/y),l/2+.02,.55,a/y-.06,.05,1.34)}for(let y of[-1,1])d("black",y*(a/2-.3),0,0,.12,l-.3,.5);u("black",0,-l/2+.12,2.7,Math.min(a-.4,5),.16,Math.min(a-.4,5)*.57,.04),f("pot",a/2-.6,0,2.03,.2,.55,.14);break;case"coffee":u("oak",0,0,1.2,a,l,.16,.06),u("oak",0,0,.35,a-.5,l-.4,.08,.03),M("walnut",a,l,1.2,.12,.25),d("linen",-.5,.1,1.36,.9,.65,.12),f("pot",.75,0,1.36,.24,.18,.36);break;case"table":u("oak",0,0,2.3,a,l,.17,.05),M("oak",a,l,2.3,.24,.35);{let y=Math.max(1,Math.floor((a-.8)/1.9));for(let C=0;C<y;C++){let _=(C+.5)*((a-.8)/y)-(a-.8)/2;v(_,l/2+.35,Math.PI),v(_,-l/2-.35,0)}a>5&&(v(-a/2-.35,0,Math.PI/2),v(a/2+.35,0,-Math.PI/2))}f("pot",0,0,2.47,.3,.6,.2),g("plant",0,3.45,0,.5),w(()=>{f("frame",0,0,6,.02,2,.02,6),f("linen",0,0,5.3,.95,.75,.8,32),g("lamp",0,5.4,0,.24)});break;case"rug":u("rug",0,0,0,a,l,.06,.02);for(let C of[-1,1])d("linen",0,C*(l/2-.35),.055,a-2*.35,.1,.012),d("linen",C*(a/2-.35),0,.055,.1,l-2*.35,.012);break;case"bed":u("walnut",0,.05,.35,a,l-.1,.65,.08),M("walnut",a,l,.4,.22,.4),u("sofa",0,-l/2+.17,.4,a+.1,.34,3.5,.14),u("white",0,.2,.95,a-.15,l-.55,.75,.24),u("linen",0,.95,1.28,a+.08,l-2,.52,.24),u("throw",0,l/2-1.35,1.36,a+.14,1.7,.49,.22);{let y=a>4?2:1,C=(a-.5)/y;for(let _=0;_<y;_++){let E=(_-(y-1)/2)*C;T("white",E,2,-l/2+1.1,C-.25,.55,1.35),T("linen",E,2.35,-l/2+.8,C-.5,1.1,.5)}}break;case"night":u("walnut",0,0,.45,a,l,1.4,.05);for(let y of[.55,1.2])d("oak",0,l/2+.02,y,a-.14,.05,.56),g("brass",0,y+.28,l/2+.09,.05);M("black",a,l,.45,.1,.14),f("pot",0,-.1,1.85,.22,.6,.12),f("linen",0,-.1,2.5,.48,.65,.36);break;case"dresser":u("walnut",0,0,.4,a,l,2.4,.06);{let y=a>3.5?2:1;for(let C=0;C<y;C++)for(let _=0;_<3;_++){let E=(C-(y-1)/2)*(a/y);d("oak",E,l/2+.02,.5+_*.76,a/y-.12,.05,.7),d("brass",E,l/2+.08,.83+_*.76,.6,.05,.05)}}M("black",a,l,.4,.12,.2),n.geometry("steel",new ln(1.15,1.15,.05,40),new Oe().makeTranslation(0,4.5,-l/2+.1).multiply(new Oe().makeRotationX(Math.PI/2)).premultiply(h)),f("pot",-a/2+.6,0,2.8,.22,.6,.15);break;case"toilet":u("white",0,-l/2+.4,1.25,1.5,.75,1.3,.12),u("white",0,-l/2+.4,2.53,1.58,.82,.12,.05),n.geometry("white",new ln(.66,.42,1.25,28),new Oe().makeScale(1,1,1.25).premultiply(new Oe().makeTranslation(0,.63,.3)).premultiply(h)),n.geometry("white",new ln(.72,.72,.13,32),new Oe().makeScale(1,1,1.25).premultiply(new Oe().makeTranslation(0,1.33,.3)).premultiply(h));break;case"vanity":d("cabinet",0,0,.35,a,l,2.35),d("black",0,-.1,0,a-.1,l-.3,.35),x(-a/2,a/2,.35,2.33,l/2),u("counter",0,.03,2.7,a+.1,l+.12,.12,.03);for(let y of a>4.4?[-a/4,a/4]:[0])n.geometry("white",new ln(.55,.4,.3,32),new Oe().makeTranslation(y,2.95,.08).premultiply(h)),n.geometry("steel",new ln(.42,.42,.02,32),new Oe().makeTranslation(y,3.1,.08).premultiply(h)),m(y,-l/2+.24,2.82,"brass"),u("steel",y,-l/2+.05,3.9,Math.min(a*.8,2.3),.07,2.8,.03);break;case"tub":d("floor-tile",0,-l/2+.03,1.75,a,.05,4.6),u("white",0,0,0,a,l,1.75,.2),u("counter",0,0,1.68,a-.5,l-.5,.09,.04),m(-a/2+.35,-.3,1.75);break;case"shower":d("floor-tile",0,0,0,a,l,.12),d("floor-tile",0,-l/2+.03,.12,a,.05,6.4),d("steel",0,0,.12,.5,.5,.01),d("glass",0,l/2-.04,.12,a,.06,6.4),d("frame",0,l/2-.04,6.5,a,.1,.08),d("brass",0,-l/2+.1,2.5,.08,.08,4.2),d("brass",0,-l/2+.6,6.6,.08,1,.08),f("brass",0,-l/2+1.05,6.45,.4,.07,.36);break;case"washer":for(let y of[-1,1])u("white",y*a/4,0,.05,a/2-.08,l,3.2,.1),n.geometry("black",new ln(.72,.72,.1,32),new Oe().makeTranslation(y*a/4,1.6,l/2+.02).multiply(new Oe().makeRotationX(Math.PI/2)).premultiply(h)),n.geometry("steel",new go(.76,.07,10,36),new Oe().makeTranslation(y*a/4,1.6,l/2+.06).premultiply(h)),d("steel",y*a/4,l/2+.01,2.75,a/2-.4,.03,.28);u("oak",0,0,3.25,a+.05,l+.05,.14,.03);break;case"desk":u("oak",0,0,2.3,a,l,.14,.04);for(let y of[-1,1])d("black",y*(a/2-.2),0,0,.12,l-.4,2.3);u("black",0,-l/2+.55,2.95,2.1,.08,1.2,.03),d("black",0,-l/2+.5,2.44,.6,.4,.55),d("linen",0,.35,2.44,1.4,.45,.06),v(0,l/2+.75,Math.PI,"sofa");break;case"shelf":for(let y of[-1,1])d("walnut",y*(a/2-.05),0,0,.1,l,6.4);d("walnut",0,-l/2+.03,0,a,.05,6.4);for(let y=0;y<5;y++)if(d("walnut",0,0,.3+y*1.5,a,l,.09),y<4){let C=-a/2+.25;for(;C<a/2-.6;){let _=.12+Ie()*.18;Ie()<.72&&d(["linen","throw","sofa","cabinet"][Math.floor(Ie()*4)],C,-.05,.39+y*1.5,_,l*.65,.7+Ie()*.45),C+=_+.03}}break;case"rod":d("oak",0,0,5.7,a,l*.8,.09),hb(n,h,"steel",a,5.4);for(let y=-a/2+.3;y<a/2-.25;y+=.32)u(["linen","sofa","throw","white","cabinet"][Math.floor(Ie()*5)],y,.05,2.5+Ie()*.7,.2,l*.72,2.7,.08);d("oak",0,0,.5,a,l*.7,.08);break;case"bench":u("oak",0,0,1.45,a,l,.14,.04),M("black",a,l,1.45,.1,.2);for(let y=0;y<4;y++)f("brass",-a/2+.5+y*((a-1)/3),-l/2+.12,5.2,.05,.12);u("walnut",0,-l/2+.05,4.95,a,.08,.6,.03),T("throw",-a/4,1.95,-.1,1,.8,.35);break;case"plant":f("pot",0,0,0,a*.27,1.15,a*.36);for(let y=0;y<9;y++){let C=y*2.4,_=a*(.12+Ie()*.2);g("plant",Math.cos(C)*_,2+Ie()*1.9,Math.sin(C)*_,.42,1,1.15,1)}f("bark",0,0,1,.06,1.6);break;case"heater":f("white",0,0,.2,a*.45,4.6,a*.45,36),f("steel",0,0,0,a*.4,.2),f("steel",.3,0,4.8,.06,1.6);break;case"car":u("paint",0,0,.7,a,l,1.75,.55),u("paint",0,.4,.62,a+.08,l*.62,.5,.2),u("black",0,-.6,2.2,a-.55,l*.52,1.5,.6),u("paint",0,-.75,3.5,a-.95,l*.36,.3,.14),d("black",0,l/2-.03,1,a-1.6,.1,.5),d("black",0,-l/2+.03,.8,a-.8,.1,.4);for(let y of[-1,1])for(let C of[-1,1])for(let[_,E,I]of[["rubber",1.1,.75],["steel",.68,.8]])n.geometry(_,new ln(E,E,I,28),new Oe().makeTranslation(y*(a/2-.33),1.1,C*l*.31).multiply(new Oe().makeRotationZ(Math.PI/2)).premultiply(h));for(let y of[-1,1])d("lamp",y*(a/2-.85),l/2-.02,1.7,1,.1,.28),d("throw",y*(a/2-.7),-l/2+.02,1.7,.8,.1,.3);break}}var hb=(n,e,t,i,s)=>n.geometry(t,new ln(.05,.05,i,10),new Oe().makeTranslation(0,s,0).multiply(new Oe().makeRotationZ(Math.PI/2)).premultiply(e));var sa=new U;function kn(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;sa.copy(e),sa[i]=0,sa.normalize();let c=.5*o/(o+a),h=1-sa.angleTo(n)/l;return Math.sign(sa[t])===1?h*c:a/(o+a)+c+c*(1-h)}var Ec=class n extends Dn{constructor(e=1,t=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new U,c=new U,h=new U(e,t,i).divideScalar(2).subScalar(r),d=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,g=d.length/6,x=new U,p=.5/o;for(let m=0,M=0;m<d.length;m+=3,M+=2)switch(l.fromArray(d,m),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),d[m+0]=h.x*Math.sign(l.x)+c.x*r,d[m+1]=h.y*Math.sign(l.y)+c.y*r,d[m+2]=h.z*Math.sign(l.z)+c.z*r,u[m+0]=c.x,u[m+1]=c.y,u[m+2]=c.z,Math.floor(m/g)){case 0:x.set(1,0,0),f[M+0]=kn(x,c,"z","y",r,i),f[M+1]=1-kn(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),f[M+0]=1-kn(x,c,"z","y",r,i),f[M+1]=1-kn(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),f[M+0]=1-kn(x,c,"x","z",r,e),f[M+1]=kn(x,c,"z","x",r,i);break;case 3:x.set(0,-1,0),f[M+0]=1-kn(x,c,"x","z",r,e),f[M+1]=1-kn(x,c,"z","x",r,i);break;case 4:x.set(0,0,1),f[M+0]=1-kn(x,c,"x","y",r,e),f[M+1]=1-kn(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),f[M+0]=kn(x,c,"x","y",r,e),f[M+1]=1-kn(x,c,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var Tc=class{constructor(e,t){this.cx=e;this.cy=t}cx;cy;buckets=new Map;counts=[];layer="site";stage=0;at(e,t,i){return[e-this.cx,i,this.cy-t]}bucket(e){let t=`${e}|${this.layer}|${this.stage}`,i=this.buckets.get(t);return i||this.buckets.set(t,i={mat:e,layer:this.layer,stage:this.stage,pos:[],nor:[],pieces:[]}),i.pieces.push({at:i.pos.length/3,order:this.counts[this.stage]=(this.counts[this.stage]??0)+1}),i}geometry(e,t,i){let s=t.index?t.toNonIndexed():t;i&&s.applyMatrix4(i);let r=this.bucket(e),o=s.attributes.position.array,a=s.attributes.normal.array;for(let l=0;l<o.length;l++)r.pos.push(o[l]),r.nor.push(a[l])}prism(e,t,i){let s=this.bucket(e),r=t.length,o=[...t,...i],a=[0,1,2].map(h=>o.reduce((d,u)=>d+u[h],0)/o.length),l=h=>{let[d,u,f]=h,g=[u[0]-d[0],u[1]-d[1],u[2]-d[2]],x=[f[0]-d[0],f[1]-d[1],f[2]-d[2]],p=g[1]*x[2]-g[2]*x[1],m=g[2]*x[0]-g[0]*x[2],M=g[0]*x[1]-g[1]*x[0],T=Math.hypot(p,m,M);if(T<1e-9)return;p/=T,m/=T,M/=T;let v=p*(d[0]-a[0])+m*(d[1]-a[1])+M*(d[2]-a[2])<0,w=v?-1:1;for(let y=1;y<h.length-1;y++)for(let C of v?[h[0],h[y+1],h[y]]:[h[0],h[y],h[y+1]])s.pos.push(...C),s.nor.push(p*w,m*w,M*w)},c=h=>{if(r<=4){l(h);return}let d=In.triangulateShape(h.map(u=>new de(u[0],u[2])),[]);for(let u of d)l(u.map(f=>h[f]))};c(t),c(i);for(let h=0;h<r;h++){let d=(h+1)%r;ub(s,[t[h],t[d],i[d],i[h]],t,l,r>4)}}box(e,t,i,s,r,o,a){let l=c=>[this.at(t,i,c),this.at(s,i,c),this.at(s,r,c),this.at(t,r,c)];this.prism(e,l(o),l(a))}bar(e,t,i,s,r,o){let a=i[0]-t[0],l=i[1]-t[1],c=Math.hypot(a,l)||1,h=-l/c*(s/2),d=a/c*(s/2),u=f=>[this.at(t[0]+h,t[1]+d,t[2]+f),this.at(i[0]+h,i[1]+d,i[2]+f),this.at(i[0]-h,i[1]-d,i[2]+f),this.at(t[0]-h,t[1]-d,t[2]+f)];this.prism(e,u(-r),u(o))}round(e,t,i,s,r,o,a,l,c=.12){this.geometry(e,new Ec(o,a,l,3,Math.min(c,o/2.05,a/2.05,l/2.05)),new Oe().makeTranslation(i,s,r).premultiply(t))}finish(e,t){return[...this.buckets.values()].map(i=>{let s=i.pos.length/3,r=new Float32Array(s*2),o=new Float32Array(s),[a,l]=e(i.mat);for(let u=0;u<s;u++){let[f,g,x]=[i.pos[u*3],i.pos[u*3+1],i.pos[u*3+2]],[p,m,M]=[i.nor[u*3],i.nor[u*3+1],i.nor[u*3+2]],T=Math.hypot(p,M);if(T<.04)r[u*2]=f/a,r[u*2+1]=x/l;else{let v=M/T,w=-p/T;r[u*2]=(f*v+x*w)/a,r[u*2+1]=(f*(m*w)+g*(M*v-p*w)+x*(-m*v))/l}}let c=this.counts[i.stage]??1,h=t[i.stage]??{at:0,for:0};i.pieces.forEach((u,f)=>o.fill(h.at+u.order/c*h.for,u.at,i.pieces[f+1]?.at??s));let d=new Rt;return d.setAttribute("position",new st(i.pos,3)),d.setAttribute("normal",new st(i.nor,3)),d.setAttribute("uv",new on(r,2)),d.setAttribute("aT",new on(o,1)),{mat:i.mat,layer:i.layer,stage:i.stage,geo:d}})}};function ub(n,e,t,i,s){if(!s){i(e);return}let r=0;t.forEach((x,p)=>{let m=t[(p+1)%t.length];r+=x[0]*m[2]-m[0]*x[2]});let[o,a,l,c]=e,h=a[0]-o[0],d=a[2]-o[2],u=Math.hypot(h,d);if(u<1e-9)return;let f=r>0?1:-1,g=[d/u*f,0,-h/u*f];for(let x of f>0?[o,c,l,o,l,a]:[o,a,l,o,l,c])n.pos.push(...x),n.nor.push(...g)}var Yt=-.6;function db(n){let e=[["lot",1.5],["foundation",2.6],...n.levels.flatMap((i,s)=>s?[["floor",2,s],["walls",2.8,s]]:[["walls",3,s]]),...n.roofs.length?[["rafters",2.6]]:[],["siding",3],["openings",2.6],...n.roofs.length?[["roofing",2.6]]:[],["interior",4.4],["yard",2.4]],t=0;return e.map(([i,s,r])=>{let o={id:i,at:t,for:s,...r!==void 0?{level:r}:{}};return t+=s,o})}function bp(n){ia(97);let[e,t,i,s]=Vc(n),r=(e+i)/2,o=(t+s)/2,a=new Tc(r,o),l=db(n),c=(b,R,L)=>{a.layer=b,a.stage=Math.max(0,l.findIndex(P=>P.id===R&&(L===void 0||P.level===L)))},h=b=>n.levels.findIndex(R=>R.id===b),d=new Map(n.walls.map(b=>{let R=pa(b);return[b.id,{...R,k:b.kind==="exterior"?Jc(n,b):1}]})),u=(b,R,L,P)=>{let O=d.get(b.id);return a.at(b.a[0]+O.d[0]*R+O.n[0]*L*O.k,b.a[1]+O.d[1]*R+O.n[1]*L*O.k,P)},f=(b,R,L,P,O,N,k,H)=>{P-L>.01&&H-k>.01&&a.prism(b,[u(R,L,O,k),u(R,P,O,k),u(R,P,N,k),u(R,L,N,k)],[u(R,L,O,H),u(R,P,O,H),u(R,P,N,H),u(R,L,N,H)])},g=(b,R,L,P,O)=>a.prism(b,[u(R,L.u0,P,L.z),u(R,L.u1,P,L.z),u(R,L.u1,O,L.z),u(R,L.u0,O,L.z)],[u(R,L.u0,P,L.t0),u(R,L.u1,P,L.t1),u(R,L.u1,O,L.t1),u(R,L.u0,O,L.t0)]),x=(b,R,L,P)=>a.prism(b,R.map(O=>a.at(O[0],O[1],L)),R.map(O=>a.at(O[0],O[1],P))),p=(b,R)=>!n.walls.some(L=>L!==b&&L.level===b.level&&L.kind==="exterior"&&Math.abs(d.get(L.id).d[0]*d.get(b.id).d[1]-d.get(L.id).d[1]*d.get(b.id).d[0])<.05&&(Ps(L.a,R)||Ps(L.b,R)));c("site","lot"),a.box("dirt",e-3,t-3,i+3,s+3,Yt-.3,Yt+.05),c("base","foundation");let m=n.levels[0];for(let b of n.walls.filter(R=>R.level===m.id&&R.kind==="exterior"))f("concrete",b,-.5/2,d.get(b.id).L+.5/2,-.5/2-.1,.5/2+.02,m.elevation+Math.min(-1,Yt-.3),m.elevation-.06);for(let b of n.rooms.filter(R=>R.level===m.id))x("concrete",b.poly,m.elevation-.5,m.elevation-.02);n.levels.forEach((b,R)=>{if(R){c(`L${R}`,"floor",R);for(let L of n.rooms.filter(P=>P.level===b.id&&!Pr(n,P))){a.layer=`frame:${R}`;let[P,O,N,k]=Rn(L.poly),H=N-P<=k-O;for(let Q=H?O:P;Q<=(H?k:N)-.1;Q+=1.333)H?a.box("joist",P,Q,N,Q+.13,b.elevation-.95,b.elevation-.12):a.box("joist",Q,O,Q+.13,k,b.elevation-.95,b.elevation-.12);a.layer=`L${R}`,x("ceiling",L.poly,b.elevation-.98,b.elevation-.94),x("stud",L.poly,b.elevation-.12,b.elevation-.02)}}c(`frame:${R}`,"walls",R);for(let L of n.walls.filter(P=>P.level===b.id)){let P=ma(n,L),O=Fs(n,L),N=d.get(L.id).L,k=L.kind==="exterior"?.17:.13,H=b.elevation,Q=Y=>{for(let be=1;be<P.length;be++)if(Y<=P[be][0]){let[ue,me]=[P[be-1],P[be]];return me[0]===ue[0]?me[1]:ue[1]+(me[1]-ue[1])*(Y-ue[0])/(me[0]-ue[0])}return P[P.length-1][1]};f("stud",L,0,N,-k,k,H,H+.13);for(let Y=1;Y<P.length;Y++)a.prism("stud",[u(L,P[Y-1][0],-k,P[Y-1][1]-.25),u(L,P[Y][0],-k,P[Y][1]-.25),u(L,P[Y][0],k,P[Y][1]-.25),u(L,P[Y-1][0],k,P[Y-1][1]-.25)],[u(L,P[Y-1][0],-k,P[Y-1][1]),u(L,P[Y][0],-k,P[Y][1]),u(L,P[Y][0],k,P[Y][1]),u(L,P[Y-1][0],k,P[Y-1][1])]);for(let Y=0;Y<=N-.12;Y+=1.333){let be=O.filter(me=>Y+.06>me.u0&&Y+.06<me.u1),ue=H+.13;for(let me of be)f("stud",L,Y,Y+.125,-k,k,ue,me.z0-.12),ue=me.z1+.45;f("stud",L,Y,Y+.125,-k,k,ue,Q(Y+.06)-.25)}for(let Y of O){for(let be of[Y.u0-.125,Y.u1])f("stud",L,Math.max(0,be),Math.min(N,be+.125),-k,k,H+.13,Q(be)-.25);f("joist",L,Y.u0,Y.u1,-k,k,Y.z1,Y.z1+.45),Y.z0>H+.3&&f("stud",L,Y.u0,Y.u1,-k,k,Y.z0-.12,Y.z0)}}});let M=b=>`roof:${Math.max(0,n.levels.reduce((R,L,P)=>b.eave>L.elevation+3?P:R,0))}`;for(let b of n.roofs){let R=Zc(n,b),L=vp(b,R),P=N=>An(b,N[0],N[1]);c("frame:roof","rafters");for(let N of L)_b(b,N,R).forEach(([k,H])=>a.bar("joist",[k[0],k[1],P(k)],[H[0],H[1],P(H)],.13,.02,.5));c(M(b),"roofing");let O=(N,k)=>a.at(N[0],N[1],P(N)+k);for(let N of L)a.prism("ceiling",N.map(k=>O(k,.02)),N.map(k=>O(k,.42))),a.prism("roof",N.map(k=>O(k,.42)),N.map(k=>O(k,.56)));for(let N of mb(b,R))if(a.bar("trim",[...N.a,P(N.a)],[...N.b,P(N.b)],.12,.28,.5),N.eave&&b.type!=="flat"){let H=[N.out[0]*.24,N.out[1]*.24],Q=[N.a[0]+H[0],N.a[1]+H[1],P(N.a)],Y=[N.b[0]+H[0],N.b[1]+H[1],P(N.b)];a.bar("trim",Q,Y,.36,.06,.36),a.bar("frame",[Q[0],Q[1],Q[2]+.36],[Y[0],Y[1],Y[2]+.36],.24,0,.012)}for(let[N,k]of gb(b,R))a.bar("roof",[...N,P(N)],[...k,P(k)],.6,0,.66)}for(let b of n.walls.filter(R=>R.kind==="exterior")){let R=h(b.level),L=d.get(b.id),P=n.levels[R];c(`L${R}`,"siding");let O=Us(n,b,{base:R?P.elevation:P.elevation-.12}),N=.5/2-.02;O.forEach(Q=>g("siding",b,{...Q,u0:Q.u0<.001&&p(b,b.a)?-N:Q.u0,u1:Q.u1>L.L-.001&&p(b,b.b)?L.L+N:Q.u1},-.02,.5/2));for(let[Q,Y]of[[b.a,0],[b.b,L.L]])if(p(b,Q)){let be=u(b,Y+(Y?.4:-.4),.4,0);if(n.rooms.some(Z=>Z.level===b.level&&zt([be[0]+r,o-be[2]],Z.poly)))continue;let me=ma(n,b),$=Y?me[me.length-1][1]:me[0][1];f("trim",b,Y?L.L-.22:-.5/2-.06,Y?L.L+.5/2+.06:.22,.5/2-.02,.5/2+.06,R?P.elevation:P.elevation-.12,$)}R===0&&f("trim",b,p(b,b.a)?-.5/2-.05:0,p(b,b.b)?L.L+.5/2+.05:L.L,.5/2-.02,.5/2+.07,P.elevation-.2,P.elevation-.06),c(`L${R}`,"interior");let k=hs(n,b.rooms[0])?.vaulted,H=P.elevation+P.height;Us(n,b,k?{}:{cap:H}).forEach(Q=>g("wall",b,Q,-.5/2,-.02))}for(let b of n.walls.filter(R=>R.kind==="interior"))c(`L${h(b.level)}`,"interior"),Us(n,b).forEach(R=>g("wall",b,R,-.375/2,.375/2));let T=Eu(n),v=(b,R,L)=>{let P=d.get(b.id),O=L-R,N=(k,H)=>{let Q=u(b,k,H,0);return[Q[0]+r,o-Q[2]]};for(let k of[1,-1])for(let H of[0,1]){let Q=H?L:R-O;if(Q<.2||Q+O>P.L-.2)continue;let Y=[.05,.5,.95].flatMap(ue=>[.35,.6].map(me=>N(Q+O*ue,me*k)));if(!n.openings.some(ue=>ue.wall===b.id&&Math.abs(yi(b,ue.at).u-(Q+O/2))<(ue.width+O)/2-.1)&&Y.every(ue=>n.rooms.some(me=>b.rooms.includes(me.id)&&zt(ue,me.poly)))&&!T.some(ue=>!ue.flat&&ue.level===b.level&&Y.some(me=>me[0]>ue.rect[0]-.1&&me[0]<ue.rect[2]+.1&&me[1]>ue.rect[1]-.1&&me[1]<ue.rect[3]+.1)))return{side:k,hinge:H,swing:3}}return{side:1,hinge:0,swing:1.5}};for(let b of n.openings){let R=n.walls.find($=>$.id===b.wall);if(!R)continue;let L=h(R.level),P=wt(n,R.level).elevation+b.sill,O=P+b.height,N=yi(R,b.at).u,k=N-b.width/2,H=N+b.width/2,Q=R.kind==="exterior",Y=(Q?.5:.375)/2,be=.32;c(`L${L}`,"openings");let ue=($,Z,re,oe=be)=>{f("trim",R,k-oe,k,$,Z,re?P-.06:P,O),f("trim",R,H,H+oe,$,Z,re?P-.06:P,O),f("trim",R,k-oe-.06,H+oe+.06,$,Z+Math.sign(Z)*.02,O,O+oe+.06),re&&f("trim",R,k-oe-.08,H+oe+.08,$,Z+Math.sign(Z)*.1,P-.2,P-.02)};Q&&ue(Y-.02,Y+.09,b.kind==="window"),ue(-Y+.01,-Y-.07,b.kind==="window",.28),Q||ue(Y-.01,Y+.07,!1,.28),f("trim",R,k-.01,k+.06,-Y,Y,P,O),f("trim",R,H-.06,H+.01,-Y,Y,P,O),f("trim",R,k,H,-Y,Y,O-.06,O+.01),b.kind==="window"&&f("trim",R,k,H,-Y,Y,P-.02,P+.05);let me=($,Z,re,oe,he,Se,Be=Q?.04:0)=>{f(he,R,$,$+.14,Be-.07,Be+.07,re,oe),f(he,R,Z-.14,Z,Be-.07,Be+.07,re,oe),f(he,R,$+.14,Z-.14,Be-.07,Be+.07,re,re+.14),f(he,R,$+.14,Z-.14,Be-.07,Be+.07,oe-.14,oe),f("glass",R,$+.14,Z-.14,Be-.015,Be+.015,re+.14,oe-.14);for(let ce=1;ce<Se[0];ce++){let fe=$+(Z-$)*ce/Se[0];f(he,R,fe-.03,fe+.03,Be-.04,Be+.04,re+.14,oe-.14)}for(let ce=1;ce<Se[1];ce++){let fe=re+(oe-re)*ce/Se[1];f(he,R,$+.14,Z-.14,Be-.04,Be+.04,fe-.03,fe+.03)}};if(b.kind==="window"){let $=Math.max(1,Math.round(b.width/3)),Z=b.width/$;for(let re=0;re<$;re++){let oe=k+.05+re*Z,he=k-.05+(re+1)*Z,Se=b.height>3.4,Be=P+b.height*.5;Se?(me(oe,he,Be-.06,O-.05,"frame",[2,1],.06),me(oe,he,P+.05,Be+.06,"frame",[1,1],0)):me(oe,he,P+.05,O-.05,"frame",[Z>2.2?2:1,1])}}else if(b.kind==="garage"){let Z=Math.max(2,Math.round(b.width/2)),re=b.height/4,oe=b.width/Z;for(let he=0;he<4;he++){f("leaf",R,k,H,0,.12,P+he*re+.02,P+(he+1)*re);for(let Se=0;Se<Z;Se++){let Be=k+Se*oe+.16,ie=k+(Se+1)*oe-.16;he===3?(f("frame",R,Be,ie,.1,.15,P+he*re+.3,P+(he+1)*re-.3),f("glass",R,Be+.05,ie-.05,.14,.17,P+he*re+.35,P+(he+1)*re-.35)):f("leaf",R,Be,ie,.1,.17,P+he*re+.25,P+(he+1)*re-.22)}}}else if(b.kind==="door"&&Q&&b.width>=5)me(k+.05,N+.1,P,O-.05,"frame",[1,1],.08),me(N-.1,H-.05,P,O-.05,"frame",[1,1],-.06),f("steel",R,N-.02,N+.05,.14,.22,P+2.8,P+3.8);else if(b.kind==="door"){let $=Q&&n.decks.some(Se=>b.at[0]>=Se.rect[0]-1&&b.at[0]<=Se.rect[2]+1&&b.at[1]>=Se.rect[1]-1&&b.at[1]<=Se.rect[3]+1),Z=Q&&$?"door":"leaf",re=b.width>=4.4?2:1,oe=(b.width-.14)/re,he=b.height-.1;for(let Se=0;Se<re;Se++){let Be=Q?null:re===2?{side:1,hinge:Se?1:0,swing:1.5}:v(R,k,H),ie=Be?Be.hinge===1:!!Se,ce=w(R,ie?H-.07:k+.07,ie?-1:1,Be?.swing??0,Q?.08:(Y+.12)*Be.side,Be?.side??1),fe=(ke,Fe,Je,Ke,z,ft,rt)=>a.geometry(ke,new Dn(z,ft,rt),new Oe().makeTranslation(Fe,Je,Ke).premultiply(ce));fe(Z,oe/2,P+he/2+.03,0,oe,he,.13);let ge=Q&&$;(ge?[[.45,2.9],[3.4,he-.45]]:[[.5,he*.42],[he*.42+.35,he-.45]]).forEach(([ke,Fe],Je)=>{for(let Ke of[-1,1])ge&&Je?(fe("frame",oe/2,P+(ke+Fe)/2,Ke*.06,oe-.86,Fe-ke,.03),fe("glass",oe/2,P+(ke+Fe)/2,Ke*.09,oe-.98,Fe-ke-.12,.02)):(fe(Z,oe/2,P+(ke+Fe)/2,Ke*.075,oe-.72,Fe-ke,.03),fe(Z,oe/2,P+(ke+Fe)/2,Ke*.1,oe-.98,Fe-ke-.26,.03))});for(let ke of[-1,1]){let Fe=new li(.1,16,12);a.geometry("brass",Fe,new Oe().makeTranslation(oe-.24,P+3.05,ke*.2).premultiply(ce)),fe("brass",oe-.24,P+3.05,ke*.1,.05,.05,.16),ge&&fe("brass",oe-.24,P+3.45,ke*.08,.14,.22,.04)}}if(Q&&!$){c("base","yard");let Se=d.get(R.id),Be=[R.a[0]+Se.d[0]*N+Se.n[0]*Se.k*1.7,R.a[1]+Se.d[1]*N+Se.n[1]*Se.k*1.7],ie=Math.abs(Se.d[0])*(b.width/2+.7)+Math.abs(Se.n[0])*1.5,ce=Math.abs(Se.d[1])*(b.width/2+.7)+Math.abs(Se.n[1])*1.5;L===0&&a.box("concrete",Be[0]-ie,Be[1]-ce,Be[0]+ie,Be[1]+ce,Yt-.2,m.elevation-.15)}}}function w(b,R,L,P,O,N){let k=u(b,R,O,0),H=u(b,R+L,O,0),Q=u(b,R,O+N,0),Y=new U(H[0]-k[0],0,H[2]-k[2]).multiplyScalar(Math.cos(P)).add(new U(Q[0]-k[0],0,Q[2]-k[2]).multiplyScalar(Math.sin(P))).normalize(),be=new U(0,1,0);return new Oe().makeBasis(Y,be,new U().crossVectors(Y,be)).setPosition(k[0],0,k[2])}for(let b of n.rooms){let R=h(b.level),L=n.levels[R];if(c(`L${R}`,"interior"),!Pr(n,b)){let H=hd(n,b),Q=H===n.finishes.floor.style?"floor":H==="tile"?"floor-tile":"floor-concrete";x(Q,b.poly,L.elevation-.02,L.elevation+.035)}let[P,O,N,k]=Rn(b.poly);if(!b.vaulted&&!Cr(n,b.level,[(P+N)/2,(O+k)/2])&&(c(`ceil:${R}`,"interior"),x("ceiling",b.poly,L.elevation+L.height,L.elevation+L.height+.06)),b.type!=="garage"&&b.type!=="stair"&&!b.vaulted){a.layer=`ceil:${R}`;let H=Math.max(1,Math.round((N-P)/6)),Q=Math.max(1,Math.round((k-O)/6));for(let Y=0;Y<H;Y++)for(let be=0;be<Q;be++)a.geometry("lamp",new ln(.22,.22,.04,20),new Oe().makeTranslation(...a.at(P+(Y+.5)*(N-P)/H,O+(be+.5)*(k-O)/Q,L.elevation+L.height-.02)))}}for(let b of n.walls){let R=h(b.level),L=wt(n,b.level).elevation;c(`L${R}`,"interior");let P=d.get(b.id),O=Fs(n,b).filter(Q=>Q.z0<L+.4).sort((Q,Y)=>Q.u0-Y.u0),N=[],k=0;for(let Q of O)N.push([k,Q.u0-.28]),k=Q.u1+.28;N.push([k,P.L]);let H=b.kind==="exterior"?[[-.5/2-.05,-.5/2]]:[[-.375/2-.05,-.375/2],[.375/2,.375/2+.05]];for(let[Q,Y]of N)for(let[be,ue]of H)f("trim",b,Q,Y,be,ue,L+.03,L+.46)}for(let b of n.stairs){let R=h(b.level),L=n.levels[R].elevation,P=n.levels[R+1]?.elevation;if(P===void 0)continue;c(`L${R}`,"interior");let[O,N,k,H]=b.rect,Q=Math.max(8,Math.round((P-L)/.62)),Y=(P-L)/Q;for(let me=0;me<Q;me++){let $=me/Q,Z=(me+1)/Q,re=L+(me+1)*Y,oe=b.up==="e"?[O+(k-O)*$,N,O+(k-O)*Z,H]:b.up==="w"?[k-(k-O)*Z,N,k-(k-O)*$,H]:b.up==="n"?[O,N+(H-N)*$,k,N+(H-N)*Z]:[O,H-(H-N)*Z,k,H-(H-N)*$];a.box("trim",oe[0],oe[1],oe[2],oe[3],Math.max(L,re-Y-.9),re-.1);let he=.08;a.box("floor",oe[0]-(b.up==="e"?he:0),oe[1]-(b.up==="n"?he:0),oe[2]+(b.up==="w"?he:0),oe[3]+(b.up==="s"?he:0),re-.1,re);let Se=(oe[0]+oe[2])/2,Be=(oe[1]+oe[3])/2,ie=b.up==="e"||b.up==="w"?[Se,N+.15]:[O+.15,Be];a.box("frame",ie[0]-.035,ie[1]-.035,ie[0]+.035,ie[1]+.035,re,re+2.8)}let be=b.up==="e"?[O,N+.15,L+3.2]:b.up==="w"?[k,N+.15,L+3.2]:b.up==="n"?[O+.15,N,L+3.2]:[O+.15,H,L+3.2],ue=b.up==="e"?[k,N+.15,P+2.85]:b.up==="w"?[O,N+.15,P+2.85]:b.up==="n"?[O+.15,H,P+2.85]:[O+.15,N,P+2.85];a.bar("oak",be,ue,.2,.05,.1)}for(let[b,R]of n.open){let L=hs(n,b),P=hs(n,R),O=[L,P].find(Q=>Pr(n,Q));if(!O)continue;let N=O===L?P:L,k=wt(n,O.level).elevation,H=n.stairs.find(Q=>zt([(Q.rect[0]+Q.rect[2])/2,(Q.rect[1]+Q.rect[3])/2],O.poly));c(`L${h(O.level)}`,"interior");for(let[Q,Y]of xb(O.poly,N.poly).flatMap(be=>H?yb(H,be):[be])){let be=Math.hypot(Y[0]-Q[0],Y[1]-Q[1]);a.bar("oak",[Q[0],Q[1],k+3],[Y[0],Y[1],k+3],.22,0,.12);for(let ue=0;ue<=be;ue+=.4){let me=Q[0]+(Y[0]-Q[0])*ue/be,$=Q[1]+(Y[1]-Q[1])*ue/be;a.box("frame",me-.035,$-.035,me+.035,$+.035,k,k+3)}}}for(let b of T)c(`${b.high?"high":"in"}:${h(b.level)}`,"interior"),yp(a,b);for(let b of n.decks){c("base","yard");let[R,L,P,O]=b.rect,N=b.z<1.5;a.box(N?"concrete":"oak",R,L,P,O,N?Yt-.2:b.z-.7,b.z);let k=n.roofs.find(ue=>Ns(ue,[(R+P)/2,(L+O)/2])&&ue.eave<b.z+14),H=[],Q=ue=>Math.max(1,Math.round(ue/8)),Y=(ue,me)=>{let $=[(ue[0]+me[0])/2,(ue[1]+me[1])/2];if(n.rooms.some(re=>[.6,-.6].some(oe=>zt([$[0]+(Math.abs(ue[1]-me[1])<.01?0:oe),$[1]+(Math.abs(ue[1]-me[1])<.01?oe:0)],re.poly))))return;let Z=Q(Math.hypot(me[0]-ue[0],me[1]-ue[1]));for(let re=0;re<=Z;re++){let oe=[ue[0]+(me[0]-ue[0])*re/Z,ue[1]+(me[1]-ue[1])*re/Z];!H.some(he=>Ps(he,oe))&&!n.rooms.some(he=>zt([oe[0],oe[1]+.4],he.poly)||zt([oe[0],oe[1]-.4],he.poly)||zt([oe[0]+.4,oe[1]],he.poly)||zt([oe[0]-.4,oe[1]],he.poly))&&H.push(oe)}},be=.4;if(Y([R+be,L+be],[P-be,L+be]),Y([R+be,O-be],[P-be,O-be]),Y([R+be,L+be],[R+be,O-be]),Y([P-be,L+be],[P-be,O-be]),k){c("post","roofing");for(let[ue,me]of H){let $=An(k,ue,me);a.box("trim",ue-.25,me-.25,ue+.25,me+.25,b.z,$),a.box("trim",ue-.36,me-.36,ue+.36,me+.36,b.z,b.z+.7),a.box("trim",ue-.34,me-.34,ue+.34,me+.34,$-.9,$-.55)}}else if(N)c("site","yard"),P-R>9&&O-L>9&&pb(a,(R+P)/2,(L+O)/2,b.z);else{c("base","yard");for(let[ue,me]of H)a.box("trim",ue-.17,me-.17,ue+.17,me+.17,b.z,b.z+3.2),a.box("oak",ue-.25,me-.25,ue+.25,me+.25,Yt-.3,b.z-.7)}}c("site","yard");let y=n.openings.filter(b=>b.kind==="garage"&&b.wall),C=[];for(let b of y){let R=n.walls.find(H=>H.id===b.wall),L=d.get(R.id),P=[L.n[0]*L.k,L.n[1]*L.k],O=b.width/2+1.2,N=46,k=Math.abs(P[1])>.5?[b.at[0]-O,Math.min(b.at[1],b.at[1]+P[1]*N),b.at[0]+O,Math.max(b.at[1],b.at[1]+P[1]*N)]:[Math.min(b.at[0],b.at[0]+P[0]*N),b.at[1]-O,Math.max(b.at[0],b.at[0]+P[0]*N),b.at[1]+O];C.push(k),a.box("drive",...k,Yt-.2,Yt+.1)}let _=n.openings.find(b=>b.kind==="door"&&b.wall&&n.walls.find(R=>R.id===b.wall)?.kind==="exterior"&&n.decks.some(R=>Ps([Math.min(Math.max(b.at[0],R.rect[0]),R.rect[2]),Math.min(Math.max(b.at[1],R.rect[1]),R.rect[3])],b.at)));if(_){let b=n.decks.find(R=>Ps([Math.min(Math.max(_.at[0],R.rect[0]),R.rect[2]),Math.min(Math.max(_.at[1],R.rect[1]),R.rect[3])],_.at));b.rect[3]<=t+.6&&(a.box("concrete",_.at[0]-2,t-46,_.at[0]+2,b.rect[1],Yt-.2,Yt+.08),a.box("concrete",_.at[0]-2.6,b.rect[1]-1.1,_.at[0]+2.6,b.rect[1],Yt-.2,(Yt+b.z)/2+.02))}let E=(b,R,L)=>C.some(P=>b>P[0]-L&&b<P[2]+L&&R>P[1]-L&&R<P[3]+L)||n.decks.some(P=>b>P.rect[0]-L&&b<P.rect[2]+L&&R>P.rect[1]-L&&R<P.rect[3]+L)||_&&Math.abs(b-_.at[0])<2+L&&R<t||n.rooms.some(P=>{let O=Rn(P.poly);return b>O[0]-L&&b<O[2]+L&&R>O[1]-L&&R<O[3]+L}),I=(b,R,L,P,O,N=.8)=>a.geometry(b,Sp(O,N),new Oe().makeTranslation(...a.at(R,L,P)));for(let b of n.walls.filter(R=>R.kind==="exterior"&&R.level===m.id)){let R=d.get(b.id);for(let L=1.6;L<R.L-1;L+=2.7+Ie()){let P=u(b,L,1.9,0),O=P[0]+r,N=o-P[2];if(E(O,N,1.1)||n.openings.some(H=>H.wall===b.id&&H.kind!=="window"&&Math.abs(yi(b,H.at).u-L)<H.width/2+1.5))continue;let k=.75+Ie()*.6;I(Ie()<.5?"shrub":"tree2",O,N,Yt+k*.45,k)}}let F=Math.hypot(i-e,s-t)/2;for(let b=0;b<24;b++){let R=b*2.4+.5,L=F+14+Ie()*34,P=r+Math.cos(R)*L,O=o+Math.sin(R)*L*.95;E(P,O,7)||O<o-L*.35||fb(a,P,O,.8+Ie()*.6)}let B=a.finish(b=>_p(b,n.finishes),l.map(b=>({at:b.at,for:b.for*.72}))),X=Math.max(...n.roofs.map(b=>Math.max(...vp(b,{n:0,s:0,e:0,w:0}).flat().map(R=>An(b,R[0],R[1])))),n.levels[n.levels.length-1].elevation+n.levels[n.levels.length-1].height);return{parts:B,steps:l,total:l[l.length-1].at+l[l.length-1].for,center:[r,o],radius:F,top:X}}var Ps=(n,e)=>Math.hypot(n[0]-e[0],n[1]-e[1])<.15;function Sp(n,e){let t=new fo(n,3),i=t.attributes.position,s=[Ie()*9,Ie()*9,Ie()*9],r=new U;for(let o=0;o<i.count;o++){r.fromBufferAttribute(i,o);let a=r.clone().normalize(),l=1+.13*Math.sin(a.x*5+s[0])*Math.sin(a.y*6+s[1])+.1*Math.sin(a.z*9+s[2])*Math.sin(a.x*11+s[1])+.05*Math.sin(a.y*23+s[0])*Math.sin(a.z*21);i.setXYZ(o,r.x*l,r.y*l*e,r.z*l)}return t.computeVertexNormals(),t}function fb(n,e,t,i){let s=(o,a,l)=>new Oe().makeTranslation(...n.at(e+o,t+a,l));n.geometry("bark",new ln(.28*i,.55*i,9*i,10),s(0,0,Yt+4.5*i));let r=Ie()<.5?"tree":"tree2";for(let o=0;o<7;o++){let a=o*2.4,l=o?2.7*i:0;n.geometry(r,Sp((2.6+Ie()*1.3)*i,.85),s(Math.cos(a)*l,Math.sin(a)*l,Yt+(9.5+o%3*2.1)*i))}}function pb(n,e,t,i){let s=new Oe().makeTranslation(...n.at(e,t,i)),r=(o,a,l,c,h,d,u,f=.08)=>n.round(o,s,a,l,c,h,d,u,f);r("oak",0,1.35,0,3.4,.16,2);for(let o of[-1,1])for(let a of[-1,1])r("frame",o*1.45,.65,a*.8,.12,1.3,.12,.02);for(let o of[-1,1])r("walnut",0,.75,o*3,4.8,.5,2.1),r("linen",0,1.2,o*2.95,4.6,.42,1.9,.18),r("linen",0,1.85,o*3.85,4.6,1.1,.42,.18)}function vp(n,e){let[t,i,s,r]=n.rect,o=t-e.w,a=s+e.e,l=i-e.s,c=r+e.n,h=(t+s)/2,d=(i+r)/2;if(n.type==="flat"||n.type==="shed")return[[[o,l],[a,l],[a,c],[o,c]]];if(n.type==="gable")return n.ridge==="x"?[[[o,l],[a,l],[a,d],[o,d]],[[o,d],[a,d],[a,c],[o,c]]]:[[[o,l],[h,l],[h,c],[o,c]],[[h,l],[a,l],[a,c],[h,c]]];let u=s-t,f=r-i,g=Math.min(u,f)/2,x=u>=f?[t+g,d]:[h,i+g],p=u>=f?[s-g,d]:[h,r-g],m=[[o,l],[a,l],[a,c],[o,c]],M=T=>T.filter((v,w)=>!T.slice(0,w).some(y=>Ps(y,v)));return(u>=f?[[m[0],m[1],p,x],[m[1],m[2],p],[m[2],m[3],x,p],[m[3],m[0],x]]:[[m[0],m[1],x],[m[1],m[2],p,x],[m[2],m[3],p],[m[3],m[0],x,p]]).map(M)}function mb(n,e){let[t,i,s,r]=n.rect,o=t-e.w,a=s+e.e,l=i-e.s,c=r+e.n,h=(t+s)/2,d=(i+r)/2,u=n.type==="gable",f=x=>n.type==="hip"||n.type==="flat"?!0:n.type==="shed"?{n:"s",s:"n",e:"w",w:"e"}[n.high??"n"]===x:n.ridge==="x"?x==="n"||x==="s":x==="e"||x==="w",g=(x,p,m,M,T)=>e[x]===0&&n.overhang>0?[]:u&&!f(x)?[{a:p,b:M,eave:!1,out:T},{a:M,b:m,eave:!1,out:T}]:[{a:p,b:m,eave:f(x),out:T}];return[...g("s",[o,l],[a,l],[h,l],[0,-1]),...g("n",[o,c],[a,c],[h,c],[0,1]),...g("w",[o,l],[o,c],[o,d],[-1,0]),...g("e",[a,l],[a,c],[a,d],[1,0])]}function gb(n,e){let[t,i,s,r]=n.rect,o=(t+s)/2,a=(i+r)/2;if(n.type==="gable")return n.ridge==="x"?[[[t-e.w,a],[s+e.e,a]]]:[[[o,i-e.s],[o,r+e.n]]];if(n.type!=="hip")return[];let l=s-t,c=r-i,h=Math.min(l,c)/2,d=l>=c?[t+h,a]:[o,i+h],u=l>=c?[s-h,a]:[o,r-h],f=Ps(d,u)?[]:[[d,u]],g=l>=c?[[[t-e.w,i-e.s],d],[[t-e.w,r+e.n],d],[[s+e.e,i-e.s],u],[[s+e.e,r+e.n],u]]:[[[t-e.w,i-e.s],d],[[s+e.e,i-e.s],d],[[t-e.w,r+e.n],u],[[s+e.e,r+e.n],u]];return[...f,...g]}function _b(n,e,t){let i=[e.reduce((u,f)=>u+f[0],0)/e.length,e.reduce((u,f)=>u+f[1],0)/e.length],s=.05,r=An(n,i[0]+s,i[1])-An(n,i[0]-s,i[1]),o=An(n,i[0],i[1]+s)-An(n,i[0],i[1]-s),a=Math.abs(r)>Math.abs(o)?0:1,l=1-a,c=Math.min(...e.map(u=>u[l])),h=Math.max(...e.map(u=>u[l])),d=[];for(let u=c+.07;u<=h;u+=Math.max(.5,Math.min(2,(h-c-.14)/Math.max(1,Math.round((h-c)/2))))){let f=e.flatMap((p,m)=>{let M=e[(m+1)%e.length];return(p[l]-u)*(M[l]-u)>0||Math.abs(p[l]-M[l])<1e-6?[]:[p[a]+(M[a]-p[a])*(u-p[l])/(M[l]-p[l])]});if(f.length<2)continue;let g=Math.min(...f),x=Math.max(...f);x-g<.5||d.push(a?[[u,g],[u,x]]:[[g,u],[x,u]])}return d}function xb(n,e){let t=[];return n.forEach((i,s)=>{let r=n[(s+1)%n.length];e.forEach((o,a)=>{let l=e[(a+1)%e.length];for(let c of[0,1]){let h=1-c;if(Math.abs(i[h]-r[h])<.05&&Math.abs(o[h]-l[h])<.05&&Math.abs(i[h]-o[h])<.05){let d=Math.max(Math.min(i[c],r[c]),Math.min(o[c],l[c])),u=Math.min(Math.max(i[c],r[c]),Math.max(o[c],l[c]));u-d>.3&&t.push(c?[[i[0],d],[i[0],u]]:[[d,i[1]],[u,i[1]]])}}})}),t}function yb(n,[e,t]){let[i,s,r,o]=n.rect,a=n.up==="n"||n.up==="s"?1:0,l=n.up==="n"||n.up==="e",c=l?(a?o:r)-3.4:(a?s:i)+3.4,h=Math.min(e[a],t[a]),d=Math.max(e[a],t[a]),u=l?h:Math.max(h,c),f=l?Math.min(d,c):d;return f-u<.3?[]:a?[[[e[0],u],[e[0],f]]]:[[[u,e[1]],[f,e[1]]]]}var Ac=(n,e,t)=>(e[0]-n[0])*(t[1]-n[1])-(e[1]-n[1])*(t[0]-n[0]);function Mp(n,e,t,i){let s=wt(n,e).elevation,r=.7,o=a=>n.walls.every(l=>{if(l.level!==e)return!0;let c=yi(l,a),h=ei(l);return Fs(n,l).some(u=>u.z0<=s+.5&&u.z1>s+5.5&&c.u>u.u0+.35&&c.u<u.u1-.35)?!0:c.off<r&&c.u>0&&c.u<h?!1:!(Ac(l.a,l.b,t)*Ac(l.a,l.b,a)<0&&Ac(t,a,l.a)*Ac(t,a,l.b)<0)});return o(i)?i:o([i[0],t[1]])?[i[0],t[1]]:o([t[0],i[1]])?[t[0],i[1]]:t}var ra=n=>n<=0?0:n>=1?1:n*n*(3-2*n),vb=()=>typeof matchMedia<"u"&&matchMedia("(prefers-reduced-motion: reduce)").matches,bb={uniforms:{tDiffuse:{value:null}},vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
    uniform sampler2D tDiffuse; varying vec2 u;
    void main(){
      vec3 c = texture2D(tDiffuse, u).rgb;
      c = mix(c, c*c*(3.-2.*c), 0.22);
      float l = dot(c, vec3(.299, .587, .114));
      c *= mix(vec3(.965, .985, 1.04), vec3(1.035, 1.0, .955), smoothstep(.15, .85, l));
      c = mix(vec3(dot(c, vec3(.299, .587, .114))), c, 1.06);
      vec2 d = u - .5; c *= 1.0 - 0.34 * smoothstep(.18, .62, dot(d, d));
      gl_FragColor = vec4(c, 1.0);
    }`},Sb={day:{sun:"#ffe7c6",power:3.25,env:1,fill:1,exposure:1,sky:"#ffffff",fog:"#b9c6c6",polar:56,turn:-42,glow:0},evening:{sun:"#ff9a55",power:2.6,env:.6,fill:.7,exposure:.95,sky:"#e9a37c",fog:"#a9897c",polar:82,turn:-68,glow:.55},night:{sun:"#8fa8d8",power:.35,env:.16,fill:.28,exposure:.9,sky:"#1a2440",fog:"#141b2c",polar:40,turn:40,glow:1.1}},Rc={env:.6,fill:.12,exposure:.92},Mb={env:.55,fill:.3,exposure:.86},wb=`
  varying vec3 d; uniform vec3 sun; uniform vec3 tint; uniform float calm;
  float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
  float fbm(vec2 p){ float s = 0., a = .5; for (int i = 0; i < 5; i++) { s += a * n(p); p = p * 2.03 + 17.; a *= .5; } return s; }
  void main(){
    vec3 v = normalize(d); float y = max(v.y, 0.);
    vec3 zenith = mix(vec3(.13,.31,.62), vec3(.42,.50,.60), calm), low = mix(vec3(.62,.76,.88), vec3(.80,.83,.85), calm), land = vec3(.46,.43,.37);
    vec3 c = mix(low, zenith, pow(y, .55)); float glow = max(dot(v, sun), 0.);
    if (v.y > .015) { vec2 q = v.xz / (v.y + .12) * 1.15; float k = smoothstep(.50, .80, fbm(q + 3.7)); float lit = .86 + .14 * smoothstep(.4, .9, fbm(q * 1.7 + 9.)); c = mix(c, vec3(1.0,.99,.97) * lit, k * .85 * smoothstep(.015, .16, v.y)); }
    c += vec3(1.,.86,.62) * (pow(glow, 12.) * .10 + pow(glow, 260.) * mix(.9, 5., calm));
    c = mix(c, mix(vec3(.72,.78,.80), land, calm), smoothstep(.01, -.05, v.y));
    gl_FragColor = vec4(c, 1.0);
    gl_FragColor.rgb *= tint;
}`,Cc=class{constructor(e,t={}){this.canvas=e;let i=navigator;this.quality=t.quality??((i.deviceMemory??8)<=3||(i.hardwareConcurrency??8)<=2?"low":"high");let s=this.renderer=new dc({canvas:e,antialias:!1,powerPreference:"high-performance"});s.shadowMap.enabled=!0,s.shadowMap.type=Ss,s.shadowMap.autoUpdate=!1,s.toneMapping=ws,s.toneMappingExposure=Rc.exposure,s.localClippingEnabled=!0,this.scene.fog=new Yr("#b9c6c6",150,470),this.controls=new gc(this.camera,e),Object.assign(this.controls,{enableDamping:!0,dampingFactor:.08,maxPolarAngle:1.53,zoomToCursor:!0}),this.controls.addEventListener("change",()=>this.touch()),this.scene.add(this.house,this.sun,this.sun.target,this.room,this.fill),this.quality==="high"&&(this.room.castShadow=!0,this.room.shadow.mapSize.set(1024,1024),this.room.shadow.bias=-.004,this.room.shadow.normalBias=.06,this.room.shadow.radius=6);let r=this.quality==="high"?4096:2048;this.sun.castShadow=!0,this.sun.shadow.mapSize.set(r,r),this.sun.shadow.bias=-3e-4,this.sun.shadow.normalBias=.05,this.sun.shadow.radius=2.2,this.sky(),this.composer=new xc(s,new Ut(1,1,{type:qt,samples:this.quality==="high"?4:2})),this.composer.addPass(new Sc(this.scene,this.camera)),this.ao=new Qo(this.scene,this.camera,2,2),this.ao.updateGtaoMaterial({radius:1.6,distanceExponent:1.4,thickness:1.2,scale:1.15,samples:16}),this.ao.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:5,radiusExponent:1,rings:2,samples:16});let o=this.ao,a=o._overrideVisibility.bind(this.ao);o._overrideVisibility=()=>{a(),this.scene.traverse(l=>{l.userData.noAO&&l.visible&&(l.visible=!1,o._visibilityCache.push(l))})},o.normalMaterial.side=_n,o.normalMaterial.clippingPlanes=[this.clip],na(o.normalMaterial,!1),this.composer.addPass(this.ao),this.composer.addPass(new bc),this.composer.addPass(new Sr(bb)),this.input(),t.still||s.setAnimationLoop(l=>this.loop(l))}canvas;renderer;camera=new Kt(36,1,.3,900);controls;scene=new _s;composer;ao;house=new Pn;picks=[];mats=new Map;sun=new wo("#ffe7c6",3.25);dome;room=new Mo("#ffe9c8",0,26,1.4);fill=new vo("#eef2f4","#a59a80",Rc.fill);clip=new pn(new U(0,-1,0),1e4);clipIn=this.clip.clone();site=[];spec;built;insets={top:0,right:0,bottom:0,left:0};dirty=!0;last=0;slow=0;fast=!0;moved=0;fly=null;keys=new Set;yaw=0;pitch=0;film=null;tour=null;person=null;time="day";scale=!1;mode="house";selected=null;walking=!1;quality;onPick=()=>{};onFrame=()=>{};onFilm=()=>{};onMode=()=>{};sky(){let e=new U().setFromSphericalCoords(1,Di.degToRad(56),Di.degToRad(-42)),t=o=>new Ct(new li(700,48,32),new Pt({side:en,depthWrite:!1,fog:!1,uniforms:{sun:{value:e},calm:{value:o},tint:{value:new tt("#ffffff")}},vertexShader:"varying vec3 d; void main(){ d = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:wb})),i=this.dome=t(0);i.userData.noAO=!0,i.frustumCulled=!1,i.renderOrder=-1,this.scene.add(i),this.sun.userData.dir=e;let s=new _s;s.add(t(1));let r=new yr(this.renderer);this.scene.environment=r.fromScene(s,.02,1,1e3).texture,r.dispose(),this.scene.environmentIntensity=Rc.env}load(e,t=!1){this.spec=e,this.built=bp(e),this.house.traverse(l=>{l.isMesh&&l.geometry.dispose()}),this.house.clear(),this.picks=[];let i=Math.min(8,this.renderer.capabilities.getMaxAnisotropy());for(let l of this.built.parts){let c=l.layer==="site"?"@site":/^(in|high):/.test(l.layer)?"@in":"",h=l.mat+c,d=this.mats.get(h);d||(d=gp(l.mat,e.finishes,i),this.mats.set(h,d),c!=="@site"&&(d.clippingPlanes=[c?this.clipIn:this.clip],d.clipShadows=!0));let u=l.layer==="site",f=new Ct(l.geo,d);f.castShadow=l.mat!=="glass"&&!(u&&l.mat==="dirt"),f.receiveShadow=l.mat!=="glass",f.frustumCulled=!1,f.castShadow&&(f.customDepthMaterial=this.depth()),f.userData={layer:l.layer,mat:l.mat,noAO:l.mat==="glass"},l.mat==="glass"&&(f.renderOrder=2),this.house.add(f)}this.finishes(e.finishes),this.ground();let[s,r]=this.built.center;for(let l of e.rooms){let c=new vs(l.poly.map(x=>new de(x[0]-s,x[1]-r))),h=wt(e,l.level),d=new uo(c,{depth:h.height,bevelEnabled:!1});d.rotateX(-Math.PI/2);let u=new mo(c);u.rotateX(-Math.PI/2);let f=new Ct(d,new Ji({visible:!1}));f.position.y=h.elevation,f.userData={room:l.id,body:!0,noAO:!0};let g=new Ct(u,new Ji({color:"#f2862e",transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}));g.position.y=h.elevation+.13,g.renderOrder=3,g.userData={room:l.id,noAO:!0},this.house.add(f,g),this.picks.push(f,g)}let o=this.built.radius+24,a=this.sun.shadow.camera;Object.assign(a,{left:-o,right:o,top:o,bottom:-o,near:1,far:260}),a.updateProjectionMatrix(),this.light(this.inside),this.controls.minDistance=6,this.controls.maxDistance=this.built.radius*7,this.selected&&!e.rooms.some(l=>l.id===this.selected)&&(this.selected=null),this.show(),t||this.home(!1)}depthMat;depth(){return this.depthMat??=na(new hr({depthPacking:Jh,side:_n}),!1)}lawn;ground(){this.lawn?.removeFromParent();let e=this.lawn=new Pn,[t,i]=xp(8),s=480,r=new no(s,72),o=r.attributes.uv,a=r.attributes.position;for(let h=0;h<o.count;h++)o.setXY(h,a.getX(h)/14,a.getY(h)/14);let l=new ci({map:t,bumpMap:i,bumpScale:1.5,roughness:1,color:"#c9cdb2"});l.onBeforeCompile=h=>{h.vertexShader=`varying vec2 vW;
${h.vertexShader}`.replace("#include <begin_vertex>",`#include <begin_vertex>
 vW = position.xy;`),h.fragmentShader=`varying vec2 vW;
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
${h.fragmentShader}`.replace("#include <map_fragment>",`#include <map_fragment>
 float w = n2(vW*.045)*.6 + n2(vW*.17)*.4; diffuseColor.rgb *= mix(vec3(.74,.8,.66), vec3(1.16,1.12,1.0), w);`)};let c=new Ct(r,l);if(c.rotation.x=-Math.PI/2,c.position.y=Yt,c.receiveShadow=!0,e.add(c),this.quality==="high"){ia(41);let h=new Rt,d=[],u=[];for(let w=0;w<5;w++){let y=w*1.26,C=Math.cos(y)*.14,_=Math.sin(y)*.14,E=.12;d.push(C-.022,0,_,C+.022,0,_,C+Math.cos(y)*E,.3+w%3*.08,_+Math.sin(y)*E),u.push(0,1,0,0,1,0,0,1,0)}h.setAttribute("position",new st(d,3)),h.setAttribute("normal",new st(u,3));let f=14e3,g=new Kr(h,new ci({color:"#ffffff",side:_n,roughness:1}),f),x=new Oe,[p,m]=this.built.center,M=0,T=new tt,v=this.built.parts.filter(w=>["drive","concrete","dirt","oak"].includes(w.mat)&&(w.layer==="site"||w.layer==="base")).flatMap(w=>Eb(w.geo));for(let w=0;M<f&&w<f*4;w++){let y=Ie()*7,C=Math.sqrt(Ie())*(this.built.radius+34),_=Math.cos(y)*C,E=Math.sin(y)*C;if(v.some(F=>_>F[0]-.2&&_<F[2]+.2&&E>F[1]-.2&&E<F[3]+.2)||this.spec.rooms.some(F=>zt([_+p,m-E],F.poly)))continue;let I=.7+Ie()*.9;x.makeRotationY(Ie()*6).scale(new U(I,I,I)).setPosition(_,Yt,E),g.setMatrixAt(M,x),g.setColorAt(M,T.setHSL(.21+Ie()*.05,.34+Ie()*.12,.17+Ie()*.12)),M++}g.count=M,g.receiveShadow=!0,g.userData.noAO=!0,e.add(g)}this.scene.add(e)}finishes(e){this.spec={...this.spec,finishes:e};let t=Math.min(8,this.renderer.capabilities.getMaxAnisotropy());for(let i of mp)for(let s of[this.mats.get(i),this.mats.get(`${i}@in`)])s&&Pu(s,i,e,t);this.touch()}get current(){return this.spec}get levels(){return this.spec.levels}get filming(){return!!this.film}show(e=!1){let t=this.mode.startsWith("level:")?Number(this.mode.slice(6)):null,i=e||this.walking||!!this.tour,s=i?"house":this.mode;for(let l of this.house.children){let c=l.userData.layer;if(!c)continue;let[h,d]=c.split(":"),u=h.startsWith("L")?Number(h.slice(1)):Number(d),f=h!=="frame";s==="frame"?f=h==="frame"||h==="site"||h==="base"&&l.userData.mat==="concrete":s==="noroof"?f=h!=="frame"&&h!=="roof"&&h!=="ceil":t!==null&&!i&&(f=h==="site"||h==="base"||h.startsWith("L")&&u<=t||h==="in"&&u<=t||h==="high"&&u<t||h==="roof"&&u<t||h==="ceil"&&u<t||h==="post"&&t>0),e&&(f=!0),l.visible=f}let r=t!==null?this.spec.levels[t]:null;r&&!i?(this.clip.normal.set(0,-1,0),this.clip.constant=r.elevation+Math.min(5.2,r.height-1)):s==="cut"?(this.clip.normal.set(0,0,-1),this.clip.constant=this.built.center[1]-this.slice()):(this.clip.normal.set(0,-1,0),this.clip.constant=1e4),s==="cut"?this.clipIn.copy(this.clip):this.clipIn.set(new U(0,-1,0),1e4);let o=!i&&(!!r||s==="cut");wr.uCap.value=o?1:0;for(let[l,c]of this.mats){let h=o&&!l.startsWith("glass")&&!l.endsWith("@site")&&!(r&&l.endsWith("@in"))?_n:hi;c.side!==h&&(c.side=h,c.needsUpdate=!0)}this.ao.enabled=this.quality==="high"&&s!=="cut"&&(!e||!!this.fixed);let a=!!r&&r.elevation<-2&&!i;this.lawn&&(this.lawn.visible=!a);for(let l of this.house.children)l.userData.layer==="site"&&a&&(l.visible=!1);for(let l of this.picks)l.userData.body||(l.material.opacity=l.userData.room===this.selected&&!this.walking&&!e?.34:0);e||(wr.uT.value=1e6),this.figure(),this.renderer.shadowMap.needsUpdate=!0,this.touch(),this.onMode()}slice(){let[,e,,t]=Hn(this.spec.rooms.flatMap(r=>r.poly)),i=(e+t)/2,s=this.spec.walls.filter(r=>Math.abs(r.a[1]-r.b[1])<.1).map(r=>r.a[1]);return[0,1,-1,2,-2,3,-3,4,-4].map(r=>i+r).find(r=>s.every(o=>Math.abs(o-r)>.8))??i}set(e){this.stopFilm(),this.walking=!1,this.room.intensity=0,this.selected=null,this.mode=e,this.light(!1),this.show(),this.home(!0),this.onPick(null)}select(e,t=!0){this.stopFilm();let i=this.walking;this.walking=!1,this.room.intensity=0,this.light(!1),this.selected=e;let s=this.spec.rooms.find(r=>r.id===e);s&&(this.mode=`level:${this.spec.levels.findIndex(r=>r.id===s.level)}`),this.show(),s&&t?this.frameRoom(s):i&&this.home(!0),this.onPick(e)}inset(e){Object.assign(this.insets,e),this.resize()}resize(){let[e,t]=this.box(),i=this.fixed?1:Math.min(window.devicePixelRatio||1,this.quality==="high"?2:1.5);this.renderer.setPixelRatio(i),this.renderer.setSize(e,t,!1),this.composer.setPixelRatio(i),this.composer.setSize(e,t),this.lens(),this.touch()}fixed=null;box(){return this.fixed??[this.canvas.clientWidth||1,this.canvas.clientHeight||1]}beginFilm(e,t,i=!1){this.set("house"),this.renderer.setAnimationLoop(null),this.fixed=[e,t],this.controls.enabled=!1,i?(this.tour={start:0,stops:this.tourStops,at:-1,yaw:0},this.show()):(this.film={start:0},this.show(!0)),this.resize()}endFilm(){this.fixed=null,this.stopFilm(),this.resize(),this.set("house"),this.renderer.setAnimationLoop(e=>this.loop(e))}lens(){let[e,t]=this.box(),i=this.insets;this.camera.aspect=e/t,this.walking||this.film||this.tour?this.camera.clearViewOffset():this.camera.setViewOffset(e,t,(i.right-i.left)/2,(i.bottom-i.top)/2,e,t),this.camera.updateProjectionMatrix()}back(e,t){let[i,s]=this.box(),r=this.insets,o=Math.tan(Di.degToRad(this.camera.fov/2))*2;return Math.max(t/(o*Math.max(.35,(s-r.top-r.bottom)/s)),e/(o*(i/s)*Math.max(.35,(i-r.left-r.right)/i)))}home(e=!0){this.walking=!1,this.controls.enabled=!0,this.camera.fov=36,this.lens();let t=this.built.radius,i=this.mode.startsWith("level:")?this.spec.levels[Number(this.mode.slice(6))]:null,[s,r,o,a]=Hn(this.spec.rooms.filter(f=>!i||f.level===i.id).flatMap(f=>f.poly)),[l,c]=this.built.center,h=i?new U((s+o)/2-l,i.elevation,c-(r+a)/2):new U(0,this.built.top*.36,0),d=(i?new U(0,1,.55):this.mode==="cut"?new U(-.1,.16,1):new U(-.62,this.mode==="noroof"?.8:.24,1)).normalize(),u=i?this.back((o-s)*1.12,(a-r)*1.12):this.back(t*2,Math.max(this.built.top*1.4,t*1))+t*(this.mode==="noroof"?1.15:.8);this.go(h.clone().addScaledVector(d,u),h,e)}frameRoom(e){this.camera.fov=36,this.controls.enabled=!0,this.lens();let[t,i,s,r]=Hn(e.poly),[o,a]=this.built.center,l=new U((t+s)/2-o,wt(this.spec,e.level).elevation+1,a-(i+r)/2);this.go(l.clone().addScaledVector(new U(-.3,1,.75).normalize(),this.back((s-t)*1.7+4,(r-i)*1.6+5)),l,!0)}go(e,t,i){!i||vb()?(this.camera.position.copy(e),this.controls.target.copy(t),this.controls.update(),this.fly=null):this.fly={t:0,for:.9,p0:this.camera.position.clone(),p1:e,q0:this.controls.target.clone(),q1:t},this.touch()}inside=!1;light(e){this.inside=e;let t=e?Mb:Rc,i=Sb[this.time];this.scene.environmentIntensity=t.env*i.env,this.fill.intensity=t.fill*i.fill,this.renderer.toneMappingExposure=t.exposure*i.exposure,this.sun.color.set(i.sun),this.sun.intensity=i.power,this.dome.material.uniforms.tint.value.set(i.sky),this.scene.fog.color.set(i.fog);let s=this.sun.userData.dir.setFromSphericalCoords(1,Di.degToRad(i.polar),Di.degToRad(i.turn));this.sun.position.copy(s).multiplyScalar(120);for(let[r,o]of this.mats)r.startsWith("glass")&&(o.emissive.set("#ffc979"),o.emissiveIntensity=e?0:i.glow);this.renderer.shadowMap.needsUpdate=!0,this.touch()}setTime(e){this.time=e,this.light(this.inside),this.onMode()}setScale(e){this.scale=e,this.figure(),this.renderer.shadowMap.needsUpdate=!0,this.touch(),this.onMode()}figure(){if(!this.person){if(!this.scale)return;let t=new ci({color:"#d98b4a",roughness:.75}),i=new Pn,s=(r,o,a)=>{let l=new Ct(r,t);l.position.set(o,a,0),l.castShadow=!0,i.add(l)};s(new ys(.22,2.3,4,10),-.26,1.37),s(new ys(.22,2.3,4,10),.26,1.37),s(new ys(.55,1.35,6,14),0,3.75),s(new li(.42,18,14),0,5.33),this.scene.add(this.person=i)}let e=this.spec.rooms.find(t=>t.id===this.selected);if(this.person.visible=this.scale&&!this.walking&&!this.tour&&!this.film,e){let[t,i,s,r]=Rn(e.poly);this.person.position.set((t+s)/2-this.built.center[0],wt(this.spec,e.level).elevation,this.built.center[1]-(i+r)/2)}else{let[t,i,s]=Hn(this.spec.rooms.flatMap(r=>r.poly));this.person.position.set(t+(s-t)*.2-this.built.center[0],0,this.built.center[1]-i+5)}}sizes(e){let[t,i,s,r]=Rn(e.poly),o=wt(this.spec,e.level).elevation+.3,[a,l]=this.built.center;return[{feet:s-t,at:this.project((t+s)/2-a,o,l-i-.8)},{feet:r-i,at:this.project(t+.8-a,o,l-(i+r)/2)}]}project(e,t,i){let s=new U(e,t,i).project(this.camera);return{x:(s.x+1)/2*this.canvas.clientWidth,y:(1-s.y)/2*this.canvas.clientHeight,on:s.z<1}}forAR(e){let t=new _s,i=new Pn;i.scale.setScalar(.3048*e),this.house.updateMatrixWorld(!0);for(let s of this.house.children){let r=s.userData.layer??"";!r||r.startsWith("frame")||r==="site"||r.startsWith("in")||s.traverse(o=>{let a=o;if(!a.isMesh||a.isInstancedMesh||!a.material.isMeshStandardMaterial)return;let l=new Ct(a.geometry,a.material);l.applyMatrix4(a.matrixWorld),i.add(l)})}return t.add(i),t}get touring(){return!!this.tour}get tourStops(){return ud(this.spec)}get tourSeconds(){return Kc(this.tourStops)}playTour(){this.set("house"),this.tour={start:performance.now(),stops:this.tourStops,at:-1,yaw:0},this.controls.enabled=!1,this.fly=null,this.show(),this.visit(0)}visit(e){let t=this.tour,{stop:i,turn:s,index:r}=ga(t.stops,e);if(r!==t.at){t.at=r,this.selected=i.room;let{eye:o,to:a}=Tu(this.spec,i.room);this.stand(o,a),t.yaw=this.yaw,this.onPick(i.room)}this.yaw=t.yaw+(s-.5)*1.5,this.face()}enter(e){if(!this.spec.rooms.find(r=>r.id===e))return;this.stopFilm(),this.selected=e,this.walking=!0,this.controls.enabled=!1,this.fly=null,this.show();let{eye:i,to:s}=Tu(this.spec,e);this.stand(i,s),this.onPick(e)}stand(e,t){let[i,s]=this.built.center,r=new U(e[0]-i,e[2],s-e[1]),o=new U(t[0]-i,t[2],s-t[1]).sub(r);this.camera.position.copy(r),this.yaw=Math.atan2(-o.x,-o.z),this.pitch=Math.atan2(o.y,Math.hypot(o.x,o.z)),this.camera.fov=this.camera.aspect<1?82:66,this.lens(),this.light(!0),this.face()}face(){this.camera.rotation.set(this.pitch,this.yaw,0,"YXZ");let e=this.here();if(e){let[t,i,s,r]=Rn(e.poly),o=wt(this.spec,e.level),a=(t+s)/2-this.built.center[0],l=o.elevation+o.height*.8,c=this.built.center[1]-(i+r)/2;(this.room.position.x!==a||this.room.position.y!==l||this.room.position.z!==c||!this.room.intensity)&&(this.room.position.set(a,l,c),this.renderer.shadowMap.needsUpdate=!0),this.room.intensity=17}this.touch()}here(){let e=this.plan(),t=this.camera.position.y;return this.spec.rooms.find(i=>{let s=wt(this.spec,i.level);return t>s.elevation&&t<s.elevation+s.height+1&&zt(e,i.poly)})}plan(){return[this.camera.position.x+this.built.center[0],this.built.center[1]-this.camera.position.z]}press(e,t){t?this.keys.add(e):this.keys.delete(e),this.touch()}step(e){if(!this.keys.size)return;let t=(this.keys.has("left")?1:0)-(this.keys.has("right")?1:0),i=(this.keys.has("up")?1:0)-(this.keys.has("down")?1:0);if(this.yaw+=t*e*1.7,i){let s=this.plan(),r=this.here()?.level??this.spec.levels[0].id,o=i*e*6,a=Mp(this.spec,r,s,[s[0]-Math.sin(this.yaw)*o,s[1]+Math.cos(this.yaw)*o]);this.camera.position.x=a[0]-this.built.center[0],this.camera.position.z=this.built.center[1]-a[1];let l=this.here();l&&l.id!==this.selected&&(this.selected=l.id,this.onPick(l.id))}this.face()}input(){let e=this.canvas,t=null,i=new To;e.addEventListener("pointerdown",r=>{t={x:r.clientX,y:r.clientY,lx:r.clientX,ly:r.clientY},this.fly=null,this.walking&&e.setPointerCapture(r.pointerId)}),e.addEventListener("pointermove",r=>{!t||!this.walking||(this.yaw+=(r.clientX-t.lx)*.0045,this.pitch=Math.max(-1.1,Math.min(1.1,this.pitch+(r.clientY-t.ly)*.0045)),t.lx=r.clientX,t.ly=r.clientY,this.face())}),e.addEventListener("pointerup",r=>{let o=t;if(t=null,!o||Math.hypot(r.clientX-o.x,r.clientY-o.y)>7||this.walking)return;if(this.film||this.tour){this.set("house");return}let a=e.getBoundingClientRect();i.setFromCamera(new de((r.clientX-a.left)/a.width*2-1,-((r.clientY-a.top)/a.height)*2+1),this.camera);let l=this.mode.startsWith("level:")?this.spec.levels[Number(this.mode.slice(6))].id:null,c=d=>!l||this.spec.rooms.find(u=>u.id===d.userData.room)?.level===l,h=i.intersectObjects(this.picks.filter(d=>!!d.userData.body==!l&&c(d)))[0];h?this.select(h.object.userData.room):this.selected&&this.select(null,!1)});let s={ArrowUp:"up",w:"up",ArrowDown:"down",s:"down",ArrowLeft:"left",a:"left",ArrowRight:"right",d:"right"};addEventListener("keydown",r=>{let o=s[r.key];o&&this.walking&&!r.target?.closest?.("input,textarea")&&(this.press(o,!0),r.preventDefault())}),addEventListener("keyup",r=>{let o=s[r.key];o&&this.press(o,!1)}),addEventListener("blur",()=>this.keys.clear())}get length(){return this.built.total+6}get steps(){return this.built.steps}play(){this.selected=null,this.walking=!1,this.room.intensity=0,this.light(!1),this.mode="house",this.film={start:performance.now()},this.controls.enabled=!1,this.show(!0),this.lens(),this.onPick(null)}stopFilm(){this.tour&&(this.tour=null,this.room.intensity=0,this.selected=null,this.controls.enabled=!0,this.light(!1),this.lens(),this.onFilm(0,!0)),this.film&&(this.film=null,wr.uT.value=1e6,this.controls.enabled=!0,this.lens(),this.onFilm(0,!0))}renderAt(e){if(this.tour){this.visit(e),this.render();return}this.film||(this.film={start:0},this.show(!0)),this.pose(e),this.renderer.shadowMap.needsUpdate=!0,this.render()}pose(e){wr.uT.value=e;let t=this.built,i=Math.min(1,e/t.total),s=ra((e-t.total)/5);this.camera.fov=36,this.lens();let r=this.back(t.radius*2.05,Math.max(t.top*1.4,t.radius*1.1))*(1.1-.1*ra(i))+t.radius*.6,o=-.95+ra(i)*.75+s*1,a=.62-.28*ra(i),l=new U(0,t.top*(.2+.16*ra(i)),0);this.camera.position.set(Math.sin(o)*r*Math.cos(a),l.y+Math.sin(a)*r,Math.cos(o)*r*Math.cos(a)),this.camera.lookAt(l)}touch(){this.dirty=!0,this.moved=performance.now()}loop(e){let t=Math.min(.1,(e-this.last)/1e3);if(this.last=e,this.film){let s=(e-this.film.start)/1e3;if(s>=this.length){this.set("house");return}this.pose(s),this.renderer.shadowMap.needsUpdate=!0,this.onFilm(s,!1),this.draw(t);return}if(this.tour){let s=(e-this.tour.start)/1e3;if(s>=Kc(this.tour.stops)){this.set("house");return}this.visit(s),this.onFilm(s,!1),this.draw(t);return}if(this.fly){let s=this.fly;s.t=Math.min(1,s.t+t/s.for);let r=1-(1-s.t)**3;this.camera.position.lerpVectors(s.p0,s.p1,r),this.controls.target.lerpVectors(s.q0,s.q1,r),s.t>=1&&(this.fly=null),this.touch()}this.walking?this.step(t):this.controls.enabled&&this.controls.update();let i=e-this.moved>180;!this.dirty&&!(i&&!this.fast)||this.draw(t,i)}draw(e,t=!1){let i=this.ao.enabled;this.slow>12&&!t?(this.ao.enabled=!1,this.fast=!1):this.fast=!0,this.dirty=!1,this.render(),this.ao.enabled=i,e>0&&(this.slow=Math.max(0,Math.min(40,this.slow+(e>.042?1:-.5)))),this.onFrame()}render(){let e=this.camera.position.length();this.dome.position.copy(this.camera.position);let t=this.scene.fog;t.near=e+90,t.far=e+400,this.composer.render()}now(){this.renderer.shadowMap.needsUpdate=!0,this.render(),this.onFrame()}picture(e="image/jpeg",t=.9){return this.now(),this.canvas.toDataURL(e,t)}screen(e){let[t,i,s,r]=Rn(e.poly),o=new U((t+s)/2-this.built.center[0],wt(this.spec,e.level).elevation+1.2,this.built.center[1]-(i+r)/2).project(this.camera);return{x:(o.x+1)/2*this.canvas.clientWidth,y:(1-o.y)/2*this.canvas.clientHeight,on:o.z<1}}};function Eb(n){let e=n.attributes.position,t=[];for(let i=0;i+35<e.count;i+=36){let s=[1e9,1e9,-1e9,-1e9];for(let r=0;r<36;r++)s[0]=Math.min(s[0],e.getX(i+r)),s[1]=Math.min(s[1],e.getZ(i+r)),s[2]=Math.max(s[2],e.getX(i+r)),s[3]=Math.max(s[3],e.getZ(i+r));t.push(s)}return t}var Tb={loading:"Building the model…",house:"Whole house",noroof:"Roof off",cut:"Cut in half",frame:"Framing",film:"Watch it built",stop:"Stop",views:"Views",rooms:"Rooms",colors:"Colors",size:"Size",floor:"Floor",walls:"Walls",ceiling:"Ceiling",height:"Ceiling height",doors:"Doors",windows:"Windows",inside:"Step inside",outside:"Back to the house",close:"Close",walkHelp:"Drag to look around. Use the arrows to walk.",approx:"Measured to the middle of the walls.",siding:"Siding",roof:"Roof",floorPart:"Floor",cabinet:"Cabinets",wallPaint:"Wall paint",counter:"Countertop",tile:"Bathroom tile",reset:"Back to the first colors",note:"Illustration only. Not for construction.",by:"Prepared by",approve:"Approve",approveTitle:"Approve this design",approveText:"Your contractor will see that you approved this layout and the colors on your screen.",name:"Your name",agree:"I approve this layout and these colors. I understand this picture is an illustration, not construction drawings or a contract.",send:"Approve design",sending:"Sending…",cancel:"Not yet",needName:"Type your name to approve.",needAgree:"Tick the box to approve.",failed:"That did not go through. Check your connection and try again.",thanks:"Approved. Thank you!",approvedBy:"Approved by",gone:"This link is not available",goneText:"It may have been closed or replaced by a newer one. Ask your contractor for a new link.",expired:"This link has expired",offline:"Can’t load this right now",offlineText:"Check your connection and try again.",retry:"Try again",noGl:"This device cannot show 3D",noGlText:"Open the link on another phone or computer. The rooms are listed below.",call:"Call",sf:"SF",forward:"Walk forward",back:"Walk back",left:"Turn left",right:"Turn right",f_lot:"Your lot",f_foundation:"Foundation",f_walls:"Wall framing",f_floor:"Floor framing",f_rafters:"Roof framing",f_siding:"Sheathing and siding",f_openings:"Windows and doors",f_roofing:"Roofing",f_interior:"Interior finishes",f_yard:"Landscaping",f_done:"Your home, before it is built",save:"Save video",saving:"Making your video…",saved:"Your video is in Downloads.",saveFailed:"The video was not made. Try again in Chrome or Safari.",tour:"Room tour",day:"Day",evening:"Evening",night:"Night",person:"Person for scale",showBefore:"See it today",showAfter:"See it finished",beforeNote:"This is the house as it is today.",ar:"See it in AR",arHelp:"Point your phone at a table or at the lot. Pinch to resize.",arMaking:"Getting it ready…",arTable:"On a table",arReal:"Full size"},Ab={loading:"Đang dựng mô hình…",house:"Toàn nhà",noroof:"Ẩn mái",cut:"Cắt đôi",frame:"Khung nhà",film:"Xem quá trình xây",stop:"Dừng",views:"Góc nhìn",rooms:"Phòng",colors:"Màu sắc",size:"Kích thước",floor:"Sàn",walls:"Tường",ceiling:"Trần",height:"Chiều cao trần",doors:"Cửa đi",windows:"Cửa sổ",inside:"Bước vào trong",outside:"Quay lại toàn nhà",close:"Đóng",walkHelp:"Kéo để nhìn quanh. Dùng mũi tên để đi.",approx:"Đo đến giữa tường.",siding:"Tường ngoài",roof:"Mái",floorPart:"Sàn",cabinet:"Tủ",wallPaint:"Sơn tường",counter:"Mặt bếp",tile:"Gạch phòng tắm",reset:"Về màu ban đầu",note:"Hình minh họa. Không dùng để thi công.",by:"Thực hiện bởi",approve:"Duyệt",approveTitle:"Duyệt thiết kế này",approveText:"Nhà thầu sẽ thấy anh/chị đã duyệt mặt bằng này và các màu đang hiện trên màn hình.",name:"Tên của anh/chị",agree:"Tôi duyệt mặt bằng và các màu này. Tôi hiểu đây là hình minh họa, không phải bản vẽ thi công hay hợp đồng.",send:"Duyệt thiết kế",sending:"Đang gửi…",cancel:"Để sau",needName:"Nhập tên để duyệt.",needAgree:"Đánh dấu vào ô để duyệt.",failed:"Chưa gửi được. Anh/chị kiểm tra kết nối rồi thử lại.",thanks:"Đã duyệt. Cảm ơn anh/chị!",approvedBy:"Người duyệt:",gone:"Liên kết này không còn dùng được",goneText:"Có thể liên kết đã đóng hoặc đã có bản mới hơn. Anh/chị xin nhà thầu liên kết mới.",expired:"Liên kết đã hết hạn",offline:"Chưa tải được trang này",offlineText:"Anh/chị kiểm tra kết nối rồi thử lại.",retry:"Thử lại",noGl:"Thiết bị này không hiển thị được 3D",noGlText:"Mở liên kết trên điện thoại hoặc máy tính khác. Danh sách phòng ở bên dưới.",call:"Gọi",sf:"SF",forward:"Đi tới",back:"Đi lùi",left:"Quay trái",right:"Quay phải",f_lot:"Khu đất",f_foundation:"Móng",f_walls:"Dựng khung tường",f_floor:"Dựng khung sàn",f_rafters:"Dựng khung mái",f_siding:"Ván bao và ốp tường ngoài",f_openings:"Cửa sổ và cửa đi",f_roofing:"Lợp mái",f_interior:"Hoàn thiện bên trong",f_yard:"Sân vườn",f_done:"Ngôi nhà của anh/chị, trước khi xây",save:"Lưu video",saving:"Đang tạo video…",saved:"Video đã nằm trong thư mục Tải xuống.",saveFailed:"Chưa tạo được video. Anh/chị thử lại bằng Chrome hoặc Safari.",tour:"Tour từng phòng",day:"Ban ngày",evening:"Chiều",night:"Ban đêm",person:"Người làm thước đo",showBefore:"Xem hiện trạng",showAfter:"Xem sau khi làm",beforeNote:"Đây là nhà hiện nay.",ar:"Xem bằng AR",arHelp:"Hướng điện thoại vào mặt bàn hoặc lô đất. Chụm hai ngón để đổi kích thước.",arMaking:"Đang chuẩn bị…",arTable:"Đặt lên bàn",arReal:"Kích thước thật"},Rb={loading:"Armando el modelo…",house:"Toda la casa",noroof:"Sin techo",cut:"Corte",frame:"Estructura",film:"Ver la construcción",stop:"Detener",views:"Vistas",rooms:"Cuartos",colors:"Colores",size:"Tamaño",floor:"Piso",walls:"Paredes",ceiling:"Techo interior",height:"Altura del techo",doors:"Puertas",windows:"Ventanas",inside:"Entrar",outside:"Volver a la casa",close:"Cerrar",walkHelp:"Arrastre para mirar. Use las flechas para caminar.",approx:"Medido al centro de las paredes.",siding:"Fachada",roof:"Techo",floorPart:"Piso",cabinet:"Gabinetes",wallPaint:"Pintura interior",counter:"Encimera",tile:"Azulejo del baño",reset:"Volver a los colores iniciales",note:"Solo ilustración. No es para construcción.",by:"Preparado por",approve:"Aprobar",approveTitle:"Aprobar este diseño",approveText:"Su contratista verá que aprobó esta distribución y los colores en su pantalla.",name:"Su nombre",agree:"Apruebo esta distribución y estos colores. Entiendo que esta imagen es una ilustración, no planos de construcción ni un contrato.",send:"Aprobar diseño",sending:"Enviando…",cancel:"Todavía no",needName:"Escriba su nombre para aprobar.",needAgree:"Marque la casilla para aprobar.",failed:"No se pudo enviar. Revise su conexión e inténtelo de nuevo.",thanks:"Aprobado. ¡Gracias!",approvedBy:"Aprobado por",gone:"Este enlace no está disponible",goneText:"Puede que se haya cerrado o que haya uno más nuevo. Pida un enlace nuevo a su contratista.",expired:"Este enlace venció",offline:"No se pudo cargar por ahora",offlineText:"Revise su conexión e inténtelo de nuevo.",retry:"Intentar de nuevo",noGl:"Este dispositivo no puede mostrar 3D",noGlText:"Abra el enlace en otro teléfono o computadora. Los cuartos están abajo.",call:"Llamar",sf:"SF",forward:"Avanzar",back:"Retroceder",left:"Girar a la izquierda",right:"Girar a la derecha",f_lot:"Su terreno",f_foundation:"Cimientos",f_walls:"Estructura de paredes",f_floor:"Estructura del piso",f_rafters:"Estructura del techo",f_siding:"Forro y fachada",f_openings:"Ventanas y puertas",f_roofing:"Techo",f_interior:"Acabados interiores",f_yard:"Jardín",f_done:"Su casa, antes de construirla",save:"Guardar video",saving:"Creando su video…",saved:"Su video está en Descargas.",saveFailed:"No se pudo crear el video. Pruebe de nuevo en Chrome o Safari.",tour:"Recorrido por cuartos",day:"Día",evening:"Atardecer",night:"Noche",person:"Persona como escala",showBefore:"Ver como está hoy",showAfter:"Ver terminada",beforeNote:"Así está la casa hoy.",ar:"Ver en AR",arHelp:"Apunte el teléfono a una mesa o al terreno. Pellizque para cambiar el tamaño.",arMaking:"Preparando…",arTable:"Sobre una mesa",arReal:"Tamaño real"},Er={en:Tb,vi:Ab,es:Rb},Ep=[["en","English"],["vi","Tiếng Việt"],["es","Español"]],Cb={vi:{lap:"Ván ngang",board:"Ván dọc có nẹp",shingle:"Ngói phẳng",stucco:"Vữa",brick:"Gạch",metal:"Kim loại",wood:"Gỗ",lvp:"Vinyl LVP",tile:"Gạch",carpet:"Thảm",concrete:"Bê tông","Warm white":"Trắng ấm",Cream:"Kem",Sand:"Cát",Greige:"Be xám","Light gray":"Xám nhạt","Slate gray":"Xám đá",Sage:"Xanh xô thơm",Forest:"Xanh rừng","Coastal blue":"Xanh biển nhạt",Navy:"Xanh navy","Barn red":"Đỏ đậm",Charcoal:"Than",Black:"Đen","Weathered wood":"Gỗ phai",Brown:"Nâu",Slate:"Đá phiến",Clay:"Đất nung","Natural oak":"Sồi tự nhiên","Honey oak":"Sồi mật ong","White oak":"Sồi trắng","Soft white":"Trắng ngà","Bright white":"Trắng sáng","Warm beige":"Be ấm","Mist blue":"Xanh sương",Blush:"Hồng phấn",Terracotta:"Đất nung","Deep green":"Xanh lá đậm","White quartz":"Thạch anh trắng","Cream marble":"Cẩm thạch kem","Concrete gray":"Xám bê tông","Sand granite":"Đá hoa cương cát","Brown granite":"Đá hoa cương nâu",Soapstone:"Đá xà phòng","Black granite":"Đá hoa cương đen","Butcher block":"Mặt gỗ ghép",Gray:"Xám",Blue:"Xanh dương",Walnut:"Óc chó",Espresso:"Nâu cà phê","Gray wash":"Xám phủ",Stone:"Đá",White:"Trắng",Fog:"Sương"},es:{lap:"Tablas horizontales",board:"Tablas verticales",shingle:"Tejas",stucco:"Estuco",brick:"Ladrillo",metal:"Metal",wood:"Madera",lvp:"Vinilo LVP",tile:"Loseta",carpet:"Alfombra",concrete:"Concreto","Warm white":"Blanco cálido",Cream:"Crema",Sand:"Arena",Greige:"Gris beige","Light gray":"Gris claro","Slate gray":"Gris pizarra",Sage:"Salvia",Forest:"Verde bosque","Coastal blue":"Azul costa",Navy:"Azul marino","Barn red":"Rojo granero",Charcoal:"Carbón",Black:"Negro","Weathered wood":"Madera envejecida",Brown:"Café",Slate:"Pizarra",Clay:"Arcilla","Natural oak":"Roble natural","Honey oak":"Roble miel","White oak":"Roble blanco","Soft white":"Blanco suave","Bright white":"Blanco brillante","Warm beige":"Beige cálido","Mist blue":"Azul niebla",Blush:"Rosa suave",Terracotta:"Terracota","Deep green":"Verde intenso","White quartz":"Cuarzo blanco","Cream marble":"Mármol crema","Concrete gray":"Gris concreto","Sand granite":"Granito arena","Brown granite":"Granito café",Soapstone:"Esteatita","Black granite":"Granito negro","Butcher block":"Tabla de madera",Gray:"Gris",Blue:"Azul",Walnut:"Nogal",Espresso:"Café oscuro","Gray wash":"Gris lavado",Stone:"Piedra",White:"Blanco",Fog:"Niebla"}},wp={lap:"Lap",board:"Board and batten",shingle:"Shingle",stucco:"Stucco",brick:"Brick",metal:"Metal",wood:"Hardwood",lvp:"LVP",tile:"Tile",carpet:"Carpet",concrete:"Concrete"},oa=(n,e)=>n==="en"?wp[e]??e:Cb[n][e]??wp[e]??e,Pb={vi:{"first floor":"Tầng 1","main floor":"Tầng 1","second floor":"Tầng 2","upper floor":"Tầng trên","third floor":"Tầng 3",basement:"Tầng hầm",loft:"Gác lửng","living room":"Phòng khách","great room":"Phòng khách lớn","family room":"Phòng sinh hoạt",living:"Phòng khách",kitchen:"Bếp","dining room":"Phòng ăn",dining:"Phòng ăn",entry:"Lối vào",office:"Phòng làm việc",hall:"Hành lang","upstairs hall":"Hành lang tầng trên",stairs:"Cầu thang",laundry:"Phòng giặt","mud room":"Phòng để giày","powder room":"Toilet khách",storage:"Kho",garage:"Garage",bedroom:"Phòng ngủ","primary bedroom":"Phòng ngủ chính",bath:"Phòng tắm",bathroom:"Phòng tắm","primary bath":"Phòng tắm chính","hall bath":"Phòng tắm chung",closet:"Tủ âm tường","walk-in closet":"Phòng để đồ",pantry:"Kho bếp",porch:"Hiên"},es:{"first floor":"Primer piso","main floor":"Primer piso","second floor":"Segundo piso","upper floor":"Piso superior","third floor":"Tercer piso",basement:"Sótano",loft:"Desván","living room":"Sala","great room":"Sala grande","family room":"Sala familiar",living:"Sala",kitchen:"Cocina","dining room":"Comedor",dining:"Comedor",entry:"Entrada",office:"Oficina",hall:"Pasillo","upstairs hall":"Pasillo superior",stairs:"Escaleras",laundry:"Lavandería","mud room":"Recibidor","powder room":"Medio baño",storage:"Almacén",garage:"Garaje",bedroom:"Recámara","primary bedroom":"Recámara principal",bath:"Baño",bathroom:"Baño","primary bath":"Baño principal","hall bath":"Baño del pasillo",closet:"Clóset","walk-in closet":"Vestidor",pantry:"Despensa",porch:"Porche"}};function jn(n,e){if(n==="en")return e;let t=/^(.*?)(\s+\d+)?$/.exec(e.trim()),i=Pb[n][t[1].toLowerCase()];return i?i+(t[2]??""):e}var ve=n=>document.getElementById(n),Dc=new URLSearchParams(location.search),Lu=Dc.get("t")??"",Fi=Dc.has("embed"),Pc=window.BIDWELL_CLOUD,Dt=Ib(),_e=Er[Dt],xe=null,at=null,Cp,pi="rooms",On=null,Ui=!1,ki=null;function Ib(){return[Dc.get("lang"),...navigator.languages].map(e=>(e??"").slice(0,2).toLowerCase()).find(e=>e in Er)??"en"}function ht(n,e={},...t){let i=document.createElement(n);for(let[s,r]of Object.entries(e))s.startsWith("aria")||s==="role"?i.setAttribute(s.replace(/^aria(?=[A-Z])/,"aria-").toLowerCase(),String(r)):i[s]=r;return i.append(...t),i}var Is=(n,e="",t=!1)=>{ve("msg").hidden=!1,ve("msgTitle").textContent=n,ve("msgText").textContent=e,ve("retry").hidden=!t,ve("retry").textContent=_e.retry},Nc=n=>{Fi&&parent!==window&&parent.postMessage({from:"studwise-model",...n},location.origin)};async function Pp(n,e){let t=await fetch(`${Pc.url}/rest/v1/rpc/${n}`,{method:"POST",headers:{"content-type":"application/json",apikey:Pc.anonKey,Authorization:`Bearer ${Pc.anonKey}`},body:JSON.stringify(e)});if(!t.ok)throw new Error(String(t.status));return t.json()}async function Ip(){if(Is(_e.loading),Dc.has("sample"))return Du(td);if(Fi){addEventListener("message",Lb),Nc({type:"ready"});return}if(!Lu||!Pc?.url||window.top!==window.self)return Is(_e.gone,_e.goneText);let n;try{n=await Pp("get_house_share",{p_token:Lu})}catch{return Is(_e.offline,_e.offlineText,!0)}let e=n[0],t=e&&Ar(e.spec);if(!e||!t)return Is(_e.gone,_e.goneText);if(e.expired&&e.status!=="approved")return Is(_e.expired,_e.goneText);On={title:e.title,company:e.company,phone:e.company_phone??"",status:e.status,approval:e.approval},Ui=e.status==="approved",Du(Ui&&e.approval?.finishes?{...t,finishes:Gc(e.approval.finishes,t.finishes)}:t)}function Lb(n){if(n.origin!==location.origin||n.source!==parent||n.data?.to!=="studwise-model")return;let e=n.data;if(e.lang&&e.lang in Er&&(Dt=e.lang,_e=Er[Dt]),e.type==="house"){let t=Ar(e.spec);t&&Du(t,!!at)}e.type==="room"&&xe&&xe.select(e.room??null),e.type==="picture"&&xe&&Nc({type:"picture",id:e.id,data:xe.picture()})}function Du(n,e=!1){if(at=n,ki=null,Tr="",e||(Cp=n.finishes),!xe){try{xe=new Cc(ve("gl"))}catch{return Db()}xe.onPick=t=>{t&&(pi="rooms"),mi(),Nc({type:"room",room:t}),t&&ve("panel").classList.remove("shut")},xe.onFrame=Fu,xe.onMode=mi,xe.onFilm=(t,i)=>{document.body.classList.toggle("film",!i),ve("cap").hidden=i,Fi&&(ve("tools").hidden=!i),i||Vb(t),i!==Rp&&(Rp=i,Lc())},addEventListener("resize",Ic),ve("gl").addEventListener("webglcontextlost",t=>{t.preventDefault(),Is(_e.offline,"",!0)})}xe.load(n,e),Ic(),e||xe.home(!1),ve("msg").hidden=!0,mi(),window.studwise={view:xe,ready:!0}}function Ic(){let n=innerWidth<=760;if(Fi){xe?.inset({right:0,top:60,bottom:60});return}xe?.inset(n?{right:0,top:120,bottom:ve("panel").classList.contains("shut")?60:Math.min(innerHeight*.4,330)}:{right:326,top:40,bottom:80})}function Db(){Is(_e.noGl,_e.noGlText);let n=ve("msgList");n.hidden=!1,n.replaceChildren(...at.rooms.map(e=>{let t=Ir(at,e.id);return ht("li",{},`${jn(Dt,e.name)}: ${vi(t.width)} × ${vi(t.depth)}, ${t.floorSf} ${_e.sf}`)}))}function mi(){if(!xe||!at)return;document.documentElement.lang=Dt,document.body.classList.toggle("walk",xe.walking),document.body.classList.toggle("embed",Fi),ve("title").textContent=On?.title||at.name,ve("by").textContent=On?.company?`${_e.by} ${On.company}`:"",ve("note").textContent=_e.note,ve("gl").setAttribute("aria-label",On?.title||at.name);let n=ve("lang");n.options.length||(n.append(...Ep.map(([i,s])=>ht("option",{value:i,textContent:innerWidth<=760?i.toUpperCase():s}))),n.onchange=()=>{Dt=n.value,_e=Er[Dt],Tr="",mi()}),n.value=Dt;let e=ve("approve");e.hidden=!On,e.textContent=Ui?`✓ ${_e.approvedBy} ${On?.approval?.name??""}`:_e.approve,e.disabled=Ui,e.onclick=Wb,ve("tabs").replaceChildren(...["rooms","colors"].map(i=>ht("button",{type:"button",role:"tab",ariaSelected:pi===i,textContent:_e[i],onclick:()=>{let s=ve("panel");pi===i&&innerWidth<=760?s.classList.toggle("shut"):s.classList.remove("shut"),pi=i,mi(),Ic()}}))),ve("body").replaceChildren(...pi==="colors"?Fb():xe.selected?Nb(xe.selected):Lp()),ve("panel").hidden=Fi&&(pi!=="colors"||xe.walking),ve("tools").hidden=!Fi||xe.walking||xe.filming,Fi&&ve("tools").replaceChildren(...xe.selected?[ht("button",{type:"button",className:"go",textContent:_e.inside,onclick:()=>xe.enter(xe.selected)})]:[],ht("button",{type:"button",className:"pill",ariaPressed:pi==="colors",textContent:pi==="colors"?_e.close:_e.colors,onclick:()=>{pi=pi==="colors"?"rooms":"colors",mi()}}));let t=xe.walking&&!xe.touring;ve("pad").hidden=ve("hint").hidden=ve("leave").hidden=!t,ve("hint").textContent=_e.walkHelp,ve("leave").textContent=_e.outside,ve("leave").onclick=()=>xe.set("house"),t?Gb():Nu=0,Lc(),Fu()}function Lp(){return at.levels.flatMap(n=>[ht("h3",{textContent:jn(Dt,n.name)}),...at.rooms.filter(e=>e.level===n.id).map(e=>{let t=Ir(at,e.id);return ht("button",{type:"button",className:"room",onclick:()=>xe.select(e.id)},ht("span",{textContent:jn(Dt,e.name)}),ht("span",{textContent:t.floorSf?`${t.floorSf} ${_e.sf}`:""}))})])}function Nb(n){let e=Ir(at,n);if(!e)return Lp();let t=[[_e.size,`${vi(e.width)} × ${vi(e.depth)}`],...e.floorSf?[[_e.floor,`${e.floorSf} ${_e.sf}`]]:[],[_e.walls,`${e.wallSf} ${_e.sf}`],[_e.ceiling,`${e.ceilingSf} ${_e.sf}`],[_e.height,vi(e.ceiling)],[`${_e.doors} / ${_e.windows}`,`${e.doors} / ${e.windows}`]];return[ht("h2",{className:"serif",textContent:jn(Dt,e.name)}),ht("dl",{className:"facts"},...t.flatMap(([i,s])=>[ht("dt",{textContent:i}),ht("dd",{textContent:s})])),ht("p",{className:"small",textContent:_e.approx}),ht("div",{style:"display:flex;gap:8px;margin-top:12px"},...xe.walking?[]:[ht("button",{type:"button",className:"go",textContent:_e.inside,onclick:()=>xe.enter(n)})],ht("button",{type:"button",className:"pill",textContent:_e.close,onclick:()=>xe.set("house")}))]}var Tp={siding:"siding",roof:"roof",floor:"floorPart",cabinet:"cabinet",wall:"wallPaint",counter:"counter",tile:"tile"};function Fb(){if(ki)return[ht("p",{className:"small",textContent:_e.beforeNote})];let n=at.finishes,e=(t,i,s)=>{Ui||(at={...at,finishes:t},xe.finishes(t),Ub(i),Nc({type:"finishes",finishes:t}),mi(),document.querySelector(`[data-k="${s}"]`)?.focus())};return[...Ju.flatMap(t=>[ht("h3",{textContent:`${_e[Tp[t]]}: ${oa(Dt,ua[t].find(i=>i.hex===qc(n,t))?.name??"")}`.replace(/: $/,"")}),...Wc[t]?[ht("div",{className:"chips"},...Wc[t].map(i=>{let s=ht("button",{type:"button",className:"chip",ariaPressed:n[t].style===i,disabled:Ui,textContent:oa(Dt,i),onclick:()=>e(Ku(n,t,i),t,`${t}-${i}`)});return s.dataset.k=`${t}-${i}`,s}))]:[],ht("div",{className:"sw"},...ua[t].map(i=>{let s=ht("i");s.style.background=i.hex;let r=ht("button",{type:"button",title:oa(Dt,i.name),ariaLabel:`${_e[Tp[t]]}: ${oa(Dt,i.name)}`,ariaPressed:qc(n,t)===i.hex,disabled:Ui,onclick:()=>e(ju(n,t,i.hex),t,`${t}-${i.hex}`)},s);return r.dataset.k=`${t}-${i.hex}`,r}))]),...Ui?[]:[ht("button",{type:"button",className:"pill",style:"margin-top:16px;width:100%;background:var(--paper);box-shadow:none",textContent:_e.reset,onclick:()=>e(Cp,"siding","reset")})]]}function Ub(n){if(xe.walking)return;let e=xe.mode==="house"||xe.mode==="cut";if((n==="siding"||n==="roof")&&xe.mode!=="house"&&xe.set("house"),n!=="siding"&&n!=="roof"&&(e||xe.mode==="frame")){let t=n==="cabinet"||n==="counter"?"kitchen":n==="tile"?"bath":"living",i=at.rooms.find(s=>s.type===t)??at.rooms[0];xe.set(`level:${at.levels.findIndex(s=>s.id===i.level)}`)}}function Lc(){let n=[["house",_e.house],["noroof",_e.noroof],...at.levels.map((r,o)=>[`level:${o}`,jn(Dt,at.levels[o].name)]),["cut",_e.cut],["frame",_e.frame]],e=ht("button",{type:"button",className:"view",onclick:()=>xe.filming?xe.set("house"):xe.play()});e.innerHTML='<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 1l9 5-9 5z"/></svg>',e.append(xe.filming?_e.stop:_e.film),ve("bar").setAttribute("aria-label",_e.views);let t=(r,o,a)=>ht("button",{type:"button",className:"view",textContent:r,onclick:o,...a===void 0?{}:{ariaPressed:a}}),i={day:"evening",evening:"night",night:"day"},s=[t(xe.touring?_e.stop:_e.tour,()=>xe.touring?xe.set("house"):xe.playTour()),t(_e[xe.time],()=>{xe.setTime(i[xe.time]),Lc()}),t(_e.person,()=>{xe.setScale(!xe.scale),Tr="",Fu(),Lc()},xe.scale),...at.before||ki?[t(ki?_e.showAfter:_e.showBefore,kb,!!ki)]:[],...document.createElement("a").relList.supports("ar")?[t(_e.ar,()=>{Bb()})]:[],...typeof VideoEncoder>"u"?[]:[t(_e.save,zb)]];ve("bar").replaceChildren(...n.map(([r,o])=>ht("button",{type:"button",className:"view",ariaPressed:!xe.filming&&!xe.touring&&xe.mode===r,textContent:o,onclick:()=>xe.set(r)})),e,...s),ve("note").style.bottom=innerWidth>760&&!Fi?`${ve("bar").offsetHeight+30}px`:""}function kb(){if(!(!xe||!at)){if(ki)at=ki,ki=null;else if(at.before)ki=at,at=at.before;else return;xe.set("house"),xe.load(at,!0),Tr="",mi()}}function Ob(n){return new Promise((e,t)=>{let i=ht("script",{src:n});i.onload=()=>e(),i.onerror=()=>{i.remove(),t(new Error(n))},document.body.append(i)})}async function Bb(){let n=ve("arAsk");ve("arTitle").textContent=_e.ar,ve("arHelp").textContent=_e.arHelp,ve("arClose").textContent=_e.close,ve("arClose").onclick=()=>n.close();let e=ve("arLinks");e.replaceChildren(ht("p",{textContent:_e.arMaking})),n.showModal();try{let t=window;t.studwiseAR||await Ob("/ar.js");let i=await Promise.all([[_e.arTable,1/48],[_e.arReal,1]].map(async([s,r])=>{let o=ht("a",{rel:"ar",className:"go",href:URL.createObjectURL(await t.studwiseAR(xe.forAR(r)))}),a=ht("img",{alt:"",width:1,height:1});return o.append(a,s),o}));e.replaceChildren(...i)}catch(t){console.error(t),e.replaceChildren(ht("p",{textContent:_e.saveFailed}))}}function zb(){let n=ve("which");ve("whichTitle").textContent=_e.save,ve("whichBuild").textContent=_e.film,ve("whichTour").textContent=_e.tour,ve("whichNo").textContent=_e.cancel,ve("whichBuild").onclick=()=>{n.close(),Ap(!1)},ve("whichTour").onclick=()=>{n.close(),Ap(!0)},ve("whichNo").onclick=()=>n.close(),n.showModal()}function Hb(){let n=window;return n.studwiseFilm?Promise.resolve(n.studwiseFilm):new Promise((e,t)=>{let i=ht("script",{src:"/film.js"});i.onload=()=>e(n.studwiseFilm),i.onerror=()=>{i.remove(),t(new Error("film.js"))},document.body.append(i)})}async function Ap(n){if(!xe||!at)return;let e=ve("making"),t=new AbortController,i=ve("madeSoFar");ve("makingTitle").textContent=_e.saving,ve("makingStop").textContent=_e.cancel,ve("makingStop").onclick=()=>t.abort(),e.oncancel=()=>t.abort(),i.value=0,e.showModal();let s=xe.steps,r=at.levels,o=xe.tourStops,a=at.rooms,l=xe.tourSeconds,c=u=>{if(n)return jn(Dt,a.find(x=>x.id===ga(o,u).stop.room).name);let f=dd(s,u),g=_e[`f_${f.id}`];return f.done?_e.f_done:f.many&&f.level!==void 0?`${g}: ${jn(Dt,r[f.level].name)}`:g},h=On?.title||at.name,d="";try{let{filmSize:u,makeFilm:f}=await Hb(),g=await u();if(!g)throw new Error("This browser cannot write H.264.");let x=await f(xe,ve("gl"),g,{walk:n?l:0,title:h,by:On?.company?`${_e.by} ${On.company}`:"",note:_e.note,caption:c},p=>{i.value=p},t.signal);if(x){let p=URL.createObjectURL(x);ht("a",{href:p,download:fd(n?`${h} tour`:h)}).click(),setTimeout(()=>URL.revokeObjectURL(p),6e4),d=_e.saved}}catch(u){console.error(u),d=_e.saveFailed}e.close(),Ic(),mi(),d&&(ve("hint").textContent=d,ve("hint").hidden=!1,setTimeout(()=>{xe.walking||(ve("hint").hidden=!0)},6e3))}var Tr="",Iu=[];function Fu(){if(!xe||!at)return;let n=xe.mode.startsWith("level:")&&!xe.filming&&!xe.walking?at.levels[Number(xe.mode.slice(6))]?.id:null,e=`${n}|${xe.selected}|${Dt}|${at.rooms.map(r=>r.id+r.name).join()}`;e!==Tr&&(Tr=e,Iu=(n?at.rooms.filter(o=>o.level===n).map(o=>({r:o,t:Ir(at,o.id)})).sort((o,a)=>+(a.r.id===xe.selected)-+(o.r.id===xe.selected)||a.t.floorSf-o.t.floorSf):[]).map(({r:o,t:a})=>({id:o.id,n:ht("div",{className:`tag${o.id===xe.selected?" on":""}`},jn(Dt,o.name),ht("small",{textContent:a.floorSf?`${vi(a.width)} × ${vi(a.depth)}`:""}))})),ve("labels").replaceChildren(...Iu.map(o=>o.n)));let t=n?at.rooms.find(r=>r.id===xe.selected&&r.level===n):void 0,i=t?xe.sizes(t):[];for(let r=0;r<2;r++){let o=`size${r}`,a=document.getElementById(o);a||(a=ht("div",{id:o,className:"size"}),ve("labels").parentElement.append(a));let l=i[r];a.hidden=!l||!l.at.on,l&&(a.textContent=vi(l.feet),a.style.transform=`translate(${l.at.x}px, ${l.at.y}px) translate(-50%, -50%)`)}let s=[];for(let r of Iu){let o=at.rooms.find(d=>d.id===r.id);if(!o)continue;let a=xe.screen(o),l=r.n.offsetWidth/2+3,c=r.n.offsetHeight/2+3,h=!a.on||s.some(d=>a.x-l<d[2]&&a.x+l>d[0]&&a.y-c<d[3]&&a.y+c>d[1]);r.n.style.visibility=h?"hidden":"visible",r.n.style.transform=`translate(${a.x.toFixed(1)}px,${a.y.toFixed(1)}px) translate(-50%,-50%)`,h||s.push([a.x-l,a.y-c,a.x+l,a.y+c])}}function Vb(n){let e=ve("cap").querySelector("i");if(xe.touring){let o=at.rooms.find(a=>a.id===xe.selected);ve("cap").querySelector("b").textContent=o?jn(Dt,o.name):"",e.style.setProperty("--k",String(Math.min(1,n/xe.tourSeconds)));return}let t=[...xe.steps].reverse().find(o=>n>=o.at)??xe.steps[0],i=n>t.at+t.for&&t===xe.steps[xe.steps.length-1],s=_e[`f_${t.id}`],r=xe.steps.filter(o=>o.id===t.id).length>1;ve("cap").querySelector("b").textContent=i?_e.f_done:r&&t.level!==void 0?`${s}: ${jn(Dt,at.levels[t.level].name)}`:s,ve("cap").querySelector("i").style.setProperty("--k",String(Math.min(1,n/xe.length)))}var Nu=0,Rp=!0;function Gb(){let n=ve("pad");if(Nu||(Nu=1,setTimeout(()=>{ve("hint").hidden=!0},5e3)),n.childElementCount)return;let e=(t,i,s,r)=>{let o=ht("button",{type:"button",ariaLabel:s});return o.style.gridArea=r,o.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${i}"/></svg>`,o.onpointerdown=a=>{o.setPointerCapture(a.pointerId),xe.press(t,!0)},o.onpointerup=o.onpointercancel=()=>xe.press(t,!1),o.onkeydown=a=>{(a.key==="Enter"||a.key===" ")&&xe.press(t,!0)},o.onkeyup=o.onblur=()=>xe.press(t,!1),o};n.append(e("up","M12 19V5M5 12l7-7 7 7",_e.forward,"1/2"),e("left","M9 14L4 9l5-5M4 9h10a6 6 0 010 12h-3",_e.left,"2/1"),e("down","M12 5v14M5 12l7 7 7-7",_e.back,"2/2"),e("right","M15 14l5-5-5-5M20 9H10a6 6 0 000 12h3",_e.right,"2/3"))}function Wb(){let n=ve("ask");ve("askTitle").textContent=_e.approveTitle,ve("askText").textContent=_e.approveText,ve("askName").textContent=_e.name,ve("askAgree").textContent=_e.agree,ve("no").textContent=_e.cancel,ve("send").textContent=_e.send,ve("err").textContent="",ve("no").onclick=()=>n.close(),n.querySelector("form").onsubmit=async e=>{e.preventDefault();let t=ve("who").value.trim();if(t.length<2){ve("err").textContent=_e.needName,ve("who").focus();return}if(!ve("yes").checked){ve("err").textContent=_e.needAgree,ve("yes").focus();return}let i=ve("send");i.disabled=!0,i.textContent=_e.sending,ve("err").textContent="";try{if(!await Pp("approve_house",{p_token:Lu,p_name:t,p_finishes:at.finishes,p_agree:!0}))throw new Error;Ui=!0,On={...On,status:"approved",approval:{name:t}},n.close(),mi(),ve("hint").textContent=_e.thanks,ve("hint").hidden=!1,setTimeout(()=>{xe.walking||(ve("hint").hidden=!0)},6e3)}catch{ve("err").textContent=_e.failed}finally{i.disabled=!1,i.textContent=_e.send}},n.showModal(),ve("who").focus()}ve("retry").onclick=()=>{xe?location.reload():Ip().then(()=>ve("msgTitle").focus())};Ip();})();
