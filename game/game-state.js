/* State transitions contain no drawing or DOM operations. */
(() => {
  const modes={campaign:{name:'Campaign',seconds:180},timed:{name:'Timed',seconds:90},zen:{name:'Zen',seconds:Infinity},daily:{name:'Daily',seconds:150}};
  let stars={};try{stars=JSON.parse(localStorage.getItem('atlas-stars-v2')||'{}');}catch{}
  const state={scene:0,mode:'campaign',found:[],hints:3,misses:0,streak:0,time:180,status:'playing',screen:'play',stars,hintId:null};
  function start(id,mode=state.mode){Object.assign(state,{scene:id,mode,found:[],hints:3,misses:0,streak:0,time:modes[mode].seconds,status:'playing',screen:'play',hintId:null});}
  function tap(side,x,y){
    if(state.status!=='playing'||state.screen!=='play')return {type:'ignored'};
    const scene=Atlas.scenes[state.scene];
    // Tapping an already circled answer is harmless.
    if(scene.differences.some(d=>state.found.includes(d.id)&&Math.hypot(x-d[side].x,y-d[side].y)<d.radius))return {type:'ignored'};
    const d=Atlas.hit(scene,state.found,side,x,y);
    if(!d){state.misses++;state.streak=0;state.time=Math.max(0,state.time-5);return {type:'miss',x,y,side};}
    state.found.push(d.id);state.streak++;state.hintId=null;
    if(state.found.length===8){state.status='complete';const earned=Math.max(1,3-(state.misses>2?1:0)-(state.hints<2?1:0));state.stars[state.scene]=Math.max(earned,state.stars[state.scene]||0);try{localStorage.setItem('atlas-stars-v2',JSON.stringify(state.stars));}catch{}}
    return {type:'find',difference:d,complete:state.status==='complete'};
  }
  function hint(){if(state.hints===0||state.status!=='playing'||state.screen!=='play')return null;const d=Atlas.nextHint(Atlas.scenes[state.scene],state.found);if(d){state.hints--;state.hintId=d.id;}return d;}
  function tick(seconds){if(state.screen==='play'&&state.status==='playing'&&state.mode!=='zen'){state.time=Math.max(0,state.time-seconds);if(state.time===0){state.status='expired';return true;}}return false;}
  function dailyScene(date=new Date()){const key=Number(date.toISOString().slice(0,10).replaceAll('-',''));return Math.floor(Atlas.rng(key)()*18);}
  Object.assign(Atlas,{state,modes,start,tap,hint,tick,dailyScene});
})();
