'use strict';
(() => {
  const $ = id => document.getElementById(id);
  const {families, citation} = window.PHYBORA;
  const tabs = [...document.querySelectorAll('[data-family]')];
  const slider = $('mechanism');
  let family = 'elastic', strength = .45, yaw = -.66;
  const surface = (kind,x,y,t) => {
    if(kind==='elastic') return .45*x*x+.85*y*y+.14*(x**4+y**4)+3*t*(x-y)**2;
    if(kind==='sextic') {const e=.045-.039*t;return [x,y].reduce((s,u)=>s+u*u*((u*u-.58)**2+e),0);}
    if(kind==='pinned') return .14*(x*x+y*y)+(.12+.65*t)*(2-Math.cos(4*Math.PI*x)-Math.cos(4*Math.PI*y))+.11*(1-Math.cos(2*Math.PI*(x-y)));
    if(kind==='disordered') {let e=.18*(x*x+y*y);for(const [a,b,s] of [[.5,.4,.15],[-.4,.35,.1],[.2,-.55,.09],[-.65,-.4,.13]]){const g=Math.exp(-((x-a)**2+(y-b)**2)/s)-Math.exp(-(a*a+b*b)/s);e+=t*2.7*g*g;}return e;}
    const a=.65-1.6*t, offset=a<0?a*a/4:0;return x**4+a*x*x+y**4+a*y*y+2*offset;
  };
  // Educational two-coordinate energy illustrations, independent of the research implementation.
  function draw(canvas,kind,t,angle,isHero=false) {
    const box=canvas.getBoundingClientRect();if(!box.width||!box.height)return;
    const ratio=Math.min(window.devicePixelRatio||1,2),w=box.width,h=box.height;
    canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio);
    const ctx=canvas.getContext('2d');if(!ctx)return;ctx.setTransform(ratio,0,0,ratio,0,0);ctx.clearRect(0,0,w,h);
    const n=isHero?48:42,grid=[],cos=Math.cos(angle),sin=Math.sin(angle);let max=0,min=Infinity,best;
    for(let i=0;i<=n;i++){grid[i]=[];for(let j=0;j<=n;j++){const x=-1+2*i/n,y=-1+2*j/n,z=surface(kind,x,y,t);const point={x,y,z,rx:x*cos-y*sin,ry:x*sin+y*cos};grid[i][j]=point;if(z>max)max=z;if(z<min){min=z;best=point;}}}
    const span=Math.max(1e-8,max-min),scale=Math.min(w*.285,h*.71),base=h*.68,lift=h*.38;
    function project(p){const z=Math.log1p(3*(p.z-min)/span)/Math.log(4);return {x:w*.5+p.rx*scale,y:base+p.ry*scale*.41-z*lift,z};}
    const cells=[];for(let i=0;i<n;i++)for(let j=0;j<n;j++){const ps=[grid[i][j],grid[i+1][j],grid[i+1][j+1],grid[i][j+1]];cells.push({ps,depth:ps.reduce((s,p)=>s+p.ry,0)/4});}
    cells.sort((a,b)=>a.depth-b.depth);
    for(const cell of cells){const ps=cell.ps.map(project),z=ps.reduce((s,p)=>s+p.z,0)/4;
      const r=Math.round(13+120*z**3),g=Math.round(63+68*z),b=Math.round(68+45*z);
      ctx.beginPath();ps.forEach((p,i)=>i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y));ctx.closePath();ctx.fillStyle=`rgb(${r},${g},${b})`;ctx.fill();ctx.strokeStyle=`rgba(104,224,194,${isHero?.3:.24})`;ctx.lineWidth=isHero?.55:.45;ctx.stroke();
    }
    const mark=project(best);ctx.beginPath();ctx.arc(mark.x,mark.y,isHero?3:2.7,0,2*Math.PI);ctx.fillStyle='#f8b65b';ctx.fill();ctx.beginPath();ctx.arc(mark.x,mark.y,6,0,2*Math.PI);ctx.strokeStyle='#f8b65b70';ctx.lineWidth=1;ctx.stroke();
  }
  function redraw(){draw($('family-landscape'),family,strength,yaw);draw($('hero-landscape'),'sextic',.7,-.6,true);}
  function updateLevel(){const values=families[family].levels,index=strength<.33?0:strength>.66?2:1;$('mechanism-value').textContent=values[index];}
  function selectFamily(key,focus=false){family=key;strength=.45;slider.value='45';yaw=-.66;const info=families[key];for(const tab of tabs){const active=tab.dataset.family===key;tab.setAttribute('aria-selected',String(active));tab.tabIndex=active?0:-1;if(active&&focus)tab.focus();}
    $('family-panel').setAttribute('aria-labelledby','tab-'+key);$('family-name').textContent=info.name;$('family-type').textContent=info.type;$('family-description').textContent=info.description;$('mechanism-label').textContent=info.control;
    const details=$('family-details');details.replaceChildren();for(const [label,text] of [['Controls: ',info.controls],['Investigate: ',info.question]]){const p=document.createElement('p'),strong=document.createElement('strong');strong.textContent=label;p.append(strong,document.createTextNode(text));details.append(p);}
    $('family-landscape').setAttribute('aria-label',`Illustrative ${info.name.toLowerCase()} energy surface. Drag to rotate the view.`);updateLevel();draw($('family-landscape'),family,strength,yaw);
  }
  tabs.forEach((tab,index)=>{tab.addEventListener('click',()=>selectFamily(tab.dataset.family));tab.addEventListener('keydown',e=>{let next=index;if(e.key==='ArrowDown'||e.key==='ArrowRight')next=(index+1)%tabs.length;else if(e.key==='ArrowUp'||e.key==='ArrowLeft')next=(index-1+tabs.length)%tabs.length;else if(e.key==='Home')next=0;else if(e.key==='End')next=tabs.length-1;else return;e.preventDefault();selectFamily(tabs[next].dataset.family,true);});});
  slider.addEventListener('input',()=>{strength=Number(slider.value)/100;updateLevel();draw($('family-landscape'),family,strength,yaw);});
  $('reset-view').addEventListener('click',()=>selectFamily(family));
  let drag=null;const canvas=$('family-landscape');
  canvas.addEventListener('pointerdown',e=>{if(e.pointerType==='touch')return;drag={x:e.clientX,angle:yaw};canvas.setPointerCapture(e.pointerId);});
  canvas.addEventListener('pointermove',e=>{if(!drag)return;yaw=drag.angle+(e.clientX-drag.x)*.007;draw(canvas,family,strength,yaw);});
  for(const name of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(name,()=>drag=null);
  let timer;function toast(message){$('toast').textContent=message;$('toast').classList.add('visible');clearTimeout(timer);timer=setTimeout(()=>$('toast').classList.remove('visible'),2600);}
  async function copy(text){try{await navigator.clipboard.writeText(text);toast('Copied to clipboard');}catch{toast('Select and copy the text below.');}}
  $('copy-command').addEventListener('click',()=>copy($('clone-command').textContent));
  function updateCitation(){const selected=citation[$('citation-format').value];$('citation-text').textContent=selected.text;$('download-citation').href=selected.file;}
  $('citation-format').addEventListener('change',updateCitation);
  $('copy-citation').addEventListener('click',()=>copy(citation[$('citation-format').value].text));
  const menu=document.querySelector('.menu-toggle'),nav=$('navigation');
  menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open);});
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{menu.setAttribute('aria-expanded','false');nav.classList.remove('open');}));
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){menu.setAttribute('aria-expanded','false');nav.classList.remove('open');menu.focus();}});
  let resizeFrame;const ro=new ResizeObserver(()=>{cancelAnimationFrame(resizeFrame);resizeFrame=requestAnimationFrame(redraw);});ro.observe(canvas);ro.observe($('hero-landscape'));
  updateCitation();redraw();
})();
