const btn=document.getElementById('menu'),nav=document.getElementById('nav');
function setMenu(open){nav.classList.toggle('open',open);btn.setAttribute('aria-expanded',open);btn.textContent=open?'Close':'Menu'}
btn.addEventListener('click',()=>setMenu(!nav.classList.contains('open')));
nav.addEventListener('click',e=>{if(e.target.tagName==='A')setMenu(false)});
