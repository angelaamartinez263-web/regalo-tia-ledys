'use strict';

// THE SECRET GARDEN OF LIGHTS — Ledys
// Calendario real: del 1 al 31 de diciembre de 2026.

const YEAR = 2026;
const MONTH = 11; // En JavaScript, diciembre es 11.
const chapters = [
  { title:"El comienzo de la magia", kind:"gift", message:"Hoy se abre un pequeño jardín preparado con mucho cariño para ti. Que este primer destello te recuerde que mereces días llenos de alegría, tranquilidad y momentos bonitos.", extra:"Que la magia de este mes te acompañe mucho más allá de estas páginas." },
  { title:"Una flor para Ledys", kind:"gift", message:"Si pudiéramos escoger una flor para representarte, elegiríamos una que reúna delicadeza, fortaleza y belleza. Hoy este pequeño jardín florece pensando en ti.", extra:"Que nunca te falten motivos para florecer." },
  { title:"El secreto de las estrellas", kind:"message", message:"Hay personas que iluminan sin darse cuenta. A veces basta su presencia, una palabra amable o una sonrisa para hacer más bonito el día de alguien.", extra:"Ojalá hoy recuerdes la luz tan especial que llevas contigo." },
  { title:"Un corazón lleno de luz", kind:"letter", message:"Queremos desearte días tranquilos, alegrías inesperadas y razones sinceras para sonreír. Que todo el cariño que has compartido encuentre siempre el camino de regreso a ti.", extra:"Tu forma de ser también deja luz en los demás." },
  { title:"El jardín de los agradecimientos", kind:"letter", message:"Hoy queremos hacer una pausa para decir gracias. Gracias por los momentos compartidos, por los gestos de cariño y por cada detalle que, de una u otra manera, hace más cercana a una familia.", extra:"A veces un gracias no alcanza, pero siempre vale la pena decirlo." },
  { title:"Un detalle para recordar", kind:"gift", message:"Los detalles más bonitos no siempre son los más grandes. Muchas veces viven en una palabra oportuna, una llamada, una visita o un gesto que llega justo cuando se necesita.", extra:"Que hoy recibas uno de esos detalles que alegran el corazón." },
  { title:"La belleza de tu esencia", kind:"message", message:"La verdadera elegancia también está en la manera de tratar a los demás, en la sensibilidad, en la calidez y en esos pequeños gestos que hablan por sí solos. Hoy celebramos todo lo bonito que hay en tu esencia.", extra:"Sigue siendo auténticamente tú." },
  { title:"Cartas desde el corazón", kind:"letter", message:"Ledys, recibe estas palabras como un abrazo escrito. Deseamos que la vida te regale salud, serenidad, compañía bonita y muchas oportunidades para disfrutar de aquello que te hace feliz.", extra:"Con cariño, tu familia." },
  { title:"Un deseo dorado", kind:"message", message:"Que nunca te falten sueños por cumplir, lugares por conocer, conversaciones que te hagan bien y días que terminen con una sonrisa. Que cada nuevo comienzo llegue acompañado de esperanza.", extra:"Este deseo va especialmente dedicado a ti." },
  { title:"El tesoro de la familia", kind:"chest", message:"Una familia está hecha de historias, aprendizajes, encuentros y personas que ocupan un lugar especial. Hoy queremos recordarte que eres parte de ese tesoro de vínculos que vale la pena cuidar.", extra:"Los mejores tesoros no se guardan en cofres: se llevan en el corazón." },
  { title:"Rosas para una mujer especial", kind:"gift", message:"Una rosa puede decir muchas cosas sin pronunciar una sola palabra: admiración, gratitud, cariño y buenos deseos. Hoy este ramo imaginario es para ti.", extra:"Que tu día tenga la delicadeza y la belleza de un jardín en flor." },
  { title:"Pequeñas razones para sonreír", kind:"message", message:"Una bebida favorita, una canción bonita, una tarde tranquila, una charla agradable o un abrazo oportuno. La vida también se construye con esas pequeñas alegrías.", extra:"Hoy regálate un momento solo para disfrutar." },
  { title:"Una página de gratitud", kind:"letter", message:"Gracias por ser parte de tantas páginas de nuestra historia familiar. Cada persona aporta algo distinto y valioso; hoy queremos reconocer el lugar especial que tienes en la nuestra.", extra:"Hay presencias que hacen más cálido cualquier encuentro." },
  { title:"La magia de los abrazos", kind:"message", message:"Hay abrazos que reconfortan, que celebran y que nos recuerdan que no estamos solos. Aunque estas palabras sean digitales, llevan el deseo sincero de que siempre estés rodeada de afecto.", extra:"Te mandamos un abrazo enorme, de esos que duran un poquito más." },
  { title:"Quince destellos de cariño", kind:"chest", message:"Llegamos a la mitad de este recorrido. Quince capítulos para celebrar tus cualidades, agradecer tu presencia y recordarte que mereces recibir tanto cariño como el que das.", extra:"Que la segunda mitad del jardín te sorprenda todavía más." },
  { title:"El rincón de los recuerdos", kind:"letter", message:"Los recuerdos más valiosos no siempre necesitan fotografías. Viven en las conversaciones que repetimos, en las risas que vuelven a nuestra memoria y en los momentos sencillos que se quedan con nosotros.", extra:"Ojalá hoy llegue a tu mente un recuerdo que te haga sonreír." },
  { title:"Un regalo del jardín", kind:"gift", message:"Este jardín guarda regalos que no caben en una caja: buenos deseos, palabras sinceras y la esperanza de que encuentres belleza incluso en los días más sencillos.", extra:"Tu regalo de hoy es un deseo de alegría y bienestar." },
  { title:"La luz que dejas en nosotros", kind:"message", message:"Cada persona deja algo en quienes la rodean. A veces es una enseñanza, otras una sonrisa o una manera distinta de mirar las cosas. Que sepas que los gestos buenos nunca pasan desapercibidos.", extra:"Gracias por la luz que aportas a tu alrededor." },
  { title:"Una sorpresa celestial", kind:"chest", message:"Imagina que esta noche el cielo guarda una estrella con tu nombre. Cada destello representa un deseo bonito: salud, calma, amor, ilusión y muchas razones para celebrar.", extra:"Pide un deseo y guárdalo cerquita del corazón." },
  { title:"El arte de ser maravillosa", kind:"message", message:"Ser maravillosa no significa ser perfecta. Significa tener una historia propia, seguir aprendiendo, cuidar lo que importa y conservar la capacidad de dar y recibir cariño.", extra:"Hoy celebramos a la mujer que eres, con todo lo que te hace única." },
  { title:"Un mensaje para el alma", kind:"letter", message:"Que tengas permiso de descansar cuando lo necesites, de celebrar tus logros sin modestia y de empezar de nuevo cada vez que haga falta. También mereces toda la paciencia y la ternura que ofreces a los demás.", extra:"Que la vida te trate con dulzura." },
  { title:"Flores y buenos deseos", kind:"gift", message:"Te enviamos un jardín entero de buenos deseos: flores de alegría, hojas de esperanza y pequeñas semillas de nuevos proyectos que puedan crecer a su debido tiempo.", extra:"Que siempre encuentres un motivo para ilusionarte." },
  { title:"El cofre de los tesoros", kind:"chest", message:"Dentro de este cofre imaginario guardamos cosas que no tienen precio: respeto, admiración, gratitud y el deseo de compartir muchos momentos bonitos contigo.", extra:"Un tesoro familiar hecho de cariño." },
  { title:"Una noche de estrellas", kind:"message", message:"Cuando el día termine, ojalá puedas mirar el cielo y recordar que siempre hay algo hermoso por descubrir. Que la calma de la noche te regale descanso y sueños esperanzadores.", extra:"Que tengas una noche serena y luminosa." },
  { title:"El regalo de tenerte", kind:"letter", message:"Hoy la sorpresa es una idea sencilla, pero importante: qué bonito es coincidir con personas que forman parte de nuestra historia. Gracias por ser una de esas personas que tienen un lugar especial en la familia.", extra:"Tu presencia es un regalo que merece celebrarse." },
  { title:"Un jardín de sonrisas", kind:"gift", message:"Te dejamos una colección invisible de sonrisas: una para los días ocupados, otra para los días tranquilos y muchas más para cuando necesites recordar que hay cariño alrededor.", extra:"Que hoy encuentres muchas razones para reír." },
  { title:"Gracias por tanto cariño", kind:"letter", message:"A veces el cariño se expresa con palabras y otras veces con acciones pequeñas. Hoy queremos agradecer cada muestra de afecto, cada atención y cada momento en que has hecho sentir especial a alguien.", extra:"Lo bonito que se entrega también permanece." },
  { title:"Un deseo para tu camino", kind:"message", message:"Que tus próximos pasos estén llenos de oportunidades, decisiones que te den paz y personas que celebren tus alegrías de corazón. Que nunca pierdas la ilusión por lo que viene.", extra:"Que el camino te encuentre rodeada de luz." },
  { title:"La página más bonita", kind:"letter", message:"De todas las páginas de este libro, esta quiere recordarte algo: no hace falta una fecha especial para decirle a alguien cuánto se le aprecia. Hoy celebramos tu vida y todo lo bueno que todavía está por llegar.", extra:"Que esta página se quede contigo como un recuerdo bonito." },
  { title:"Treinta destellos de amor", kind:"chest", message:"Treinta días de pequeñas sorpresas nos han traído hasta aquí. Cada uno fue una manera de decirte que mereces cariño, detalles y momentos que te hagan sentir valorada.", extra:"Mañana nos espera el último capítulo de este jardín." },
  { title:"El tesoro más grande: tú", kind:"letter", message:"Ledys, llegamos al último capítulo, pero no al final del cariño. Ojalá estas páginas te hayan regalado sonrisas y te hayan recordado lo valiosa que eres. Que la vida te conceda salud, serenidad, amor y muchísimos motivos para celebrar.\n\nQue este jardín permanezca como símbolo de algo sencillo y verdadero: mereces cosas bonitas, hoy y siempre.", extra:"Con todo nuestro cariño. Para una mujer maravillosa. ♡" }
];

