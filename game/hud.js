/* HUD and screen rendering. The simulation remains in game-state.js. */
(() => {
  const $=id=>document.getElementById(id),state=Atlas.state;let toastTimer;
  const typeNames={missing:'Missing',added:'Added',recolored:'Close hue',moved:'Small shift',resized:'Resized',pattern:'Pattern / count'};
  function hud(){
    const s=Atlas.scenes[state.scene],chapter=Atlas.chapters[s.chapter];
    $('chapter-chip').textContent=`${['I','II','III','IV'][s.chapter]} · ${chapter.name.toUpperCase()}`;
    $('scene-number').textContent=`${String(s.id+1).padStart(2,'0')} / 18`;$('scene-name').textContent=s.name;
    $('mode-label').textContent=Atlas.modes[state.mode].name.toUpperCase();
    $('remaining').textContent=`${8-state.found.length} LEFT`;
    $('pips').innerHTML=Array.from({length:8},(_,i)=>`<span class="pip ${i<state.found.length?'done':''}">${i<state.found.length?'✓':i+1}</span>`).join('');
    $('pips').setAttribute('aria-label',`${state.found.length} of 8 found`);
    $('streak').textContent=state.streak;$('misses').textContent=state.misses;$('hints').textContent=state.hints;
    $('hint').disabled=state.hints===0||state.status!=='playing';
    const zen=state.mode==='zen',seconds=Math.ceil(state.time);
    $('timer').textContent=zen?'∞':`${String(Math.floor(seconds/60)).padStart(2,'0')}:${String(seconds%60).padStart(2,'0')}`;
    $('time-label').textContent=zen?'TAKE YOUR TIME':'TIME LEFT';
    $('time-fill').style.width=zen?'100%':`${100*state.time/Atlas.modes[state.mode].seconds}%`;
    document.querySelector('.timer-box').classList.toggle('urgent',!zen&&seconds<=30);
    $('play-screen').hidden=state.screen!=='play';$('map-screen').hidden=state.screen!=='map';
  }
  function draw(){
    const s=Atlas.scenes[state.scene];for(const side of ['a','b']){Atlas.paintScene($(`scene-${side}`),s,side);$(`marks-${side}`).replaceChildren();}markers();hud();
  }
  function place(node,point){node.style.left=`${point.x/6}%`;node.style.top=`${point.y/5.7}%`;}
  function markers(freshId){
    for(const side of ['a','b']){
      const root=$(`marks-${side}`);root.querySelectorAll('.marker,.hint-ring').forEach(n=>n.remove());
      for(const id of state.found){const d=Atlas.scenes[state.scene].differences[id],node=document.createElement('span');node.className=`marker${id===freshId?' new':''}`;place(node,d[side]);root.append(node);}
    }
  }
  function toast(message,error=false){clearTimeout(toastTimer);$('toast').textContent=message;$('toast').className=`visible${error?' error':''}`;toastTimer=setTimeout(()=>$('toast').className='',2000);}
  function pulseHint(d){for(const side of ['a','b']){const node=document.createElement('span');node.className='hint-ring';place(node,d[side]);$(`marks-${side}`).querySelectorAll('.hint-ring').forEach(n=>n.remove());$(`marks-${side}`).append(node);setTimeout(()=>node.remove(),3200);}toast('Look inside the glowing circles · both pictures');Atlas.sound('hint');hud();}
  function feedback(event){
    if(event.type==='find'){
      markers(event.difference.id);
      for(const side of ['a','b'])for(let i=0;i<10;i++){const node=document.createElement('span');node.className='particle';place(node,event.difference[side]);node.style.setProperty('--dx',`${Math.cos(i*.628)*52}px`);node.style.setProperty('--dy',`${Math.sin(i*.628)*52}px`);$(`marks-${side}`).append(node);setTimeout(()=>node.remove(),700);}
      toast(`${typeNames[event.difference.type]} · ${event.difference.object}`);Atlas.sound('find');
      if(event.complete){Atlas.sound('complete');setTimeout(result,500);}
    }else if(event.type==='miss'){
      const node=document.createElement('span');node.className='wrong-marker';node.textContent='×';place(node,event);$(`marks-${event.side}`).append(node);setTimeout(()=>node.remove(),900);
      $('panels').classList.remove('shake');void $('panels').offsetWidth;$('panels').classList.add('shake');
      document.querySelector('.bottom-bar').classList.add('penalty');setTimeout(()=>document.querySelector('.bottom-bar').classList.remove('penalty'),600);
      toast(state.mode==='zen'?'No change here · take another look':'−5 seconds · take another look',true);Atlas.sound('miss');
      if(state.time===0&&state.mode!=='zen'){state.status='expired';result();}
    }hud();
  }
  function map(){
    $('result').hidden=true;state.screen='map';
    document.querySelector('.mode-strip').innerHTML=[['campaign','❖','18 scenes · collect stars'],['timed','◷','90 seconds · beat the clock'],['zen','∞','No clock · just curiosity'],['daily','☼','A new place every day']].map(([id,icon,copy])=>`<button class="mode ${state.mode===id?'selected':''}" data-mode="${id}" aria-pressed="${state.mode===id}"><span class="mode-symbol">${icon}</span><span><b>${Atlas.modes[id].name}</b><small>${copy}</small></span></button>`).join('');
    document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{Atlas.start(b.dataset.mode==='daily'?Atlas.dailyScene():state.scene,b.dataset.mode);map();});
    $('chapters').replaceChildren();
    Atlas.chapters.forEach((chapter,c)=>{
      const row=document.createElement('div');row.className='chapter-row';row.innerHTML=`<div class="chapter-info"><span class="chapter-order">${['I','II','III','IV'][c]}</span><div><h2>${chapter.name}</h2><p>${chapter.subtitle}</p><div class="difficulty" aria-label="Difficulty ${c+1} of 4">${'◆'.repeat(c+1)}${'◇'.repeat(3-c)} · ${[43,38,33,29][c]}px details</div></div></div>`;
      Atlas.scenes.filter(s=>s.chapter===c).forEach(s=>{
        const b=document.createElement('button');b.className='scene-node';b.setAttribute('aria-label',`${s.id+1}. ${s.name}, ${state.stars[s.id]||0} stars. Play ${Atlas.modes[state.mode].name}`);
        b.innerHTML=`<canvas width="600" height="570" aria-hidden="true"></canvas><span class="node-number">${String(s.id+1).padStart(2,'0')}</span><span class="node-name">${s.name}</span><span class="node-bottom"><span class="node-stars">${'★'.repeat(state.stars[s.id]||0)}${'☆'.repeat(3-(state.stars[s.id]||0))}</span><span>8 CHANGES</span></span>`;
        Atlas.paintScene(b.querySelector('canvas'),s,'a');b.onclick=()=>{Atlas.start(state.mode==='daily'?Atlas.dailyScene():s.id);$('result').hidden=true;draw();};row.append(b);
      });$('chapters').append(row);
    });
    $('total-stars').textContent=`${Object.values(state.stars).reduce((a,b)=>a+b,0)} / 54 ★`;hud();
  }
  function result(){
    if(state.screen!=='play'||!['complete','expired'].includes(state.status))return;
    const won=state.status==='complete',count=won?state.stars[state.scene]:0;
    $('result-stars').textContent=won?'★'.repeat(count)+'☆'.repeat(3-count):'◷';
    $('result-title').textContent=won?'A little more observant.':'A few details slipped away.';
    $('result-copy').textContent=won?`All 8 changes found in ${Atlas.scenes[state.scene].name}. Another little world is waiting.`:`${8-state.found.length} still hidden. Try again, or choose Zen to take your time.`;
    $('result-stats').innerHTML=`<span><b>${state.found.length} / 8</b> found</span><span><b>${state.misses}</b> misses</span><span><b>${3-state.hints}</b> hints used</span>`;
    $('next').textContent=won?(state.scene===17?'Begin a new journey ↗':'Next little world ↗  N'):'Try this scene again ↺';
    $('result').hidden=false;$('next').focus();
  }
  Object.assign(Atlas,{$,hud,draw,toast,markers,feedback,pulseHint,map,result});
})();
