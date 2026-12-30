{
const EN=document.documentElement.lang==='en',T=(nl,en)=>EN?en:nl;
const $=s=>document.querySelector(s),stil=matchMedia('(prefers-reduced-motion:reduce)').matches;
const R=(c,x,y,w,h,r=0)=>`<rect class="${c}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/>`,C=(c,x,y,r)=>`<circle class="${c}" cx="${x}" cy="${y}" r="${r}"/>`,P=(c,d)=>`<path class="${c}" d="${d}"/>`;
const mens=(x,y,c)=>`<g class="doe mens m${Math.round(x)%4}">`+C('fh',x,y-52,11)+P('fd',`M${x-11} ${y-54}a11 11 0 0 1 22 0z`)+P(c,`M${x-16} ${y}v-22a16 16 0 0 1 32 0v22z`)+'</g>';
const bureau=(x,y,c)=>mens(x+22,y-14,c)+R('fd',x+44,y-68,52,34,4)+R('fb',x+48,y-64,44,26,2)+R('fd',x+66,y-34,8,10)+R('fs',x-4,y-26,112,7,3)+R('fs',x+2,y-20,6,20)+R('fs',x+96,y-20,6,20);
const fan=(x,y,r,c='fd')=>`<g class="draai">${C('leeg',x,y,r)}${[0,60,120].map(h=>`<rect class="${c}" x="${x-r*.88}" y="${y-r*.13}" width="${r*1.76}" height="${r*.26}" rx="${r*.13}" transform="rotate(${h} ${x} ${y})"/>`).join('')}</g>`;
const rek=(x,y,h)=>R('fd',x,y-h,46,h,4)+[...Array(Math.floor((h-14)/17))].map((_,i)=>R('fs',x+6,y-h+9+i*17,34,11,2)+C('fg led l'+(i*7+x)%5,x+34,y-h+14.5+i*17,2.4)).join('');
const boom=(x,y,s=1)=>R('fd',x-4*s,y-46*s,8*s,46*s,2)+`<ellipse class="fg" cx="${x}" cy="${y-82*s}" rx="${31*s}" ry="${48*s}"/>`;
const wolk=(x,y,s,c='')=>P('fwo '+c,`M${x} ${y}h${150*s}a${30*s} ${30*s} 0 0 0 0-${60*s}a${27*s} ${27*s} 0 0 0-${27*s}-${20*s}a${48*s} ${48*s} 0 0 0-${88*s}-${4*s}a${40*s} ${40*s} 0 0 0-${35*s} ${84*s}z`);
const G=548;
/* One customer in cross-section: office, network and server room, smart building, car park */
const tekst=(x,y,t,c,g)=>`<text class="${c}" x="${x}" y="${y}" text-anchor="middle" style="font:700 ${g}px 'Instrument Sans',sans-serif;letter-spacing:-.01em">${t}</text>`,plant=(x,y)=>P('fg',`M${x} ${y-16}c-16-6-18-26-10-36 8 8 12 18 10 36zM${x} ${y-16}c16-6 18-26 10-36-8 8-12 18-10 36z`)+R('fc',x-9,y-17,18,17,3),wifi=(x,y)=>R('fw',x-19,y,38,9,4)+R('fd',x-3,y+9,6,3),lamp=(x,y)=>`<g class="doe lamp">${P('licht',`M${x-13} ${y+30}h26l20 58h-66z`)}${R('fd',x-1.5,y,3,16)}${P('fy',`M${x-15} ${y+30}a15 15 0 0 1 30 0z`)}${R('leeg',x-20,y,40,36)}</g>`,
oog=(x,y)=>P('fd',`M${x-14} ${y}h28v6a14 14 0 0 1-28 0z`)+C('fb blik',x,y+9,4.5),
auto=(x,c)=>P(c,`M${x} ${G-14}v-24q2-10 14-12l20-24q5-6 14-6h42q9 0 14 6l18 22 26 5q12 3 12 15v18z`)+P('fs',`M${x+42} ${G-52}l13-17q3-4 8-4h13v21zM${x+84} ${G-73}h12q6 0 9 4l13 17h-34z`)+C('fd',x+36,G-13,15)+C('fd',x+124,G-13,15)+C('fs',x+36,G-13,6)+C('fs',x+124,G-13,6),
paal=x=>R('fd',x,G-86,30,86,5)+R('fb',x+5,G-79,20,16,2)+C('fg',x+15,G-52,5)+P('fd',`M${x+30} ${G-60}h6v30h-6z`);
const scene=[R('fl',-1500,-190,5060,790),wolk(800,-44,.86,'zweef'),wolk(1800,30,.8,'drijf'),wolk(-10,-40,.7,'drijf d2'),wolk(1880,190,.45,'drijf d2'),
R('fgr',-1500,G,5060,60),tekst(353,579,T('Kantoor van uw klant','Your customer’s office'),'naam',21),tekst(882,579,T('Uw datacenter','Your data centre'),'naam',21),tekst(1434,579,T('Gebouw van uw klant','Your customer’s building'),'naam',21),boom(58,G,1),boom(1726,G,.8),boom(2016,G,1),
// office
R('fw',118,-60,470,G+60,6),R('fd',108,-70,490,14,3),R('fj',132,-44,442,130),R('fi',132,100,442,140),R('fj',132,254,442,134),R('fi',132,402,442,146),
R('fd',150,-98,70,28,3),R('fs',158,-92,54,16,2),R('fd',520,-126,5,56),C('fc',522.5,-126,8),R('fd',330,-82,96,12,2),...[336,368,400].map(x=>P('fb',`M${x} -84l8-24h22l-8 24z`)),
// 3rd floor: meeting room and laptops
R('fd',150,-28,132,74,5),R('fb',156,-22,120,62,3),C('fw',216,2,13),P('fw','M194 34a22 16 0 0 1 44 0z'),mens(320,86,'fg'),mens(396,86,'fc'),R('fd',300,46,128,8,4),R('fd',360,54,8,32),P('fd','M344 46l5-22h32l5 22z'),bureau(456,86,'fb'),wifi(300,-44),plant(152,86),plant(276,86),
bureau(156,240,'fc'),bureau(292,240,'fb'),bureau(430,240,'fg'),wifi(420,100),...[200,340,500].map(x=>lamp(x,100)),
R('fs',196,254,8,22),R('fd',158,274,92,86,5),R('fs',163,279,82,76,3),R('fd',168,284,72,14,2),...[0,1,2,3,4,5,6].map(i=>R('fg led l'+i*2%5,173+i*9,288,6,6,1)),R('fd',168,301,72,12,2),R('fc',173,304,20,6,1),C('fg',232,307,2.6),R('fd',168,316,72,34,2),R('fs',173,321,38,5,1),R('fs',173,330,38,5,1),R('fs',173,339,38,5,1),C('fb',226,333,6),R('fw',456,264,84,46,4),R('fb',466,294,10,10),R('fb',482,284,10,20),R('fc',498,275,10,29),R('fy',514,281,10,23),mens(306,388,'fb'),mens(396,388,'fc'),R('fd',284,352,136,9,4),R('fd',346,360,9,28),plant(446,388),
R('fs',478,336,70,42,6),R('fw',490,322,46,16,2),R('fd',488,356,50,5,2),R('fd',482,378,62,10,2),oog(150,254),
R('fd',150,440,66,108,4),`<g class="doe">${R('fd',157,447,52,101,2)}<g class="deur">${R('fb',157,447,52,101,2)}${C('fy',201,500,4)}</g></g>`,R('fc',250,496,116,52,6),mens(306,496,'fd'),R('fd',326,466,34,24,3),bureau(440,G,'fc'),plant(396,G),lamp(306,402),lamp(490,402),
// the MSP's data centre: control room above, customer racks below
R('fw',612,24,540,G-24,6),R('fd',602,12,560,14,3),...[...Array(24)].map((_,i)=>R('fs',642+i*20.2,36,14,18,2)),R('fj',628,66,508,186),R('fi',628,268,508,280),
...[640,730,1010].map(x=>R('fd',x,-26,78,38,4)+C('fs',x+22,-7,13)+C('fs',x+56,-7,13)+fan(x+22,-7,12)+fan(x+56,-7,12)),R('fd',1112,-24,4,36),P('fs','M1098 -34a18 18 0 0 0 32 14z'),
R('fd',642,78,232,92,5),...[...Array(28)].map((_,i)=>R(['fg','fb','fg','fg','fy','fb','fg','fc'][i*5%8]+(i%4==1?' tegel l'+i%5:''),650+i%7*31.5,86+Math.floor(i/7)*20,27,15,2)),bureau(646,252,'fb'),bureau(764,252,'fc'),
R('fd',892,84,96,24,4),...[904,916,928,940,952].map(x=>R('fg led l'+x%5,x,93,7,6,1)),C('fc',974,96,4),R('fd',892,114,96,24,4),...[0,1,2,3,4,5].map(i=>R('fy led l'+i*2%5,902+i*13,123,8,6,1)),R('fd',892,144,96,24,4),...[0,1,2,3,4,5].map(i=>R('fb led l'+i*3%5,902+i*13,153,8,6,1)),R('fd',892,174,96,78,4),R('fb',901,184,46,28,2),C('fg',964,192,5),C('fg',964,208,5),...[222,232].map(y=>R('fs',901,y,78,5,2)),
...[1006,1048,1090].map(x=>R('fd',x,140,34,112,4)+R('fs',x+5,148,24,40,2)+[0,1,2].map(i=>R('fg',x+8,176-i*12,18,8,1)).join('')+R('fy',x+13,200,8,14,1)+R('fs',x+5,226,24,16,2)),R('fs',1006,124,118,8,3),
R('fs',628,286,508,9,2),...[0,1,2,3].map(i=>R('fb',675+i*92,295,4,14)),
...['A','B','C','D'].map((l,i)=>rek(654+i*92,534,204)+R(['fc','fb','fg','fy'][i],654+i*92,308,46,19,3)+tekst(677+i*92,322,T('Klant ','Cust. ')+l,'fw',11.5)),
R('fs',1030,308,46,226,4),...[...Array(9)].map((_,i)=>R('fd',1035,316+i*24,36,18,2)+C('fg led l'+i*3%5,1064,325+i*24,2.6)),R('fw',1084,308,46,226,4),C('fd',1107,344,17),C('fs',1107,344,11),fan(1107,344,10),C('fd',1107,392,17),C('fs',1107,392,11),fan(1107,392,10),...[424,434,444,454,464,474].map(y=>R('fb',1090,y,34,4,2)),
R('fd',628,534,508,14),...[...Array(25)].map((_,i)=>R('fs',636+i*20,539,12,4,1)),`<g class="loop">${mens(735,534,'fy')}</g>`,
`<g transform="translate(344 0)">`,
// smart building: care room and lift, offices, plant room and entrance
R('fw',834,40,512,G-40,6),R('fd',824,30,532,14,3),R('fi',850,56,384,140),R('fj',1248,56,82,310),R('fj',850,212,384,154),R('fj',850,382,232,166),R('fi',1098,382,232,166),
R('fd',880,-28,132,58,5),C('fs',914,1,21),fan(914,1,19),C('fs',978,1,21),fan(978,1,19),R('fs',1012,-10,34,14,2),R('fs',1034,-10,14,40,2),
...[1090,1150,1210].map(x=>P('fb',`M${x} 24l14-34h42l-14 34z`)+R('fd',x+20,22,6,8)),R('fd',1310,-20,5,50),C('fc',1312.5,-22,8),
R('fs',874,156,132,12,3),R('fw',878,140,124,18,7),R('fb',912,134,90,24,7),C('fh',893,136,11),P('fd','M882 134a11 11 0 0 1 22 0z'),R('fd',870,132,6,64),R('fd',1002,148,6,48),
R('fd',1034,88,58,42,4),R('fs',1040,94,46,30,2),P('fg hart','M1042 111h10l4-9 7 17 5-12 4 4h11v3h-14l-3-3-6 11-7-17-3 9h-8z'),R('fd',1060,130,6,66),R('fd',1046,190,34,6,2),mens(1126,196,'fw'),R('fs',1160,120,60,76,4),R('fd',1166,128,48,18,2),R('fd',1166,152,48,18,2),wifi(960,56),lamp(1130,56),
R('fd',1286,56,3,220),`<g class="lift">`,R('fs',1262,206,54,96,4),R('fd',1288,206,2,96),mens(1276,300,'fc'),'</g>',R('fd',1262,72,54,24,3),C('fg',1276,84,4),C('fy',1290,84,4),
R('fs',850,224,384,16),...[876,972,1068,1164].map(x=>R('fd',x,240,30,5,2)),lamp(945,240),lamp(1050,240),
bureau(870,366,'fg'),mens(1022,366,'fc'),R('fw',1046,286,64,48,4),R('fc',1054,312,9,14),R('fy',1068,302,9,24),R('fg',1082,294,9,32),R('fb',1096,306,9,20),bureau(1126,366,'fb'),oog(1200,240),
R('fs',864,430,122,118,5),R('fw',874,440,102,60,4),C('fd',904,470,23),C('fs',904,470,15),fan(904,470,14),R('fb',938,450,30,7,2),R('fb',938,464,30,7,2),R('fb',938,478,30,7,2),R('fd',874,510,102,28,3),
P('fc','M900 430v-34h100v10h-90v24z'),P('fb','M944 430v-16h56v10h-46v6z'),R('fd',1000,392,64,156,4),R('fb',1009,404,46,30,3),C('fg',1016,450,5),C('fg',1032,450,5),C('fc',1048,450,5),R('fs',1009,466,46,70,2),
R('fd',1262,416,58,132,4),`<g class="doe">${R('fd',1269,423,44,125,2)}<g class="deur rechts">${R('fb',1269,423,44,125,2)}${C('fy',1275,490,4)}</g></g>`,R('fd',1234,462,18,32,4),C('fg',1243,470,4),R('fs',1238,478,10,10,1),
R('fd',1112,506,14,42,3),R('fc',1126,514,34,6,3),R('fd',1172,506,14,42,3),R('fc',1186,514,26,6,3),mens(1150,G,'fb'),oog(1125,382),
// car park: barrier, intercom, chargers, camera mast
R('fd',1346,300,20,6),`<g class="cam">${P('fw','M1352 306h34l8 12-6 10h-36z')}${C('fd',1386,318,5)}</g>`,
R('fd',1424,G-70,26,70,4),`<g class="boom">`,R('fy',1446,G-60,118,9,4),...[1470,1500,1530].map(x=>R('fc',x,G-60,14,9)),'</g>',R('fd',1430,G-112,14,34,3),C('fb',1437,G-103,4),R('fs',1433,G-94,8,10,1),
R('fd',1700,300,7,G-300),R('fd',1668,300,72,7,3),P('fw','M1652 306h34v16h-34z'),C('fd',1654,314,6),P('fy','M1722 307h30l6 12h-42z'),
auto(1586,'fb'),paal(1562),'</g>'].join('');
const O='#9c6420';
/* A finding: a pulsing mark on the system and a solid label in the colour of its urgency */
const pin=(x,y,t,u,k='#b3372b')=>{const w=Math.max(t.length*13.3,u.length*9.9)+42;return [`<g class="pin${y===-74?' zweef':''}" data-x="${x}" data-y="${y}" data-w="${w}"><g style="--p:${k}"><circle class="puls" cx="${x}" cy="${y}" r="17"/><circle cx="${x}" cy="${y}" r="17" class="stip" stroke="#fff" stroke-width="4"/><path class="vink" d="M${x-7} ${y}l5 5 9-10"/><g class="roep"><path d="M${x-2.6} ${y-9.5}h5.2l-1 11h-3.2z" fill="#fff"/><circle cx="${x}" cy="${y+6.5}" r="2.6" fill="#fff"/></g></g></g>`,`<g class="label" style="--p:${k}"><rect width="${w}" height="76" rx="10"/><text x="20" y="33">${t}</text><text class="t2" x="20" y="60">${u}</text></g>`]};
const nu=T('nu oppakken','fix now'),str=T('binnenkort','soon');
const pins=[[222,162,T('Windows mist patches','Windows lacks patches'),T('21 systemen, ','21 systems, ')+nu],
[522,40,T('Laptops missen updates','Laptops lack updates'),T('4 laptops, ','4 laptops, ')+str,O],
[300,-36,T('Wifi-punt: oude firmware','Wi-Fi: old firmware'),T('5 apparaten, ','5 devices, ')+str,O],
[250,322,T('Vergeten server','Forgotten server'),T('Windows 2012 in de kast, ','Windows 2012 in the rack, ')+nu],
[513,342,T('Printer: oude firmware','Printer: old firmware'),T('3 apparaten, ','3 devices, ')+str,O],
[504,494,T('Route naar domeinbeheer','Path to domain admin'),T('via dit account, ','through this account, ')+nu],
[858,-74,T('Beheerder zonder MFA','Admin without MFA'),'Microsoft 365, '+nu],
[974,96,T('Firewall met bekend lek','Firewall: known flaw'),T('misbruikt door aanvallers, ','exploited, ')+nu],
[1053,420,T('Back-up te wijzigen','Backup can be altered'),T('niet onveranderbaar, ','not immutable, ')+str,O],
[861,400,T('Database open','Database open'),T('zonder wachtwoord, ','no password, ')+nu],
[769,478,T('Linux mist patches','Linux lacks patches'),'8 servers, '+nu],
[1258,1,T('Klimaat onbeschermd','Climate exposed'),T('gebouwnetwerk, ','building network, ')+str,O],
[1407,108,T('Pc met oude Windows','PC with old Windows'),T('geen updates meer, ','no more updates, ')+str,O],
[1633,84,T('Intercom: oude firmware','Intercom: old firmware'),T('bij de lift, ','by the lift, ')+str,O],
[1544,252,T('Camera: zwakke login','Camera: weak login'),T('6 camera’s, ','6 cameras, ')+nu],
[1376,420,T('Gebouwbeheer open','Building control open'),T('zonder login, ','no login, ')+nu],
[1587,476,T('Lek in toegangscontrole','Access control flaw'),T('bekend lek, ','known flaw, ')+nu],
[1781,452,T('Intercom: zwakke login','Intercom: weak login'),T('bij de slagboom, ','at the barrier, ')+nu],
[1921,478,T('Laadpaal op internet','Charger on internet'),T('2 laadpalen, ','2 chargers, ')+str,O],
[677,380,T('Hypervisor mist patches','Hypervisor lacks patches'),T('40 virtuele servers, ','40 virtual servers, ')+nu],
[815,291,T('Klanten niet gescheiden','Customers not separated'),T('netwerk B bereikt C, ','network B reaches C, ')+nu],
[953,452,T('Windows Server: geen patches','Windows Server unpatched'),T('klant D, 6 servers, ','customer D, 6 servers, ')+nu],
[1065,170,T('Noodstroom: oude firmware','UPS: old firmware'),T('netwerkkaart, ','network card, ')+str,O]].map(a=>pin(...a));
/* Same proportions as the visor in the logo */
const half=()=>$('#raam').clientWidth<700?160:262;
const viz=(x,y)=>{const w=half(),r=78,t=y-100;return `M${x-w} ${t}H${x+w}a${r} ${r} 0 0 1 0 ${2*r}C${x+w*.6} ${t+2*r+36} ${x+w*.3} ${t+2*r+48} ${x} ${t+2*r+48}S${x-w*.6} ${t+2*r+36} ${x-w} ${t+2*r}a${r} ${r} 0 0 1 0 ${-2*r}z`};
$('#beeld').innerHTML=`<defs><clipPath id="kijk"><path/></clipPath></defs><g class="a">${scene}</g><path id="rand" style="fill:var(--hoofd);stroke:var(--hoofd)" stroke-width="26" stroke-linejoin="round"/><g clip-path="url(#kijk)"><g class="b">${scene}</g>${pins.map(p=>p[0]).join('')+pins.map(p=>p[1]).join('')}</g>`;
/* The visor follows the pointer, a finger or the slider; until then it tours the building */
{const ruit=$('#kijk path'),rand=$('#rand'),b=$('#beeld'),raam=$('#raam'),s=$('#vizier');
const pad=[[760,370],[930,420],[820,250],[1010,130],[900,-28],[430,10],[330,170],[360,330],[700,442],[1120,430],[1304,430],[1500,440],[1700,440],[1484,250],[1500,100]];
const op=p=>{const q=p*(pad.length-1),i=Math.min(pad.length-2,Math.floor(q)),g=Math.min(1,Math.max(0,(q-i-.3)/.7)),e=g*g*(3-2*g);return[0,1].map(k=>pad[i][k]+(pad[i+1][k]-pad[i][k])*e)};
let x,y,dx,dy,vrij=false,p=0,t0,zicht=true,loopt=false;
const pinnen=[...b.querySelectorAll('.pin')];
const labels=[...b.querySelectorAll('.label')];
/* Only the nearest finding speaks, and its label always stays inside the visor */
const teken=()=>{const mt=b.getScreenCTM().a,f0=Math.min(1.7,Math.max(1,12/(18*mt)));b.style.setProperty('--f',Math.min(1.45,f0).toFixed(3));const af=pinnen.map(e=>Math.hypot(e.dataset.x-x,(e.dataset.y-y)*1.3)),m=Math.min(...af),h=half()+56;pinnen.forEach((e,i)=>{const aan=af[i]===m&&m<h;labels[i].classList.toggle('open',aan);if(aan){const f=Math.min(f0,2*h/e.dataset.w),w=e.dataset.w*f,px=+e.dataset.x,l=px+w+26<x+h?px+26:px-26-w>x-h?px-26-w:x-w/2,k=l===x-w/2;labels[i].setAttribute('transform',`translate(${Math.max(x-h,Math.min(x+h-w,l))} ${Math.max(y-84,Math.min(y+62-76*f,k?(+e.dataset.y>y?e.dataset.y-28-76*f:+e.dataset.y+26):e.dataset.y-38*f))}) scale(${f})`)}});ruit.setAttribute('d',viz(x,y));rand.setAttribute('d',viz(x,y));const over=b.getBoundingClientRect().width-raam.clientWidth;if(over>1){const sc=b.getBoundingClientRect().width/2060;b.style.transform=`translateX(${-Math.max(0,Math.min(over,(x+20)*sc-raam.clientWidth/2))}px)`}else b.style.transform=''};
[x,y]=[dx,dy]=op(0);
const lus=t=>{loopt=false;if(!zicht)return;if(!vrij&&!stil){t0??=t-p*48000;const d=((t-t0)/48000)%2;p=d>1?2-d:d;[dx,dy]=op(p);s.value=p*1000}const ax=dx-x,ay=dy-y;x+=ax*.14;y+=ay*.14;teken();if(!vrij&&!stil||Math.abs(ax)+Math.abs(ay)>.3)start()};
const start=()=>{if(!loopt){loopt=true;requestAnimationFrame(lus)}};
raam.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'&&!e.buttons)return;const c=b.getScreenCTM(),k=1/c.a;clearTimeout(weer);vrij=true;if(e.pointerType==='mouse'){dx=(e.clientX-c.e)*k;dy=(e.clientY-c.f)*k}else{dx=x-e.movementX*k*1.4;if(!e.movementX)return}dx=Math.max(250,Math.min(1740,dx));dy=Math.max(-30,Math.min(442,dy));start()});
const knop=$('#los'),stand=$('#stand'),n=pinnen.length;let klaar=0,bezig=false,weer;
const toon=()=>{const i=labels.findIndex(l=>l.classList.contains('open'));knop.textContent=klaar===n?T('Begin opnieuw','Start again'):T('Los dit op','Fix this');knop.disabled=klaar<n&&(bezig||i<0||pinnen[i].classList.contains('dicht'))};
new MutationObserver(toon).observe(labels[0].parentNode,{subtree:true,attributeFilter:['class']});
const oud=labels.map(l=>[...l.querySelectorAll('text')].map(t=>t.textContent)),br=pinnen.map(e=>e.dataset.w);
const schrijf=(i,a,u,w)=>{const[t,v]=labels[i].querySelectorAll('text');t.textContent=a;v.textContent=u;pinnen[i].dataset.w=w;labels[i].querySelector('rect').setAttribute('width',w);teken()};
const tel=()=>stand.textContent=klaar?T(`${klaar} van ${n} opgelost`,`${klaar} of ${n} fixed`):T(`${n} problemen gevonden`,`${n} problems found`);
/* Fixing always ends with a new scan, as in the product */
const los=(i,door)=>{if(bezig||i<0||pinnen[i].classList.contains('dicht'))return;bezig=true;clearTimeout(weer);if(!vrij){vrij=true;[dx,dy]=[x,y]}const w=Math.max(310,+br[i]);labels[i].classList.add('scan');schrijf(i,T('Nieuwe scan…','New scan…'),T('controleert of het dicht is','checking that it is closed'),w);
setTimeout(()=>{bezig=false;klaar++;labels[i].classList.remove('scan');labels[i].classList.add('dicht');pinnen[i].classList.add('dicht');schrijf(i,T('Opgelost','Fixed'),T('bevestigd door nieuwe scan','confirmed by a new scan'),w);tel();toon();if(door&&!stil)weer=setTimeout(()=>{vrij=false;t0=undefined;start()},1500)},1100);toon()};
knop.onclick=()=>{if(klaar===n){klaar=0;pinnen.forEach((e,i)=>{e.classList.remove('dicht');labels[i].classList.remove('dicht');schrijf(i,...oud[i],br[i])});tel();toon();return}los(labels.findIndex(l=>l.classList.contains('open')),true)};
const doen=[...b.querySelectorAll('.doe')],helft=doen.length/2;
b.addEventListener('click',e=>{const p=e.target.closest('.pin,.label');if(p){los(p.matches('.pin')?pinnen.indexOf(p):labels.indexOf(p));return}const d=e.target.closest('.doe');if(!d)return;const i=doen.indexOf(d)%helft;[doen[i],doen[i+helft]].forEach(g=>{if(g.matches('.mens')){if(!stil)g.animate([{translate:'0 0'},{translate:'0 -14px',offset:.4},{translate:'0 0'}],{duration:420,easing:'ease-out'})}else g.classList.toggle('om')})});
tel();toon();
let rust;s.oninput=()=>{clearTimeout(weer);vrij=true;p=s.value/1000;[dx,dy]=op(p);if(stil)[x,y]=[dx,dy];start();teken();clearTimeout(rust);rust=setTimeout(()=>{[x,y]=[dx,dy];teken()},900)};
new IntersectionObserver(e=>{zicht=e[0].isIntersecting;raam.classList.toggle('rust',!zicht);if(zicht)start()}).observe(raam);addEventListener('resize',teken);teken();start()}

/* More screens: one panel at a time; without script all panels show */
{const K=[...document.querySelectorAll('#kies [role=tab]')],zet=(b,f)=>{K.forEach(k=>{const aan=k===b;k.setAttribute('aria-selected',aan);k.tabIndex=aan?0:-1;document.getElementById(k.getAttribute('aria-controls')).hidden=!aan});if(f)b.focus()};
K.forEach((k,i)=>{k.onclick=()=>zet(k);k.onkeydown=e=>{const n={ArrowRight:i+1,ArrowLeft:i-1,Home:0,End:K.length-1}[e.key];if(n!==undefined){e.preventDefault();zet(K[(n+K.length)%K.length],true)}}});zet(K[0])}

/* Five example customers, one street */
{const raam=(x,y,n,m,w=16,h=20,gx=28,gy=34)=>[...Array(n*m)].map((_,i)=>R('fb',x+(i%n)*gx,y+Math.floor(i/n)*gy,w,h,2)).join('');
const D=[[T('2 nu','2 now'),'#b3372b',R('fw',20,70,160,150,3)+R('fd',14,62,172,10,2)+raam(36,88,5,3)+R('fd',86,186,28,34,2)+R('fc',92,20,16,42)+R('fc',79,33,42,16)],
[T('In orde','All clear'),'#4d7a5f',P('fc','M10 120L100 62L190 120z')+R('fj',20,120,160,100)+C('fw',100,98,13)+raam(36,136,5,1,18,28)+R('fd',84,178,32,42,2)],
[T('1 nu','1 now'),'#b3372b',R('fi',40,96,120,124)+P('fd','M34 96h132l-8-12H42z')+[52,76,100,124,142].map(x=>R('fw',x-2,110,10,96)).join('')+R('fd',24,206,152,14)+R('fw',88,34,24,50)+P('fd','M84 34L100 10L116 34z')+C('fb',100,54,7)],
[T('4 binnenkort','4 soon'),'#9c6420',R('fk',10,96,180,124)+R('fd',4,88,192,10,2)+R('fs',28,62,52,26,3)+C('fd',44,75,8)+C('fd',65,75,8)+R('fs',120,70,40,18,3)+raam(26,112,5,1,20,18,32)+[24,78,132].map(x=>R('fd',x,154,44,66,2)+R('fs',x+5,162,34,5)+R('fs',x+5,174,34,5)+R('fs',x+5,186,34,5)).join('')],
[T('In orde','All clear'),'#4d7a5f',R('fb',50,14,100,206,3)+[...Array(24)].map((_,i)=>R(i%5===2?'fy':'fw',62+(i%4)*21,28+Math.floor(i/4)*26,14,16,2)).join('')+R('fd',86,190,28,30,2)]];
const N=[T('Zorginstelling','Care provider'),T('School','School'),T('Gemeente','Municipality'),T('Logistiek','Logistics'),T('Kantoor','Office')];
$('#straat').innerHTML=D.map(([t,k,d],i)=>`<div><span class="bord"><i style="--k:${k}"></i>${t}</span><br><span class="klein">${N[i]}</span><svg class="b" style="--w:var(--t1);--i:var(--t2);--j:var(--t1);--k:var(--t1)" viewBox="0 0 200 220" aria-hidden="true">${d}</svg></div>`).join('')}

/* White-label preview */
{const K=[[T('Antraciet','Anthracite'),'#2a2c30'],[T('Olijf','Olive'),'#4b5630'],[T('Bordeaux','Burgundy'),'#6b2033'],[T('Middernacht','Midnight blue'),'#122036'],[T('Bosgroen','Forest green'),'#1f5138']];
$('#kleuren').innerHTML=K.map(([n,c],i)=>`<label title="${n}"><input type="radio" name="omslag" id="kleur-${i}" value="${c}" aria-label="${n}" ${c==='#122036'?'checked':''}><span style="--c:${c}"></span></label>`).join('');
$('#kleuren').onchange=e=>$('#omslag').style.setProperty('--om',e.target.value);
$('#bedrijfsnaam').oninput=e=>$('#opnaam').textContent=e.target.value.trim()||T('Uw IT-bedrijf','Your IT company')}

/* Pricing as a building: each higher storey is lower. Schematic, amounts left out on purpose */
{const G=[0,300,1000,2500,5000],s=$('#aantal'),f=n=>n.toLocaleString(T('nl-NL','en-GB')),hs=[142,108,80,58],L=T(['1 t/m 300','301 t/m 1.000','1.001 t/m 2.500','2.501 en meer'],['1 to 300','301 to 1,000','1,001 to 2,500','2,501 and up']);
let y=470,o=R('fgr',0,560,640,30)+R('fd',30,470,350,90)+'<text x="404" y="508">'+T('Vast bedrag','Fixed fee')+'</text><text x="404" y="536">'+T('per klant','per customer')+'</text>'+R('fy',188,496,34,64,2)+R('fy',56,496,100,34,2)+R('fy',254,496,100,34,2);
hs.forEach((h,i)=>{y-=h;o+=R(i%2?'fw':'fi',40,y,330,h-4)+[...Array(10)].map((_,j)=>`<rect class="r" data-i="${i}" data-j="${j}" x="${54+j*30.6}" y="${y+h*.2}" width="22" height="${h*.52}" rx="2"/>`).join('')+R('fd',34,y+h-4,342,4)+`<text x="404" y="${y+h/2+5}">${L[i]}</text>`});
o+=R('fd',30,y-9,350,10,2)+R('fd',60,y-32,54,24,2)+R('fd',316,y-60,4,52);const p=$('#pand');p.classList.add('a');p.style.cssText='--w:var(--lucht);--i:var(--t1);--d:#2b2c2a;--y:#fff';p.innerHTML=o;
const zet=()=>{const v=+s.value/100,n=v<.3?Math.round(v/.3*30)*10:v<.6?Math.round((300+(v-.3)/.3*700)/10)*10:v<.85?Math.round((1000+(v-.6)/.25*1500)/50)*50:Math.round((2500+(v-.85)/.15*2500)/100)*100,a=Math.max(10,n),k=a>2500?3:a>1000?2:a>300?1:0;
$('#getal').textContent=f(a);s.setAttribute('aria-valuetext',f(a)+T(' apparaten',' devices'));
p.querySelectorAll('.r').forEach(e=>{const i=+e.dataset.i;e.classList.toggle('aan',(a-G[i])/(G[i+1]-G[i])>+e.dataset.j/10)});
$('#uitleg').textContent=k?T(`De eerste ${f(G[k])} apparaten houden hun eigen tarief. Alleen de ${f(a-G[k])} daarboven krijgen het lagere tarief van deze verdieping. Zo maakt de prijs nooit een sprong.`,`The first ${f(G[k])} devices keep their own rate. Only the ${f(a-G[k])} above that get the lower rate of this floor. So the price never jumps.`):T(`Alle ${f(a)} apparaten zitten op de eerste verdieping, boven op het vaste bedrag.`,`All ${f(a)} devices sit on the first floor, on top of the fixed fee.`)};
s.oninput=zet;zet()}

/* Request: composes a mail locally, nothing is sent by the site */
$('#formulier').onsubmit=e=>{e.preventDefault();const v=Object.fromEntries(new FormData(e.target)),adres=$('#mail').textContent;
const t=T(`Goedendag,\n\nGraag doe ik mee aan de private beta van Ironsight.\n\nNaam: ${v.naam}\nBedrijf: ${v.bedrijf}\nAantal klanten: ${v.klanten}\n${v.bericht?`\n${v.bericht}\n`:''}\nMet vriendelijke groet,\n${v.naam}`,`Hello,\n\nI would like to join the Ironsight private beta.\n\nName: ${v.naam}\nCompany: ${v.bedrijf}\nNumber of customers: ${v.klanten}\n${v.bericht?`\n${v.bericht}\n`:''}\nKind regards,\n${v.naam}`);
const a=document.createElement('a');a.href=`mailto:${adres}?subject=${encodeURIComponent(T('Aanvraag private beta, ','Private beta request, ')+v.bedrijf)}&body=${encodeURIComponent(t)}`;document.body.append(a);a.click();a.remove();
$('#status').textContent=T(`Uw mailprogramma opent nu. Gebeurt er niets? Mail dan zelf naar ${adres}.`,`Your mail app is opening. Nothing happening? Email ${adres} yourself.`)};
}
/* Small movements while reading; none when the visitor prefers less motion */
if(!matchMedia('(prefers-reduced-motion:reduce)').matches&&'IntersectionObserver'in window){
const alle=(q,o=document)=>[...o.querySelectorAll(q)];
const tel=e=>{const n=+e.textContent,t0=performance.now(),stap=t=>{const g=Math.min(1,Math.max(0,(t-t0)/900));e.textContent=Math.round(n*(1-(1-g)**3));if(g<1)requestAnimationFrame(stap)};setTimeout(()=>e.textContent=n,1100);requestAnimationFrame(stap)};
const kijk=new IntersectionObserver(l=>l.forEach(({isIntersecting:z,target:e})=>{if(!z)return;kijk.unobserve(e);e.classList.add('toon');const b=e.matches('.tel li')&&e.querySelector('b');if(b)tel(b);
if(e.matches('.punten li'))alle('svg>*',e).forEach((v,i)=>{if(!v.hasAttribute('transform'))v.animate([{opacity:0,translate:'0 6px'},{opacity:1,translate:'0 0'}],{duration:320,delay:120+i*22,easing:'ease-out',fill:'backwards'})});
setTimeout(()=>{e.classList.remove('wacht','toon');e.style.removeProperty('--v')},1500)}),{rootMargin:'0px 0px -8% 0px'});
alle('.tel li,main>section:not(.hero) h2,.kop .groot,.punten li,.uit:not([role=tabpanel]),.tabs,.ronde li,.lezers>div,.tafel,.normen li,.normen figure,.straat>div,.samen .in>div,#pand,.weet>div,.vragen details,.gang li,#formulier').forEach(e=>{if(e.getBoundingClientRect().top<innerHeight*.9)return;const n=[...e.parentNode.children].filter(k=>k.tagName===e.tagName).indexOf(e);e.style.setProperty('--v',(e.matches('li,.lezers>div,.straat>div,.samen .in>div,.weet>div')?n%6*80:0)+'ms');e.classList.add('wacht');kijk.observe(e)})}
{const m=document.querySelector('.menu');m.addEventListener('click',e=>{if(e.target.closest('a'))m.open=false});addEventListener('keydown',e=>{if(e.key==='Escape'&&m.open){m.open=false;m.querySelector('summary').focus()}});addEventListener('click',e=>{if(!m.contains(e.target))m.open=false})}
addEventListener('scroll',()=>document.querySelector('header').classList.toggle('los',scrollY>12),{passive:true});
/* The language switch keeps the section the visitor is reading */
document.querySelectorAll('.taal a').forEach(a=>a.addEventListener('click',()=>{const nu=[...document.querySelectorAll('section[id]')].filter(s=>s.getBoundingClientRect().top<innerHeight/2).pop();if(nu&&nu.id!=='top')a.hash=nu.id}));

