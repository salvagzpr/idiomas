// El escenario: una pared por idioma, su placa de calle, su suelo y su luz según la hora. Todo dibujado aquí, sin fotos.
const Calle = (() => {
  let seed = 1; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, r = (a, b) => a + rnd() * (b - a), f = n => n.toFixed(1);
  const uri = svg => `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
  const svg = (w, h, body) => `<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}' viewBox='0 0 ${w} ${h}'>${body}</svg>`;

  // Texturas que se repiten
  const lime = () => { seed = 11; let b = "<rect width='420' height='420' fill='#f1eadc'/>"; for (let i = 0; i < 46; i++) b += `<ellipse cx='${f(r(0, 420))}' cy='${f(r(0, 420))}' rx='${f(r(14, 70))}' ry='${f(r(4, 22))}' fill='${rnd() < 0.5 ? "#fffaf0" : "#ddd2bd"}' opacity='${f(r(0.15, 0.4))}' transform='rotate(${f(r(-30, 30))} 210 210)'/>`; b += "<path d='M300 0l-9 34 12 26-7 40 16 22M60 420l8-30-11-24' fill='none' stroke='#b9ab92' stroke-width='1.2' opacity='.7'/>"; return svg(420, 420, b); };
  const brick = () => { seed = 5; const tone = ["#8e4a35", "#9c5640", "#7d3f2e", "#a5634a", "#86483a", "#6f3a2d"]; let b = "<rect width='240' height='160' fill='#b7a48f'/>"; for (let y = 0; y < 8; y++) for (let x = -1; x < 6; x++) { const X = x * 48 + (y % 2) * 24, c = tone[Math.floor(rnd() * 6)]; b += `<rect x='${X + 1.5}' y='${y * 20 + 1.5}' width='45' height='17' fill='${c}'/><rect x='${X + 1.5}' y='${y * 20 + 1.5}' width='45' height='3' fill='#fff' opacity='.09'/>`; } return svg(240, 160, b.replace(/<rect x='216[^>]+>/g, "")); };
  const paint = () => { seed = 23; let b = "<rect width='480' height='480' fill='#f2a03d'/>"; for (let i = 0; i < 30; i++) b += `<rect x='${f(r(-40, 440))}' y='${f(r(0, 460))}' width='${f(r(60, 220))}' height='${f(r(3, 16))}' fill='${rnd() < 0.5 ? "#ffb657" : "#e08c2a"}' opacity='.35'/>`; for (const [x, y, s] of [[70, 90, 1], [360, 250, 1.4], [150, 390, 0.8]]) b += `<path transform='translate(${x} ${y}) scale(${s})' d='M0 0l26-8 18 12 20-3 9 19-14 13 5 17-24 8-19-10-20 6-8-17 9-12z' fill='#7cc3b4'/><path transform='translate(${x} ${y}) scale(${s})' d='M10 10l20-4 14 9 6 14-20 7-17-7z' fill='#dfe5d2'/>`; return svg(480, 480, b); };
  const stone = () => { seed = 31; let b = "<rect width='360' height='240' fill='#8f836c'/>"; const tone = ["#dccfb2", "#d5c7a8", "#e3d8be", "#cfc09f"]; for (let y = 0; y < 3; y++) for (let x = -1; x < 3; x++) { const X = x * 180 + (y % 2) * 90; b += `<rect x='${X + 1}' y='${y * 80 + 1}' width='178' height='78' fill='${tone[(x + 4 + y * 2) % 4]}'/><path d='M${X + 1} ${y * 80 + 79}V${y * 80 + 1}H${X + 179}' fill='none' stroke='#fff' stroke-width='2' opacity='.45'/>`; } for (let i = 0; i < 60; i++) b += `<circle cx='${f(r(0, 360))}' cy='${f(r(0, 240))}' r='${f(r(0.6, 1.8))}' fill='#7d7159' opacity='.4'/>`; return svg(360, 240, b); };
  // Suelos
  const terracotta = () => svg(64, 64, "<rect width='64' height='64' fill='#7a3d27'/><path d='M1 1h30v30H1zM33 33h30v30H33z' fill='#b9613c'/><path d='M33 1h30v30H33zM1 33h30v30H1z' fill='#c46d45'/><rect x='25' y='25' width='14' height='14' fill='#f3efe2'/><path d='M32 26l6 6-6 6-6-6z' fill='#1f56a3'/>");
  const flags = () => svg(150, 64, "<rect width='150' height='64' fill='#4d5057'/><path d='M1 1h70v30H1zM73 1h76v30H73zM1 33h40v30H1zM43 33h66v30H43zM111 33h38v30h-38z' fill='#7d828b'/><path d='M1 1h70v4H1zM43 33h66v4H43z' fill='#9aa0a9'/>");
  const wave = () => svg(120, 64, "<rect width='120' height='64' fill='#f2efe6'/><path d='M0 32C15 4 45 4 60 32s45 28 60 0v18c-15 26-45 26-60 0S15 22 0 50z' fill='#17181a'/><path d='M0 0C15-26 45-26 60 0s45 28 60 0H0z' fill='#17181a'/>");
  const cobble = () => { let b = "<rect width='96' height='48' fill='#3e4148'/>"; for (const [cy, o] of [[48, 0], [72, 48]]) for (const x of [o - 48, o + 48]) for (let a = 0; a < 7; a++) for (const R of [18, 30, 42]) { const t = Math.PI * (a + 0.5) / 7; b += `<rect x='-4.4' y='-4.4' width='8.8' height='8.8' fill='${(a + R) % 4 ? "#7c808a" : "#8f939c"}' transform='translate(${f(x + R * Math.cos(t))} ${f(cy - R * Math.sin(t))}) rotate(${f(90 - t * 57.3)})'/>`; } return svg(96, 48, b); };

  // Dibujos sueltos de cada calle
  const leaf = (x, y, a, s, c) => `<path transform='translate(${f(x)} ${f(y)}) rotate(${f(a)}) scale(${f(s)})' d='M0 0C10-9 26-9 36 0 26 9 10 9 0 0z' fill='${c}'/>`;
  const orange = () => { seed = 77; let b = ""; for (let i = 0; i < 58; i++) { const x = r(120, 400), y = r(-20, 150) * (1 - (400 - x) / 420) + 4; b += leaf(x, y, r(0, 360), r(0.7, 1.25), ["#1f5a34", "#2f7a45", "#3f8f52", "#17472a"][i % 4]); } for (const [x, y] of [[330, 92], [286, 50], [372, 128], [240, 30], [352, 44]]) b += `<circle cx='${x}' cy='${y}' r='13' fill='#ef7d1a'/><path d='M${x - 8} ${y - 5}a10 10 0 0 1 9-6' stroke='#ffc27a' stroke-width='3' fill='none' stroke-linecap='round'/>`; return b; };
  const lamp = () => "<path d='M400 60H344q-16 0-16 16v10' fill='none' stroke='#15181c' stroke-width='6'/><path d='M400 92q-34-2-46-32' fill='none' stroke='#15181c' stroke-width='4'/><path d='M312 90h32l8 46h-48z' fill='#ffe6a3' class='luz'/><path d='M308 90h40l-20-14zM304 136h48v6h-48zM328 90v46M312 90l-8 46M344 90l8 46' fill='#15181c' stroke='#15181c' stroke-width='3'/>";
  const palm = () => { let b = "<path d='M410 200C396 120 384 70 350 14' fill='none' stroke='#6b4a2c' stroke-width='13'/>"; for (const [dx, dy, k] of [[-190, 44, -34], [-150, 118, -14], [-60, 150, 34], [70, 90, 30], [-120, -30, -40], [40, -40, -20]]) b += `<path d='M350 14q${dx / 2} ${dy / 2 + k - 30} ${dx} ${dy}q${-dx / 2 + 6} ${-dy / 2 + 18} ${-dx} ${-dy}z' fill='${dy > 100 ? "#155c3c" : "#23804f"}'/>`; return b; };
  const pipe = () => "<path d='M368 0h16v2000h-16z' fill='#8c969d'/><path d='M371 0h4v2000h-4z' fill='#c5ced3'/><path d='M362 70h28v10h-28zM362 470h28v10h-28z' fill='#6c767d'/><path d='M0 0h400v16H0z' fill='#b9ab8a'/><path d='M0 16h400v7H0z' fill='#7f735a'/><path d='M20 23h26v18q-13 10-26 0zM110 23h26v18q-13 10-26 0zM200 23h26v18q-13 10-26 0zM290 23h26v18q-13 10-26 0z' fill='#c9bb99'/>";
  const T = {};
  const css = () => { const t = { es: [lime, terracotta], en: [brick, flags], pt: [paint, wave], fr: [stone, cobble] }; return Object.entries(t).map(([l, [w, s]]) => `.${l} .pared{background-image:${T[l + "w"] = uri(w())}}.${l} .suelo,.suelo.${l}{background-image:${uri(s())}}`).join(""); };
  const deco = { es: orange, en: lamp, pt: palm, fr: pipe };

  // Luz: mañana, mediodía, tarde y noche
  const light = (d = new Date()) => { const t = d.getHours() + d.getMinutes() / 60; return t < 6.5 || t >= 21 ? "noche" : t < 10 ? "alba" : t < 17 ? "dia" : "tarde"; };
  const wall = l => `<div class="pared"></div><div class="zocalo"></div><svg class="deco" viewBox="0 0 400 800" preserveAspectRatio="xMaxYMin slice" aria-hidden="true"><g class="sombra">${deco[l]()}</g><g class="vivo">${deco[l]()}</g></svg><div class="luzdia"></div>`;

  // Placa de calle: la palabra es el nombre de la calle
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";"), CODE = { es: "es", en: "en", pt: "pt-BR", fr: "fr" };
  const small = { es: "Calle", en: "", pt: "Rua", fr: "Rue" };
  const plate = (l, w, sub = "", tag = "h1") => {
    const long = Math.max(...String(w).split(/[\s-]/).map(x => x.length)), size = Math.min(1, 9.5 / Math.max(long, 1), 15 / Math.max(String(w).length * 0.72, 1));
    return `<div class="placa ${l}" style="--s:${Math.max(0.42, size).toFixed(2)}"><i></i><i></i>${small[l] ? `<span class="via">${small[l]}</span>` : ""}<${tag} lang="${CODE[l]}">${esc(w)}</${tag}>${sub ? `<span class="barrio" lang="${CODE[l]}">${esc(sub)}</span>` : ""}</div>`;
  };
  return { css, wall, plate, light, esc, CODE };
})();
