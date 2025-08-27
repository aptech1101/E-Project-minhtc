// footer ticker
setInterval(()=>{ 
  const el=document.querySelector('[data-ticker]');
  if(!el) return;
  const now=new Date();
  el.textContent = now.toLocaleString();
},1000);

// visitor counter (fake/local)
(()=>{ 
  const key='vpv';
  const n = (parseInt(localStorage.getItem(key)||'0',10)+1);
  localStorage.setItem(key, String(n));
  const el=document.querySelector('[data-visitor-count]');
  if(el) el.textContent = n;
})();
