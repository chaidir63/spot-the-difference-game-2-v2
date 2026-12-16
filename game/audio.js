/* Tiny locally synthesized sound palette; no audio download is needed. */
(() => {
  let context,enabled=false;
  function sound(kind){if(!enabled)return;try{context??=new (window.AudioContext||window.webkitAudioContext)();context.resume();const now=context.currentTime;const notes=kind==='find'?[660,880,1100]:kind==='hint'?[523,784]:kind==='complete'?[523,659,784,1047]:[180,120];notes.forEach((hz,i)=>{const osc=context.createOscillator(),gain=context.createGain();osc.type=kind==='miss'?'triangle':'sine';osc.frequency.value=hz;gain.gain.setValueAtTime(0,now+i*.075);gain.gain.linearRampToValueAtTime(.065,now+i*.075+.012);gain.gain.exponentialRampToValueAtTime(.001,now+i*.075+.22);osc.connect(gain);gain.connect(context.destination);osc.start(now+i*.075);osc.stop(now+i*.075+.23);});}catch{}}
  Atlas.sound=sound;Atlas.toggleSound=()=>enabled=!enabled;
})();
