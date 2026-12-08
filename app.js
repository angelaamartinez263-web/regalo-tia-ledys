const chapters = [
  ["El comienzo de la magia","Hoy se abre para ti un pequeño universo hecho de cariño. Que cada página te recuerde lo valiosa que eres y lo bonito que es compartir la vida contigo.","Que este primer destello sea el comienzo de muchos momentos felices.","✧","page"],
  ["Una flor para Ledys","Como una flor que alegra un jardín, tu presencia tiene una manera especial de hacer más bonitos los días de quienes te rodean.","Que nunca te falten flores, sonrisas y razones para celebrar.","✿","gift"],
  ["El secreto de las estrellas","Las estrellas nos recuerdan que incluso en las noches más tranquilas siempre hay una luz acompañándonos. Hoy queremos que recuerdes la luz que hay en ti.","Que tus sueños encuentren siempre un cielo donde brillar.","✦","page"],
  ["Un corazón lleno de luz","Hay personas que hacen bien con su forma de ser, con sus palabras y con esos pequeños detalles que nacen del corazón. Tú eres una de ellas.","Que recibas multiplicado todo el cariño que compartes.","♡","letter"],
  ["El jardín de los agradecimientos","Gracias por los momentos compartidos, por tu cariño y por formar parte de tantos recuerdos familiares. A veces un gracias no alcanza, pero hoy queremos intentarlo.","Gracias por ser una parte tan bonita de nuestra familia.","❀","letter"],
  ["Un detalle para recordar","Los detalles más especiales no siempre son grandes: a veces basta una palabra, una visita o un gesto hecho con cariño para quedarse en el corazón.","Que hoy encuentres un detalle que te haga sonreír.","🎁","gift"],
  ["La belleza de tu esencia","Lo maravilloso de una persona está en aquello que la hace única: su manera de mirar el mundo, de querer y de dejar huellas bonitas.","Nunca dejes de compartir esa esencia tan tuya.","❧","page"],
  ["Cartas desde el corazón","Hay palabras que merecen guardarse como un tesoro. Esta página es una de ellas: eres querida, apreciada y una persona importante para quienes compartimos este camino contigo.","Que siempre tengas cerca palabras que te hagan bien.","✉","letter"],
  ["Un deseo dorado","Hoy dejamos en tus manos un deseo: que la vida te sorprenda con momentos tranquilos, alegrías inesperadas y muchas razones para agradecer.","Que tus días estén llenos de paz y esperanza.","✧","gift"],
  ["El tesoro de la familia","La familia se construye con cariño, compañía y recuerdos. Tú haces parte de ese tesoro que no se compra y que vale muchísimo.","Que nunca te falte el abrazo y la compañía de los tuyos.","♕","gift"],
  ["Rosas para una mujer especial","Una rosa para recordarte que mereces cosas bonitas, palabras sinceras y momentos en los que puedas detenerte a disfrutar.","Que la vida te regale un jardín de alegrías.","🌹","gift"],
  ["Pequeñas razones para sonreír","Una conversación agradable, una canción favorita, un día soleado o una sorpresa sencilla: la felicidad también vive en las cosas pequeñas.","Que hoy descubras muchas razones para sonreír.","☺","page"],
  ["Una página de gratitud","Hoy celebramos tu presencia y esos gestos que, aunque a veces parezcan pequeños, hacen una diferencia enorme en la vida de los demás.","Gracias por tantos momentos compartidos.","❦","letter"],
  ["La magia de los abrazos","Un abrazo puede decir lo que las palabras no alcanzan. Esta página lleva uno de esos abrazos familiares que viajan incluso a la distancia.","Recibe todo nuestro cariño en este día.","♡","gift"],
  ["Quince destellos de cariño","Quince páginas de esta aventura y un mismo deseo: que te sientas celebrada, acompañada y rodeada de cariño.","Que cada destello te recuerde cuánto vales.","✦","page"],
  ["El rincón de los recuerdos","Los recuerdos bonitos son pequeñas luces que podemos volver a visitar. Guarda los que te hagan sonreír y sigue creando muchos más.","Que siempre tengas historias felices para contar.","📖","gift"],
  ["Un regalo del jardín","El jardín guarda regalos que no necesitan envoltura: tranquilidad, belleza, esperanza y la alegría de saber que eres importante.","Que recibas sorpresas tan bonitas como tu corazón.","🎀","gift"],
  ["La luz que dejas en nosotros","Hay personas cuya presencia permanece en los recuerdos y en los pequeños momentos cotidianos. Gracias por la luz que aportas a nuestra familia.","Que esa luz también ilumine tus propios caminos.","☼","page"],
  ["Una sorpresa celestial","Mira hacia el cielo y recuerda que cada nuevo día trae una oportunidad para descubrir algo bueno, aprender y volver a empezar.","Que nunca te falten motivos para ilusionarte.","☾","gift"],
  ["El arte de ser maravillosa","Ser maravillosa no significa ser perfecta. Significa ser auténtica, tener una historia propia y regalar al mundo algo que solo tú puedes dar.","Celebra todo lo que te hace ser tú.","❀","page"],
  ["Un mensaje para el alma","Deseamos que tengas días serenos, conversaciones que reconforten y personas que sepan valorar tu compañía.","Que la paz encuentre siempre un lugar en tu corazón.","✉","letter"],
  ["Flores y buenos deseos","Te enviamos flores imaginarias y deseos reales: salud, tranquilidad, alegrías sencillas y muchos momentos para disfrutar.","Que florezca todo lo bonito en tu vida.","🌷","gift"],
  ["El cofre de los tesoros","Los tesoros más valiosos son el cariño, la confianza, las risas compartidas y las personas que hacen que cada encuentro importe.","Tu lugar en nuestra familia es uno de esos tesoros.","♧","gift"],
  ["Una noche de estrellas","Que esta noche te encuentre en calma, con el corazón tranquilo y la certeza de que hay mucho por lo que sentirse agradecida.","Que tus sueños descansen bajo un cielo lleno de estrellas.","☆","page"],
  ["El regalo de tenerte","Hoy el regalo no está dentro de una caja: es poder compartir momentos contigo y tenerte como parte de nuestra historia familiar.","Gracias por el regalo de tu presencia.","🎁","gift"],
  ["Un jardín de sonrisas","Imagina un jardín donde cada flor sea una sonrisa, cada sendero una aventura y cada luz un recuerdo feliz por venir.","Que tu vida tenga siempre espacio para la alegría.","❀","page"],
  ["Gracias por tanto cariño","A veces no decimos lo suficiente cuánto apreciamos a las personas. Hoy queremos que estas palabras te lo recuerden: tu cariño importa.","Gracias por todo lo bonito que compartes.","♡","letter"],
  ["Un deseo para tu camino","Que el camino que tienes por delante esté lleno de oportunidades, personas buenas y momentos que te hagan sentir orgullosa de tu historia.","Te deseamos lo mejor, hoy y siempre.","✧","page"],
  ["La página más bonita","La página más bonita no siempre es la que ya leímos; también puede ser la que todavía espera por nosotros, llena de posibilidades.","Que lo mejor siga encontrándote en el camino.","📜","letter"],
  ["Treinta destellos de amor","Treinta pequeñas luces nos han traído hasta aquí. Cada una guarda un deseo y todas juntas forman un mensaje: eres muy querida.","Que este cariño te acompañe mucho más allá de diciembre.","✦","gift"],
  ["El tesoro más grande: tú","Llegamos al último capítulo, pero no al final del cariño. Ojalá este jardín te recuerde que eres una mujer maravillosa y que tu presencia es un regalo para nuestra familia.","Con todo nuestro cariño, tus hijos y sobrinos.","👑","gift"]
];

