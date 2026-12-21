// ============================================================
//  CAPÍTULOS
// ============================================================
const CAPITULOS = [
  {
    id: 'novia',
    emoji: '💍',
    nombre: 'El día que te pedí que fueras mi novia',
    descripcion: `Ese día no sé cuántas veces ensayé lo que iba a decirte, y al final me salió todo diferente jajaj. Estaba nervioso, el corazón a mil, pero cuando te miré supe que no había forma de que me dijeras que no... o eso esperaba. Ese momento lo cargo conmigo a todas partes. Fue el inicio de lo más bonito que me ha pasado.`,
    archivos: [
      { tipo: 'foto', src: 'fotos/dia que te pedi que fueras mi novia.jpeg' },
      { tipo: 'foto', src: 'fotos/dia que te pedi que fueras mi novia.jpeg.jpeg' },
      { tipo: 'foto', src: 'fotos/dia que te pedi que fueras mi novia.jpega.jpeg' },
      { tipo: 'foto', src: 'fotos/dia que te pedi que fueras mi novia.jpegaa.jpeg' },
      { tipo: 'foto', src: 'fotos/dia que te pedi que fueras mi noviaa.jpeg' },
    ]
  },
  {
    id: 'concierto',
    emoji: '🎵',
    nombre: 'Primer concierto juntos',
    descripcion: `¿Quién va a un concierto sin saberse ni una canción? Nosotros jajaj. Pero te juro que fue uno de los mejores ratos que hemos pasado. Cantando lo que nos inventábamos, bailando como si fuéramos los únicos ahí. Eso es lo que me gusta de ti, que con vos cualquier plan se convierte en algo que no quiero olvidar.`,
    archivos: [
      { tipo: 'foto',  src: 'fotos/primer concierto juntod.jpeg' },
      { tipo: 'video', src: 'videos/concierto juntos priero.mp4' },
    ]
  },
  {
    id: 'cumple',
    emoji: '🎂',
    nombre: 'Primer cumpleaños que te celebré',
    descripcion: `Quería que ese día fuera perfecto para vos. No sé si lo logré del todo, pero lo intenté con todo. Ver tu cara cuando llegaste, ese momento me quedó grabado. Ojalá pueda seguir celebrando cada año a tu lado, porque hacerte sentir especial es algo que nunca me va a cansar.`,
    archivos: [
      { tipo: 'foto',  src: 'fotos/primer cumpleaños juntos primero que te celebre .jpeg' },
      { tipo: 'video', src: 'videos/cumpleaños juntos.mp4' },
    ]
  },
  {
    id: 'regalo',
    emoji: '🎁',
    nombre: 'Primer regalo que te di',
    descripcion: `No era lo más caro del mundo, pero lo elegí pensando en vos, en lo que te gusta, en lo que te hace sonreír. Ese primer regalo fue el primero de muchos que quiero darte, no solo cosas materiales, sino momentos, tiempo, presencia. Que sepas que cada cosa que te doy viene con todo.`,
    archivos: [
      { tipo: 'foto', src: 'fotos/primer regalo que te di .jpeg' },
      { tipo: 'foto', src: 'fotos/primer regalo que te dii.jpeg' },
    ]
  },
  {
    id: 'tucasa',
    emoji: '🏠',
    nombre: 'Primera vez que fui a tu casa',
    descripcion: `Llegué nervioso, no lo voy a negar. Pero desde que entré me sentí bien, me sentí cómodo. Ver tu espacio, conocer tu mundo de más cerca... eso fue algo especial. Desde ese día me quedé con ganas de volver siempre. Y aquí estamos.`,
    archivos: [
      { tipo: 'foto', src: 'fotos/primer vez que fuy a tu casa.jpeg' },
      { tipo: 'foto', src: 'fotos/primer vez que fuy a tu casaa.jpeg' },
    ]
  },
  {
    id: 'viaje',
    emoji: '✨',
    nombre: 'Primer viaje — ver las luces juntos',
    descripcion: `Salir a explorar contigo es diferente a todo. Ver esas luces juntos, caminar sin prisa, perdernos un poco y reírnos de eso... esos momentos son los que más atesoro. El primer viaje juntos fue solo el comienzo. Quiero seguir conociéndome contigo en cada lugar nuevo que pisemos.`,
    archivos: [
      { tipo: 'foto',  src: 'fotos/primer viaje  ver luces juntos .jpeg' },
      { tipo: 'foto',  src: 'fotos/primer viaje  ver luces juntos s.jpeg.jpeg' },
      { tipo: 'foto',  src: 'fotos/primer viaje  ver luces juntoos .jpeg.jpeg' },
      { tipo: 'foto',  src: 'fotos/primer viaje  ver luces juntooos .jpeg.jpeg' },
      { tipo: 'video', src: 'videos/conociendo pueblitos.mp4' },
      { tipo: 'video', src: 'videos/conociento puebitos juntos.mp4' },
    ]
  },
  {
    id: 'rumba',
    emoji: '🕺',
    nombre: 'De rumba donde nos conocimos',
    descripcion: `Volver al lugar donde todo empezó pero esta vez contigo de mi mano fue raro y bonito al mismo tiempo. Pensé en ese primer momento que te vi y en todo lo que pasó después. La vida a veces te devuelve a los mismos lugares pero con personas completamente diferentes, y vos definitivamente cambiaste ese lugar para mí.`,
    archivos: [
      { tipo: 'foto', src: 'fotos/haciendo las cosas dondenos conocimos de rumba jaaj.jpeg' },
      { tipo: 'foto', src: 'fotos/haciendo las cosas dondenos conocimos de rumba jaaja.jpeg' },
    ]
  },
  {
    id: 'mascarillas',
    emoji: '🧖',
    nombre: 'Haciendo mascarillas juntos',
    descripcion: `Nadie me dijo que un plan tan random iba a ser de mis favoritos jajaj. Ahí estábamos los dos con la cara untada, riéndonos de nosotros mismos, y yo pensando que eso era exactamente lo que quería: esos momentos simples, cotidianos, contigo. Hermosa igual con todo eso en la cara, eso también hay que decirlo.`,
    archivos: [
      { tipo: 'foto', src: 'fotos/haciendo mascarillas juntos .jpeg' },
    ]
  },
  {
    id: 'bb',
    emoji: '🐾',
    nombre: 'Arrunchis y nuestra bb',
    descripcion: `Ella también es parte de esto. Ver cómo la querés, cómo la cuidan juntas, eso dice mucho de vos. Nuestra bebé nos une de una manera que no esperaba pero que agradezco un montón. Los tres hacemos un equipo muy bueno, y estos momentos juntos son de los más tiernos que tengo guardados.`,
    archivos: [
      { tipo: 'foto', src: 'fotos/arrunchis y nuestra bb.jpeg' },
      { tipo: 'foto', src: 'fotos/con nuestra bb.jpeg' },
    ]
  },
  {
    id: 'momentos',
    emoji: '🥰',
    nombre: 'Momentos que amo pasar contigo',
    descripcion: `No siempre tiene que ser algo grande para que sea especial. A veces es solo estar, sin hacer nada en particular, y aun así sentir que ese momento vale la pena guardarlo. Contigo hasta lo más normal se siente diferente. Estos son esos momentos, los que no planeamos pero que terminan siendo los que más recordamos.`,
    archivos: [
      { tipo: 'foto',  src: 'fotos/moemento que amo pasar contigo .jpeg' },
      { tipo: 'foto',  src: 'fotos/momentos que amo pasar contigo.jpeg' },
      { tipo: 'foto',  src: 'fotos/pasando tiempos juntos .jpeg' },
      { tipo: 'foto',  src: 'fotos/tiempo que pasamos juntos.jpeg' },
      { tipo: 'foto',  src: 'fotos/tiempo que pasamos juntoss.jpeg' },
      { tipo: 'video', src: 'videos/siguiendo tus locuras.mp4' },
    ]
  },
];

