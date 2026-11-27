// A. Page switching: show the section that matches the #hash in the URL
const pages = ['home','governance','donate'];
function route(){
  const name = pages.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'home';
  pages.forEach(p => document.getElementById(p).classList.toggle('show', p === name));
  document.querySelectorAll('nav a').forEach(a => a.classList.toggle('active', a.dataset.page === name));
  window.scrollTo(0,0);
}
window.addEventListener('hashchange', route);
route();

// B. Governance: click a bar to open or close its description
document.querySelectorAll('.tier').forEach(t => {
  t.addEventListener('click', () => {
    const open = t.getAttribute('aria-expanded') === 'true';
    t.setAttribute('aria-expanded', String(!open));
    t.querySelector('.plus').textContent = '+';
  });
});

// C. Copy account name + small toast message
function toast(msg){
  const el = document.getElementById('toast');
  el.textContent = msg; el.classList.add('on');
  setTimeout(() => el.classList.remove('on'), 2200);
}
document.getElementById('copyBtn').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText('UITM PRIVATE EDUCATION SDN BHD'); toast('Account name copied'); }
  catch(e){ toast('Copy failed. Select the name and copy it manually.'); }
});

// D. Footer year
document.getElementById('yr').textContent = new Date().getFullYear();