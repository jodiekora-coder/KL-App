// KL dictation helper. An iPad home-screen app (a standalone web app) can't use Safari's speech recognition:
// iPadOS blocks the microphone there, so Dictate always failed with "not allowed". In that case, and after any
// "not allowed" error, the Dictate button opens the text box with the keyboard instead, so the keyboard's own mic key works.
window.KLDictate=(function(){
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition||null;
  const ios=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  const standalone=navigator.standalone===true||(!!window.matchMedia&&matchMedia('(display-mode: standalone)').matches);
  const api={
    SR:(SR&&!(ios&&standalone))?SR:null,
    // speech recognition refused (mic or Siri blocked): use the keyboard from now on
    block(){api.SR=null},
    denied(err){return err==='not-allowed'||err==='service-not-allowed'||err==='audio-capture'},
    // open the box with the cursor at the end, so the keyboard (and its mic key) comes up
    keyboard(ta,hint,lead,after){
      try{ta.focus({preventScroll:true})}catch(e){ta.focus()}
      try{const n=ta.value.length;ta.setSelectionRange(n,n)}catch(e){}
      try{ta.scrollIntoView({block:'center',behavior:'smooth'})}catch(e){}
      if(hint)hint.textContent=(lead?lead+' ':'')+'Tap the 🎤 key on the keyboard (bottom row, beside the space bar) and speak. Tap it again when you’re finished.'+(after?' '+after:'')}
  };
  return api})();
