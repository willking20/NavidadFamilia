"use strict";
// Cada línea: [título, texto]. La línea 1 usa reno-01.jpg, la 2 usa reno-02.jpg, etc.
const RENOS = [
  ["Alegría desbordada", "Con los brazos abiertos y la risa lista. Tu energía enciende la casa más que cualquier serie de luces."],
  ["El reno más tranquilo", "Sonrisa serena junto al árbol. Tu calma y tu presencia también son un regalo para todos."],
  ["El corazón de la casa", "Tu sonrisa es la estrella que nos guía. Gracias por tanto amor; que Dios nos permita muchas Navidades a tu lado."],
  ["Pura ternura", "Entre regalos y esferas, el detalle más bonito es tu forma de compartir cariño."],
  ["Sabor a hogar", "Esa sonrisa que recibe a todos y hace que siempre queramos volver. Gracias por cuidarnos."],
  ["La ilusión intacta", "Que nunca pierdas la emoción de ver el árbol lleno y la alegría de esperar la medianoche."],
  ["Reno en crecimiento", "Cada Navidad estás más grande, pero tu sonrisa sigue iluminando como siempre."],
  ["Un regalo más", "Otra sonrisa que completa nuestra Navidad. Sin ti, la foto familiar no estaría entera."],
  ["Luz propia", "Que este año nuevo te traiga salud, sueños cumplidos y muchos motivos para reír."],
  ["Parte de nosotros", "Con cuernos o sin ellos, tu lugar en esta familia es único."]
];

const rejillaRenos = document.querySelector("#regalos");
RENOS.forEach(([titulo, texto], i) => {
  const base = "assets/fotos/reno-" + String(i + 1).padStart(2, "0");
  const marco = crear("div", "marco " + EFECTOS[i % EFECTOS.length]);
  const tarjeta = crear("article", "foto regalo");
  const caja = crear("div", "caja"), img = crear("img");
  const otras = [".jpeg", ".png", ".webp", ".JPG"];
  img.alt = titulo;
  img.onerror = () => {
    if (otras.length) { img.src = base + otras.shift(); return; }
    img.replaceWith(crear("p", "falta", "Aquí irá tu foto: " + base + ".jpg"));
  };
  img.src = base + ".jpg";

  const envoltura = crear("button", "envoltura");
  envoltura.type = "button";
  envoltura.append(crear("span", "mono", "🎀"), crear("strong", "", "Regalo " + (i + 1)), crear("span", "", "Toca para abrir"));
  envoltura.onclick = () => { tarjeta.classList.add("abierto"); celebrar(); };

  const mensaje = crear("div", "mensaje");
  mensaje.append(crear("h3", "", titulo), crear("p", "", texto));
  caja.append(img, envoltura);
  tarjeta.append(caja, mensaje);
  marco.append(tarjeta);
  rejillaRenos.append(marco);
  observador.observe(marco);
});
document.querySelectorAll("#renos > h2, #renos > p").forEach(e => {
  e.classList.add("titulo");
  observador.observe(e);
});
document.querySelector("#envolver").onclick = () =>
  rejillaRenos.querySelectorAll(".abierto").forEach(t => t.classList.remove("abierto"));