// the scene gets exactly the height that is left on the screen
{const r=document.getElementById('raam'),h=document.querySelector('.hero'),k=document.querySelector('header'),zet=()=>document.documentElement.style.setProperty('--rest',Math.ceil(k.offsetHeight+h.offsetHeight-r.offsetHeight)+'px');zet();addEventListener('resize',zet);document.fonts?.ready.then(zet)}

// the monthly round: the visor visits each step along the bottom and returns over the top
{const b=document.querySelector('.baan'),v=document.getElementById('loper'),L=[...b.querySelectorAll('.ronde>li')],H=200,R=96,x=i=>L[i].offsetLeft+L[i].offsetWidth/2,rust=matchMedia('(prefers-reduced-motion:reduce)').matches,wacht=t=>new Promise(r=>setTimeout(r,t));let zicht=false,bezig=false;
const pt=(x,y)=>({transform:`translate(${x}px,${y}px)`}),zet=(i)=>{v.style.transform=pt(x(i),H-2).transform},
rond=()=>{const W=b.offsetWidth,k=[pt(x(3),H-2)],boog=(cx,cy,a,z)=>{for(let q=0;q<=6;q++){const w=a+(z-a)*q/6;k.push(pt(cx+(R-2)*Math.cos(w),cy+(R-2)*Math.sin(w)))}},P=Math.PI;boog(W-R,H-R,P/2,0);boog(W-R,R,0,-P/2);boog(R,R,-P/2,-P);boog(R,H-R,P,P/2);k.push(pt(x(0),H-2));
let s=0,d=[0],xy=k.map(e=>e.transform.match(/-?[\d.]+/g).map(Number));for(let i=1;i<xy.length;i++)d.push(s+=Math.hypot(xy[i][0]-xy[i-1][0],xy[i][1]-xy[i-1][1]));return k.map((e,i)=>({...e,offset:d[i]/s}))};
const loop=async()=>{if(bezig)return;bezig=true;for(let i=0;zicht;i=(i+1)%4){L.forEach((l,j)=>l.classList.toggle('nu',j===i));await wacht(2900);if(!zicht)break;L[i].classList.remove('nu');const n=(i+1)%4;if(v.offsetParent||v.getClientRects().length)await v.animate(n?[pt(x(i),H-2),pt(x(n),H-2)]:rond(),{duration:n?800:2200,easing:'ease-in-out'}).finished;zet(n)}bezig=false;L.forEach(l=>l.classList.remove('nu'));zet(0)};
zet(0);addEventListener('resize',()=>zet(0));document.fonts?.ready.then(()=>zet(0));if(!rust)new IntersectionObserver(([e])=>{zicht=e.isIntersecting;if(zicht)loop()},{threshold:.35}).observe(b)}
