const heartContainer = document.getElementById('heart-container');

// Generador de corazones flotantes
function createHeart() {
  const heart = document.createElement('div');
  heart.classList.add('heart');
  heart.innerHTML = '❤️';
  heart.style.left = Math.random() * 100 + 'vw';
  heart.style.animationDuration = Math.random() * 2 + 3 + 's';
  heart.style.fontSize = Math.random() * 1 + 1 + 'rem';
  heart.style.opacity = Math.random() * 0.6 + 0.2;
  heartContainer.appendChild(heart);
  setTimeout(() => {
    heart.remove();
  }, 5000);
}
setInterval(createHeart, 400);


// Función para abrir sobres
function openLetter(id) {
  const envelope = document.querySelector(`.envelope-${id}`);
  envelope.classList.add('open');
  
  setTimeout(() => {
    const modal = document.getElementById(`modal-${id}`);
    modal.style.display = 'flex';
  }, 700);
}


// Función para cerrar modales
function closeModal(id) {
  const modal = document.getElementById(`modal-${id}`);
  modal.style.display = 'none';
  const envelope = document.querySelector(`.envelope-${id}`);
  envelope.classList.remove('open');
}


// Cerrar al hacer clic en el fondo gris externo
window.onclick = function(event) {
  if (event.target.className === 'modal') {
    event.target.style.display = 'none';
    document.querySelectorAll('.envelope').forEach(env => env.classList.remove('open'));
  }
}


// Reproductor de música incorporado
function toggleMusic() {
  const music = document.getElementById('bg-music');
  const icon = document.getElementById('music-icon');
  if (music.paused) {
    music.play();
    icon.innerHTML = '🎵';
    icon.style.animation = 'spin 2s linear infinite';
  } else {
    music.pause();
    icon.innerHTML = '🔇';
    icon.style.animation = 'none';
  }
}



const memories = {
  1: {
    image: "images/image1.jpeg",
    phrase: "Sé que el tiempo corre distinto para cada quien, pero sé que pronto el mapa volverá a cambiar y yo sigo guardando un espacio intacto para cuando el destino decida traerte de vuelta."
  },
  2: {
    image: "images/image2.jpeg",
    phrase: "Hay días que nos parecen insuficientes, donde las horas vuelan y sentimos que el tiempo no alcanza para cumplir nuestros sueños. Pero recuerda: no se trata de la cantidad de horas en el reloj, sino de la cantidad de vida, entrega y pasión que pones en cada minuto. Cada pequeño paso, por insignificante que parezca hoy, está construyendo el camino hacia tu éxito de mañana. Yo creo en ti"
  },
  3: {
    image: "images/cielo.jpeg",
    phrase: "No me caben suficientes palabras para dedicarte... Literalmente preferí mostrarte un pedazo de cielo, para que sepas en quien pienso antes de escribir sobre lugares amados..."
  },
  4: {
    image: "images/image4.jpeg",
    phrase: "Nunca desistas... Siempre tendrás alguien que ore por ti, te admire y se sienta orgulloso de la mujer que eres. Que confiará en todo lo que estás haciendo. Nunca he dudado de tu valentía para afrontar las cosas y la rigurosidad con la que defiendes tus metas. Happy Birthday sweetheart 💌"
  }
};


// Mostrar pantalla de regalos (inicial al abrir modal-3)
function showGiftsScreen() {
  document.getElementById('gifts-screen').style.display = 'flex';
  document.getElementById('memory-screen').style.display = 'none';
}


// Abrir un regalo específico
function openGift(index) {
  const memory = memories[index];
  if (!memory) return;

  const memoryImage = document.getElementById('memory-image');
  const memoryPhrase = document.getElementById('memory-phrase');

  memoryImage.src = memory.image;
  memoryPhrase.textContent = memory.phrase;

  // Animación de apertura: primero un pequeño "saltito" del regalo
  const giftItem = document.querySelector(`.gift-item[data-index="${index}"] .gift-box`);
  if (giftItem) {
    giftItem.style.transform = 'scale(1.4) rotate(360deg)';
    giftItem.style.transition = 'transform 0.5s ease';
  }

  setTimeout(() => {
    // Ocultar regalos y mostrar memoria
    document.getElementById('gifts-screen').style.display = 'none';
    document.getElementById('memory-screen').style.display = 'flex';

    // Resetear transformación del regalo (para la próxima vez)
    if (giftItem) {
      setTimeout(() => {
        giftItem.style.transform = '';
        giftItem.style.transition = '';
      }, 500);
    }
  }, 500);
}


// Event listener para los regalos
document.addEventListener('click', function (e) {
  const giftItem = e.target.closest('.gift-item');
  if (giftItem && giftItem.parentElement.id === 'gifts-screen') {
    const index = parseInt(giftItem.getAttribute('data-index'), 10);
    openGift(index);
  }
});


// Animación de icono de música
const style = document.createElement('style');
style.innerHTML = '@keyframes spin { 100% { transform: rotate(360deg); } }';
document.head.appendChild(style);


// -----------------------------------------------------
// INDICADOR DE AUDIO AL CARGAR LA PÁGINA
// -----------------------------------------------------

// Estos elementos deben estar ya en el DOM al final del body
const audioTutorial = document.getElementById('audio-tutorial');
const musicPlayer = document.querySelector('.music-player');
const bgMusic = document.getElementById('bg-music');

// Ocultar manualmente el tutorial (solo si la música ya está sonando)
if (bgMusic && !bgMusic.paused && audioTutorial) {
  audioTutorial.style.display = 'none';
}

// Ocultar cuando se toca el icono de música
if (musicPlayer && audioTutorial) {
  musicPlayer.addEventListener('click', function () {
    audioTutorial.style.display = 'none';
  });
}