// Fotos portada = primera foto de cada capítulo
const FOTOS_PORTADA = CAPITULOS
  .map(c => c.archivos.find(a => a.tipo === 'foto'))
  .filter(Boolean)
  .slice(0, 6)
  .map(a => a.src);

// ============================================================
//  SLIDESHOW
// ============================================================
let slideActual = 0;
let intervaloSlide;
let slidesEl = [];

function iniciarSlideshow() {
  const container = document.querySelector('.slideshow-container');
  container.innerHTML = '';
  FOTOS_PORTADA.forEach((src, i) => {
    const div = document.createElement('div');
    div.classList.add('slide');
    if (i === 0) div.classList.add('active');
    div.style.backgroundImage = `url('${src}')`;
    container.appendChild(div);
  });
  slidesEl = document.querySelectorAll('.slide');
  intervaloSlide = setInterval(siguienteSlide, 4000);
}

function siguienteSlide() {
  slidesEl[slideActual].classList.remove('active');
  slideActual = (slideActual + 1) % slidesEl.length;
  slidesEl[slideActual].classList.add('active');
}

// ============================================================
//  NAVEGACIÓN
// ============================================================
function entrarRecuerdos() {
  clearInterval(intervaloSlide);
  const intro     = document.getElementById('intro-screen');
  const recuerdos = document.getElementById('recuerdos-screen');
  intro.style.transition = 'opacity 0.9s ease';
  intro.style.opacity = '0';
  setTimeout(() => {
    intro.classList.add('hidden');
    recuerdos.classList.remove('hidden');
    cargarCapitulos();
  }, 900);
}

function volverInicio() {
  document.getElementById('recuerdos-screen').classList.add('hidden');
  const intro = document.getElementById('intro-screen');
  intro.classList.remove('hidden');
  intro.style.opacity = '1';
  iniciarSlideshow();
}

