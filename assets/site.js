(() => {
  const root=document.documentElement;
  const system=matchMedia('(prefers-color-scheme: dark)');
  const themeButton=document.querySelector('.theme-toggle');
  const themeColor=document.querySelector('meta[name=theme-color]');
  const choices=document.querySelectorAll('[data-theme-choice]');
  const readTheme=()=>{
    try { return localStorage.getItem('aitia-theme') || 'light'; }
    catch { return 'light'; }
  };
  let preference=readTheme();
  function applyTheme() {
    const dark=preference==='dark' || (preference==='system' && system.matches);
    root.dataset.theme=dark?'dark':'light';
    if(themeColor) themeColor.content=dark?'#111213':'#fafaf8';
    themeButton?.setAttribute('aria-label',dark?'Switch to light mode':'Switch to dark mode');
    choices.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.themeChoice===preference)));
  }
  function chooseTheme(value) {
    preference=value;
    applyTheme();
    try { localStorage.setItem('aitia-theme',value); } catch {}
  }
  applyTheme();
  system.addEventListener('change',()=>{if(preference==='system') applyTheme()});
  themeButton?.addEventListener('click',()=>chooseTheme(root.dataset.theme==='dark'?'light':'dark'));
  choices.forEach(button=>button.addEventListener('click',()=>chooseTheme(button.dataset.themeChoice)));

  const menu=document.querySelector('.mobile-menu');
  const menuButton=document.querySelector('.menu-toggle');
  const masthead=document.querySelector('.masthead');
  if(menu && menuButton && masthead) {
    function setOpen(open) {
      menu.hidden=!open;
      menuButton.setAttribute('aria-expanded',String(open));
      menuButton.setAttribute('aria-label',open?'Close navigation menu':'Open navigation menu');
      menuButton.textContent=open?'Close':'Menu';
      if(open) menu.scrollTop=0;
    }
    menuButton.addEventListener('click',()=>setOpen(menu.hidden));
    document.addEventListener('keydown',event=>{
      if(event.key==='Escape' && !menu.hidden) {
        setOpen(false);
        menuButton.focus();
      }
    });
    document.addEventListener('focusin',event=>{
      if(!menu.hidden && !masthead.contains(event.target)) setOpen(false);
    });
    document.addEventListener('click',event=>{
      if(!menu.hidden && !menuButton.contains(event.target) &&
          (!menu.contains(event.target) || event.target.closest('a'))) setOpen(false);
    });
    matchMedia('(max-width: 760px)').addEventListener('change',()=>setOpen(false));
    // Returning with the Back button can restore an open menu and an old colour theme.
    window.addEventListener('pageshow',event=>{
      if(event.persisted) {
        setOpen(false);
        preference=readTheme();
        applyTheme();
      }
    });
  }
  document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());
  const date=document.querySelector('[data-letter-date]');if(date)date.textContent=new Date().toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'});
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      }
    }, { threshold: 0.2 });
    document.querySelectorAll('.graphic').forEach(graphic => observer.observe(graphic));
  }
  // The server renders every answer as an ordinary anchor target.
  const guide=document.querySelector('.decision-guide .decisions');
  if (guide) {
    const tabs=[...guide.querySelectorAll('a')];
    const panels=tabs.map(tab=>document.getElementById(tab.hash.slice(1)));
    guide.setAttribute('role','tablist');
    guide.setAttribute('aria-labelledby','decision-title');
    guide.setAttribute('aria-orientation','vertical');
    function choose(index){
      tabs.forEach((tab,i)=>{
        tab.tabIndex=i===index?0:-1;
        tab.setAttribute('aria-selected',String(i===index));
        panels[i].hidden=i!==index;
      });
    }
    tabs.forEach((tab,i)=>{
      tab.setAttribute('role','tab');
      tab.setAttribute('aria-controls',panels[i].id);
      panels[i].setAttribute('role','tabpanel');
      panels[i].setAttribute('aria-labelledby',tab.id);
      panels[i].tabIndex=0;
      tab.addEventListener('click',event=>{
        event.preventDefault();
        choose(i);
      });
      tab.addEventListener('keydown',event=>{
        const next={ArrowDown:(i+1)%tabs.length,ArrowUp:(i+tabs.length-1)%tabs.length,Home:0,End:tabs.length-1,' ':i}[event.key];
        if (next===undefined) return;
        event.preventDefault();
        choose(next);
        tabs[next].focus();
      });
    });
    choose(Math.max(0,tabs.findIndex(tab=>tab.hash===location.hash)));
  }
  const form=document.querySelector('#brief-form');
  if(form){const message=form.querySelector('[name=message]');const counter=form.querySelector('#message-count');message.addEventListener('input',()=>counter.textContent=String(message.value.length));const service=new URLSearchParams(location.search).get('service');
    const select = form.elements.namedItem('service');
    if (service && [...select.options].some(option=>option.value===service)) select.value=service;
    form.addEventListener('input',()=> {
      document.querySelector('.draft-preview').hidden = true;
      document.querySelector('#form-status').textContent = '';
    });
    form.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;const data=new FormData(form);const text=`AITIA MEDIA — PROJECT BRIEF\n\nName: ${data.get('name')}\nWork email: ${data.get('email')}\nCompany: ${data.get('company')||'Not provided'}\nService: ${data.get('service')||'Let’s discuss'}\n\n${data.get('message')}`;const preview=document.querySelector('.draft-preview');const emailLink = document.querySelector('#email-brief');
    const recipient = emailLink.getAttribute('href').split('?')[0];
    emailLink.href = recipient + '?subject=' + encodeURIComponent('Project enquiry: ' + data.get('service')) + '&body=' + encodeURIComponent(text);
    preview.hidden=false;preview.querySelector('textarea').value=text;document.querySelector('#form-status').textContent='Your brief is ready. Open the email draft to review and send it.';document.querySelector('#copy-brief').onclick=async()=>{try{await navigator.clipboard.writeText(text);document.querySelector('#form-status').textContent='Brief copied. Paste it into an email or LinkedIn message.'}catch{const textarea=preview.querySelector('textarea');textarea.focus();textarea.select();document.querySelector('#form-status').textContent='Select and copy the brief below, then send it on LinkedIn.'}};preview.scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
    });
  }
})();
