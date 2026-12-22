const unions = [
{name:"Keady Credit Union", logo:"assets/keady-logo.svg", place:"Keady", address:"20 Main Street, Keady, BT60 3SU", phone:"028 3753 1752", url:"https://www.keadycu.com/"},
{name:"Slieve Gullion Credit Union", logo:"assets/slieve-gullion-logo.webp", place:"Forkhill", address:"Main Street, Forkhill, BT35 9SQ", phone:"028 3088 8768", url:"https://secure.slievegullioncu.com/content.asp?section=267"},
{name:"Armagh Credit Union", logo:"assets/armagh-logo.webp", place:"Armagh", address:"3 Russell Street, Armagh, BT61 9AA", phone:"028 3752 3681", url:"https://armaghcu.com/"},
{name:"Newtownhamilton Credit Union", logo:"assets/newtownhamilton-logo.webp", place:"Newtownhamilton", address:"12–14 The Square, Newtownhamilton, BT35 0AA", phone:"028 3087 8484", url:"https://nthcu.com/"},
{name:"Crossmaglen Credit Union", logo:"assets/crossmaglen-logo.webp", place:"Crossmaglen", address:"40 Cardinal O’Fiaich Square, Crossmaglen, BT35 9HQ", phone:"028 3086 1176", url:"https://crossmaglencu.com/"},
{name:"Portadown Credit Union", logo:"assets/portadown-logo.webp", place:"Portadown", address:"26 Market Street, Portadown, BT62 3LD", phone:"028 3833 5104", url:"https://portadowncu.com/"}
];

const grid = document.getElementById('members-grid');
const search = document.getElementById('member-search');
const locationSelect = document.getElementById('member-location');
const count = document.getElementById('member-count');
const reset = document.getElementById('reset-members');
const partnerLogos = document.getElementById('partner-logos');
const mapsUrl = u => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(u.name + ' ' + u.address + ', United Kingdom');
const telLink = u => '+44' + u.phone.replace(/\D/g, '').slice(1);
for (const u of [...unions].sort((a,b)=>a.place.localeCompare(b.place))) {
  const option = document.createElement('option');
  option.value = u.place; option.textContent = u.place;
  locationSelect.append(option);
}
function renderMembers() {
  const q=search.value.trim().toLowerCase();
  const place=locationSelect.value;
  const visible=unions.filter(u=>(!place||u.place===place)&&[u.name,u.place,u.address].some(v=>v.toLowerCase().includes(q)));
  count.textContent=visible.length+' of '+unions.length+' credit unions';
  grid.innerHTML=visible.length ? visible.map(u=>`<article class="member-card"><a class="member-logo" href="${u.url}" aria-label="Visit ${u.name} website" target="_blank" rel="noopener noreferrer"><img src="${u.logo}" alt="" loading="lazy"></a><div class="member-information"><h3>${u.name}</h3><p class="location">${u.address}</p><a class="phone" href="tel:${telLink(u)}">${u.phone}</a></div><div class="member-links"><a class="map-link" href="${mapsUrl(u)}" target="_blank" rel="noopener noreferrer" aria-label="View ${u.name} on Google Maps"><span class="map-pin" aria-hidden="true"></span>Google Maps</a><a class="visit-link" href="${u.url}" target="_blank" rel="noopener noreferrer" aria-label="Visit ${u.name} website">Visit website</a></div></article>`).join('') : '<div class="no-results"><h3>No credit unions found</h3><p>Try another town or credit union name, or select Show all.</p></div>';
  reset.disabled=!q&&!place;
}
partnerLogos.innerHTML=unions.map((u,i)=>`<button type="button" class="partner-logo" data-member="${i}" aria-label="Find ${u.name} in Join Today"><img src="${u.logo}" alt="${u.name} logo"><span>${u.name}</span></button>`).join('');
partnerLogos.addEventListener('click',e=>{
  const b=e.target.closest('[data-member]');if(!b)return;
  search.value='';locationSelect.value=unions[Number(b.dataset.member)].place;renderMembers();
  document.getElementById('members').scrollIntoView({block:'start'});
  locationSelect.focus({preventScroll:true});
});
search.addEventListener('input',renderMembers);
locationSelect.addEventListener('change',renderMembers);
reset.addEventListener('click',()=>{search.value='';locationSelect.value='';renderMembers();search.focus()});
renderMembers();

const menu=document.querySelector('.menu'),nav=document.querySelector('#nav');
function closeMenu(){menu.setAttribute('aria-expanded','false');nav.classList.remove('open')}
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')==='true';menu.setAttribute('aria-expanded',String(!open));nav.classList.toggle('open',!open)});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeMenu();menu.focus()}});
const navLinks=[...nav.querySelectorAll('a[href^="#"]')];
if('IntersectionObserver' in window){
  const observer=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){navLinks.forEach(a=>{if(a.hash==='#'+entry.target.id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})}}},{rootMargin:'-22% 0px -60% 0px'});
  navLinks.forEach(a=>{const section=document.querySelector(a.hash);if(section)observer.observe(section)});
}

const story=document.getElementById('partnership-story');
const readStory=document.getElementById('read-story');
function openDeepStory(){if(location.hash==='#partnership-story')story.open=true}
readStory.addEventListener('click',()=>{story.open=true});
document.getElementById('close-story').addEventListener('click',()=>{story.open=false;readStory.focus()});
window.addEventListener('hashchange',openDeepStory);
openDeepStory();

const photoDialog=document.getElementById('photo-dialog');
const closePhoto=photoDialog.querySelector('.dialog-close');
let photoTrigger=null;
document.querySelectorAll('[data-photo]').forEach(button=>button.addEventListener('click',()=>{
  photoTrigger=button; photoDialog.showModal();closePhoto.focus();
}));
closePhoto.addEventListener('click',()=>photoDialog.close());
photoDialog.addEventListener('click',e=>{if(e.target===photoDialog)photoDialog.close()});
photoDialog.addEventListener('close',()=>{if(photoTrigger)photoTrigger.focus()});
