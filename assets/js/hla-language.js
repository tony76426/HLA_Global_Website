(()=>{'use strict';
  // Legacy standalone pages have been consolidated into About HLA.
  document.querySelectorAll('a[href]').forEach(a=>{
    const href=a.getAttribute('href');
    if(!href)return;
    let url;try{url=new URL(href,location.href)}catch{return;}
    if(url.origin!==location.origin)return;
    const match=href.match(/^(.*\/)?(philosophy|approach)\.html(?:[?#].*)?$/);
    if(match)a.setAttribute('href',(match[1]||'')+'about.html#'+(match[2]==='philosophy'?'values':'method'));
  });

  const root=document.querySelector('.hla-language');if(!root)return;
  const button=root.querySelector('.hla-language-trigger'),panel=root.querySelector('.hla-language-panel');
  const close=(focus=false)=>{panel.hidden=true;button.setAttribute('aria-expanded','false');if(focus)button.focus()};
  button.addEventListener('click',()=>{const open=panel.hidden;panel.hidden=!open;button.setAttribute('aria-expanded',String(open))});
  document.addEventListener('click',e=>{if(!root.contains(e.target))close()});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden)close(true)});
  panel.querySelectorAll('a[data-lang]').forEach(a=>a.addEventListener('click',()=>{
    try{localStorage.setItem('hla-preferred-language',a.dataset.lang)}catch{}
  }));
  // Keep the requested language URL stable for users and search crawlers.
  // Language changes occur only through explicit selection in the language menu.
  const input=document.querySelector('#locale-site-search,#locale-insights-search');
  if(input){
    const rows=[...document.querySelectorAll('.locale-search-result,.locale-list-article')],empty=document.querySelector('#locale-no-results');
    const filter=()=>{
      const q=input.value.toLocaleLowerCase().trim();let count=0;
      rows.forEach(a=>{const text=(a.dataset.search||a.textContent).toLocaleLowerCase();const visible=!q||text.includes(q);a.hidden=!visible;if(visible)count++});
      if(empty)empty.hidden=count!==0;
    };
    input.addEventListener('input',filter);
    const q=new URLSearchParams(location.search).get('q');if(q){input.value=q;filter()}
  }
})();