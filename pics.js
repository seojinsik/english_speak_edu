/* 문장 그림 (직접 그린 SVG — 외부 캐릭터 그림은 쓰지 않아요)
 * - content.js 에서 PP("그림이름","영어","뜻","이모지") 로 쓰면 이모지 대신 이 그림이 보여요.
 * - 등장인물: 솜이(som, 새싹 · 겁 많음) / 콩이(kong, 도토리 모자 · 다정함) / 별이(byeol, 별 무늬 · 장난꾸러기)
 */
const PICS=(()=>{
 const INK='#5b4a42',L=`stroke="${INK}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"`,N=`fill="none" ${L}`;
 const EYES={
  dot:`<circle cx="-10" cy="-2" r="3" fill="${INK}"/><circle cx="10" cy="-2" r="3" fill="${INK}"/>`,
  big:`<circle cx="-10" cy="-2" r="4.6" fill="${INK}"/><circle cx="10" cy="-2" r="4.6" fill="${INK}"/><circle cx="-8.5" cy="-3.8" r="1.6" fill="#fff"/><circle cx="11.5" cy="-3.8" r="1.6" fill="#fff"/>`,
  happy:`<path d="M-14,0Q-10,-6 -6,0M6,0Q10,-6 14,0" ${N}/>`,
  sleep:`<path d="M-14,-2Q-10,3 -6,-2M6,-2Q10,3 14,-2" ${N}/>`,
  worry:`<circle cx="-10" cy="0" r="3" fill="${INK}"/><circle cx="10" cy="0" r="3" fill="${INK}"/><path d="M-15,-6L-8,-9M15,-6L8,-9" ${N}/>`
 };
 const MOUTHS={
  smile:`<path d="M-5,6Q0,11 5,6" ${N}/>`,
  open:`<path d="M-6,5H6Q5,14 0,14Q-5,14 -6,5Z" fill="#f28b8b" ${L}/>`,
  wavy:`<path d="M-6,8Q-3,5 0,8Q3,11 6,8" ${N}/>`,
  o:`<ellipse cx="0" cy="8" rx="3" ry="4" fill="#f28b8b" ${L}/>`
 };
 // 몸 뒤(꼬리·귀) → 몸 → 머리 장식
 const KIND={
  som:{c:'#d5f2d8',back:'',top:`<path d="M0,-25V-34" ${N}/><path d="M0,-33C-4,-44 -16,-43 -18,-38C-14,-31 -5,-30 0,-33Z" fill="#8fd483" ${L}/><path d="M0,-33C4,-46 15,-47 19,-42C16,-33 6,-30 0,-33Z" fill="#a9e09b" ${L}/>`},
  kong:{c:'#fbe3c2',back:`<path d="M22,18C44,20 50,-2 38,-12C30,-17 24,-8 31,-3C34,4 26,8 20,6Z" fill="#d99a64" ${L}/>`,top:`<path d="M0,-32Q1,-38 6,-39" ${N}/><path d="M-31,-9C-29,-38 29,-38 31,-9Q0,-19 -31,-9Z" fill="#a9744f" ${L}/><path d="M-16,-23L-9,-17M-3,-28L4,-20M12,-26L18,-18" fill="none" stroke="#8a5b3b" stroke-width="2" stroke-linecap="round"/>`},
  byeol:{c:'#dccffc',back:`<path d="M-25,-9L-30,-37L-9,-25ZM25,-9L30,-37L9,-25Z" fill="#c3b0f7" ${L}/>`,top:`<path d="M0,-24L2.6,-18.6L8.4,-17.8L4.2,-13.8L5.2,-8L0,-10.8L-5.2,-8L-4.2,-13.8L-8.4,-17.8L-2.6,-18.6Z" fill="#ffd85c" stroke="#e0a92e" stroke-width="1.4" stroke-linejoin="round"/>`}
 };
 const tear=`<path d="M-15,5C-20,12 -18,17 -15,17C-12,17 -10,12 -15,5Z" fill="#8fd0f7"/><path d="M15,5C10,12 12,17 15,17C18,17 20,12 15,5Z" fill="#8fd0f7"/>`;
 const ARMS={
  down:[-27,12,27,12],up:[-30,-12,30,-12],right:[-27,12,33,2],left:[-33,2,27,12],front:[-9,18,9,18]
 };
 // 캐릭터 한 마리: 종류, 위치, 크기, {e:눈, m:입, a:팔, t:눈물, r:기울기}
 function pal(k,x,y,s,o={}){
  const K=KIND[k],a=ARMS[o.a||'down'],arm=(ax,ay)=>`<ellipse cx="${ax}" cy="${ay}" rx="6" ry="7" fill="${K.c}" ${L}/>`;
  const body=`<path d="M0,-27C21,-27 32,-12 32,4C32,22 18,27 0,27C-18,27 -32,22 -32,4C-32,-12 -21,-27 0,-27Z" fill="${K.c}" ${L}/>`;
  const feet=`<ellipse cx="-11" cy="27" rx="7" ry="4.5" fill="${K.c}" ${L}/><ellipse cx="11" cy="27" rx="7" ry="4.5" fill="${K.c}" ${L}/>`;
  const cheeks='<ellipse cx="-19" cy="6" rx="5" ry="3.2" fill="#ffb0b0"/><ellipse cx="19" cy="6" rx="5" ry="3.2" fill="#ffb0b0"/>';
  return `<g transform="translate(${x},${y}) rotate(${o.r||0}) scale(${s})">${K.back}${feet}${body}${K.top}${cheeks}${EYES[o.e||'dot']}${MOUTHS[o.m||'smile']}${o.t?tear:''}${arm(a[0],a[1])}${arm(a[2],a[3])}</g>`;
 }
 const heart=(x,y,s,c='#ff8fab')=>`<path transform="translate(${x},${y}) scale(${s})" d="M0,8C-14,-2 -8,-12 0,-5C8,-12 14,-2 0,8Z" fill="${c}"/>`;
 const star=(x,y,s,c='#ffd85c')=>`<path transform="translate(${x},${y}) scale(${s})" d="M0,-10L3,-3.5L10,-3L4.6,1.6L6.4,8.5L0,4.8L-6.4,8.5L-4.6,1.6L-10,-3L-3,-3.5Z" fill="${c}"/>`;
 const moon='<path d="M206,18A17,17 0 1 0 219,45A14,14 0 0 1 206,18Z" fill="#ffe58a"/>';
 const ground=c=>`<ellipse cx="120" cy="150" rx="150" ry="28" fill="${c}"/>`;
 const scene=(label,bg,inner)=>`<svg viewBox="0 0 240 160" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg"><rect width="240" height="160" fill="${bg}"/>${inner}</svg>`;
 const flag=(x,y,c,r)=>`<g transform="translate(${x},${y}) rotate(${r})"><path d="M0,0V-30" ${N}/><path d="M0,-30L20,-23L0,-15Z" fill="${c}" ${L}/></g>`;
 const cake=(x,y,s)=>`<g transform="translate(${x},${y}) scale(${s})"><ellipse cx="0" cy="10" rx="34" ry="6" fill="#fff" ${L}/><rect x="-24" y="-1" width="48" height="10" rx="5" fill="#f3bd72" ${L}/><rect x="-22" y="-10" width="44" height="10" rx="5" fill="#f7cb86" ${L}/><path d="M-20,-10Q-14,-18 0,-18Q14,-18 20,-10Q14,-3 9,-8Q3,0 -4,-8Q-12,-2 -20,-10Z" fill="#fff3cf" ${L}/><circle cx="0" cy="-20" r="5" fill="#ff7d8c" ${L}/></g>`;
 return {
  trio:scene('작고 귀여운 세 친구','#eafbe7',ground('#c9efc0')+pal('kong',56,104,1.05,{e:'happy',m:'open'})+pal('byeol',184,104,1.05,{e:'big',m:'open',a:'up'})+pal('som',120,112,1.15)),
  hungry:scene('솜이가 배고파요','#fff4df',ground('#ffe2b5')+`<path d="M138,14H214Q228,14 228,28V62Q228,76 214,76H138Q124,76 124,62V28Q124,14 138,14Z" fill="#fff" ${L}/><circle cx="118" cy="82" r="5" fill="#fff" ${L}/><circle cx="108" cy="92" r="3" fill="#fff" ${L}/>`+cake(176,52,1.05)+pal('som',68,106,1.4,{e:'worry',m:'wavy',a:'front'})+`<path d="M118,122Q124,118 121,112M126,130Q134,125 130,117" ${N}/>`),
  eat:scene('셋이 같이 먹어요','#fff0ec',ground('#ffd9cd')+pal('kong',48,88,1.05,{e:'happy',m:'open',a:'right'})+pal('byeol',192,88,1.05,{e:'big',m:'open',a:'left'})+pal('som',120,68,1.05,{e:'happy',m:'open'})+`<path d="M40,124H200L190,152H50Z" fill="#e8b98a" ${L}/><ellipse cx="120" cy="124" rx="86" ry="12" fill="#f7d3a8" ${L}/>`+cake(120,121,.8)+heart(84,30,1)+heart(158,28,.8)),
  scared:scene('솜이가 무서워해요','#4b4f7d',ground('#3b3f68')+moon+star(34,28,.5)+star(92,18,.4)+`<path d="M150,136C142,84 162,62 184,62C208,62 224,86 216,136Q207,126 199,136Q191,126 183,136Q175,126 167,136Q158,126 150,136Z" fill="#7f84b8"/><circle cx="175" cy="92" r="5" fill="#fff"/><circle cx="195" cy="92" r="5" fill="#fff"/><circle cx="173" cy="93" r="2.4" fill="#33365c"/><circle cx="193" cy="93" r="2.4" fill="#33365c"/><ellipse cx="184" cy="106" rx="4" ry="5" fill="#33365c"/>`+pal('som',72,108,1.35,{e:'worry',m:'wavy',a:'front',r:-5})+'<path d="M20,86Q14,92 20,98M18,108Q12,114 18,120M126,84Q132,90 126,96M128,106Q134,112 128,118" fill="none" stroke="#cfd3ff" stroke-width="2.4" stroke-linecap="round"/>'),
  comfort:scene('콩이가 솜이를 달래요','#e8f4ff',ground('#cbe5fb')+pal('som',80,108,1.3,{e:'worry',m:'wavy',t:1,a:'front',r:4})+pal('kong',156,104,1.3,{e:'happy',m:'smile',a:'left',r:-6})+heart(118,40,1.5)+heart(140,24,.8,'#ffc0d0')),
  cheer:scene('콩이와 별이가 솜이를 응원해요','#eef9e4',`<path d="M112,160Q146,146 158,118Q172,88 206,84Q226,82 240,84V160Z" fill="#bfe6a5"/><path d="M0,142Q60,130 126,152V160H0Z" fill="#cfeeb9"/>`+flag(218,86,'#ff8fab',0)+pal('som',150,96,.95,{e:'dot',m:'o',a:'right',r:-14})+pal('byeol',36,112,.95,{e:'big',m:'open',a:'up'})+pal('kong',94,120,.9,{e:'happy',m:'open',a:'up'})+flag(8,100,'#ffd85c',-12)+'<path d="M52,62L58,70M72,56V66M92,62L86,70" fill="none" stroke="#ff9f43" stroke-width="3" stroke-linecap="round"/>'),
  didit:scene('셋이 해냈어요','#fff8d9',`<path d="M0,160Q30,118 120,116Q210,118 240,160Z" fill="#bfe6a5"/>`+flag(120,52,'#ff8fab',0)+pal('kong',56,102,1.05,{e:'happy',m:'open',a:'up',r:-8})+pal('byeol',184,102,1.05,{e:'big',m:'open',a:'up',r:8})+pal('som',120,92,1.15,{e:'happy',m:'open',a:'up'})+star(28,34,1)+star(212,34,1)+star(76,26,.7,'#ff9fb2')+star(166,26,.7,'#8ec9ff')+'<circle cx="50" cy="20" r="3" fill="#8ec9ff"/><circle cx="192" cy="16" r="3" fill="#ff9fb2"/><circle cx="16" cy="66" r="3" fill="#a9e09b"/><circle cx="226" cy="68" r="3" fill="#c3b0f7"/>'),
  stay:scene('솜이와 콩이가 꼭 붙어 있어요','#ffe9f0',ground('#ffd0de')+pal('som',76,102,1.25,{e:'dot',m:'smile',a:'right',r:6})+pal('kong',158,102,1.25,{e:'happy',m:'smile',a:'left',r:-6})+`<path d="M40,130Q82,116 120,126Q158,116 200,130L206,156H34Z" fill="#ffb7cb" ${L}/><path d="M66,126V154M94,123V155M146,123V155M174,126V154" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/>`+heart(120,34,1.6)),
  dreams:scene('셋이 잠들었어요','#5a5f96',moon+star(30,26,.6)+star(76,16,.4)+star(150,22,.5)+`<rect x="14" y="66" width="212" height="70" rx="20" fill="#f3dcc0" ${L}/><rect x="26" y="78" width="188" height="42" rx="16" fill="#fff" ${L}/>`+pal('kong',62,92,.88,{e:'sleep',m:'smile'})+pal('som',120,94,.88,{e:'sleep',m:'o'})+pal('byeol',178,92,.88,{e:'sleep',m:'smile'})+`<path d="M12,112Q40,100 66,110T120,110T174,110T228,112V160H12Z" fill="#8ec9ff" ${L}/>`+star(46,134,.8,'#fff3b0')+star(96,142,.7,'#fff3b0')+star(146,134,.8,'#fff3b0')+star(196,142,.7,'#fff3b0')+'<g fill="#fff" font-family="Fredoka,sans-serif" font-weight="700"><text x="132" y="58" font-size="14">z</text><text x="143" y="46" font-size="18">z</text><text x="157" y="32" font-size="22">Z</text></g>')
 };
})();
