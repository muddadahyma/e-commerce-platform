// Basic interactivity: mobile toggle, search suggestions and simple cart count
document.addEventListener('DOMContentLoaded', () => {
const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');
const searchInput = document.getElementById('search-input');
const suggestions = document.getElementById('search-suggestions');


if(menuToggle && mobileMenu){
menuToggle.addEventListener('click', ()=> mobileMenu.classList.toggle('open'));
}


const sampleSuggestions = ['smartphone', 'headphones', 'laptop', 'books', 'running shoes'];
if(searchInput){
searchInput.addEventListener('input', (e)=>{
const q = e.target.value.trim().toLowerCase();
if(!q){ suggestions.innerHTML = ''; suggestions.style.display='none'; return; }
const matches = sampleSuggestions.filter(s => s.includes(q)).slice(0,5);
suggestions.innerHTML = matches.map(m => `<div class="sugg">${m}</div>`).join('');
suggestions.style.display = matches.length ? 'block' : 'none';
});


suggestions.addEventListener('click', (ev)=>{
if(ev.target.classList.contains('sugg')){
searchInput.value = ev.target.textContent;
suggestions.innerHTML=''; suggestions.style.display='none';
document.getElementById('search-form').submit();
}
});
}


// Simple cart counter demo
const cartCountEl = document.getElementById('cart-count');
let cartCount = 2; // demo
if(cartCountEl) cartCountEl.textContent = cartCount;
});