// ============================================================
//  RENDER CAPÍTULOS
// ============================================================
function cargarCapitulos() {
  const contenedor = document.getElementById('capitulos');
  contenedor.innerHTML = '';

  CAPITULOS.forEach((cap, index) => {
    const pagina = document.createElement('div');
    pagina.classList.add('pagina');
    pagina.classList.add(index % 2 === 0 ? 'pagina-normal' : 'pagina-inversa');

    // — Lado texto —
    const ladoTexto = document.createElement('div');
    ladoTexto.classList.add('lado-texto');
    ladoTexto.innerHTML = `
      <span class="cap-emoji">${cap.emoji}</span>
      <h2 class="cap-nombre">${cap.nombre}</h2>
      <p class="cap-desc">${cap.descripcion}</p>
      <div class="cap-contador">${cap.archivos.length} ${cap.archivos.length === 1 ? 'recuerdo' : 'recuerdos'}</div>
    `;

    // — Lado media —
    const ladoMedia = document.createElement('div');
    ladoMedia.classList.add('lado-media');

    cap.archivos.forEach(archivo => {
      const item = document.createElement('div');
      item.classList.add('media-item');

      if (archivo.tipo === 'foto') {
        const img = document.createElement('img');
        img.src = archivo.src;
        img.alt = cap.nombre;
        img.loading = 'lazy';
        item.appendChild(img);
      } else {
        item.classList.add('es-video');
        const video = document.createElement('video');
        video.src = archivo.src;
        video.controls = true;
        video.playsInline = true;
        video.preload = 'metadata';
        video.style.width = '100%';

        const playBtn = document.createElement('div');
        playBtn.classList.add('play-btn');
        playBtn.innerHTML = '▶';

        // Ocultar overlay al dar play
        video.addEventListener('play', () => { playBtn.style.display = 'none'; });
        video.addEventListener('pause', () => { playBtn.style.display = 'flex'; });

        item.appendChild(video);
        item.appendChild(playBtn);

        // Click en overlay inicia reproducción
        playBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          video.play();
        });
      }

      // Click en foto abre modal; video se maneja con sus controles
      if (archivo.tipo === 'foto') {
        item.onclick = () => abrirModal('foto', archivo.src, cap.nombre, cap.descripcion);
      }

      ladoMedia.appendChild(item);
    });

    if (index % 2 === 0) {
      pagina.appendChild(ladoTexto);
      pagina.appendChild(ladoMedia);
    } else {
      pagina.appendChild(ladoMedia);
      pagina.appendChild(ladoTexto);
    }

    pagina.style.opacity = '0';
    pagina.style.transform = 'translateY(40px)';
    contenedor.appendChild(pagina);
  });

  // Animación scroll
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.transition = 'opacity 0.75s ease, transform 0.75s ease';
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });

  document.querySelectorAll('.pagina').forEach(p => observer.observe(p));
}

// ============================================================
//  MODAL (solo fotos)
// ============================================================
function abrirModal(tipo, src, nombre, descripcion) {
  const modal       = document.getElementById('modal');
  const modalImg    = document.getElementById('modal-img');
  const modalVideo  = document.getElementById('modal-video');
  const modalNombre = document.getElementById('modal-nombre');
  const modalDesc   = document.getElementById('modal-desc');

  modalImg.classList.add('hidden');
  modalVideo.classList.add('hidden');
  modalVideo.pause();

  if (tipo === 'foto') {
    modalImg.src = src;
    modalImg.classList.remove('hidden');
  } else {
    modalVideo.src = src;
    modalVideo.classList.remove('hidden');
    modalVideo.play();
  }

  modalNombre.textContent = nombre;
  modalDesc.textContent   = descripcion;
  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function cerrarModal(e) {
  if (e && e.target !== document.getElementById('modal') &&
      !e.target.classList.contains('modal-close')) return;
  document.getElementById('modal-video').pause();
  document.getElementById('modal').classList.add('hidden');
  document.body.style.overflow = '';
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') cerrarModal({ target: document.getElementById('modal') });
});

// ============================================================
//  MÚSICA
// ============================================================
let musicaIniciada = false;

function iniciarMusica() {
  if (musicaIniciada) return;
  const audio = document.getElementById('musica-fondo');
  audio.volume = 0.35;
  audio.play().then(() => {
    musicaIniciada = true;
    document.getElementById('btn-musica').textContent = '🎵';
  }).catch(() => {});
}

function toggleMusica() {
  const audio  = document.getElementById('musica-fondo');
  const btn    = document.getElementById('btn-musica');
  if (audio.paused) {
    audio.play();
    btn.textContent = '🎵';
    btn.classList.remove('muted');
  } else {
    audio.pause();
    btn.textContent = '🔇';
    btn.classList.add('muted');
  }
}

// ============================================================
iniciarSlideshow();

// Iniciar música al primer clic en cualquier parte
document.addEventListener('click', iniciarMusica, { once: true });
