/* EDIT THESE VALUES to update the invitation. */
const invitation = {
  groom: 'Sarath', bride: 'Saranya',
  weddingDateLong: '31 August 2026', weddingDateHero: 'Monday · 31 August 2026', weddingDateLarge: '31 · 08 · 2026', weddingDateShort: '31 AUGUST 2026',
  weddingTime: '11:40 AM to 12:15 PM', weddingVenue: 'ANJU AUDITORIUM<br>UCHAKKADA, POOVAR',
  weddingMap: 'https://maps.app.goo.gl/FpiEfP8m5b1dNghc8?g_st=atm',
  receptionDateShort: '31 AUGUST 2026', receptionVenue: 'SREE BALAKRISHNA AUDITORIUM<br>THIRUMALA',
  receptionMap: 'https://maps.app.goo.gl/seo8r8WHNNZpbHGc6?g_st=atm',
  // The wedding time in India Standard Time (UTC+05:30):
  countdownTarget: '2026-08-31T11:40:00+05:30'
};

document.querySelectorAll('[data-copy]').forEach((node) => { const value = invitation[node.dataset.copy]; if (value) node.innerHTML = value; });
document.querySelector('#weddingMap').href = invitation.weddingMap;
document.querySelector('#receptionMap').href = invitation.receptionMap;

const opening = document.querySelector('#opening');
const audio = document.querySelector('#backgroundMusic');
const soundToggle = document.querySelector('#soundToggle');
let opened = false;
function toggleSound(forcePlay = false) {
  if (audio.paused || forcePlay) audio.play().catch(() => {}); else audio.pause();
  setTimeout(() => { const playing = !audio.paused; soundToggle.classList.toggle('is-playing', playing); soundToggle.setAttribute('aria-pressed', playing); soundToggle.setAttribute('aria-label', playing ? 'Pause background music' : 'Play background music'); }, 50);
}
function openInvite() { if (opened) return; opened = true; opening.classList.add('is-open'); soundToggle.classList.add('visible'); toggleSound(true); }
opening.addEventListener('click', openInvite); opening.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') openInvite(); }); soundToggle.addEventListener('click', () => toggleSound());

const revealObserver = new IntersectionObserver((entries) => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); revealObserver.unobserve(entry.target); } }), { threshold: .14 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

function updateTimer() {
  const remaining = Math.max(0, new Date(invitation.countdownTarget) - new Date());
  const units = { days: Math.floor(remaining / 86400000), hours: Math.floor(remaining / 3600000) % 24, minutes: Math.floor(remaining / 60000) % 60, seconds: Math.floor(remaining / 1000) % 60 };
  Object.entries(units).forEach(([key, value]) => document.querySelector('#' + key).textContent = String(value).padStart(key === 'days' ? 3 : 2, '0'));
}
updateTimer(); setInterval(updateTimer, 1000);

const canvas = document.querySelector('#scratchCanvas'); const card = document.querySelector('#scratchCard'); const context = canvas.getContext('2d'); let drawing = false, scratched = false;
function setCanvas() { const dpr = Math.max(window.devicePixelRatio || 1, 1); canvas.width = canvas.clientWidth * dpr; canvas.height = canvas.clientHeight * dpr; context.scale(dpr, dpr); context.fillStyle = '#9a683c'; context.fillRect(0,0,canvas.clientWidth,canvas.clientHeight); context.globalCompositeOperation = 'destination-out'; }
function scratch(event) { if (!drawing || scratched) return; const rect = canvas.getBoundingClientRect(); const point = event.touches ? event.touches[0] : event; context.beginPath(); context.arc(point.clientX - rect.left, point.clientY - rect.top, 24, 0, Math.PI * 2); context.fill(); checkScratch(); }
function checkScratch() { const pixels = context.getImageData(0,0,canvas.width,canvas.height).data; let clear = 0; for(let i=3;i<pixels.length;i+=72) if(pixels[i] === 0) clear++; if(clear / (pixels.length/72) > .32) finishScratch(); }
function finishScratch() { if (scratched) return; scratched = true; card.classList.add('is-scratched'); canvas.style.transition='opacity .7s'; canvas.style.opacity='0'; burstPetals(); }
setCanvas(); window.addEventListener('resize', () => { if (!scratched) setCanvas(); });
canvas.addEventListener('pointerdown', e => { drawing=true; canvas.setPointerCapture(e.pointerId); scratch(e); }); canvas.addEventListener('pointermove', scratch); ['pointerup','pointercancel','pointerleave'].forEach(type => canvas.addEventListener(type, () => drawing=false));
function burstPetals() { const host=document.querySelector('#petals'); for(let i=0;i<34;i++){const petal=document.createElement('i'); petal.className='petal'; petal.style.left=(18+Math.random()*64)+'%'; petal.style.setProperty('--fall-time',(2.7+Math.random()*2.3)+'s'); petal.style.setProperty('--drift',(-130+Math.random()*260)+'px'); petal.style.setProperty('--rotation',(Math.random()*250)+'deg'); petal.style.animationDelay=(Math.random()*.55)+'s'; host.appendChild(petal); setTimeout(()=>petal.remove(),6000);}}
