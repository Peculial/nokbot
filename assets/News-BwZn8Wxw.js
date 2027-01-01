import{Kr as e,Qr as t,Yr as n,ni as r}from"./uiLanguages-DBVaJZ01.js";import{Ct as i,Et as a,St as o,Tt as s,_t as c,bt as l,p as u,xt as d,yt as f}from"./HarnessLogo-6GG_cG6K.js";import{f as p,m}from"./styles-BEL3sNns.js";var h={name:`file-code`,size:24,node:[[`path`,{d:`M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z`,key:`1oefj6`}],[`path`,{d:`M14 2v5a1 1 0 0 0 1 1h5`,key:`wfsgrz`}],[`path`,{d:`M10 12.5 8 15l2 2.5`,key:`1tg20x`}],[`path`,{d:`m14 12.5 2 2.5-2 2.5`,key:`yinavb`}]]};h.node;var g=e(h),_={name:`gift`,size:24,node:[[`path`,{d:`M12 7v14`,key:`1akyts`}],[`path`,{d:`M20 11v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8`,key:`1sqzm4`}],[`path`,{d:`M7.5 7a1 1 0 0 1 0-5A4.8 8 0 0 1 12 7a4.8 8 0 0 1 4.5-5 1 1 0 0 1 0 5`,key:`kc0143`}],[`rect`,{x:`3`,y:`7`,width:`18`,height:`4`,rx:`1`,key:`1hberx`}]]};_.node;var v=e(_),y={name:`kanban`,size:24,node:[[`path`,{d:`M5 3v14`,key:`9nsxs2`}],[`path`,{d:`M12 3v8`,key:`1h2ygw`}],[`path`,{d:`M19 3v18`,key:`1sk56x`}]]};y.node;var b=e(y),x={name:`mouse-pointer-click`,size:24,node:[[`path`,{d:`M14 4.1 12 6`,key:`ita8i4`}],[`path`,{d:`m5.1 8-2.9-.8`,key:`1go3kf`}],[`path`,{d:`m6 12-1.9 2`,key:`mnht97`}],[`path`,{d:`M7.2 2.2 8 5.1`,key:`1cfko1`}],[`path`,{d:`M9.037 9.69a.498.498 0 0 1 .653-.653l11 4.5a.5.5 0 0 1-.074.949l-4.349 1.041a1 1 0 0 0-.74.739l-1.04 4.35a.5.5 0 0 1-.95.074z`,key:`s0h3yz`}]]};x.node;var S=e(x),C={name:`puzzle`,size:24,node:[[`path`,{d:`M15.39 4.39a1 1 0 0 0 1.68-.474 2.5 2.5 0 1 1 3.014 3.015 1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474 2.5 2.5 0 1 0-3.014 3.015 1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 19.61a1 1 0 0 0-1.68.474 2.5 2.5 0 1 1-3.014-3.015 1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474 2.5 2.5 0 1 0 3.014-3.015 1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z`,key:`w46dr5`}]]};C.node;var w=e(C),T={name:`volume-x`,size:24,node:[[`path`,{d:`M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z`,key:`1p7khw`}],[`path`,{d:`m16.5 14.5 5-5`,key:`cul3yw`}],[`path`,{d:`m16.5 9.5 5 5`,key:`1akey5`}]]};T.node;var E=e(T),D=r(t(),1),O=n(),k=`// The black, grey and white behind the cloth. Shared: Air.tsx puts it in front of both the ground's and the cloth's shader.\r
precision highp float;\r
uniform vec2 u_size;     // CSS pixels of the band\r
uniform float u_time;    // seconds\r
uniform float u_scroll;  // 0 when the band enters the screen, 1 when it has left\r
uniform float u_kind;    // 0 hero, 1 wave, 2 horizon, 3 dawn, 4 sea (behind the whole subscriptions section), 5 news (behind its panels)\r
uniform float u_seed;\r
\r
// A slow, smooth curve along x, about -1 to 1.\r
float curve(float x, float t) { return sin(x * 2.1 + t * .16 + u_seed) * .55 + sin(x * 3.7 - t * .11 + u_seed * 2.3) * .3 + sin(x * 6.1 + t * .19 + u_seed * 4.1) * .15; }\r
// The same waves on a phone as on a wide screen, only fewer of them.\r
float across(float x) { return x * clamp(u_size.x / 900., .7, 1.7); }\r
\r
// How far down (0 top, 1 bottom) the ground changes, at x (0 to 1).\r
float edgeAt(float ux) {\r
  float c = curve(across(ux), u_time);\r
  if (u_kind < .5) return .54 - .07 * smoothstep(.45, 1., ux) - .03 * smoothstep(.35, 0., ux) + c * .04 - u_scroll * .16;\r
  if (u_kind < 1.5) return .5 + c * .10;\r
  if (u_kind < 2.5) return .52 + c * .07;\r
  if (u_kind < 3.5) return .66 - .30 * pow(clamp(ux, 0., 1.), 1.6) + c * .06 - u_scroll * .08;\r
  if (u_kind < 4.5) return 1. - 330. / u_size.y + c * 40. / u_size.y;\r
  return .5 + c * 40. / u_size.y;\r
}\r
\r
// How light the ground is there: 0 is the page's dark, 1 its light. The band's top and bottom are exactly the page's own.\r
float groundAt(vec2 at) {\r
  float edge = edgeAt(at.x), y = at.y, v;\r
  if (u_kind < .5 || (u_kind > 2.5 && u_kind < 3.5)) {\r
    v = smoothstep(edge - .10, edge + .20, y);\r
    return mix(v, 1., smoothstep(.72, 1., y)) * smoothstep(0., .1, y);\r
  }\r
  if (u_kind < 1.5) {\r
    float half_ = .17 + .05 * sin(across(at.x) * 3.1 + u_time * .13 + 2.);\r
    v = smoothstep(half_ - .08, half_ + .14, abs(y - edge));\r
    return mix(1., v, smoothstep(0., .14, y) * smoothstep(1., .86, y));\r
  }\r
  if (u_kind < 2.5) {\r
    v = 1. - smoothstep(edge - .16, edge + .14, y);\r
    return mix(v, 1., smoothstep(.16, 0., y)) * smoothstep(1., .9, y);\r
  }\r
  return 0.;\r
}\r
`,A=`// One dot of the cloth: thin see-through sheets that fold over themselves, and part around the pointer.\r
attribute vec3 a_at;      // along the sheet, across it (both 0 to 1), which sheet\r
uniform vec3 u_pointer;   // CSS pixels in the band, then how open the hole is (0 to 1)\r
uniform vec3 u_ripple;    // where it was pressed, CSS pixels, then seconds since (negative: never)\r
uniform float u_enter;    // sea only: 0 before the two halves set off, 1 once they have met\r
uniform float u_dot;      // a dot's size in device pixels\r
varying float v_tone;\r
varying float v_alpha;\r
\r
void main() {\r
  float sheet = a_at.z, t = u_time;\r
  bool news = u_kind > 4.5, sea = u_kind > 3.5 && !news;\r
  float ux = a_at.x * 1.3 - .15;\r
  float x = across(ux);\r
  float ph = sheet * 2.1 + u_seed * 1.3;\r
  // The heights are of the band, but a tall band (the hero, the sea) doesn't stretch the cloth.\r
  float tall = min(1., 520. / u_size.y);\r
  float y, facing;\r
  if (sheet < .5) {\r
    // A wide, quiet dome, lying behind the rest.\r
    y = edgeAt(ux) + ((ux - .5) * (ux - .5) * 1.1 - .24 + a_at.y * .62) * tall;\r
    y += sin(x * 2.4 + a_at.y * 3. + t * .22) * .03 * tall;\r
    facing = .22;\r
  } else {\r
    // Seen from the side, a sheet that turns shows a bright fold wherever it comes back over itself.\r
    float turn = a_at.y * 2.7 + 1.7 * sin(x * 1.9 - t * .17 + ph) + t * .13 + ph;\r
    float wide = (.10 + .12 * (.5 + .5 * sin(x * 2.6 + t * .21 + ph * 1.7))) * tall;\r
    y = edgeAt(ux) + wide * sin(turn) + (.10 * sin(x * 2.9 + t * .24 + ph * 2.3) + .03 * sin(x * 6.3 - t * .31 + ph)) * tall;\r
    if (sea) y += (sheet - 2.) * 85. / u_size.y;\r
    if (news) y += (sheet - 2.5) * .22;                // spread from top to bottom: on a phone the panels are a tall stack\r
    ux += .035 * cos(turn + x * 2.);\r
    facing = .5 + .5 * cos(turn);\r
  }\r
  if (sea) ux += (a_at.x < .5 ? -.56 : .56) * (1. - u_enter);\r
  vec2 p = vec2(ux, y) * u_size;\r
\r
  // The hole: every dot moves straight out, the nearest the most, so they gather around its rim.\r
  vec2 away = p - u_pointer.xy;\r
  float r = length(away) + .001;\r
  float hole = (95. + 10. * sin(atan(away.y, away.x) * 3. + t)) * u_pointer.z;\r
  p += away / r * (sqrt(r * r + hole * hole) - r) * smoothstep(520., 120., r);\r
  // The ripple: a ring that runs outwards and dies away.\r
  float lit = 0.;\r
  if (u_ripple.z >= 0.) {\r
    vec2 from = p - u_ripple.xy;\r
    float d = length(from) + .001, ring = (d - u_ripple.z * 420.) / 60.;\r
    lit = exp(-ring * ring) * exp(-u_ripple.z * 1.3);\r
    p += from / d * 60. * lit;\r
  }\r
\r
  vec2 at = p / u_size;\r
  float light = smoothstep(.46, .54, groundAt(at));\r
  // Pale dots on the dark, dark dots on the light.\r
  facing = min(1., facing + lit);\r
  v_tone = mix(mix(.50, 1., facing), mix(.50, .04, facing), light);\r
  v_alpha = mix(.30, .80, facing);\r
  // The panels cut the cloth off themselves; anywhere else it fades out before the band ends.\r
  if (!news) v_alpha *= smoothstep(0., .10, at.y) * smoothstep(1., .88, at.y);\r
  if (u_kind < .5) v_alpha *= smoothstep(.38, .52, at.y);   // the hero's robot and title stand on plain black\r
  gl_Position = vec4(at.x * 2. - 1., 1. - at.y * 2., 0., 1.);\r
  gl_PointSize = u_dot * (1. + lit * .6);\r
}\r
`;function j(e,t){let n=Math.round(Math.min(440,Math.max(130,e*1.3/4.5))),r=new Float32Array(n*72*t*3),i=0;for(let e=0;e<t;e++)for(let t=0;t<n;t++)for(let a=0;a<72;a++)r[i++]=t/(n-1),r[i++]=a/71,r[i++]=e;return r}var M={hero:0,wave:1,horizon:2,dawn:3,sea:4,news:5},N=3,ee=700,te=`attribute vec2 a_at; void main() { gl_Position = vec4(a_at, 0., 1.); }`,ne=`${k}
uniform float u_ratio;
void main() {
  vec2 at = gl_FragCoord.xy / (u_size * u_ratio);
  float v = groundAt(vec2(at.x, 1. - at.y));
  float grain = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5;
  gl_FragColor = vec4(vec3(v * 247. / 255. + grain * .012 * step(.002, v) * step(v, .998)), 1.);
}`,re=`precision mediump float;
varying float v_tone;
varying float v_alpha;
void main() {
  float d = length(gl_PointCoord - .5);
  gl_FragColor = vec4(vec3(v_tone), v_alpha * smoothstep(.5, .3, d));
}`,P=new Set,F=new Set,I=0,L=0;function R(e){if(I=0,F.size>0||e-L>=31.333333333333336){let t=Math.min(.1,(e-L)/1e3);L=e;for(let e of P)e(t)}z()}function z(){!I&&P.size>0&&!document.hidden&&(I=requestAnimationFrame(R))}typeof document<`u`&&document.addEventListener(`visibilitychange`,z);function B(e,t,n){let r=e.createProgram();for(let[i,a]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,n]]){let t=e.createShader(i);e.shaderSource(t,a),e.compileShader(t),e.attachShader(r,t),e.deleteShader(t)}if(e.bindAttribLocation(r,0,`a_at`),e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS))return e.deleteProgram(r),null;let i=new Map;return{program:r,at:t=>(i.has(t)||i.set(t,e.getUniformLocation(r,t)),i.get(t))}}function V({scene:e,seed:t=1,still:n=!1,className:r,enter:i,redraw:a}){let o=D.useRef(null);return D.useEffect(()=>{let r=o.current,s=r?.parentElement;if(!r||!s)return;let c=!n&&!matchMedia(`(prefers-reduced-motion: reduce)`).matches,l=3+t*1.7%5,u=!1,d={x:0,y:0,open:0,toX:0,toY:0,toOpen:0},f={x:0,y:0,age:-1},p=null,m=null,h=null,g=null,_=null,v=0,y=1,b=()=>{if(!p||!m||!h||p.isContextLost())return;let n=r.getBoundingClientRect(),a=Math.min(1,Math.max(0,(window.innerHeight-n.top)/(window.innerHeight+n.height)));p.viewport(0,0,r.width,r.height);for(let{program:n,at:i}of[m,h])p.useProgram(n),p.uniform2f(i(`u_size`),r.clientWidth,r.clientHeight),p.uniform1f(i(`u_time`),l),p.uniform1f(i(`u_scroll`),a),p.uniform1f(i(`u_kind`),M[e]),p.uniform1f(i(`u_seed`),t);p.useProgram(m.program),p.uniform1f(m.at(`u_ratio`),y),p.disable(p.BLEND),p.bindBuffer(p.ARRAY_BUFFER,g),p.vertexAttribPointer(0,2,p.FLOAT,!1,0,0),p.drawArrays(p.TRIANGLES,0,3),p.useProgram(h.program),p.uniform3f(h.at(`u_pointer`),d.x,d.y,d.open),p.uniform3f(h.at(`u_ripple`),f.x,f.y,f.age),p.uniform1f(h.at(`u_enter`),i?.current??1),p.uniform1f(h.at(`u_dot`),1.7*y),p.enable(p.BLEND),p.bindBuffer(p.ARRAY_BUFFER,_),p.vertexAttribPointer(0,3,p.FLOAT,!1,0,0),p.drawArrays(p.POINTS,0,v)};a&&(a.current=b);let x=e=>{l+=e;let t=t=>1-Math.exp(-e*t);d.x+=(d.toX-d.x)*t(9),d.y+=(d.toY-d.y)*t(9),d.open+=(d.toOpen-d.open)*t(4),f.age>=0&&(f.age=f.age>N?-1:f.age+e),d.toOpen===0&&d.open<.01&&f.age<0&&F.delete(x),b()},S=()=>{u&&h&&c?(P.add(x),z()):(P.delete(x),F.delete(x))},C=()=>{y=Math.min(window.devicePixelRatio||1,1.5);let t=Math.max(1,Math.round(r.clientWidth*y)),n=Math.max(1,Math.round(r.clientHeight*y));if(r.width===t&&r.height===n&&v>0||(r.width=t,r.height=n,!p||!h))return;let i=j(r.clientWidth,e===`sea`||e===`news`?5:3);v=i.length/3,p.bindBuffer(p.ARRAY_BUFFER,_),p.bufferData(p.ARRAY_BUFFER,i,p.STATIC_DRAW),b()},w=()=>{h||(!(p=r.getContext(`webgl`,{antialias:!1,alpha:!1,powerPreference:`low-power`}))||p.isContextLost()?r.hidden=!0:(m=B(p,te,ne),h=B(p,`${k}
${A}`,re),!m||!h?(r.hidden=!0,m=h=null):(g=p.createBuffer(),p.bindBuffer(p.ARRAY_BUFFER,g),p.bufferData(p.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),p.STATIC_DRAW),_=p.createBuffer(),p.enableVertexAttribArray(0),p.blendFunc(p.SRC_ALPHA,p.ONE_MINUS_SRC_ALPHA),C())))},T=new IntersectionObserver(([e])=>{e?.isIntersecting&&(w(),S())},{rootMargin:`100% 0px`}),E=new IntersectionObserver(([e])=>{u=e?.isIntersecting??!1,S()});T.observe(r),E.observe(r);let D=new ResizeObserver(C);D.observe(r);let O=e=>{e.preventDefault(),P.delete(x),F.delete(x),r.hidden=!0};r.addEventListener(`webglcontextlost`,O);let I,L=e=>{clearTimeout(I);let t=r.getBoundingClientRect();d.toX=e.clientX-t.left,d.toY=e.clientY-t.top,d.open<.05&&(d.x=d.toX,d.y=d.toY),d.toOpen=1,P.has(x)&&F.add(x)},R=e=>{L(e),f.x=d.toX,f.y=d.toY,f.age=0},V=e=>{clearTimeout(I),e.pointerType===`mouse`?d.toOpen=0:I=setTimeout(()=>{d.toOpen=0},ee)},H=s.closest(`[data-air-hover]`)??s;return c&&(H.addEventListener(`pointermove`,L),H.addEventListener(`pointerdown`,R),H.addEventListener(`pointercancel`,V),H.addEventListener(`pointerleave`,V)),()=>{clearTimeout(I),P.delete(x),F.delete(x),T.disconnect(),E.disconnect(),D.disconnect(),r.removeEventListener(`webglcontextlost`,O),H.removeEventListener(`pointermove`,L),H.removeEventListener(`pointerdown`,R),H.removeEventListener(`pointercancel`,V),H.removeEventListener(`pointerleave`,V),p&&m&&h&&(p.deleteProgram(m.program),p.deleteProgram(h.program),p.deleteBuffer(g),p.deleteBuffer(_)),m=h=null}},[e,t,n]),O.jsx(`canvas`,{ref:o,className:r?`air-canvas ${r}`:`air-canvas`,"aria-hidden":`true`})}var H;function U(){let e=D.useRef(null),[t]=D.useState(()=>t=>{e.current&&e.current!==t&&H?.unobserve(e.current),e.current=t,t&&!t.hasAttribute(`data-shown`)&&typeof IntersectionObserver==`function`&&function(e){(H??=new IntersectionObserver((e,t)=>{for(let n of e)!n.isIntersecting&&n.boundingClientRect.bottom>0||(n.target.setAttribute(`data-shown`,``),t.unobserve(n.target))},{rootMargin:`0px 0px -8% 0px`})).observe(e)}(t)});return t}function W({children:e,className:t,order:n=0,kind:r=`rise`}){let i=U();return O.jsx(`div`,{ref:i,className:t,"data-reveal":r,style:{"--order":n},children:e})}function G(){let[e,t]=D.useState(!1);return D.useLayoutEffect(()=>t(typeof IntersectionObserver==`function`&&!matchMedia(`(prefers-reduced-motion: reduce)`).matches),[]),D.useEffect(()=>{let e=matchMedia(`(prefers-reduced-motion: reduce)`),n=()=>t(!e.matches);return e.addEventListener(`change`,n),()=>e.removeEventListener(`change`,n)},[]),e}function K(e){let t=[],n=(e,n)=>{if(!e)return;let r=t[t.length-1];r&&r.strong===n?r.text+=e:t.push({text:e,strong:n})},r=0;for(let t of e.matchAll(/\*([^*]+)\*/g))n(e.slice(r,t.index),!1),n(t[1],!0),r=t.index+t[0].length;return n(e.slice(r),!1),t}var q=e=>K(e).map(e=>e.text).join(``);function J(e){let t=[[]];for(let n of K(e))n.text.split(` `).forEach((e,r)=>{r>0&&t.push([]),e&&t[t.length-1].push({text:e,strong:n.strong})});return t.filter(e=>e.length>0)}var Y=e=>/[\u3040-\u30ff\u3400-\u9fff]/.test(e),X=e=>e.map((e,t)=>e.strong&&e.text===`Nokbot`?O.jsx(m,{},t):e.strong?O.jsx(`em`,{children:e.text},t):O.jsx(D.Fragment,{children:e.text},t));function Z({text:e,as:t=`h2`,id:n,className:r=`section-title`}){let i=U(),a=Y(e)?[K(e)]:J(e);return O.jsx(t,{ref:i,id:n,className:r,"data-reveal":`title`,"aria-label":q(e),children:O.jsx(`span`,{"aria-hidden":`true`,children:a.map((t,n)=>O.jsxs(D.Fragment,{children:[n>0&&` `,O.jsx(`span`,{className:`t-word`,"data-line":Y(e)||void 0,style:{"--i":n},children:O.jsx(`span`,{children:X(t)})})]},n))})})}function ie({src:e,poster:t,label:n,words:r,className:i}){let a=D.useRef(null),[o,s]=D.useState(!1),[d,f]=D.useState(!1),[p,m]=D.useState(!0);return D.useEffect(()=>{let e=a.current;if(!e||typeof IntersectionObserver!=`function`)return;let t=new IntersectionObserver(t=>{t.every(e=>!e.isIntersecting)&&e.pause()},{threshold:.2});return t.observe(e),()=>t.disconnect()},[]),O.jsxs(`div`,{className:u(`relative overflow-hidden`,i),children:[O.jsx(`video`,{ref:a,src:e,poster:t,muted:p,playsInline:!0,preload:`none`,controls:d,"aria-label":n,className:`block size-full object-cover`,onPlay:()=>{f(!0),s(!0)},onPause:()=>s(!1),onEnded:()=>f(!1),onVolumeChange:e=>m(e.currentTarget.muted)}),!o&&O.jsxs(`button`,{type:`button`,onClick:()=>{f(!0),a.current?.play()?.catch(()=>{})},disabled:!e,className:`absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center gap-2 rounded-full bg-black/75 py-3 pl-5 pr-6 text-[15px] font-bold text-white shadow-lg outline-none transition-transform hover:scale-105 focus-visible:ring-2 focus-visible:ring-white disabled:opacity-50`,children:[O.jsx(l,{"aria-hidden":!0,className:`size-5 fill-current`}),r?r.play:`Play`]}),O.jsxs(`button`,{type:`button`,onClick:()=>m(e=>!e),className:`absolute right-3 top-3 flex cursor-pointer items-center gap-1.5 rounded-full bg-black/75 px-3 py-1.5 text-[12px] font-semibold text-white outline-none focus-visible:ring-2 focus-visible:ring-white`,children:[p?O.jsx(E,{"aria-hidden":!0,className:`size-3.5`}):O.jsx(c,{"aria-hidden":!0,className:`size-3.5`}),p?r?r.unmute:`Unmute`:r?r.mute:`Mute`]})]})}var ae={plugins:w,editor:g,design:S,mcp:f,board:b,files:i,colours:d,agents:s,takeover:o,free:v};function Q({name:e}){let t=ae[e];return O.jsx(`span`,{className:`news-icon`,"aria-hidden":`true`,children:O.jsx(t,{size:20,strokeWidth:1.75})})}var $=[{key:`plugins`,tag:`new`},{key:`editor`,tag:`new`},{key:`design`,tag:`new`},{key:`mcp`,tag:`new`},{key:`board`,tag:`new`},{key:`files`,tag:`new`},{key:`colours`,tag:`new`},{key:`agents`,tag:`beta`},{key:`takeover`,tag:`beta`},{key:`free`,tag:`beta`}],oe=[`editor`,`plugins`,`design`,`mcp`,`free`];function se(){let{t:e}=p();return O.jsx(`section`,{className:`news`,id:`news`,"aria-labelledby":`news-title`,children:O.jsxs(`div`,{className:`air-row`,children:[O.jsx(`header`,{className:`air-heading`,children:O.jsx(Z,{id:`news-title`,text:e(`news.title`)})}),O.jsxs(`div`,{className:`news-cloth air-ground-news`,children:[O.jsx(V,{scene:`news`,seed:5}),O.jsx(`ul`,{className:`news-row`,children:oe.map(t=>{let n=$.find(e=>e.key===t).tag;return O.jsx(`li`,{children:O.jsxs(`a`,{href:`./news#${t}`,children:[O.jsx(Q,{name:t}),O.jsxs(`span`,{className:`news-text`,children:[O.jsx(`small`,{children:e(`news.tag.${n}`)}),O.jsx(`strong`,{children:e(`news.${t}.title`)}),O.jsx(`span`,{children:e(`news.${t}.text`)}),O.jsxs(`em`,{children:[e(`news.explore`),` `,O.jsx(a,{size:13,"aria-hidden":`true`})]})]})]})},t)})})]})]})})}export{Z as a,V as c,ie as i,se as n,W as o,Q as r,G as s,$ as t};