const API = 'http://localhost:4000/api/items';

async function fetchItems(){
  const res = await fetch(API);
  if(!res.ok) return console.error('Error cargando items');
  const items = await res.json();
  renderItems(items);
}

function renderItems(items){
  const list = document.getElementById('itemsList');
  list.innerHTML = '';
  items.forEach(it => {
    const li = document.createElement('li');
    li.className = 'item';
    li.innerHTML = `<div class="meta"><strong>${escapeHtml(it.title)}</strong><small>${escapeHtml(it.description)}</small></div>
                    <div><button data-id="${it.id}">Eliminar</button></div>`;
    list.appendChild(li);
  });
}

function escapeHtml(str){
  if(!str) return '';
  return str.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
}

document.getElementById('addBtn').addEventListener('click', async ()=>{
  const title = document.getElementById('title').value.trim();
  const description = document.getElementById('description').value.trim();
  if(!title) return alert('El título es requerido');
  const res = await fetch(API, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({ title, description })
  });
  if(res.ok){
    document.getElementById('title').value='';
    document.getElementById('description').value='';
    fetchItems();
  } else {
    const err = await res.json();
    alert('Error: ' + (err.error || 'unknown'));
  }
});

document.getElementById('itemsList').addEventListener('click', async (e)=>{
  if(e.target.tagName !== 'BUTTON') return;
  const id = e.target.dataset.id;
  if(!confirm('¿Eliminar item?')) return;
  const res = await fetch(API + '/' + id, { method: 'DELETE' });
  if(res.ok) fetchItems();
  else alert('Error eliminando');
});

// Initial load
fetchItems();



/*primer carrusel el de texto*/
let marqueeContent = document.getElementById('marquee-content');
let currentIndex = 0;
const items = marqueeContent.getElementsByClassName('marquee-item');
const itemCount = items.length;

function changemarquee(direction) {
    currentIndex += direction;
    if (currentIndex < 0) {
        currentIndex = itemCount - 1;
    } else if (currentIndex >= itemCount) {
        currentIndex = 0;
    }
    marqueeContent.style.transform = `translateX(-${currentIndex * 100}%)`;
}

function autoScroll() {
    changemarquee(1);
}

// Configurar el auto-scroll cada 5 segundos
let autoScrollInterval = setInterval(autoScroll, 5000);

// Detener el auto-scroll al hacer clic en un botón y reiniciar el temporizador
document.querySelector('.prev').addEventListener('click', function() {
    clearInterval(autoScrollInterval);
    autoScrollInterval = setInterval(autoScroll, 5000);
});

document.querySelector('.next').addEventListener('click', function() {
    clearInterval(autoScrollInterval);
    autoScrollInterval = setInterval(autoScroll, 5000);
});


let currentSlide = 0;

function changeSlide(direction) {
    const slides = document.querySelectorAll('.slide');
    currentSlide = (currentSlide + direction + slides.length) % slides.length;

    document.querySelector('.slides').style.transform = `translateX(-${currentSlide * 100}%)`;
}

setInterval(() => {
    changeSlide(1);
}, 5000); // Cambia de imagen cada 5 segundos

/*ajuste para que la barra se oculte*/
let lastScrollTop = 0;
const topBar = document.getElementById('top-bar');
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', function() {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    if (scrollTop > lastScrollTop) {
        // Scroll hacia abajo, oculta la barra superior
        topBar.style.top = '-40px'; // Ajusta este valor según la altura de la barra
        navbar.style.top = '0';
    } else {
        // Scroll hacia arriba, muestra la barra superior
        topBar.style.top = '0';
        navbar.style.top = '40px'; // Ajusta para mantener la barra de navegación justo debajo de la superior
    }
    lastScrollTop = scrollTop;
});