const screens = ["coverScreen","letterScreen","bookGardenScreen","indexScreen","chapterScreen"];
function showScreen(id){
  screens.forEach(screenId => document.getElementById(screenId).classList.toggle("active", screenId === id));
  window.scrollTo({top:0,behavior:"smooth"});
}

document.getElementById("enterGarden").addEventListener("click", () => {
  showScreen("letterScreen");
});
document.getElementById("toBookGarden").addEventListener("click", () => {
  showScreen("bookGardenScreen");
});
document.getElementById("openBook").addEventListener("click", () => {
  renderIndex();
  showScreen("indexScreen");
});
document.getElementById("backToGarden").addEventListener("click", () => showScreen("bookGardenScreen"));
document.getElementById("backToIndex").addEventListener("click", () => showScreen("indexScreen"));
document.getElementById("chapterDone").addEventListener("click", () => showScreen("indexScreen"));

function renderIndex(){
  const now = new Date();
  const isDecember2026 = now.getFullYear() === 2026 && now.getMonth() === 11;
  let availableDay = 0;
  if (now.getFullYear() > 2026) availableDay = 31;
  else if (isDecember2026) availableDay = Math.min(31, now.getDate());
  const left = document.getElementById("leftChapters");
  const right = document.getElementById("rightChapters");
  left.innerHTML = "";
  right.innerHTML = "";
  chapters.forEach((chapter,index) => {
    const number = index + 1;
    const unlocked = number <= availableDay;
    const button = document.createElement("button");
    button.className = "chapter-button" + (unlocked ? " unlocked" : "");
    button.disabled = !unlocked;
    button.innerHTML = `<span class="chapter-number">${number}</span><span class="chapter-name">${chapter[0]}</span><span class="lock">${unlocked ? "✧" : "🔒"}</span>`;
    if(unlocked) button.addEventListener("click", () => openChapter(index));
    (number <= 16 ? left : right).appendChild(button);
  });
}

function openChapter(index){
  const chapter = chapters[index];
  document.getElementById("chapterNumber").textContent = `CAPÍTULO ${index+1}`;
  document.getElementById("chapterTitle").textContent = chapter[0];
  document.getElementById("chapterMessage").textContent = chapter[1];
  document.getElementById("chapterWish").textContent = chapter[2];
  document.getElementById("objectIcon").textContent = chapter[3];
  const object = document.getElementById("chapterObject");
  object.className = "chapter-object " + chapter[4];
  showScreen("chapterScreen");
}

const music = document.getElementById("gardenMusic");
const musicButton = document.getElementById("musicToggle");
let musicOn = false;
musicButton.addEventListener("click", async () => {
  if(!musicOn){
    try{
      await music.play();
      musicOn = true;
      musicButton.innerHTML = "♫ <span>Pausar música</span>";
    }catch(error){
      musicButton.innerHTML = "♫ <span>Música no disponible</span>";
    }
  }else{
    music.pause();
    musicOn = false;
    musicButton.innerHTML = "♫ <span>Música</span>";
  }
});

// El índice siempre se calcula al abrir el libro, usando la fecha real del dispositivo.
