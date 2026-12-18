(()=>{var b=[["copper","Copper Falls","Bring back the waterwheel and carry 32 gold to the station.","Rail ride","Ride"],["switchyard","Switchyard","Send 10 mail trains to their matching depots.","Train puzzle","Dispatch"],["leap","Cloudbreak Leap","Swing from crane to crane across the cloud line.","Crane swing","Swing"],["workshop","Clockmaker\u2019s Workshop","Repair three clocks and free the little owl.","Platforming"],["shift","Shifting Spans","Rebuild the crossings and collect eight wing seals.","Bridge puzzle","Enter"],["express","Runaway Express","Manage boiler heat and beat the midnight locomotive.","Steam race","Race"],["collapse","Falling Tower","Glide through the falling tower. Save paint for the owl.","Glider escape","Dive"],["owl","The Brass Owl","Return the flying gears and ring nine notes to reunite the family.","Boss"]].map(([t,e,l,r,s],c)=>({key:t,name:e,tagline:l,type:r,start:s,num:c+1})),O=()=>{try{return localStorage.getItem("unpainted.clock.hunt")==="3"||window.journey.best("copper")>0}catch{return!1}};var m=document.getElementById("clockMap"),{journey:x}=window,k=b.map(t=>x.best(t.key)),K=k.filter(Boolean).length,M=O(),B=!!k[3],v=!!k[7],A=!1;try{A=JSON.parse(localStorage.getItem("unpainted.owl.v1"))?.phase>=0}catch{}var p=(t,e)=>Array.from({length:t},(l,r)=>e(r)).join(""),w=t=>t(1)+t(-1),i=(t,e,l,r=1,s=0)=>`<g transform="translate(${t} ${e}) rotate(${s}) scale(${r})">${l}</g>`,a=(t,e=0,l=0,r=1,s=0)=>`<use href="#ck-${t}" transform="translate(${e} ${l}) rotate(${s}) scale(${r})"/>`,g=(t,e,l=!1)=>`<linearGradient id="ck-${t}"${l?' x2="0" y2="1"':""}>`+e.map((r,s)=>`<stop offset="${s/(e.length-1)}" stop-color="#${r}"/>`).join("")+"</linearGradient>",I='<svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="m12 1 3.4 6.8 7.6 1.1-5.5 5.4 1.3 7.6-6.8-3.6-6.8 3.6 1.3-7.6L1 8.9l7.6-1.1z" stroke="currentColor" stroke-width="1.25" stroke-linejoin="round"/></svg>',J='<svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">'+p(4,t=>`<rect x="${1+12*(t%2)}" y="${1+12*(t>>1)}" width="9.75" height="9.75" rx="3"/>`)+"</svg>",_='<svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.1" fill="none" stroke-linejoin="round"><path d="M10 2h4l.7 2.7 1.8 1 2.7-1 2 3.6-2 2v3.4l2 2-2 3.6-2.7-1-1.8 1L14 22h-4l-.7-2.7-1.8-1-2.7 1-2-3.6 2-2v-3.4l-2-2 2-3.6 2.7 1 1.8-1Z"/><circle cx="12" cy="12" r="3.35"/></svg>',d=(t,e,l=1)=>a("pin",t,e,l),$=(t,e,l,r=!1)=>i(t,e,'<g class="ckCog'+(r?" ckReverse":"")+'">'+a("cog")+"</g>",l),n=(t,e,l=1)=>i(t,e,'<g class="ckGlint">'+a("spark")+"</g>",l);function X(){return'<circle r="88" fill="url(#ck-sun)" opacity=".7"/><circle r="46" fill="#683d46"/><circle r="42" fill="url(#ck-metal)"/><circle r="36" fill="url(#ck-lit)" stroke="#a85b3c" stroke-width="3"/>'+p(12,t=>`<path transform="rotate(${t*30})" d="M0-32v${t%3?4:8}" stroke="#593244" stroke-width="${t%3?2:4}"/>`)+'<path d="m0 0-16-11" stroke="#4b2640" stroke-width="6" stroke-linecap="round"/><g class="ckHand"><path d="M0 5 13-20" stroke="#115574" stroke-width="4" stroke-linecap="round"/></g>'+d(0,0,1.26)}var Z=globalThis.clockArt,L=(t,e)=>Z?`<pattern id="ck-paint-${t}" width="${e}" height="${e}" patternUnits="userSpaceOnUse"><image href="${Z[t]}" width="${e}" height="${e}"/></pattern>`:"",Y=`<defs>
${L("brass",85)}${L("copper",96)}${L("water",92)}
${g("metal",["ad5236","ffb239","ffefa3","ffbd44","ce6032"])}
${g("gold",["fffbb7","ffca40","fd9038"],!0)}
${g("teal",["8debcf","30baaa","126478","213957"],!0)}
${g("fall",["99fff7","39dcdf","00a1c2","286fa4"],!0)}
${g("red",["ff985e","fa533a","c83245","692346"],!0)}
${g("brass",["a34736","ffd17b","ff963d","b34839","7e3640"])}
${g("stone",["b45b47","8b4c4f","503558","372c4d"],!0)}
${g("face",["fffdde","ffefac","fdcc6b"],!0)}
${g("sky",["57c9d3","abe6dc","fff1bf","ffb673","b36d6c","58426a"],!0)}
<radialGradient id="ck-sun"><stop stop-color="#fffddb"/><stop offset=".42" stop-color="#fff3a9" stop-opacity=".53"/><stop offset="1" stop-color="#fff3a9" stop-opacity="0"/></radialGradient>
<radialGradient id="ck-lit"><stop stop-color="#fffbe8"/><stop offset=".64" stop-color="#fff176"/><stop offset="1" stop-color="#f99125"/></radialGradient>
<g id="ck-pin"><circle r="5.5" fill="#763447"/><circle cy="-.8" r="4.1" fill="url(#ck-gold)"/><circle cx="-1" cy="-2" r="1.7" fill="#fffadc"/></g>
<g id="ck-cog">
 <g stroke="#924136" stroke-width="3" fill="url(#ck-gold)" stroke-linejoin="round">
 ${p(12,t=>`<path d="M-8-34-6-45H6L8-34Z" transform="rotate(${t*30})"/>`)}
 <circle r="37"/><circle r="37" fill="url(#ck-paint-brass)" opacity=".54"/><circle r="28" fill="#984436"/></g>
 <circle r="26" fill="#673942"/><path stroke="#fca13e" stroke-width="7" d="M0-27v54M-23.4-13.5l46.8 27M-23.4 13.5l46.8-27"/>
 <circle r="13" fill="url(#ck-metal)" stroke="#92393c" stroke-width="2"/>${d(0,0,1.33)}
</g>
<path id="ck-spark" d="M0-14Q1-1 11 0Q1 1 0 14Q-1 1-11 0Q-1-1 0-14" fill="#fffbd6" stroke="#fff3b0" stroke-width="2"/>
<g id="ck-dial">${X()}</g>
<g id="ck-pine"><path fill="#213553" d="M-3 0h6v-17h-6z"/><path fill="url(#ck-teal)" d="M0-62 13-35H8l12 19h-7l9 12h-44l9-12h-7l12-19h-5z"/><path fill="#7ce5a4" d="m0-62-3 21 5 7-5-1-7 14 8 5-7 1-13 11 9-12h-7l12-19h-5z"/></g>
<g id="ck-pile"><path fill="#753948" d="M0-52 24-31 19-3-3 13-35 7-36-32Z"/><path fill="url(#ck-stone)" d="M0-52 24-31 6-19-3 13-15-18Z"/><path fill="#eb8953" d="M0-52-36-32l21 14Z"/><path fill="#72be75" d="M0-57 24-38 5-27-17-24-36-37Z"/><path fill="#c8d55b" d="m-36-37 31-20 13 9-21 6-3 8-14 1Z"/></g>
<path id="ck-cloud" fill="#fffceb" d="M-114 0q12-24 47-19 2-28 38-20C-16-94 48-80 56-36 75-42 88-32 87-14 109-15 127-7 130 1Z"/>
<g id="ck-base">
 <path fill="#462940" d="M-92 0h184v12c-8 21-177 21-184 0Z"/>
 <path fill="url(#ck-brass)" d="M-91-4h182V7C66 29-63 29-91 7Z"/>
 ${p(11,t=>`<path d="M-4 0v9h8V0" fill="#712e40" transform="translate(${t*16-80} ${9-.26*(t-5)**2})"/>`)}
 <ellipse rx="96" ry="19" cy="-3" fill="url(#ck-metal)" stroke="#81463d" stroke-width="2"/>
 <ellipse rx="86" ry="15" cy="-5" fill="#4f3546"/><ellipse rx="82" ry="12" cy="-7" fill="#945040"/>
 ${d(-72,9,.69)}${d(72,9,.69)}
</g>
<g id="ck-wheel"><circle r="15.5" fill="#261f3d"/><circle r="12.5" fill="#d45139" stroke="#ffc058" stroke-width="3"/><path d="M-7-7 7 7M-7 7 7-7" stroke="#ffb35d" stroke-width="3"/>${d(0,0)}</g>
<g id="ck-cart">
 <path d="M-54-63h108l-9 51h-90Z" fill="url(#ck-teal)" stroke="#613344" stroke-width="5"/>
 <path d="M-50-49h100v8h-100zm5 26h90v7h-90z" fill="#1f7e86"/>
 <path d="M-43-60v40m86 0v-40" stroke="#ffd363" stroke-width="9"/>
 <rect x="-59" y="-68" width="118" height="13" rx="4" fill="url(#ck-metal)" stroke="#783640" stroke-width="3"/>
 <path d="M-50-13h100" stroke="#393049" stroke-width="10"/>
 ${a("wheel",-32,-7)}${a("wheel",32,-7)}${a("cog",0,-36,.37)}
</g>
<g id="ck-bridge">
 <path d="M-46 0h92l-8 28-38 10-38-10Z" fill="#613142" stroke="#522c3c" stroke-width="3"/>
 <path d="M-37 7h74L6 31h-12Z" fill="#b2583c"/>
 <path d="M-39 7-20 23 0 6l20 17L39 7" fill="none" stroke="#ffb850" stroke-width="5"/>
 <rect x="-50" y="-7" width="100" height="12" rx="4" stroke="#683040" stroke-width="3" fill="url(#ck-metal)"/>
 ${d(0,19)}${d(-40,0,.76)}${d(40,0,.76)}
</g>
</defs>`;function S(t=!1,e=!1){let l=v||t?"#203d57":"#544060",r=v||t?"url(#ck-gold)":"#e78d50",s=w(o=>`<g transform="scale(${o} 1)">
 <path d="M14-32Q55-30 62-4L56-12 53 1 47-3Q45 12 29 18Z" fill="url(#ck-teal)" stroke="${l}" stroke-width="3"/>
 <path d="M16-41Q33-67 44-73L38-43 30-14Z" fill="${r}" stroke="${l}" stroke-width="4"/>
 <path d="M16-34 44-60 33-23Z" fill="#de633a"/>
 <path d="M4 25q11-7 22-1l2 8H4Z" fill="#ffa13f" stroke="#623145" stroke-width="3"/>
 </g>`),c=w(o=>`<g transform="scale(${o} 1)">
 <ellipse cx="19" cy="-25" rx="22" ry="23" stroke="#74374b" stroke-width="3" fill="${r}"/>
 <circle cx="19" cy="-25" r="18.5" fill="#fff5c9"/>
 ${e?'<path d="M11-21q8-14 16 0" fill="none" stroke-linecap="round" stroke="#25263d" stroke-width="4"/>':'<circle cx="17" cy="-25" r="14" fill="#181e3d"/><circle cx="14" cy="-30" r="5" fill="#fff"/><circle cx="22" cy="-22" r="2" fill="#71dfef"/>'}
 <ellipse cx="30" cy="-10" rx="6" ry="3.5" fill="#ff7b57"/></g>`);return`${s}<rect x="-36" y="-56" width="72" height="84" rx="32" fill="${l}"/>
 <ellipse cy="3" rx="27" ry="22" fill="${r}" stroke="#713747" stroke-width="2"/>
 ${a("dial",0,8,.37)}
 ${c}<path d="M-9-13 0-17 9-13 0-1Z" fill="#fa8a19" stroke="#7c3947" stroke-width="2"/>
 ${t?'<path d="M-25-2q24 8 50 0l-1 10q-17 9-48 1Z" fill="url(#ck-red)"/><path d="M20-1q25-5 32 10l-15 5 11 10-29-7Z" fill="#f94f38"/>':'<path d="M-45-62 0-47 45-62 10-39 0-33-10-39Z" fill="url(#ck-metal)" stroke="#783448" stroke-width="3"/>'+d(0,-45,1.1)}
 `}var R=(t,e)=>`<path d="M-82 ${t}q80 12 164 0" fill="none" stroke="${e}" stroke-width="6" stroke-linecap="round"/>`,tt=a("base",0,48),W=(t,e)=>i(t,e,'<g class="ckSmoke">'+p(3,l=>`<circle cx="${-10*l}" cy="${-3-7*l}" r="${4+l*2}" fill="#fffdf5" opacity="${.91-l*.19}"/>`)+"</g>"),j=w(t=>a("pine",t*78,33,.83)+a("pine",t*58,41,.62)),et=`
 ${j}${a("pile",-35,30,1.35)}${a("pile",36,30,1.64)}
 <path d="M-59 44V-6a58 58 0 0 1 116 0v50Z" fill="url(#ck-stone)" stroke="#754044" stroke-width="4"/>
 <path d="M-44 43V-6a42 42 0 1 1 84 0v49Z" fill="#202342" stroke="#d3733b" stroke-width="10"/>
 <path d="M-40-28Q-6-93 40-28L38-44 21-49-2-66-34-53Z" fill="#a8ce54"/>
 <path d="M-30-37Q-3-56 26-40L31 53H-29Z" fill="url(#ck-fall)"/>
 <path d="M-30-37Q-3-56 26-40L31 53H-29Z" fill="url(#ck-paint-water)" opacity=".75"/>
 <g stroke="#bcffff" stroke-width="4" fill="none" stroke-linecap="round" class="ckStreams"><path d="M-20-34V35M-8-38v81M8-42v68M19-38V43"/></g>
 ${p(8,t=>`<circle cx="${t*9-31}" cy="${43-6*Math.cos(t*2)}" r="${9+2*Math.sin(t)}" fill="#d8ffff"/>`)}
 ${$(48,5,.97)}${a("pine",-64,49,1.05)}${n(-13,7,.91)}${n(65,-24,.68)}`,lt=`
 ${j}${a("pile",36,39,1)}${a("pile",-30,29,1.36)}
 ${R(28,"#3d304a")}${R(38,"#ffc158")}
 <rect x="17" y="-41" width="13" height="76" fill="url(#ck-metal)" stroke="#623146" stroke-width="3"/>
 <g class="ckSignal"><path d="M25-27 82-63l8 17-64 30Z" fill="url(#ck-red)" stroke="#713347" stroke-width="3"/>
 <path d="m64-51 10 16" stroke="#fff6cf" stroke-width="8"/></g>
 <rect x="1" y="-69" width="45" height="78" rx="19" fill="#2e2c4d" stroke="#e59546" stroke-width="5"/>
 <circle cx="23" cy="-48" r="14" fill="#b32f4d"/><circle cx="19" cy="-52" r="5" fill="#fd958a"/>
 <circle cx="23" cy="-13" r="15" fill="#33db90"/><circle cx="19" cy="-17" r="6" fill="#d5ffff"/>
 ${a("cart",-29,29,.79,-4)}${$(55,26,.47,!0)}${n(26,-25,.56)}`,rt=`
 ${a("cloud",-42,10,.5)}${a("cloud",67,-3,.32)}
 ${a("bridge",-59,29,.84,-16)}${a("bridge",59,28,.83,14)}
 <g class="ckLeap">${i(0,6,`
 <path d="M-44-65l11-19 8 13 10-30 10 18 18-18 3 18 16-13 3 15 7 16Z" fill="#28b2ad" stroke="#185877" stroke-width="4"/>
 ${a("cart")}`,.71,-16)}</g>
 ${p(3,t=>i(61+t*11,-50+t*20,d(0,0,1.62)))}${n(-64,-29)}${n(72,-55,.71)}`,at=`
 ${W(57,-37)}
 <path d="M-75 37V-17L-8-70 59-14V37Z" fill="url(#ck-brass)" stroke="#673142" stroke-width="4"/>
 <path d="M-75 37V-17L-8-70 59-14V37Z" fill="url(#ck-paint-copper)" opacity=".66"/>
 <path d="M48-41H68V25H48Z" fill="url(#ck-red)" stroke="#672e45" stroke-width="4"/>
 <path d="M43-36H72M43-23H72" stroke="#ffca67" stroke-width="8"/>
 <path d="M-86-6-72-28-26-71-7-79 9-71 54-23 67-3 53-4-7-55-67-5Z" fill="url(#ck-teal)" stroke="#512c45" stroke-width="4" stroke-linejoin="round"/>
 <path d="M-76-6-7-63 55-5" fill="none" stroke="#ffdb71" stroke-width="6"/>
 ${a("dial",-8,-6,.84)}
 ${$(-58,24,.6)}${$(-25,35,.34,!0)}
 ${B?a("cog",53,24,.55):i(53,29,S(!0),.72)}
 ${B?"":'<path d="M22 44V8a30 30 0 0 1 60 0v36M33-16V41M74-16V41" fill="none" stroke="#783e35" stroke-width="6"/>'}
 ${n(-52,-40,.75)}${n(69,4,.58)}`,st=`
 ${w(t=>i(t*63,15,`<path d="M-13 22V-53L0-73 13-53V22Z" fill="url(#ck-teal)" stroke="#4c3049" stroke-width="3"/>
 <path d="M-17-53H17M-17-5H17M-17 17H17" stroke="#ffba52" stroke-width="9"/>${d(0,-53,1.7)}`))}
 <path d="M-48 34q16 12 29 1 16-11 28-2t40-5v20H-40Z" fill="url(#ck-fall)"/>
 ${w(t=>`<g transform="scale(${t} 1)"><g class="ckSpan"><path d="M64-37 2-27" stroke="#64353f" stroke-width="4"/>${a("bridge",37,-3,.88,31)}</g>${$(69,26,.53)}</g>`)}
 ${d(0,-50,1.93)}${n(0,-66,.78)}
`,ot=i(1,1,`
 ${W(47,-47)}${R(38,"#37324d")}
 <g class="ckRide" stroke="#532b40" stroke-width="4" stroke-linejoin="round">
 <path d="M40 3 37-34H29L24-50H62L57-34H51L50 3Z" fill="url(#ck-metal)"/>
 <path d="M-18-13H52Q85-13 73 21H-18Z" fill="url(#ck-teal)"/>
 <path d="M-72-42H-8V22H-72Z" fill="url(#ck-red)"/>
 <path d="M-80-43Q-42-66 0-43V-36H-80Z" fill="url(#ck-gold)"/>
 <path d="M-59-3V-23Q-47-38-31-23V-3Z" fill="url(#ck-lit)"/>
 <path d="M14-10V17M39-10V17" stroke="#ffd557" stroke-width="8"/>
 <path d="M-83 16H74L88 33 56 29H-82Z" fill="url(#ck-red)"/>
 <circle cx="72" cy="-1" r="10" fill="url(#ck-lit)"/>
 </g>
 ${[-53,-17,16,48].map((t,e)=>i(t,e?30:25,`<g class="ckHand">${a("wheel")}</g>`,e?1.03:1.41)).join("")}
 <path d="M-53 24-17 30H48" stroke="#ffe48b" stroke-width="6" stroke-linecap="round"/>
 ${B&&!v?i(-33,-35,S(!0),.53,-8):n(-41,-18,.84)}${n(79,-9,.75)}
`),ct=`
 ${j}
 <path d="M-49 41V0l22 10 13-8 18 16 11-12 11 35Z" fill="url(#ck-brass)" stroke="#5a3445" stroke-width="4"/>
 <g class="ckCrumble">${i(7,-24,`
 <path d="M-41 33V-7L0-53 41-7V33L24 20 11 34-3 14-26 25Z" fill="url(#ck-stone)" stroke="#563043" stroke-width="4"/>
 <path d="M-55-5 0-60 55-5Z" fill="url(#ck-teal)" stroke="#57354a" stroke-width="4"/>
 <path d="M-51-5H51" stroke="#ffcd5a" stroke-width="9"/>
 ${d(0,-58,1.45)}${a("dial",0,-2,.74)}
 `,1,32)}</g>
 ${$(-50,12,.76)}${$(43,26,.5,!0)}
 ${i(-47,-46,'<g class="ckLeap">'+a("cog",0,0,.4)+"</g>")}${d(-68,-14,1.52)}
 ${n(52,-38,.83)}${n(-8,-38,.64)}`,it=`
 ${w(t=>i(0,0,`<g transform="scale(${t} 1)">
 <path d="M35 5Q57-44 103-48L90-23 98-24 81-4 91-4Q67 30 29 26Z" fill="url(#ck-teal)" stroke="#392942" stroke-width="5"/>
 <path d="M58-7 92-34 70-8 84-14 58 12Z" fill="url(#ck-metal)"/>
 ${$(62,11,.45,t===1)}</g>`))}
 <g class="ckBird">${i(0,2,S(!1,v),1.17)}</g>
 ${v?i(53,35,S(!0,!0),.6,10):""}
 ${n(49,-48,.64)}${n(-79,-34,.72)}`,dt=[et,lt,rt,at,st,ot,ct,it];function V(t,e){return`<g fill="${e}">${p(20,l=>{let r=21+10*Math.sin(2*l+t),s=44+74*(1+Math.cos(l*5+t*.02));return i(l*56-28,t-s,`<path d="M-${r} ${s+4}V0Q0-28 0-62Q0-28 ${r} 0V${s+4}Z"/><rect x="-${r+5}" width="${2*r+10}" height="8" rx="3"/><circle cy="-57" r="4"/>
  <path d="M-10 25v12M0 25v12M10 25v12" stroke="#ffc177" stroke-width="5" opacity=".55"/>`)})}<rect y="${t}" width="1000" height="${808-t}"/></g>`}var nt=`<svg aria-hidden="true" class="ckSky" viewBox="0 0 1000 800" preserveAspectRatio="none">
 <rect width="1000" height="800" fill="url(#ck-sky)"/>
 ${Z?`<image href="${Z.district}" width="1000" height="800" preserveAspectRatio="none"/>`:""}
 <circle opacity=".46" fill="url(#ck-sun)" cx="500" cy="306" r="455"/>
 <g fill="#fffceb" opacity=".14">${p(24,t=>`<path transform="translate(500 306) rotate(${t*15})" d="M0 0-37-676H37Z"/>`)}</g>
 <g opacity=".11">${a("cloud",47,181,1.29)}${a("cloud",204,225,.72)}${a("cloud",881,224,1.48)}${a("cloud",586,305,.64)}</g>
 <g opacity=".18">${V(612,"#d07965")}</g>
 <g opacity=".35">${V(697,"#a74e54")}</g>
 <path d="M0 469C140 673 250 552 353 676S810 689 1000 490V800H0Z" fill="#763e54" opacity=".36"/>
 <g opacity=".65">${V(800,"#442d4b")}</g>
 </svg>
 ${w(t=>`<svg aria-hidden="true" class="ckBank ${t<0?"ckRight":""}" viewBox="0 0 280 450">
  ${$(-26,312,3.29)}${$(110,431,1.81,!0)}${a("dial",-26,312,1.87)}
  ${a("cloud",-30,217,.9)}${a("cloud",23,452,1.41)}
 </svg>`)}`,T=[[13,21],[37,24],[63,21],[87,24],[87,70],[63,73],[37,70],[13,73]],H=[[24,10],[76,10],[76,35],[24,35],[24,60],[76,60],[76,85],[24,85]];function P(t){let e=t===H;return`<svg class="ckTrack ${e?"ckTall":"ckWide"}" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">`+t.slice(1).map(([l,r],s)=>{let[c,o]=t[s],u=`M${c*10} ${o*10} `;if(l===c){let f=(l>50?1:-1)*(e?188:139);u+=`C${l*10+f} ${o*10+20} ${l*10+f} ${r*10-20} ${l*10} ${r*10}`}else{let f=(l+c)*5,h=e?42:76;u+=`C${f} ${o*10-h} ${f} ${r*10+h} ${l*10} ${r*10}`}return`<g class="${k[s]?"ckBuilt":""}">${["Ties","Rails","Bed","Dots"].map(f=>`<path class="ck${f}" d="${u}"/>`).join("")}</g>`}).join("")+"</svg>"}function ft({name:t,num:e,key:l},r){let[s,c]=T[r],[o,u]=H[r],f=l==="workshop"?"Workshop":t;return`<button type="button" class="ckStop" data-stop="${r}" style="--x:${s}%;--y:${c}%;--tx:${o}%;--ty:${u}%"
 aria-label="${l==="owl"?"Boss":"Level "+e}, ${t}, ${k[r]} of 3 stars">
 <span class="ckHalo"></span>
 <svg class="ckScene" aria-hidden="true" viewBox="-114 -84 228 162">${tt}${dt[r]}</svg>
 <span class="ckTicket"><b>${e}</b>${f}</span>
 <span class="ckStars" aria-hidden="true">${p(3,h=>`<i class="${k[r]>h?"ckWon":""}">${I}</i>`)}</span>
 </button>`}m.innerHTML=`
 <svg class="ckDefs" aria-hidden="true" width="0" height="0">${Y}</svg>
 ${nt}
 <header>
  <button class="ckBack" type="button" data-route="levels" aria-label="All worlds">${J}<span>All worlds</span></button>
  <div class="ckTitle"><span>World 4</span><h1>Clockwork Kingdom</h1></div>
  <button class="ckSettings" type="button" data-bristle-settings aria-label="Settings">${_}</button>
  <div class="ckTally"><span>${K} / 8 cleared</span><span>${I} ${k.reduce((t,e)=>t+e,0)} / 24</span></div>
 </header>
 <section aria-label="Level map" class="ckChart">
 ${P(T)}${P(H)}${b.map(ft).join("")}
 </section>
 <section class="ckCurrent" aria-label="Selected level">
  <div class="ckText" aria-live="polite" aria-atomic="true"><p class="ckMode"></p><h2></h2><p class="ckStory"></p></div>
  <div class="ckButtons">
   <button type="button" class="ckPlay"><i aria-hidden="true"></i><span></span></button>
   <button type="button" class="ckOther"></button>
  </div>
 </section>`;var y=t=>m.querySelector(t),F=Array.from(m.querySelectorAll("[data-stop]")),Q=y(".ckPlay"),C=y(".ckOther"),N;function q(t){N=t;let{name:e,num:l,tagline:r,key:s}=b[t],c=t===0,o=s==="owl",u=c&&!M?"Paint hunt + ride":b[t].type;F.forEach((f,h)=>f.setAttribute("aria-pressed",String(h===t))),y(".ckMode").textContent="Level "+l+" \xB7 "+u,y("h2").textContent=e,y(".ckStory").textContent=r,Q.dataset.route=c&&M?"rails":s,Q.querySelector("span").textContent=o&&A?"Resume boss":(k[t]?"Replay":"Play")+(o?" boss":c&&M?" ride":" level"),C.hidden=!c&&!(o&&(x.allOpen||k[t])),C.dataset.route=o?"owl-encore":M?"copper":"rails",C.textContent=o?"Final hit":M?"Paint hunt":"Ride only"}m.addEventListener("click",t=>{let e=t.target.closest("button");e?.dataset.route?x.go(e.dataset.route):e?.hasAttribute("data-stop")&&q(Number(e.dataset.stop))});m.addEventListener("keydown",t=>{let e=t.target.closest("[data-stop]");if(!e)return;let l=Number(e.dataset.stop);if(t.key==="Enter"&&l===N){t.preventDefault(),x.go(Q.dataset.route);return}let r={ArrowRight:[1,0],ArrowLeft:[-1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[t.key];if(!r)return;t.preventDefault();let s=getComputedStyle(y(".ckTall")).display==="none"?T:H,[c,o]=s[l],[u,f]=r,h=-1,E=1/0;s.forEach(([D,G],U)=>{let z=(c-D)**2+(o-G)**2;(D-c)*u+(G-o)*f>10&&z<E&&(h=U,E=z)}),h!==-1&&(q(h),F[h].focus({preventScroll:!0}))});window.addEventListener("keydown",t=>{t.key==="Escape"&&!document.querySelector("dialog[open]")&&x.go("levels")});var ht=k.indexOf(0);q(A?b.length-1:Math.max(0,ht));})();
