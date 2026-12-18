(()=>{var E={powder:["Air mail","Land 3 spins",t=>t.spins>=3],slalom:["Silk thread","Pass all 16 gates",t=>t.gates===16],timber:["Dawn chorus","Wake all 6 birds",t=>t.flock?.length===6],mirror:["Quick paws","Rescue in under 40s",t=>t.t<40],ridge:["High flier","Land 7 spins",t=>t.spins>=7],aurora:["Stargazer","Catch all 12 lights",t=>t.lights===12],avalanche:["Snow racer","Hit all 6 boost pads",t=>t.pads===6],boreal:["North star","No hits or misses",t=>t.hits===0&&t.misses===0]},Y=t=>"unpainted.snow.medal."+t;function D(t){let e=[];try{let s=t||localStorage;e=Object.keys(E).filter(o=>s.getItem(Y(o))==="1")}catch{}let r=e.length;return{earned:e,count:r,gold:r>=4,aurora:r===8}}function I(t,e){let[r,s]=E[t];return e?"\u2726 "+r:"Medal \xB7 "+s}var Q=[["powder","Powder Run","Wake the snow village and follow the fox onto the slopes."],["slalom","Ribbon Slalom","Thread 13 of the 16 ribbon gates above the valley."],["timber","Timberline","Wake four birds by landing spins over fallen trees."],["mirror","Mirror Lake","Skate across the ice to free the little fox."],["ridge","Windward Ridge","Catch the crosswinds high above the cloud line."],["aurora","Aurora Chase","Follow the fox and gather 10 of the 12 northern lights."],["avalanche","White Thunder","Outrun the avalanche. Carry your paint to the summit."],["boreal","Boreal\u2019s Sky","Jump the cracks, ride Boreal and paint the sky."]].map(([t,e,r],s)=>({key:t,name:e,tagline:r,num:s+1,challenge:t==="boreal"})),O=()=>{try{return localStorage.getItem("unpainted.snow.hunt")==="3"||window.journey.best("powder")>0}catch{return!1}},q="unpainted.boreal.v1";var S=document.getElementById("snowMap"),{journey:y}=window,$=Q.map(t=>y.best(t.key)),tt=$.filter(Boolean).length,Z=D(),et='<svg class="snPin" aria-hidden="true" viewBox="-17 -16 34 40"><path d="M-9 5l-4 18 7-4 4 4 4-18m7 0 4 18-7-4-4 4-4-18" fill="#ce2952" stroke="#771f50"/><circle r="13" fill="#ffc238" stroke="#fff3c1" stroke-width="2"/><path d="M0-10 3-3 9 0 3 3 0 10-3 3-9 0-3-3Z" fill="#87384b"/></svg>',x=O(),z=!!$[3],g=!!$[7],C=!1;try{C=[0,1,2].includes(JSON.parse(localStorage.getItem(q))?.phase)}catch{}var h=(t,e)=>Array.from({length:t},(r,s)=>e(s)).join(""),v=t=>t(1)+t(-1),w=(t,e,r,s=1,o=0)=>`<g transform="translate(${t} ${e}) rotate(${o}) scale(${s})">${r}</g>`,n=(t,e=0,r=0,s=1,o=0)=>`<use href="#sn-${t}" transform="translate(${e} ${r}) rotate(${o}) scale(${s})"/>`,u=(t,e,r=!1)=>`<linearGradient id="sn-${t}"${r?' x2="0" y2="1"':""}>`+e.map((s,o)=>`<stop offset="${o/(e.length-1)}" stop-color="#${s}"/>`).join("")+"</linearGradient>",F='<svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="m12 1 3.4 6.8 7.6 1.1-5.5 5.4 1.3 7.6-6.8-3.6-6.8 3.6 1.3-7.6L1 8.9l7.6-1.1z" stroke="currentColor" stroke-width="1.25" stroke-linejoin="round"/></svg>',st='<svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">'+h(4,t=>`<rect x="${1+12*(t%2)}" y="${1+12*(t>>1)}" width="9.75" height="9.75" rx="3"/>`)+"</svg>",rt='<svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.1" fill="none" stroke-linejoin="round"><path d="M10 2h4l.7 2.7 1.8 1 2.7-1 2 3.6-2 2v3.4l2 2-2 3.6-2.7-1-1.8 1L14 22h-4l-.7-2.7-1.8-1-2.7 1-2-3.6 2-2v-3.4l-2-2 2-3.6 2.7 1 1.8-1Z"/><circle cx="12" cy="12" r="3.35"/></svg>',l=(t,e,r)=>n("pine",t,e,r),f=(t,e,r=1)=>w(t,e,'<g class="snGlint">'+n("spark")+"</g>",r),i=(t,e,r,s)=>`<circle cx="${t}" cy="${e}" r="${r}" fill="#${s}"/>`,B="fff6ce",J="ffb333",at="f55346",K="212957",b=(t="day")=>`<circle cy="-11" r="76" fill="url(#sn-${t})" stroke="white" stroke-width="3"/>
 <path d="M-65-35Q-57-61-28-74M47-59L56-50" stroke="#fff" stroke-width="6" fill="none" opacity=".72" stroke-linecap="round"/>`,lt=`<defs>
 ${u("ice",["5097be","75e0ed","405ea3","75e0ed","507fbd"])}
 ${u("snow",["ffffff","e6fbff","a2d4f5"],!0)}
 ${u("day",["49b1e3","b9f5fe","ffdea4"],!0)}
 ${u("dawn",["ef7f8e","ffc89a","fffbde"],!0)}
 ${u("night",["281455","245dab","03c1ba"],!0)}
 ${u("charcoal",["292e61","7457a3"],!0)}
 ${u("mint",["5cdaae","018f97","124772"],!0)}
 ${u("planks",["fda341","a53d35"],!0)}
 ${u("northern",["b388fc","32f6b8","71f1fa","ff8ac8","ffd77d"])}
 ${u("coral",["ff8b44","fa4745","8c2045"],!0)}
 ${u("aurora",["1590ce","5fe2f2","3b3776","d17ade","f07595"])}
 ${u("sky",["0c2361","2d5599","86b8dc","ffb4b2","fee5ca"],!0)}
 ${u("slopes",["f5ffff","8ed4ed","5c9bd5"],!0)}
 <radialGradient id="sn-haze"><stop stop-color="#fffbe6"/><stop offset="1" stop-color="#ffda87" stop-opacity="0"/></radialGradient>
 <path id="sn-spark" d="M0-13L3-3 12 0 3 3 0 13 -3 3 -12 0 -3-3Z" fill="#fffbd1"/>
 <g id="sn-pine">
  <path d="M-4 0v-20h8v20" fill="#532b42"/>
  ${h(3,t=>{let e=29-t*5;return`<g transform="translate(0 ${t*-19-9}) scale(${e/29} 1)">
    <path d="M0-45Q12-22 29-2Q12 5 0 3Q-16 5-29-2Q-8-26 0-45" fill="url(#sn-mint)" stroke="#153a60" stroke-width="1.6"/>
    <path d="M0-47Q9-23 26-8Q21-3 8-12Q0 1-9-12Q-18-4-26-8Q-11-23 0-47" fill="url(#sn-snow)"/>
    <path d="M0-44L5-19L21-9L8-12L0-5L-5-13Z" fill="#96beed" opacity=".83"/>
   </g>`})}
 </g>
 <g id="sn-peak">
  <path fill="#516aad" d="M-84 0-54-40-46-43-10-96-1-102 21-73 27-70 82 0Z"/>
  <path fill="#7b9fe1" d="M-1-102-22-27-15-32-32 0H-84L-42-45Z"/>
  <path fill="#aecff3" d="M-67-14L-8-82-31-54-2-102-46-43-54-40Z"/>
  <path fill="#323a81" d="M-1-102L19-31 25-34 39-10 26-59Z"/>
  <path fill="#faf9ff" d="M-54-40-46-43-10-96-1-102 21-73 27-70 42-50 18-62 24-45 0-69-14-43-19-56-39-36-34-50Z"/>
  <path fill="#ffc7ae" d="M-1-102L-43-48-10-96Z"/><path fill="#97c8fb" d="M-1-102L18-62 24-45 0-69-14-43Z"/>
 </g>
 <g id="sn-base">
  <ellipse cy="47" rx="83" ry="15" fill="#243761" opacity=".3"/>
  <path d="M-94 24L-77 49Q-55 68 21 63Q72 61 84 45L95 24" fill="url(#sn-ice)" stroke="#27538a" stroke-width="3"/>
  <path fill="#e6ffff" d="M-86 30-76 59-72 40-61 66-57 37 34 45 56 65 61 38 67 70 74 38 80 57 88 32Z"/>
  <ellipse cy="26" rx="98" ry="25" fill="url(#sn-snow)" stroke="#daeefe" stroke-width="4"/>
  <path d="M-94 22Q-58 5-16 13T87 20Q19 32-60 27Z" fill="#fff"/>
 </g>
 <g id="sn-chalet">
  <rect x="21" y="-86" width="14" height="35" fill="#762b40"/><path d="M18-86H38" stroke="white" stroke-width="8" stroke-linecap="round"/>
  <path d="M-43 0V-43L0-79 44-40V0" fill="url(#sn-planks)" stroke="#652334" stroke-width="5"/>
  <path d="M-44-22H45M-44-9H45M-44-35H45M-27-48H29" stroke="#712a32" stroke-width="3" opacity=".7"/>
  <path d="M-55-38L-1-87 56-38" fill="none" stroke="#b6293d" stroke-width="16" stroke-linejoin="round"/>
  <path d="M-55-45L0-93 55-45" stroke="url(#sn-snow)" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <g stroke="#552836" stroke-width="4" fill="#ffe776">
   <circle cy="-53" r="10"/><path fill="#1c4865" d="M-10 0V-24Q0-40 10-24V0"/>
   ${v(t=>`<rect x="${t*27-9}" y="-34" width="18" height="23" rx="2"/>`)}
  </g>
  ${v(t=>`<path d="M${t*27}-34v23m-9-12h18" stroke="#b06334" stroke-width="2"/><path d="M${t*27-10}-11h20" stroke="white" stroke-width="4" stroke-linecap="round"/>`)}
  ${i(5,-13,2.4,J)}
  <path d="M-50 2H50" stroke="#fff" stroke-width="6" stroke-linecap="round"/>
 </g>
 <g id="sn-gondola">
  <path d="M-2-32L2-14" stroke="#1b2949" stroke-width="7"/><rect x="-18" y="-40" width="32" height="10" rx="4" fill="#202848"/>
  <rect x="-43" y="-17" width="86" height="60" rx="20" fill="url(#sn-coral)" stroke="#671d3a" stroke-width="4"/>
  <path d="M-34-14Q-10-21 31-15" stroke="white" stroke-width="7" stroke-linecap="round" fill="none"/>
  ${v(t=>`<rect x="${t*18-15}" y="-6" width="30" height="27" rx="5" fill="#193967" stroke="#771c30" stroke-width="2"/>
   <path d="M${t*18+13}-4l-24 21v-20Z" fill="#5ec8e2"/>`)}
  <path d="M-39 27H39" stroke="#ffb533" stroke-width="5"/>
  ${i(0,30,8,B)}${i(0,30,4,"ffa32a")}
 </g>
 <g id="sn-crystal">
  <path d="M-12 0-21-31-6-67 15-51 20-2Z" fill="#24ccec" stroke="#e3fdff" stroke-width="3"/>
  <path d="M-6-67 15-51 0-33-21-31Z" fill="#d6faff"/><path d="M0-33L15-51 20-2 7-4Z" fill="#437dc9"/>
  <path d="M-6-67 0-33-21-31Z" fill="#8edeff"/><path d="M-18-28L-9-2-5-3Z" fill="white"/>
 </g>
 <g id="sn-flag">
  <path d="M0 0V-73" stroke="#223865" stroke-width="5"/>
  <path d="M0-69H38L29-55 38-42H0Z" fill="url(#sn-coral)" stroke="#982240" stroke-width="2"/>
  <path d="M8-68V-43M17-68V-43" stroke="#fff3c9" stroke-width="5"/>
  ${i(0,-72,5,"fead27")}
 </g>
</defs>`;function L(t){return`<g stroke="#86314a" stroke-width="3" stroke-linejoin="round">
   <g class="snTail">
    <path d="M6 21Q40 27 42 7T70-15Q61-2 65 15Q58 49 4 33" fill="url(#sn-coral)"/>
    <path d="M70-15Q61-2 65 15L54 6 52 14 42 7Q44-11 70-15" fill="#fff9de"/>
   </g>
   <ellipse cy="14" rx="24" ry="23" fill="url(#sn-coral)"/>
   <ellipse cy="19" rx="15" ry="14" fill="#fff8db" stroke="none"/>
   <path d="M-36-14L-40-58-12-38Q0-42 13-38L41-58 36-14 42-6Q14 16 0 13Q-15 16-42-6Z" fill="#ff7028"/>
   ${v(e=>`<g transform="scale(${e} 1)">
    <path d="M20-34L34-46 33-23Z" fill="#8a2743" stroke="none"/>
    <path d="M0 1Q17-20 40-7Q13 13 0 12" fill="#fffbeb" stroke="none"/>
    ${i(16,-14,6,K)}${i(18,-16,2.3,"ffffff")}
    <path d="M8 28Q12 23 22 26L25 30Q25 38 8 35Z" fill="#552348"/>
   </g>`)}
   <path d="M-5-5Q0-9 5-5Q4 1 0 1Z" fill="#242857" stroke="#242857"/>
   <path d="M-6 4Q0 ${t?10:-1} 6 4" stroke="#452142" fill="none"/>
 </g>`}function ot(){let t=g?"url(#sn-coral)":"#66769c",e=g?"url(#sn-northern)":"#a2b8df",r=C||$[6]||g;return`<g stroke="#303e77" stroke-linejoin="round">
 <g stroke-width="4">
  <path fill="url(#sn-snow)" d="M-49 27C-60 13-39-30 0-30Q59-16 52 30Z"/>
  <path d="M24-5Q72-2 56 19L58 28 39 25Q41 9 27 11" fill="${t}"/>
  <ellipse cy="7" rx="42" ry="16" fill="${t}"/>
  ${v(s=>`<g transform="scale(${s} 1)">
   ${i(38,-50,16,"e6f9ff")}<ellipse cx="38" cy="-50" rx="9" ry="9" fill="#${g?"ffa9a3":"7e8db0"}" stroke="none"/>
   <ellipse cy="23" cx="36" rx="20" ry="14" fill="${g?"url(#sn-aurora)":"#869ac0"}"/>
   <path d="M28 26v7m10-7v10m9-10v7" stroke="#fff8e7" stroke-width="4" stroke-linecap="round"/>
  </g>`)}
  <path fill="url(#sn-snow)" d="M-49-14Q-50-63 0-63T49-14Q46 9 0 8T-49-14Z"/>
 </g>
 <path fill="${e}" stroke="none" d="M-37-44Q-12-74 33-46L12-43 22-36 0-41 4-32-17-40-9-46Z"/>
 <ellipse cy="-10" rx="23" ry="15" fill="#fffdf9" stroke="none"/>
 <path d="M-10-18Q0-22 10-18Q11-9 0-8T-10-18Z" fill="#192956"/>
 <path d="M-8-6Q0 ${g?4:-12} 8-6" stroke-width="3" fill="none" stroke-linecap="round"/>
 ${v(s=>`<g transform="scale(${s} 1)">
  <ellipse cy="-14" cx="33" rx="7" ry="4" fill="#${g?"ffadab":"acc3da"}" stroke="none"/>
  ${r?i(23,-22,6,"18214c")+i(24,-24,2.5,"ffffff"):'<path d="M16-24Q23-16 30-24" fill="none" stroke-width="4" stroke-linecap="round"/>'}
  <path d="M15-30Q20-32 30-34" stroke="white" stroke-width="5" stroke-linecap="round" fill="none"/>
 </g>`)}
 ${h(5,s=>n("crystal",(s-2)*11,-59+Math.abs(s-2)*1.4,.491-.105*Math.abs(s-2),19*(s-2)))}
 <circle cy="17" r="11" fill="#${g?J:"51679b"}" stroke-width="3"/>
 ${f(0,17,.69)}</g>`}var nt=`<g transform="translate(45 0) rotate(23)">
 <rect x="-15" y="-52" width="30" height="86" rx="15" fill="#d57b31" stroke="#772942" stroke-width="4"/>
 <rect x="-12" y="-48" width="23" height="79" fill="#ffda71" rx="12"/>
 ${i(0,-35,6,at)}${i(0,-20,6,"12a6be")}${i(0,-5,6,"8f51cc")}${i(0,10,6,"fe9038")}
 </g>`,M=n("base"),it=n("peak",-15,7,.83),dt=[`${b("dawn")+l(-61,9,1)+l(61,9,.8)+M}
  ${w(14,-54,h(3,t=>`<circle class="snSmoke" style="animation-delay:-${t*.53}s" r="7" fill="#fff" opacity=".62"/>`))}
  ${n("chalet",-13,23,.97)+l(-73,29,.54)+l(78,23,.55)+nt}
  ${f(56,-39,.8)}`,`${b()+i(25,-43,23,B)+it+l(58,11,.71)+M}
  <path fill="#e9feff" d="M-79 24-35-38Q-14-45 7-30Q30-19 43-16Q68-10 72 23Z"/>
  <path d="M-36-37Q27-35-8-21T19-3C65 1 37 18-18 19Q-53 19-35 39" stroke-linecap="round" stroke-width="19" fill="none" stroke="url(#sn-aurora)"/>
  <path class="snSkate" d="M-36-37Q27-35-8-21T19-3C65 1 37 18-18 19Q-53 19-35 39" stroke-linecap="round" stroke-width="5" stroke-dasharray="11 16" fill="none" stroke="#ebfcff"/>
  ${n("flag",-40,-9,.82,-12)+n("flag",52,27,1,8)+l(-73,31,.66)}
  ${f(18,-36)}`,`${b("dawn")+l(-60,22,1.05)+l(44,11,1.04)+l(78,18,.63)+M+l(-83,25,.61)}
  <path d="M-93-70L90-23" fill="none" stroke="#18334c" stroke-width="5" stroke-linecap="round"/>
  <g class="snLift">${n("gondola",-7,-15,.87,14)}</g>
  ${l(66,30,.64)}${z?f(-62,3):w(-53,13,L(!1),.52)}
  ${f(31,-59,.78)}`,`${b("night")+l(-59,8,.73)+l(56,6,.83)+M}
  <ellipse cy="23" rx="83" ry="19" fill="#59ccef" stroke="#568acf" stroke-width="2"/>
  <path fill="none" stroke="#d1fbff" stroke-width="4" d="M-69 27Q-19 21-3 29M1 33H52M40 18H70"/>
  ${n("crystal",-33,17,1,-22)+n("crystal",39,17,.92,19)}
  ${z?'<g class="snPounce">'+w(-6,-19,L(!0),1.13,-8)+"</g>":`
    <path d="M-44 21-52-40 -10-73 27-62 52-27 44 24Z" fill="#55cbf4" stroke="#eaffff" stroke-width="4"/>
    ${w(-7,-7,L(!1),.87)}
    <path d="M-44 21-52-40 -10-73 27-62 52-27 44 24Z" fill="none" stroke="#e2feff" stroke-width="3"/>
    <path d="M-37 21-13-69 8-65-29 22M-28 22L16-66 24-62-15 22" fill="#bffffe" opacity=".31"/>
    ${h(3,t=>`<path d="M-47 ${t*27-42}q46 13 92 0" stroke="#fff19c" stroke-width="4" fill="none"/>`)}
  `}
  ${n("crystal",-58,26,.54,-19)+f(-45,-51)+f(51,-27,.72)}`,`${b()+n("peak",31,8,.78)+l(-52,20,.84)+M}
  <path d="M-67 26L-22-19-1-10-12 27 4 27 16-4 33-9 65 27Z" fill="#5662a6"/>
  <path d="M-69 26L-22-19-1-10-3-1-21-6-47 25M4 27L16-4 33-9 65 27H51L29 5 20 4 15 27" fill="#fff"/>
  <path d="M-20-12V-60L-4-75M-20-60L-3-47" stroke="#313369" fill="none" stroke-width="4"/>
  <g class="snWindsock" transform-origin="-3px -61px">
   <path d="M-3-77L24-75 52-59 77-62V-45L52-40 23-51-3-45" fill="url(#sn-coral)" stroke="#84263a" stroke-width="3"/>
   <path d="M6-76H17L16-49 5-47M36-67L47-61 39-45 28-49M61-60L70-61V-44L61-42" fill="#fff"/>
   <ellipse cx="-3" cy="-61" ry="15" rx="7" fill="#7a1b34" stroke="#ffac7c" stroke-width="3"/>
  </g>
  <path class="snSkate" fill="none" d="M-4-24Q54-26 49-13T39-18 M27-31H94" stroke="#f8ffff" stroke-width="5" stroke-linecap="round" stroke-dasharray="60 8"/>
  ${l(66,27,.48)+l(-67,31,.61)}`,`${b("night")+i(-33,-47,21,B)+i(-23,-55,19,"224481")+n("peak",21,17,.63)}
  <g class="snGlow">
   <path d="M-75 6Q-48-39-16-27Q31-17 12-68Q39-119 75-27L65-6Q30-86 35-55C52 29-27-6-34 5L-69 19Z" fill="url(#sn-northern)"/>
   <path d="M-74 12Q-55-18-11-15C64-4-6-132 66-37" stroke="#d6ffe9" stroke-width="4" fill="none"/>
  </g>
  ${M+l(-68,26,.59)+l(74,28,.51)}
  ${w(0,5,'<g class="snPounce">'+w(-9,-4,L(!0),.81,-12)+"</g>")}
  ${f(-13,-47,.81)+f(54,-26)+f(-38,1,.7)}`,`${b("dawn")+n("peak",-5,13,.99)+l(68,17,.83)+l(-55,21,.69)+M}
  <g class="snRumble">
   ${h(7,t=>`<circle cx="${t*13-29}" cy="${t*5-19}" r="${12+t*1.92}" fill="url(#sn-snow)" stroke="#6a9ae0" stroke-width="2"/>`)}
   ${h(9,t=>i(11+t*29%51,-34+t*5%21,2+t%4,"f9f9ff"))}
  </g>
  ${w(-44,4,`<path d="M0-3V27" stroke="#542838" stroke-width="7"/>
    <path d="M0-37L29 11H-29Z" fill="#ffda53" stroke="#ca2f38" stroke-width="8" stroke-linejoin="round"/>
    <path d="M0-20v14" stroke="#252453" stroke-width="6"/>${i(0,1,3.6,K)}`,1,-10)}
  ${l(81,24,.4)}`,`${b("night")+n("crystal",-44,18,1.23,-23)+n("crystal",49,23,1.28,27)+M}
  <g class="snBreathe">${ot()}</g>
  ${f(59,-45)+f(-70,-24,.72)}${g?w(-56,16,L(!0),.49):""}`];function ft(){let t=471,e=()=>(t=t*16807%2147483647)/2147483647,r=h(94,a=>i(Math.round(e()*1600),Math.round(e()*1120),1+a%4*.77,"ffffff")),s=h(14,a=>n("peak",a*133-35,660,1.5+e()*2.36)),o=h(62,a=>l(a*27,757+53*Math.sin(a*.3),.27+e()*.83)),d=h(2,a=>`<g opacity="${a?.23:.49}" transform="translate(0 ${a*-73})">
  <path fill="url(#sn-northern)" d="M-80 110Q138 30 310 163T606 181T917 131Q1199 189 1341 12L1405-66L1541-24Q1498 91 1380 158Q1193 275 962 185C839 140 698 191 599 237Q467 290 314 201T-80 199Z"/>
  <path fill="#acf6e0" d="M990 193Q1213 279 1383 135L1356 176Q1216 285 990 193M10 115Q121 62 323 177Q130 86 10 150Z"/>
 </g>`),c=h(7,a=>l(38+a*49,420+10*Math.sin(a),1+2.02*e()));return`<svg class="snSky" viewBox="0 0 1600 1000" preserveAspectRatio="none" aria-hidden="true">
  <path d="M0 0H1600V1000H0Z" fill="url(#sn-sky)"/>
  ${globalThis.snowArt?`<image href="${snowArt.aurora}" width="1600" height="1000" preserveAspectRatio="none"/>`:d}
  <g opacity="${globalThis.snowArt?.08:.68}">${s}</g>
  <path fill="url(#sn-slopes)" d="M0 422Q336 601 633 568T1110 615Q1286 697 1600 413V1020H0Z"/>
  <path fill="#bcdafa" d="M-50 540Q296 640 605 593L6 717ZM985 691Q1367 643 1605 485L1627 579Q1336 713 985 691"/>
  <g opacity=".48">${o}</g>
  <path fill="#e4f8ff" d="M0 711Q370 639 716 763T1600 622V1000H0Z"/>
  <path fill="url(#sn-slopes)" d="M0 642Q402 813 852 794T1600 656V1000H0Z"/>
  <g opacity=".83" class="snFall">${r}</g>
 </svg>
 <svg aria-hidden="true" class="snMoon" viewBox="-150 -150 300 300">
  <circle r="143" fill="url(#sn-haze)" opacity=".66"/>${i(0,0,62,"fff9d9")}
  <ellipse cx="33" cy="31" rx="81" ry="6" fill="#f5cdcb"/>
  ${f(70,-50)+f(-60,49,.8)}
 </svg>
 ${v(a=>`<svg class="snBank ${a===1?"snRight":""}" aria-hidden="true" viewBox="0 0 470 660">
  <path fill="#94b8df" d="M0 9L123 187 155 203 238 288 311 360 451 490H0Z"/>
  <path d="M0 9L162 293 78 218 92 266 0 208Z" fill="#eaf8ff"/>
  <path d="M0 48L15 201 36 139 165 317 103 287 167 429 0 391Z" fill="#5c7bb4"/>
  <path d="M0 52L0 12 130 193 152 200 221 271 130 215 158 273 91 217Z" fill="#ffd9c3"/>
  ${c}
  <path fill="#b7e6ff" d="M-4 352Q216 367 462 550L0 610Z"/>
  ${a===1?n("chalet",93,446,1.33):l(94,429,2.62)}
  <path fill="url(#sn-slopes)" d="M0 426Q397 449 470 661H0Z"/>
  ${a===1?l(1,521,2.46):n("chalet",91,516,1.31)}
  ${l(158,589,1.65)+l(219,603,1.1)+l(21,613,2.66)}
  <path fill="#d3f1ff" d="M0 594Q271 557 404 664H0Z"/>
 </svg>`)}
 ${h(13,a=>`<svg aria-hidden="true" viewBox="-12 -14 24 28" class="snSpark" style="left:${a*47%100}%;top:${(a*17+4)%45}%;width:${a%4*4+11}px">${f(0,0,.97)}</svg>`)}`}var j=[[12,20],[37,23],[63,20],[88,23],[88,69],[63,72],[37,69],[12,72]],H=[[24,10],[76,10],[76,35],[24,35],[24,60],[76,60],[76,85],[24,85]];function N(t){let e=t===H;return`<svg class="snTrack ${e?"snTall":"snWide"}" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">`+t.slice(1).map(([r,s],o)=>{let[d,c]=t[o],a=`M${d*10} ${c*10} `;if(r===d){let p=(r>50?1:-1)*(e?219:120);a+=`C${r*10+p} ${c*10+34} ${r*10+p} ${s*10-34} ${r*10} ${s*10}`}else{let p=(r+d)*5,k=e?91:123;a+=`C${p} ${c*10-k} ${p} ${s*10+k} ${r*10} ${s*10}`}return`<g class="${$[o]?"snBuilt":""}">${["Edge","Rope","Dots"].map(p=>`<path class="sn${p}" d="${a}"/>`).join("")}</g>`}).join("")+"</svg>"}function ct({name:t,num:e,key:r},s){let[o,d]=j[s],[c,a]=H[s],p=r==="boreal"?"Boreal":r==="ridge"?"Windward":t;return`<button type="button" class="snStop" data-stop="${s}" style="--x:${o}%;--y:${d}%;--tx:${c}%;--ty:${a}%"
 aria-label="${r==="boreal"?"Finale":"Level "+e}, ${t}, ${$[s]} of 3 stars">
 <span class="snHalo"></span>
 <svg class="snScene" aria-hidden="true" viewBox="-116 -95 232 162">${dt[s]}</svg>${Z.earned.includes(r)?et:""}
 <span class="snTicket"><b>${e}</b>${p}</span>
 <span class="snStars" aria-hidden="true">${h(3,k=>`<i class="${$[s]>k?"snWon":""}">${F}</i>`)}</span>
 </button>`}S.innerHTML=`
 <svg class="snDefs" aria-hidden="true" width="0" height="0">${lt}</svg>
 ${ft()}
 <header>
  <button class="snBack" type="button" data-route="levels" aria-label="All worlds">${st}<span>All worlds</span></button>
  <div class="snTitle"><span>World 5</span><h1>Frostfall Valley</h1></div>
  <button class="snSettings" type="button" data-bristle-settings aria-label="Settings">${rt}</button>
  <div class="snLine"><div class="snTally"><span>${tt} / 8 cleared</span><span>${F} ${$.reduce((t,e)=>t+e,0)} / 24</span></div>
  <button class="snGlacier" type="button" data-route="glacier" aria-label="Play Glacier Crossing, bonus rescue, ${y.best("glacier")} of 3 stars">
   <svg aria-hidden="true" viewBox="0 0 32 30"><path fill="#f77b34" stroke="#973649" stroke-width="1.7" d="M2 2 12 7Q16 6 20 7L30 2 28 16 30 19 16 28 2 19 4 16Z"/><path fill="#fff8e4" d="M3 17Q11 15 16 23 21 15 29 17L16 27Z"/><path fill="#55283d" d="M4 6 9 9 5 12ZM28 6 23 9 27 12Z"/><g fill="#332043"><ellipse cx="11" cy="15" rx="1.5" ry="2"/><ellipse cx="21" cy="15" rx="1.5" ry="2"/><ellipse cx="16" cy="23" rx="2.6" ry="2"/></g></svg>
   Glacier Crossing${y.best("glacier")?"<em>"+y.best("glacier")+"\u2605</em>":""}
  </button></div>
 </header>
 <section aria-label="Level map" class="snChart">
 ${N(j)}${N(H)}${Q.map(ct).join("")}
 </section>
 <section class="snCurrent" aria-label="Selected level">
  <div class="snText" aria-live="polite" aria-atomic="true"><p class="snMode"></p><h2></h2><p class="snStory"></p></div>
  <div class="snButtons">
   <button type="button" class="snPlay"><i aria-hidden="true"></i><span></span></button>
   <button type="button" class="snOther"></button>
  </div>
 </section>`;var m=t=>S.querySelector(t),U=Array.from(S.querySelectorAll("[data-stop]")),V=m(".snPlay"),A=m(".snOther"),_;function R(t){_=t;let{name:e,num:r,tagline:s,key:o}=Q[t],d=t===0,c=o==="boreal",a=c?"Aurora rescue":o==="mirror"?"Ice skating":d&&!x?"Paint hunt + ride":"Snowboard";U.forEach((k,T)=>k.setAttribute("aria-pressed",String(T===t)));let p=Z.earned.includes(o);m(".snMode").textContent=$[t]?I(o,p):"Level "+r+" \xB7 "+a,m("h2").textContent=e,m(".snStory").textContent=$[t]?Z.count+" / 8 medals \xB7 "+(Z.aurora?"Aurora trail unlocked":Z.gold?"8 for an aurora trail":"4 for a gold scarf"):s,V.dataset.route=d&&x?"board":o,V.querySelector("span").textContent=c&&C?"Resume finale":($[t]?"Replay":"Play")+(c?" finale":d&&x?" ride":" level"),A.hidden=!d,A.dataset.route=x?"powder":"board",A.textContent=x?"Paint hunt":"Ride only"}S.addEventListener("click",t=>{let e=t.target.closest("button");e?.dataset.route?y.go(e.dataset.route):e?.hasAttribute("data-stop")&&R(Number(e.dataset.stop))});S.addEventListener("keydown",t=>{let e=t.target.closest("[data-stop]");if(!e)return;let r=Number(e.dataset.stop);if(t.key==="Enter"&&r===_){t.preventDefault(),y.go(V.dataset.route);return}let s={ArrowRight:[1,0],ArrowLeft:[-1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[t.key];if(!s)return;t.preventDefault();let o=getComputedStyle(m(".snTall")).display==="none"?j:H,[d,c]=o[r],[a,p]=s,k=-1,T=1/0;o.forEach(([P,W],X)=>{let G=(d-P)**2+(c-W)**2;(P-d)*a+(W-c)*p>10&&G<T&&(k=X,T=G)}),k!==-1&&(R(k),U[k].focus({preventScroll:!0}))});window.addEventListener("keydown",t=>{t.key==="Escape"&&!document.querySelector("dialog[open]")&&y.go("levels")});var ht=$.indexOf(0);R(C?Q.length-1:Math.max(0,ht));})();
