const galleryImages = [
  { src: "imagenes/barberia1.jpg", alt: "Interior de D' Vargas Barber Shop con sillones y espejos" },
  { src: "imagenes/barberia2.jpg", alt: "Barbero aplicando corte moderno a cliente" },
  { src: "imagenes/barberia3.jpg", alt: "Detalle de herramientas de barbería organizadas" },
  { src: "imagenes/barberia4.jpg", alt: "Corte de cabello con diseño urbano" },
  { src: "imagenes/barberia5.jpg", alt: "Área de espera cómoda con decoración" },
  { src: "imagenes/barberia6.jpg", alt: "Tratamiento capilar y mascarillas" },
  { src: "imagenes/barberia7.jpg", alt: "Recorte de barba profesional" },
  { src: "imagenes/barberia8.jpg", alt: "Detalle de logo y vajilla del local" }
];
const servicesData = [
  { title: "Corte de cabello", description: "Clásico y moderno: estilistas capacitados para todo tipo de cabello y estilos." },
  { title: "Cerquillo", description: "Marcado y definición de la línea del cabello con técnicas precisas." },
  { title: "Afeitado tradicional", description: "Afeitado con navaja, toalla caliente y productos profesionales." },
  { title: "Recorte de barba y bigote", description: "Perfilado, mantenimiento y diseños personalizados." },
  { title: "Depilación de cejas", description: "Modelado y limpieza de cejas con productos hipoalergénicos." },
  { title: "Diseños y cortes urbanos", description: "Líneas artísticas, figuras y estilos a la moda." },
  { title: "Tratamientos faciales", description: "Mascarillas faciales para higiene y nutrición de la piel." }
];
const serviceCategories = new Set(["Cortes", "Afeitado", "Tratamientos"]); 
const sections = new Map();
function generateGallery() {
  let html = '<section class="hero card" aria-labelledby="galeria-title"><div><h2 id="galeria-title">Galería</h2><p style="color:var(--muted); margin-top:0.25rem;">Imágenes representativas del local y servicios.</p><div class="gallery" role="list">';
  for (let i = 0; i < galleryImages.length; i++) { 
    html += `<img src="${galleryImages[i].src}" alt="${galleryImages[i].alt}" role="listitem">`;
  }
  html += '</div></div><aside class="card" aria-labelledby="contacto-title"><h3 id="contacto-title">Reserva rápida</h3><p style="color:var(--muted); margin-top:0.25rem;">Reserva por WhatsApp o llena el formulario.</p><p style="margin:0.6rem 0;"><a class="whatsapp" href="https://wa.me/18492448658" target="_blank" rel="noopener noreferrer">📲 Reservar por WhatsApp</a></p><div style="margin-top:1rem;"><div style="display:flex; justify-content:space-between; align-items:center;"><div><div class="counter" aria-live="polite"><span id="clientes-counter">+0</span><small> clientes felices este mes</small></div><div style="color:var(--muted); font-size:0.85rem; margin-top:0.25rem;">Estadística aproximada — actualizable.</div></div></div></div></aside></section>';
  return html;
}
function generateAbout() {
  return '<section class="card" aria-labelledby="about-title"><h2 id="about-title">Sobre nosotros</h2><p><strong>D\' Vargas Barber Shop</strong> es un espacio dedicado al cuidado masculino y femenino, donde combinamos estilo, precisión y profesionalismo. Nuestro objetivo es ofrecer un servicio de calidad en un ambiente cómodo y acogedor para resaltar tu mejor versión.</p></section>';
}
function generateServices() {
  let html = '<section class="card services" aria-labelledby="servicios-title"><div style="display:flex; justify-content:space-between; align-items:center; gap:1rem"><h2 id="servicios-title">Servicios que ofrecemos</h2><div style="color:var(--muted); font-size:0.95rem;">Calidad garantizada</div></div><div class="service-grid" role="list">';
  let i = 0;
  while (i < servicesData.length) { 
    html += `<article class="service" role="listitem" aria-labelledby="s${i+1}"><h3 id="s${i+1}">${servicesData[i].title}</h3><p>${servicesData[i].description}</p></article>`;
    i++;
  }
  html += '</div></section>';
  return html;
}
function generateContact() {
  return '<section class="card" aria-labelledby="contact-title"><h2 id="contact-title">Reserva o contáctanos</h2><form action="#" method="post" novalidate aria-label="Formulario de contacto"><div><label for="nombre">Nombre completo</label><input type="text" id="nombre" name="nombre" required aria-required="true" placeholder="Tu nombre"></div><div><label for="email">Correo electrónico</label><input type="email" id="email" name="email" required aria-required="true" placeholder="tucorreo@ejemplo.com"></div><div><label for="mensaje">Mensaje</label><textarea id="mensaje" name="mensaje" rows="4" required aria-required="true" placeholder="Cuéntanos qué servicio deseas"></textarea></div><div style="display:flex; gap:0.6rem; align-items:center; margin-top:0.5rem;"><button type="submit" class="btn">Enviar</button><a href="https://wa.me/18492448658" target="_blank" rel="noopener noreferrer" class="btn whatsapp" style="background:#25d366; border:1px solid rgba(255,255,255,0.06);">Reservar por WhatsApp</a></div></form></section>';
}
sections.set('home', generateGallery);
sections.set('about', generateAbout);
sections.set('services', generateServices);
sections.set('contact', generateContact);
function changeSection(section) {
  const contentDiv = document.getElementById('content');
  if (!contentDiv) return; 

  switch (section) { 
    case 'home':
      contentDiv.innerHTML = sections.get('home')();
      initCounter();
      break;
    case 'about':
      contentDiv.innerHTML = sections.get('about')();
      break;
    case 'services':
      contentDiv.innerHTML = sections.get('services')();
      break;
    case 'contact':
      contentDiv.innerHTML = sections.get('contact')();
      initForm();
      break;
    default:
      contentDiv.innerHTML = '<p>Sección no encontrada.</p>';
  }
}
document.addEventListener('DOMContentLoaded', function() {
  changeSection('home');
  const navLinks = document.querySelectorAll('.nav-list a');
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const section = this.getAttribute('data-section');
      changeSection(section);
    });
  });
});
function initCounter() {
  const el = document.getElementById('clientes-counter');
  if (!el) return;
  const target = 120;
  const duration = 1700;
  let start = null;

  function step(timestamp) {
    if (!start) start = timestamp;
    const progress = Math.min((timestamp - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(eased * target);
    el.textContent = '+' + current;
    if (progress < 1) window.requestAnimationFrame(step);
    else el.textContent = '+' + target;
  }

  const obs = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        window.requestAnimationFrame(step);
        observer.disconnect();
      }
    });
  }, { threshold: 0.5 });
  obs.observe(el);
}

function initForm() {
  const form = document.querySelector('form[aria-label="Formulario de contacto"]');
  if (!form) return;
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    const live = document.createElement('div');
    live.setAttribute('role', 'status');
    live.setAttribute('aria-live', 'polite');
    live.style.position = 'absolute';
    live.style.left = '-9999px';
    live.textContent = 'Mensaje enviado. Gracias, nos pondremos en contacto.';
    document.body.appendChild(live);

    const submitBtn = form.querySelector('button[type="submit"]');
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Enviado ✓';
      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Enviar';
          }, 2200);
        }
      });
    }