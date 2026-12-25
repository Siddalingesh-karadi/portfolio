(function(){var r=document.documentElement,t;try{t=localStorage.getItem('theme')}catch(e){}
r.dataset.theme=t||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');
document.addEventListener('click',function(e){if(e.target.id!=='theme')return;r.dataset.theme=r.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem('theme',r.dataset.theme)}catch(x){}})})();