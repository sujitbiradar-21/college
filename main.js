const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const root = document.documentElement.style;
root.setProperty('--navy', C.colors.navy); root.setProperty('--navy2', C.colors.navy2); root.setProperty('--accent', C.colors.accent);

document.title = C.name;
$('logo').textContent = C.short; $('cname').textContent = C.name; $('ctag').textContent = C.tagline;
$('applyTop').href = C.applyUrl; $('ctaB').href = C.applyUrl;
$('util').innerHTML = C.utility.map(([t,u]) => `<a href="${esc(u)}">${esc(t)}</a>`).join('');
$('menu').innerHTML = C.menu.map(([t,items]) => `<li><a href="#">${esc(t)}${items.length?' ▾':''}</a>${items.length?`<div class="dd">${items.map(([a,u])=>`<a href="${esc(u)}">${esc(a)}</a>`).join('')}</div>`:''}</li>`).join('');
$('notices').innerHTML = C.notices.map(n => `<a href="#">● ${esc(n)}</a>`).join('');
$('hero').innerHTML = C.slides.map(([h,p,g],i) => { const [a,b]=g.split(','); return `<div class="slide${i?'':' on'}" style="background:linear-gradient(120deg,${a},${b})"><div><div class="wrap"><h2>${esc(h)}</h2><p>${esc(p)}</p></div></div></div>`; }).join('');
$('dots').innerHTML = C.slides.map((_,i) => `<button class="${i?'':'on'}" aria-label="Slide ${i+1}"></button>`).join('');
$('stats').innerHTML = C.stats.map(([n,l]) => `<div class="stat"><b>${esc(n)}</b><span>${esc(l)}</span></div>`).join('');
$('admit').textContent = C.admit;
$('courses').innerHTML = C.courses.map(([i,t,s]) => `<a class="course" href="#"><i>${i}</i><h3>${esc(t)}</h3><p>${esc(s)}</p></a>`).join('');
$('vision').textContent = C.vision;
$('mission').innerHTML = C.mission.map(m => `<li>${esc(m)}</li>`).join('');
$('news').innerHTML = C.news.map(([d,t,p]) => `<div class="card"><div class="img"></div><div><small>${esc(d)}</small><h4>${esc(t)}</h4><p>${esc(p)}</p><a href="#">Read More →</a></div></div>`).join('');
$('tms').innerHTML = C.testimonials.map(([n,d,q]) => `<div class="t"><p>“${esc(q)}”</p><b>${esc(n)}</b><span>${esc(d)}</span></div>`).join('');
$('ctaT').textContent = C.ctaText;
$('fname').textContent = C.name; $('faddr').textContent = C.address; $('fcontact').textContent = C.contact;
$('fl1').innerHTML = C.quick.map(([t,u]) => `<li><a href="${esc(u)}">${esc(t)}</a></li>`).join('');
$('fl2').innerHTML = C.accred.map(([t,u]) => `<li><a href="${esc(u)}">${esc(t)}</a></li>`).join('');
$('copy').textContent = `© ${new Date().getFullYear()} ${C.name}. All rights reserved.`;
$('float').innerHTML = C.social.map(([s,u,t]) => `<a href="${esc(u)}" title="${esc(t)}">${esc(s)}</a>`).join('');

/* slider */
const slides = [...document.querySelectorAll('.slide')], dots = [...document.querySelectorAll('#dots button')];
let cur = 0, timer;
function go(i){ slides[cur].classList.remove('on'); dots[cur].classList.remove('on'); cur = (i+slides.length)%slides.length; slides[cur].classList.add('on'); dots[cur].classList.add('on'); }
function auto(){ clearInterval(timer); timer = setInterval(()=>go(cur+1), 5000); }
dots.forEach((d,i)=>d.onclick=()=>{go(i);auto();}); auto();

/* mobile nav */
$('burger').onclick = () => $('nav').classList.toggle('open');
document.querySelectorAll('#menu>li').forEach(li => li.firstElementChild.addEventListener('click', e => { if(innerWidth<=900 && li.querySelector('.dd')){ e.preventDefault(); li.classList.toggle('sub'); } }));

/* welcome popup (admission notice) – set C.popup to enable */
if (C.popup) { $('mt').textContent = C.popup[0]; $('mb').textContent = C.popup[1]; $('modal').classList.add('on'); }
$('mx').onclick = () => $('modal').classList.remove('on');
