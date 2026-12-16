/* Pointer, keyboard, screen navigation and deterministic editorial states. */
(() => {
  const {$,state}=Atlas,params=new URLSearchParams(location.search),shot=params.get('shot');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;let quietMotion=reduced;
  function motion(){document.body.classList.toggle('reduced',quietMotion);$('motion').textContent=`Motion ${quietMotion?'off':'on'}`;$('motion').setAttribute('aria-pressed',String(quietMotion));}motion();
  function scale(){const factor=Math.min(innerWidth/1280,innerHeight/720);$('app').style.transform=`translate(-50%,-50%) scale(${factor})`;}addEventListener('resize',scale);scale();
  document.querySelectorAll('.picture').forEach(p=>p.addEventListener('pointerdown',event=>{if(event.button!==0)return;const box=p.getBoundingClientRect();Atlas.feedback(Atlas.tap(p.dataset.side,(event.clientX-box.left)/box.width*600,(event.clientY-box.top)/box.height*570));}));
  const hint=()=>{const d=Atlas.hint();if(d)Atlas.pulseHint(d);};
  const next=()=>{if(state.status==='playing')return;const id=state.status==='complete'?(state.scene+1)%18:state.scene;Atlas.start(state.mode==='daily'?Atlas.dailyScene():id);$('result').hidden=true;Atlas.draw();};
  $('hint').onclick=hint;$('next').onclick=next;
  $('restart').onclick=()=>{Atlas.start(state.scene);$('result').hidden=true;Atlas.draw();};
  $('atlas-button').onclick=Atlas.map;$('map-button').onclick=Atlas.map;$('result-map').onclick=Atlas.map;
  $('resume').onclick=()=>{state.screen='play';Atlas.draw();if(state.status!=='playing')Atlas.result();};
  $('sound').onclick=()=>{const on=Atlas.toggleSound();$('sound').textContent=`♪ Sound ${on?'on':'off'}`;$('sound').setAttribute('aria-pressed',String(on));$('sound').setAttribute('aria-label',`Turn sound ${on?'off':'on'}`);if(on)Atlas.sound('hint');};
  $('motion').onclick=()=>{quietMotion=!quietMotion;motion();};
  let cursor={x:300,y:285,side:'a'};
  function keyboardCursor(){document.querySelectorAll('.keyboard-cursor').forEach(n=>n.remove());const node=document.createElement('span');node.className='keyboard-cursor';node.style.left=`${cursor.x/6}%`;node.style.top=`${cursor.y/5.7}%`;$(`marks-${cursor.side}`).append(node);}
  addEventListener('keydown',e=>{
    if(e.altKey||e.ctrlKey||e.metaKey)return;
    if(e.key==='Tab'&&!$('result').hidden){const controls=[$('next'),$('result-map')];const at=controls.indexOf(document.activeElement);e.preventDefault();controls[(at+1)%2].focus();return;}
    if(e.key.toLowerCase()==='h'){e.preventDefault();hint();}
    if(e.key.toLowerCase()==='n'&&state.screen==='play')next();
    if(e.key==='Escape'){if(state.screen==='play')Atlas.map();else{$('resume').click();}}
    if(state.screen!=='play'||state.status!=='playing')return;
    if(e.key.startsWith('Arrow')){e.preventDefault();const delta=e.shiftKey?2:10;cursor.x=Math.max(10,Math.min(590,cursor.x+({'ArrowLeft':-delta,'ArrowRight':delta}[e.key]||0)));cursor.y=Math.max(10,Math.min(560,cursor.y+({'ArrowUp':-delta,'ArrowDown':delta}[e.key]||0)));keyboardCursor();}
    if(e.key===' '&&document.activeElement===$('panels')){e.preventDefault();cursor.side=cursor.side==='a'?'b':'a';keyboardCursor();}
    if(e.key==='Enter'&&document.activeElement===$('panels')){e.preventDefault();Atlas.feedback(Atlas.tap(cursor.side,cursor.x,cursor.y));keyboardCursor();}
  });
  const id=Math.min(17,Math.max(0,Math.floor(Number(params.get('scene'))||0))),mode=params.get('mode');Atlas.start(mode==='daily'?Atlas.dailyScene():id,Atlas.modes[mode]?mode:'campaign');
  if(shot==='cover'){Atlas.start(15,'campaign');Object.assign(state,{found:[0,3,5],streak:3,time:72});}
  if(shot==='expert'){Atlas.start(14,'timed');Object.assign(state,{found:[1,4,6,7],streak:4,time:27,hints:2});}
  if(shot==='map'){state.stars={0:3,1:3,2:2,3:3,4:3,5:2,6:3,7:2,8:3,9:2,10:3,11:2,12:2,13:3,14:2};}
  if(shot==='complete'){Atlas.start(17,'campaign');Object.assign(state,{found:[0,1,2,3,4,5,6,7],streak:5,time:54,status:'complete',misses:1});state.stars[17]=3;}
  Atlas.draw();if(shot==='map')Atlas.map();if(shot==='complete')Atlas.result();
  // Fixed screenshot clocks do not alter gameplay rules or pointer handling.
  let last=performance.now();setInterval(()=>{const now=performance.now(),dt=(now-last)/1000;last=now;if(!shot){const ended=Atlas.tick(dt);Atlas.hud();if(ended)Atlas.result();}},200);
  window.atlasTest={snapshot:()=>JSON.parse(JSON.stringify(state)),scene:()=>Atlas.scenes[state.scene],tap:(side,x,y)=>{const e=Atlas.tap(side,x,y);Atlas.feedback(e);return e;},hint:()=>{const d=Atlas.hint();if(d)Atlas.pulseHint(d);return d;}};
})();
