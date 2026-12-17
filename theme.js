// Applies the saved theme before the page paints. Stores only two short values on this device.
(function(){
  var MODES=['auto','light','dark'], ACCS=['blue','green','rose','violet'];
  function get(k,ok,d){try{var v=localStorage.getItem(k);if(v==='gold')v='green';return ok.indexOf(v)>=0?v:d}catch(e){return d}}
  var mq=window.matchMedia('(prefers-color-scheme: light)');
  function apply(){
    var m=get('gah-mode',MODES,'auto'), r=document.documentElement;
    var mode=m==='auto'?(mq.matches?'light':'dark'):m;
    r.dataset.mode=mode; r.dataset.acc=get('gah-acc',ACCS,'blue');
    var meta=document.querySelector('meta[name=theme-color]');
    if(meta)meta.content=mode==='light'?'#ffffff':'#121212';
  }
  window.gahTheme={MODES:MODES,ACCS:ACCS,apply:apply,get:function(){return{mode:get('gah-mode',MODES,'auto'),acc:get('gah-acc',ACCS,'blue')}},
    set:function(k,v){try{localStorage.setItem(k,v)}catch(e){}apply()}};
  if(mq.addEventListener)mq.addEventListener('change',apply);
  apply();
})();