const $ = (id) => document.getElementById(id);
const screens = ["welcomeScreen","pathScreen","letterScreen","bookScreen"];
let audioContext = null;
let musicTimer = null;
let musicOn = false;

function showScreen(id) {
  screens.forEach(screenId => $(screenId).classList.toggle("active", screenId === id));
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function getTodayDay() {
  const now = new Date();
  if (now.getFullYear() !== YEAR || now.getMonth() !== MONTH) return now.getFullYear() > YEAR || (now.getFullYear() === YEAR && now.getMonth() > MONTH) ? 31 : 0;
  return now.getDate();
}

function renderChapters() {
  const today = getTodayDay();
  const left = $("chapterListLeft");
  const right = $("chapterListRight");
  left.innerHTML = "";
  right.innerHTML = "";
  chapters.forEach((chapter, index) => {
    const day = index + 1;
    const unlocked = day <= today;
    const button = document.createElement("button");
    button.className = `chapter-item ${unlocked ? "unlocked" : "locked"}`;
    button.type = "button";
    button.disabled = !unlocked;
    button.setAttribute("aria-label", unlocked ? `Abrir capítulo ${day}: ${chapter.title}` : `Capítulo ${day} bloqueado`);
    button.innerHTML = `<span class="chapter-number">${String(day).padStart(2,"0")}</span><span class="chapter-title">${chapter.title}</span><span class="chapter-lock">${unlocked ? "✧" : "🔒"}</span>`;
    if (unlocked) button.addEventListener("click", () => openChapter(day));
    (day <= 16 ? left : right).appendChild(button);
  });
  $("progressText").textContent = `${Math.min(today,31)} de 31 capítulos disponibles`;
}

function openChapter(day) {
  const chapter = chapters[day - 1];
  if (!chapter || day > getTodayDay()) return;
  $("surpriseNumber").textContent = `CAPÍTULO ${String(day).padStart(2,"0")}`;
  $("surpriseTitle").textContent = chapter.title;
  $("surpriseMessage").textContent = chapter.message;
  $("surpriseExtra").textContent = chapter.extra;
  const object = $("surpriseObject");
  object.className = `surprise-object ${chapter.kind}`;
  object.innerHTML = chapter.kind === "letter" ? "<span>✦</span>" : chapter.kind === "chest" ? "<span>✧</span>" : chapter.kind === "gift" ? "<span>✦</span>" : "<span>✧</span>";
  $("chapterOverlay").classList.add("show");
  $("chapterOverlay").setAttribute("aria-hidden","false");
  $("closeChapter").focus();
}

function closeChapter() {
  $("chapterOverlay").classList.remove("show");
  $("chapterOverlay").setAttribute("aria-hidden","true");
}

function createSparkles() {
  const layer = $("sparkleLayer");
  for (let i = 0; i < 34; i++) {
    const star = document.createElement("span");
    star.className = "sparkle";
    star.textContent = i % 3 === 0 ? "✦" : "·";
    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 100}%`;
    star.style.fontSize = `${7 + Math.random() * 10}px`;
    star.style.animationDelay = `${Math.random() * 4}s`;
    star.style.animationDuration = `${2 + Math.random() * 3}s`;
    layer.appendChild(star);
  }
}

// Música original generada con tonos suaves del navegador (no necesita archivos externos).
function playNote(frequency, duration = 0.7, volume = 0.035, type = "sine") {
  if (!audioContext || !musicOn) return;
  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();
  oscillator.type = type;
  oscillator.frequency.value = frequency;
  gain.gain.setValueAtTime(0.0001, audioContext.currentTime);
  gain.gain.exponentialRampToValueAtTime(volume, audioContext.currentTime + 0.08);
  gain.gain.exponentialRampToValueAtTime(0.0001, audioContext.currentTime + duration);
  oscillator.connect(gain);
  gain.connect(audioContext.destination);
  oscillator.start();
  oscillator.stop(audioContext.currentTime + duration + 0.03);
}
function musicPhrase() {
  if (!musicOn) return;
  // Arpegio lento y campanitas; composición original sencilla.
  const notes = [261.63,329.63,392.00,523.25,392.00,329.63,293.66,349.23];
  notes.forEach((note, i) => setTimeout(() => playNote(note, 1.15, 0.022), i * 520));
  setTimeout(() => { if (musicOn) playNote(783.99, 1.4, 0.012, "triangle"); }, 2100);
}
async function toggleMusic() {
  if (!audioContext) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) {
      $("musicLabel").textContent = "Audio no disponible";
      return;
    }
    audioContext = new AudioCtx();
  }
  if (audioContext.state === "suspended") await audioContext.resume();
  musicOn = !musicOn;
  $("musicToggle").setAttribute("aria-pressed", String(musicOn));
  $("musicLabel").textContent = musicOn ? "Música activada" : "Música apagada";
  if (musicTimer) clearInterval(musicTimer);
  if (musicOn) {
    musicPhrase();
    musicTimer = setInterval(musicPhrase, 4300);
  }
}

$("openGate").addEventListener("click", () => {
  document.querySelector(".gate-wrap").classList.add("open");
  setTimeout(() => showScreen("pathScreen"), 1150);
});
$("continueToLetter").addEventListener("click", () => showScreen("letterScreen"));
$("openBook").addEventListener("click", () => { renderChapters(); showScreen("bookScreen"); });
$("backToLetter").addEventListener("click", () => showScreen("letterScreen"));
$("closeChapter").addEventListener("click", closeChapter);
$("chapterOverlay").addEventListener("click", (event) => { if (event.target === $("chapterOverlay")) closeChapter(); });
$("musicToggle").addEventListener("click", toggleMusic);
document.addEventListener("keydown", (event) => { if (event.key === "Escape") closeChapter(); });

createSparkles();
renderChapters();
