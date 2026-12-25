"use strict";
const $ = s => document.querySelector(s);
const crear = (tag, clase, texto) => Object.assign(document.createElement(tag), {className: clase || "", textContent: texto || ""});
const azar = (a, b) => a + Math.random() * (b - a);
const fotos = [];
const visor = $("#visor"), figura = visor.querySelector("figure");
let actual = 0, reloj = null;

const MEDIDAS = [[1400,1050],[1280,606],[727,665],[1152,546],[1400,1337],[1050,1400],[1280,960],[591,1280],[960,1280],[1280,960],[1400,788],[787,1400],[1400,1050],[1400,1050],[1050,1400],[1400,1050],[960,1280],[1280,961],[1050,1400],[1050,1400],[1050,1400],[1050,1400],[1050,1400],[1400,1050],[1050,1400],[1280,960],[1050,1400]];
const EFECTOS = ["izquierda", "derecha", "zoom", "giro", "voltear"];
// Aparece al entrar en la zona central y desaparece al salir, subiendo o bajando
const observador = new IntersectionObserver(es => es.forEach(e =>
  e.target.classList.toggle("visible", e.isIntersecting)), {rootMargin: "-10% 0px -10% 0px"});

CAPITULOS.forEach(([titulo, subtitulo, lista]) => {
  const seccion = crear("section", "capitulo"), rejilla = crear("div", "rejilla");
  seccion.append(crear("h2", "", titulo), crear("p", "", subtitulo), rejilla);
  lista.forEach(([n, t, texto]) => {
    const src = `assets/fotos/foto-${String(n).padStart(2, "0")}.jpg`;
    const i = fotos.push({src, t, texto}) - 1;
    const tarjeta = crear("article", "foto"), img = crear("img");
    Object.assign(img, {width: MEDIDAS[n - 1][0], height: MEDIDAS[n - 1][1], loading: "lazy", alt: t, src});
    tarjeta.tabIndex = 0;
    tarjeta.style.setProperty("--giro", azar(-2, 2) + "deg");
    tarjeta.append(img, crear("h3", "", t), crear("p", "", texto));
    tarjeta.onclick = () => abrir(i);
    tarjeta.onkeydown = e => { if (e.key === "Enter") abrir(i); };
    // Se observa el marco (que no se mueve) y se anima la tarjeta: así no parpadea
    const marco = crear("div", "marco " + EFECTOS[i % EFECTOS.length]);
    marco.append(tarjeta);
    rejilla.append(marco);
    observador.observe(marco);
  });
  $("#album").append(seccion);
});
document.querySelectorAll(".capitulo > h2, .capitulo > p, #final > h2, #final > p").forEach(e => {
  e.classList.add("titulo");
  observador.observe(e);
});

function mostrar(i) {
  actual = (i + fotos.length) % fotos.length;
  const f = fotos[actual];
  figura.style.animation = "none"; void figura.offsetWidth; figura.style.animation = "";
  Object.assign(figura.querySelector("img"), {src: f.src, alt: f.t});
  figura.querySelector("h3").textContent = f.t;
  figura.querySelector("p").textContent = f.texto;
}
function abrir(i) { mostrar(i); visor.showModal(); }
visor.onclose = () => { clearInterval(reloj); figura.classList.remove("proyectando"); };
$("#cerrar").onclick = () => visor.close();
visor.querySelectorAll("[data-ir]").forEach(b => b.onclick = () => mostrar(actual + Number(b.dataset.ir)));
visor.onkeydown = e => {
  if (e.key === "ArrowRight") mostrar(actual + 1);
  if (e.key === "ArrowLeft") mostrar(actual - 1);
};
$("#presentar").onclick = () => {
  figura.classList.add("proyectando");
  abrir(0);
  reloj = setInterval(() => mostrar(actual + 1), 7000);
};

for (let i = 0; i < 40; i++) {
  const c = crear("span", "copo", "❄");
  c.style.cssText = `left:${azar(0, 100)}%;font-size:${azar(8, 20)}px;animation-duration:${azar(8, 18)}s;animation-delay:-${azar(0, 18)}s`;
  $("#nieve").append(c);
}

// Árbol navideño
const arbol = $("#arbol"), adornos = ["🔴", "🟡", "🔵"];
[0, 1, 3, 5, 7, 9, 11, 13, 1].forEach((ancho, fila, filas) => {
  const linea = crear("div");
  const n = fila === 0 ? 1 : ancho;
  for (let k = 0; k < n; k++) {
    const tronco = fila === filas.length - 1;
    const luz = !tronco && Math.random() < .25;
    const s = crear("span");
    s.append(crear(luz ? "i" : "b", "", fila === 0 ? "⭐" : tronco ? "🟫" : luz ? adornos[k % 3] : "🌲"));
    s.style.setProperty("--d", (filas.length - fila) * .18 + k * .03 + "s");
    linea.append(s);
  }
  arbol.append(linea);
});
function celebrar() {
  for (let i = 0; i < 60; i++) {
    const c = crear("span", "chispa", ["✨", "⭐", "❤️", "🎁", "❄️"][i % 5]);
    c.style.setProperty("--x", azar(-55, 55) + "vw");
    c.style.setProperty("--y", azar(-55, 55) + "vh");
    c.addEventListener("animationend", () => c.remove());
    document.body.append(c);
  }
}
$("#celebrar").onclick = celebrar;
new IntersectionObserver((es, o) => {
  if (es[0].isIntersecting) { arbol.classList.add("encendido"); celebrar(); o.disconnect(); }
}, {threshold: .5}).observe(arbol);
