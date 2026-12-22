const unions = [
{name:"Keady Credit Union", logo:"assets/keady-logo.svg", place:"Keady", address:"20 Main Street, Keady, BT60 3SU", phone:"028 3753 1752", url:"https://www.keadycu.com/"},
{name:"Slieve Gullion Credit Union", logo:"assets/slieve-gullion-logo.webp", place:"Forkhill", address:"Main Street, Forkhill, BT35 9SQ", phone:"028 3088 8768", url:"https://secure.slievegullioncu.com/content.asp?section=267"},
{name:"Armagh Credit Union", logo:"assets/armagh-logo.webp", place:"Armagh", address:"3 Russell Street, Armagh, BT61 9AA", phone:"028 3752 3681", url:"https://armaghcu.com/"},
{name:"Newtownhamilton Credit Union", logo:"assets/newtownhamilton-logo.webp", place:"Newtownhamilton", address:"12–14 The Square, Newtownhamilton, BT35 0AA", phone:"028 3087 8484", url:"https://nthcu.com/"},
{name:"Crossmaglen Credit Union", logo:"assets/crossmaglen-logo.webp", place:"Crossmaglen", address:"40 Cardinal O’Fiaich Square, Crossmaglen, BT35 9HQ", phone:"028 3086 1176", url:"https://crossmaglencu.com/"},
{name:"Portadown Credit Union", logo:"assets/portadown-logo.webp", place:"Portadown", address:"26 Market Street, Portadown, BT62 3LD", phone:"028 3833 5104", url:"https://portadowncu.com/"}
];
document.getElementById('members-grid').innerHTML=unions.map(u=>`<article class="member-card">${u.logo ? `<div class="member-logo"><img src="${u.logo}" alt="" loading="lazy"></div>` : ""}<div class="member-top"><span class="pin" aria-hidden="true">⌖</span><span class="meta">${u.place}</span></div><h3>${u.name}</h3><p>${u.address}</p><a class="phone" href="tel:+44${u.phone.replace(/\D/g,'').slice(1)}">${u.phone}</a><div class="member-links"><a href="${u.url}" target="_blank" rel="noopener noreferrer">Visit website</a><a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(u.name+' '+u.address)}" target="_blank" rel="noopener noreferrer">Directions</a></div></article>`).join('');
const menu=document.querySelector('.menu'),nav=document.querySelector('#nav');
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')==='true';menu.setAttribute('aria-expanded',String(!open));nav.classList.toggle('open',!open)});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{menu.setAttribute('aria-expanded','false');nav.classList.remove('open')}));
document.querySelector('a[href="#partnership-story"]').addEventListener('click',()=>{document.querySelector('#partnership-story').open=true});
