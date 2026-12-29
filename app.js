// Pantallas de Idiomas. Los datos están en datos.js; el motor de preguntas, en quiz.js y gramatica.js.
{
const LANGS = ["es", "en", "pt", "fr"], NAME = { es: "Español", en: "English", pt: "Português", fr: "Français" }, h = Calle.esc, CODE = Calle.CODE;
const DICT = { es: ["la RAE", w => "https://dle.rae.es/" + w], en: ["Cambridge", w => "https://dictionary.cambridge.org/dictionary/english/" + w.replace(/%20/g, "-")], pt: ["Michaelis", w => "https://michaelis.uol.com.br/moderno-portugues/busca/portugues-brasileiro/" + w + "/"], fr: ["Larousse", w => "https://www.larousse.fr/dictionnaires/francais/" + w] };
const $ = id => document.getElementById(id), site = $("sitio"), pl = (n, a, b) => n + " " + (n === 1 ? a : b), today = () => Quiz.dayOf();
const S = { view: "calle", l: "es", mode: "repaso", n: 10, write: true, langs: LANGS.slice(), gl: "en", ...Datos.LS.get("ajustes", {}), all: [], street: {}, quiz: null, find: "", found: null, edit: null, shown: 60, sec: "con", dic: [] };
const keep = () => Datos.LS.set("ajustes", { l: S.l, mode: S.mode, n: S.n, write: S.write, langs: S.langs });
const byId = new Map(), recOf = x => Datos.prog[x.l]?.[x.k];
const load = () => {
  S.all = LANGS.flatMap(l => { const seen = new Set(); return (Datos.filas?.[l] ?? []).map(r => Quiz.word(l, r)).filter(x => x.w && !seen.has(x.k) && seen.add(x.k)); });
  S.dic = S.all.map(x => ({ l: x.l, k: "d:" + x.k, w: x.w, d: x.d || x.w, m: x.t || x.c, gram: "dic", src: x }));
  byId.clear(); for (const x of [...S.all, ...Gram.items, ...Mat.items, ...S.dic]) byId.set(x.l + "/" + x.k, x);
};
const say = (t, ms = 4200) => { const a = $("aviso"); a.textContent = t; a.hidden = false; clearTimeout(say.t); say.t = setTimeout(() => a.hidden = true, ms); };
const canSpeak = "speechSynthesis" in window;
const VOICE = { es: "es-ES", en: "en-GB", pt: "pt-BR", fr: "fr-FR" }, voiceless = l => { const v = canSpeak ? speechSynthesis.getVoices() : []; return !canSpeak || (v.length > 0 && !v.some(x => x.lang.toLowerCase().startsWith(l))); };
if (canSpeak) speechSynthesis.getVoices();   // la primera llamada solo pone en marcha la carga de voces
const speak = (l, t, rate = 0.92) => { try { const u = new SpeechSynthesisUtterance(t); u.lang = VOICE[l]; const v = speechSynthesis.getVoices().find(v => v.lang.replace("_", "-").startsWith(u.lang)) ?? speechSynthesis.getVoices().find(v => v.lang.toLowerCase().startsWith(l)); if (v) u.voice = v; u.rate = rate; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch { say("Este navegador no puede leer en voz alta."); } };

// ESCENA. Cambiar de idioma es doblar la esquina
let face = null;
const scene = (l, turn = 0) => {
  const box = $("escena"), old = face, still = matchMedia("(prefers-reduced-motion:reduce)").matches;
  face = document.createElement("div"); face.className = "cara " + l; face.innerHTML = Calle.wall(l); box.append(face); box.className = Calle.light();
  document.body.className = l + " luz-" + Calle.light();
  for (const x of [...box.children]) if (x !== face && x !== old) x.remove();
  if (old && turn && !still) { const b = turn < 0 ? " atras" : ""; old.className += " giro-sale" + b; face.className += " giro-entra" + b; setTimeout(() => { old.remove(); face?.classList.remove("giro-entra", "atras"); }, 600); } else old?.remove();
};
const setLang = l => { if (l === S.l) return false; const turn = LANGS.indexOf(l) - LANGS.indexOf(S.l); S.l = l; keep(); scene(l, turn); return true; };
const corner = () => { $("esquina").hidden = !!S.quiz && S.view === "practicar"; $("esquina").innerHTML = LANGS.map(l => `<button data-l="${l}" aria-pressed="${l === S.l}" lang="${CODE[l]}">${NAME[l]}</button>`).join(""); };

// ENTRADA de diccionario
const entry = (x, open, bare) => {
  const own = ` lang="${CODE[x.l]}"`, [name, url] = DICT[x.l];
  return `${x.c && !bare ? `<p class="clase"${own}>${h(x.c)}</p>` : ""}<p class="def"${own}>${h(x.d) || "Sin definición todavía. Se completa sola en la próxima hora."}</p>${x.x ? `<p class="ej"${own}>«${h(x.x)}»</p>` : ""}${x.s.length ? `<details${open ? " open" : ""}><summary>${x.s.length} acepciones</summary><ol${own}>${x.s.map(s => `<li>${s.c ? `<span class="clase">${h(s.c)}${s.tag ? ", " + h(s.tag) : ""}</span><br>` : ""}${h(s.d)}${s.x ? `<br><i>«${h(s.x)}»</i>` : ""}</li>`).join("")}</ol></details>` : ""}${x.o ? `<p class="pie"${own}><b lang="es">Etimología.</b> ${h(x.o.length > 320 ? x.o.slice(0, 320).replace(/\s\S*$/, "") + "…" : x.o)}</p>` : ""}${x.t && x.l !== "es" ? `<p><b>En español:</b> ${h(x.t)}</p>` : ""}<p><a href="${h(url(encodeURIComponent((x.v || x.w).toLowerCase())))}" target="_blank" rel="noopener">Abrir en ${name}</a></p>`;
};
const paper = html => `<section class="cartel"><div>${html}</div></section>`;
const ear = (l, t) => canSpeak ? `<button class="boton" data-oir="${h(t)}" data-ol="${l}">Oír</button>` : "";

// CALLE: una palabra, como el nombre de una calle
const walk = l => S.street[l] ??= { i: 0, list: Quiz.session(S.all, recOf, { langs: [l], n: 40, today: today() }) };
const street = () => {
  const w = walk(S.l), x = w.list[w.i]; if (!w.list.length) delete S.street[S.l];
  if (!x) return void (site.innerHTML = Datos.linked() || Datos.filas ? Calle.plate(S.l, "Sin palabras") + paper(`<p class="def">Todavía no hay palabras en ${Gram.NAMES[S.l]}.</p><div class="filab"><button class="boton" data-ir="buscar">Añadir la primera</button></div>`) : welcome());
  const st = Quiz.stateOf(recOf(x));
  site.innerHTML = `<div class="cuelga" style="text-align:center">${Calle.plate(S.l, x.w, x.c.split(",")[0].slice(0, 40))}</div>${paper(entry(x, false, true))}<div class="linea"><button class="boton" data-paso="-1" ${w.i ? "" : "disabled"}>Anterior</button>${ear(x.l, x.w)}<button class="boton oro" data-paso="1">Siguiente</button></div><p style="margin-top:18px"><button class="boton" data-corrige="${h(x.l + "/" + x.k)}">Corregir o borrar</button></p>`;
};
const welcome = () => `${Calle.plate(S.l, "Idiomas")}${paper(`<h2>${Datos.bad() ? "El enlace personal ya no vale" : "Falta conectar sus palabras"}</h2><p>Abra en este dispositivo su enlace personal, escanee el código desde otro ya conectado o pegue aquí el enlace. Los conectores y la gramática funcionan sin él.</p><form data-form="enlace"><label class="campo">Enlace personal<input name="t" autocomplete="off" autocapitalize="off" spellcheck="false"></label><div class="filab"><button class="boton">Conectar</button></div></form>`)}`;

// PRACTICAR
const MODES = { repaso: "Repaso de hoy", acepciones: "Acepciones", dictado: "Dictado", gramatica: "Conectores y reglas", tie: "Tiempos verbales", fal: "Falsos amigos", ver: "Verbos", pre: "Preposiciones", fra: "Expresiones", mezcla: "De todo un poco", dificiles: "Lo que fallo" };
const poolOf = { gramatica: () => Gram.items, dictado: () => S.dic, mezcla: () => [...S.all, ...Gram.items, ...Mat.items], dificiles: () => [...S.all, ...Gram.items, ...Mat.items, ...S.dic] };
const pool = () => poolOf[S.mode]?.() ?? (Mat.NAMES[S.mode] ? Mat.items.filter(x => x.gram === S.mode) : S.all);
const setup = () => {
  const all = pool(), t = today(), due = l => all.filter(x => x.l === l && recOf(x)?.[2] && recOf(x)[1] <= t).length, mine = all.filter(x => S.langs.includes(x.l)), hard = mine.filter(x => Quiz.isHard(recOf(x))).length, d = S.langs.reduce((s, l) => s + due(l), 0), n = S.mode === "dificiles" ? Math.min(hard, S.n) : Math.min(mine.length, S.n);
  const today_ = d ? pl(d, "ficha por repasar", "fichas por repasar") + ". Después, nuevas." : "Hoy no toca repasar nada de esto: saldrán fichas nuevas.", mute = S.langs.filter(voiceless);
  const why = { dificiles: hard ? "Lo que más se le resiste, de cualquier apartado: " + hard + "." : "Aún no ha fallado nada en estos idiomas.", acepciones: "Los otros significados de una misma palabra.", dictado: mute.length ? "Este dispositivo no tiene voz para " + mute.map(l => Gram.NAMES[l]).join(", ") + ". Puede instalarla en los ajustes de texto a voz de Android." : "Oye una palabra o una frase suya y la escribe. " + today_, mezcla: "Vocabulario, gramática y expresiones, todo mezclado." }[S.mode] ?? today_;
  const chip = (k, v, t, on) => `<button data-${k}="${v}" aria-pressed="${on}">${t}</button>`, modes = a => `<div class="chapas">${a.map(v => chip("modo", v, MODES[v], S.mode === v)).join("")}</div>`;
  site.innerHTML = paper(`<h1 class="titulo">Practicar</h1><div class="chapas">${LANGS.map(l => chip("con", l, NAME[l] + (due(l) ? " · " + due(l) : ""), S.langs.includes(l))).join("")}</div><h2>Mis palabras</h2>${modes(["repaso", "acepciones", "dictado"])}<h2>Gramática y uso</h2>${modes(["gramatica", "tie", "fal", "ver", "pre", "fra"])}<h2>Mezclado</h2>${modes(["mezcla", "dificiles"])}<p style="margin-top:16px">${why}</p><h2>Cuántas</h2><div class="chapas">${[10, 20, 30].map(v => chip("n", v, v, S.n === v)).join("")}${["repaso", "ver", "mezcla", "dificiles"].includes(S.mode) ? chip("escribir", 1, "Incluir escritura", S.write) : ""}</div><div class="filab"><button class="boton" data-empieza ${n ? "" : "disabled"}>${n ? "Empezar " + pl(n, "pregunta", "preguntas") : !S.all.length && !mine.length && S.langs.length ? "Falta conectar las palabras" : "Nada que practicar aquí"}</button></div>`);
};
const begin = list => { if (!list.length) return; S.quiz = { items: list.map(x => ({ id: x.l + "/" + x.k, tries: 0 })), i: 0, q: null, done: null, first: {}, only: S.mode === "acepciones" ? "ace" : null }; next(0); };
const next = (by = 1) => {
  const Z = S.quiz; Z.i += by; Z.done = null; Z.q = null;
  for (; Z.i < Z.items.length; Z.i++) { const it = Z.items[Z.i], x = byId.get(it.id); if (!x) continue; const level = it.tries ? 0 : recOf(x)?.[0] ?? 0; Z.q = x.gram === "dic" ? Quiz.spoken(x, x.src, { level }) : Mat.NAMES[x.gram] ? Mat.make(x, { level, write: S.write }) : x.gram ? Gram.make(x) : Quiz.ask(x, S.all, { level: it.tries ? 0 : recOf(x)?.[0] ?? 0, write: S.write, only: it.tries ? null : Z.only, avoid: it.type }); if (Z.q) break; }
  if (Z.q) setLang(Z.q.l); draw(); scrollTo(0, 0); if (Z.q?.type === "dic") speak(Z.q.l, Z.q.form);
};
const KIND = { sig: "¿Qué significa?", def: "¿A qué palabra corresponde?", tra: "¿Cómo se traduce?", hue: "¿Qué palabra falta?", ace: "¿Qué otro significado tiene?", edef: "Escriba la palabra que se define", etra: "Escriba esta palabra en ", ehue: "Escriba la palabra que falta", con: "¿Qué conector falta?", reg: "" };
const quiz = () => {
  const Z = S.quiz, q = Z.q; if (!q) return ending();
  const own = ` lang="${CODE[q.l]}"`, gap = t => h(t).replace(/_{5}/g, "<b>_____</b>"), head = q.plate || (q.options && ["sig", "tra", "ace"].includes(q.type)), x = byId.get(q.l + "/" + q.k);
  const kind = q.kind ?? (q.type === "reg" ? x.t : KIND[q.type] + (q.type === "etra" ? Gram.NAMES[q.l] : ""));
  site.innerHTML = `<div class="barra"><button data-salir>Salir</button><div class="via-run"><i style="width:${(Z.i + (Z.done ? 1 : 0)) / Z.items.length * 100}%"></i></div><span>${Z.i + 1}/${Z.items.length}</span></div>` +
    (head ? `<div style="text-align:center;margin-top:20px"${Z.done ? "" : ' class="cuelga"'}>${Calle.plate(q.l, q.w)}</div>` : "") +
    paper(`<p class="clase">${h(kind)}</p>${q.text ? q.type === "ace" ? `<p>Además de: <span${own}>${gap(q.text)}</span></p>` : `<p class="pregunta"${q.textEs || q.type === "etra" || (q.type === "reg" && /«/.test(q.text)) ? "" : own}>${gap(q.text)}</p>` : ""}${q.clue ? `<p class="pie">${q.type === "etra" ? "Definición: " : q.type === "con" || Mat.NAMES[q.type] ? "" : "Significa: "}<span${q.type === "con" || Mat.NAMES[q.type] ? "" : own}>${gap(q.clue)}</span></p>` : ""}${q.type === "dic" ? `<div class="filab"><button type="button" class="boton" data-oir="${h(q.form)}" data-ol="${q.l}">Oír otra vez</button><button type="button" class="raya" data-oir="${h(q.form)}" data-ol="${q.l}" data-lento>Más despacio</button></div>${q.clue2 && !Z.done ? `<details><summary>Pista</summary><p${own}>${h(q.clue2)}</p></details>` : ""}` : ""}${q.options ? "" : `<form data-form="escribe"><input id="typed" name="t" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"${own} aria-label="Su respuesta" placeholder="${h(q.hint)}" style="margin-top:16px"><div class="filab"><button class="boton">Comprobar</button><button type="button" class="raya" data-nose>No la sé</button></div></form>`}`) +
    (q.options ? `<div class="portales">${q.options.map((o, i) => `<button class="portal" data-o="${i}"><b>${i + 1}</b><span${q.es || q.type === "tra" || (q.type === "reg" && /«/.test(q.text)) ? "" : own}>${gap(o)}</span></button>`).join("")}</div>` : "") + `<div id="tras" aria-live="polite"></div>`;
  if (Z.done) answer(q, x); else if (!q.options && matchMedia("(pointer:fine)").matches) $("typed").focus();
};
const answer = (q, x) => {
  const Z = S.quiz, d = Z.done, wait = recOf(x) ? recOf(x)[1] - today() : 0;
  if (q.options) for (const b of site.querySelectorAll(".portal")) { const i = +b.dataset.o; b.disabled = true; b.style.animation = "none"; b.classList.add(i === q.right ? "si" : i === d.pick ? "mal" : "no"); if (i === q.right) b.lastChild.insertAdjacentHTML("afterbegin", "<small>✓ Correcta</small>"); else if (i === d.pick) b.lastChild.insertAdjacentHTML("afterbegin", "<small>Su respuesta</small>"); }
  else { $("typed").value = d.text; $("typed").disabled = true; site.querySelector("form .filab").hidden = true; }
  const right = q.type === "dic" ? q.form : q.form && Quiz.norm(q.form) !== Quiz.norm(q.w) ? q.form : q.w;
  const more = x.gram === "dic" ? entry(x.src) : Mat.NAMES[x.gram] ? card(x) : x.gram === "con" ? `<p><b lang="${CODE[x.l]}">${h(x.w)}</b>: ${h(x.m)}.${x.n ? " " + h(x.n) : ""}</p>` : x.gram ? `<p>${h(q.why)}</p><details><summary>Ver la regla</summary><p>${h(x.r)}</p></details>` : entry(x, q.type === "ace");
  $("tras").innerHTML = paper(`<p class="veredicto">${d.score === 2 ? "Correcto." : d.score === 1 ? "Casi: se escribe «" + h(right) + "»." : q.options ? "No es esa." : "Era «" + h(right) + "»."}</p>${d.note && (d.score === 2 || q.frase) ? `<p>${h(d.note)}</p>` : ""}<p class="pie">${d.again ? "Volverá a salir al final de esta tanda." : wait > 0 ? "Volverá a preguntarla " + (wait === 1 ? "mañana." : "dentro de " + wait + " días.") : ""}</p><div class="filab"><button class="boton" data-sigue>${Z.i + 1 < Z.items.length ? "Siguiente" : "Ver resultado"}</button>${x.gram && !Mat.NAMES[x.gram] ? "" : canSpeak ? `<button class="raya" data-oir="${h(x.gram ? Mat.plain(q.form && x.x2 && x.x2.includes("{" + q.form) ? x.x2 : x.x) : x.w)}" data-ol="${x.l}">Oír</button>` : ""}${!q.options && !d.score && d.text ? '<button class="raya" data-valia>Mi respuesta era válida</button>' : ""}</div>${more}`);
};
const tally = (q, good, sign = 1) => { const id = Quiz.isoOf(today()), o = JSON.parse(JSON.stringify(Datos.days[id] ?? { n: 0, ok: 0, l: {}, t: {} })), add = a => [(a?.[0] ?? 0) + sign, (a?.[1] ?? 0) + sign * good]; o.n += sign; o.ok += sign * good; o.l[q.l] = add(o.l[q.l]); o.t[q.type] = add(o.t[q.type]); Datos.day(id, o); };
const settle = (score, extra) => {
  const Z = S.quiz, q = Z.q, it = Z.items[Z.i], x = byId.get(it.id); if (Z.done) return;
  const before = recOf(x), first = !it.tries; if (first) { Datos.record(x.l, x.k, Quiz.next(before, score, today())); tally(q, score > 0 ? 1 : 0); Z.first[it.id] = score; }
  it.type = q.type; const again = score === 0 && it.tries < 2; if (again) Z.items.push({ id: it.id, tries: it.tries + 1, type: q.type });
  Z.done = { score, before, first, again, ...extra }; const y = scrollY; quiz(); scrollTo(0, y); $("tras").querySelector("[data-sigue]").focus({ preventScroll: true }); $("tras").scrollIntoView({ block: "nearest", behavior: "smooth" });
};
const valid = () => { const Z = S.quiz, d = Z.done, it = Z.items[Z.i], x = byId.get(it.id); if (d.first) { Datos.record(x.l, x.k, Quiz.next(d.before, 2, today())); tally(Z.q, 0, -1); tally(Z.q, 1); Z.first[it.id] = 2; } if (d.again) Z.items.pop(); Z.done = { ...d, score: 2, again: false, note: "Anotada como válida." }; quiz(); };
const ending = () => {
  const ids = Object.keys(S.quiz.first), ok = ids.filter(i => S.quiz.first[i] > 0).length, miss = ids.filter(i => !S.quiz.first[i]).map(i => byId.get(i)).filter(Boolean); Datos.sync(false);
  site.innerHTML = `<div class="cuelga" style="text-align:center">${Calle.plate(S.l, ok + " de " + ids.length)}</div>${paper(`<h2>${miss.length ? "Las que ha fallado" : "Ningún fallo"}</h2>${miss.length ? `<ul class="indice">${miss.map(x => `<li><button data-ver="${h(x.l + "/" + x.k)}"><b lang="${CODE[x.l]}">${h(x.w)}</b><small>${h((x.gram ? x.m ?? "regla" : x.t || x.c).slice(0, 34))}</small></button></li>`).join("")}</ul>` : "<p>Todas a la primera.</p>"}<div class="filab"><button class="boton" data-otra>Otra tanda</button><button class="raya" data-ir="progreso">Ver progreso</button></div>`)}`;
};

// GRAMÁTICA Y USO
const SECS = { con: "Conectores", reg: "Reglas", ...Mat.NAMES };
// La ficha resuelta: se ve al desplegarla y después de cada respuesta
const card = (x, brief) => {   // brief: dentro de su señal, sin repetir lo que ya se lee en ella
  const own = ` lang="${CODE[x.l]}"`, ex = t => h(t).replace(/\{(.*?)\}/, "<b>$1</b>"), line = x.x ? `<p class="ej"${own}>${ex(x.x)}</p>` : "", tr = x.xt ? `<p>${h(x.xt)}</p>` : "";
  if (x.gram === "tie") return `${brief ? "" : `<p><b${own}>${h(x.w)}</b>: <span${own}>${h(x.forms)}</span></p>`}<p>${h(x.d)}</p>${line}${tr}${x.n ? `<p class="ojo">${h(x.n)}</p>` : ""}`;
  if (x.gram === "fal" && x.l === "es") return `<p><b>${h(x.w)}</b>: ${h(x.m)}.</p><p class="ej">${ex(x.x)}</p><p><b>${h(x.o)}</b>: ${h(x.om)}.</p><p class="ej">${ex(x.x2)}</p>`;
  if (x.gram === "fal") return `<p><b${own}>${h(x.w)}</b> significa ${h(x.m)}.</p>${line}${tr}<p>Para decir «${h(x.o)}»: <b${own}>${h(x.oi)}</b>.</p>`;
  if (x.gram === "ver") return `${brief ? "" : `<p${own}><b>${h(x.forms)}</b></p>`}${line}${tr}`;
  if (x.gram === "pre") return `${brief ? "" : `<p><b${own}>${h(x.w)}</b>: ${h(x.m)}.</p>`}${line}${tr}`;
  return `<p>${brief ? "" : `<b${own}>${h(x.w)}</b>: `}${brief ? h(x.m[0].toUpperCase() + x.m.slice(1)) : h(x.m)}.</p>${x.lit ? `<p>${x.l === "es" ? h(x.lit) : "Al pie de la letra: «" + h(x.lit) + "»."}</p>` : ""}${line}`;
};
const INTRO = {
  con: "Lo más útil para enlazar ideas, ordenado por lo que hace cada conector.", reg: "Los tropiezos habituales, explicados en dos líneas y con ejercicios.",
  tie: "Cada tiempo, situado en la línea del pasado al futuro: la raya vertical es ahora. Toque uno para ver cuándo se usa.",
  fal: "Se parecen a una palabra española y significan otra cosa. La tachada es la que engaña.", ver: "Las formas irregulares más usadas. Toque un verbo para verlo en una frase.",
  pre: "La preposición que pide cada verbo o adjetivo. Casi nunca coincide con la española.", fra: "Expresiones hechas y refranes. Toque una para ver qué quiere decir.",
};
const INTRO_ES = { fal: "Parejas de palabras que se confunden por parecerse.", ver: "Formas que hacen dudar también a quien habla español.", pre: "Qué preposición pide cada verbo.", fra: "Locuciones y refranes, con su sentido." };
const sign = (x, i) => {
  const own = ` lang="${CODE[x.l]}"`, body = `<span hidden>${card(x, true)}</span>`, open = c => `<button class="senal ${c}" aria-expanded="false" data-senal>`;
  if (x.gram === "fal" && x.l === "es") return `${open("")}<strong>${h(x.w)}</strong> <em>o</em> <strong>${h(x.o)}</strong>${body}</button>`;
  if (x.gram === "fal") return `${open("falso")}<strong${own}>${h(x.w)}</strong> <s>${h(x.o)}</s>${body}</button>`;
  if (x.gram === "tie") return `${open("parada")}<strong${own}>${h(x.w)}</strong>${Tiempos.line(x.g)}<span class="horas"${own}>${x.forms.split(" · ").map(f => `<i>${h(f)}</i>`).join("")}</span>${body}</button>`;
  if (x.gram === "ver") return `${open("parada")}<strong${own}>${h(x.w)}</strong> <em>${h(x.m)}</em><span class="horas"${own}>${x.forms.split(" · ").map(f => `<i>${h(f)}</i>`).join("")}</span>${body}</button>`;
  if (x.gram === "pre") { const m = /^(.*) (\S+)$/.exec(x.w); return `${open("cruce")}<strong${own}>${x.x.startsWith("{") || /^(Aller|Habiter)/.test(x.w) ? h(x.w) : `${h(m[1])} <mark>${h(m[2])}</mark>`}</strong> <em>${h(x.m)}</em>${body}</button>`; }
  return `${open("toldo t" + i % 3)}<strong${own}>${h(x.w)}</strong>${body}</button>`;
};
const grammar = () => {
  const l = S.l, k = S.sec, groups = {}; for (const c of Gram.conns(l)) (groups[c.f] ??= []).push(c);
  site.innerHTML = paper(`<h1 class="titulo">Gramática y uso</h1><div class="chapas">${Object.entries(SECS).map(([v, t]) => `<button data-sec="${v}" aria-pressed="${k === v}">${v === "fal" && l === "es" ? "Se confunden" : t}</button>`).join("")}</div><p style="margin-top:16px">${(l === "es" && INTRO_ES[k]) || INTRO[k]}</p><div class="filab"><button class="boton" data-gramtest>Practicar ${Gram.NAMES[l]}</button>${k === "tie" ? `<button class="raya" data-eq>Comparar las cuatro lenguas</button>` : ""}</div>`) +
    (k === "con" ? Object.entries(groups).map(([f, list]) => `<h2 class="funcion">${h(f)}</h2>${list.map(c => `<button class="senal" aria-expanded="false" data-senal><strong lang="${CODE[l]}">${h(c.w)}</strong> <em>${h(c.m)}</em><span hidden><i lang="${CODE[l]}">${h(c.x)}</i>${c.xt ? "<br>" + h(c.xt) : ""}${c.n ? "<br><b>" + h(c.n) + "</b>" : ""}</span></button>`).join("")}`).join("")
    : k === "reg" ? paper(`<h2>Repasos breves</h2>${Gram.reviews(l).map(r => `<details><summary>${h(r.t)}</summary><p>${h(r.r)}</p><ul>${r.e.map(e => `<li${/:/.test(e) ? "" : ` lang="${CODE[l]}"`}>${h(e)}</li>`).join("")}</ul><button class="boton" data-rep="${r.id}">Hacer ${r.items.length} ejercicios</button></details>`).join("")}`)
    : k === "tie" ? ["Presente", "Pasado", "Futuro", "Condición"].map(z => `<h2 class="funcion">${z === "Condición" ? "Condición y deseo" : z}</h2>${Mat.list("tie", l).filter(x => x.zone === z).map(sign).join("")}`).join("") + `<h2 class="funcion" id="cuatro">Las cuatro lenguas</h2>${Tiempos.EQ.map(e => `<div class="senal parada"><strong>${h(e[0])}</strong> <em>${h(e[1])}</em><span class="horas tres">${["en", "pt", "fr"].map((c, i) => `<i lang="${CODE[c]}"><small lang="es">${NAME[c]}</small>${h(e[i + 2])}</i>`).join("")}</span></div>`).join("")}`
    : `<div style="margin-top:22px">${Mat.list(k, l).map(sign).join("")}</div>`) +
    paper(`<p class="pie" style="color:inherit">Textos propios, revisados en diciembre de 2026. Los puntos dudosos se contrastaron con la RAE, el British Council, Merriam-Webster, Oxford, Larousse, la Académie française, Ciberdúvidas y el diccionario Aulete.</p>`);
};

// BUSCAR Y AÑADIR
const search = () => {
  const f = Quiz.norm(S.find), mine = S.all.filter(x => x.l === S.l && (!f || Quiz.norm(x.w + " " + x.t).includes(f))).sort((a, b) => (f ? Quiz.norm(b.w).startsWith(f) - Quiz.norm(a.w).startsWith(f) : 0) || a.w.localeCompare(b.w, S.l));
  const r = S.found, exact = f && mine.some(x => x.k === Quiz.keyOf(S.find));
  $("res").innerHTML = (f && !exact ? paper(r === "busca" ? "<p><b>Buscando en el diccionario…</b></p>" : r ? result(r) : `<p>«${h(S.find.trim())}» no está entre sus palabras de ${Gram.NAMES[S.l]}.</p><div class="filab"><button class="boton" data-dic>Buscar en el diccionario</button>${S.l === "es" ? "" : `<button class="raya" data-dic="es">Está en español: ¿cómo se dice?</button>`}</div><div class="filab"><button class="raya" data-propia>Escribirla yo</button></div>`) : "") +
    paper(`<h2>${f ? pl(mine.length, "coincidencia", "coincidencias") : pl(mine.length, "palabra", "palabras")}</h2><ul class="indice">${mine.slice(0, S.shown).map(x => `<li><button data-ver="${h(x.l + "/" + x.k)}"><b lang="${CODE[x.l]}">${h(x.w)}</b><small>${{ nueva: "nueva", aprendiendo: "aprendiendo", dominada: "dominada" }[Quiz.stateOf(recOf(x))]}</small></button></li>`).join("")}</ul>${mine.length > S.shown ? `<div class="filab"><button class="raya" data-mas>Mostrar más</button></div>` : ""}`);
};
const result = r => {
  if (r.error) return `<p><b>${h(r.error)}</b></p><div class="filab"><button class="raya" data-propia>Escribirla yo</button></div>`;
  const x = Quiz.word(S.l, r.fila); if (r.existe) return `<h2 lang="${CODE[S.l]}">${h(x.w)}</h2>${entry(x)}<div class="filab"><button class="boton" data-guarda>Añadir a mis palabras</button>${ear(S.l, x.w)}</div>`;
  return `<p>El diccionario no tiene «${h(r.w)}».${r.fila[4] ? " Traducción automática: " + h(r.fila[4]) + "." : ""}</p><div class="filab"><button class="boton" data-propia>Escribirla yo</button></div>`;
};
const seek = () => { site.innerHTML = paper(`<h1 class="titulo">Buscar o añadir</h1><input id="q" type="search" value="${h(S.find)}" placeholder="Una palabra en ${Gram.NAMES[S.l]}" aria-label="Palabra" autocomplete="off" autocapitalize="off" spellcheck="false" style="margin-top:14px">`) + '<div id="res"></div>'; search(); };
const lookup = async from => {
  if (!Datos.linked()) return say("Falta conectar esta aplicación con su enlace personal."); const w = S.find.trim(), l = S.l; S.found = "busca"; search();
  let r; try { r = await Datos.call("busca", { l, w, desde: from }); } catch { r = { error: navigator.onLine === false ? "Sin conexión. Puede escribirla usted y se guardará al recuperarla." : "El diccionario no responde ahora." }; }
  if (S.find.trim() === w && S.l === l) { S.found = r; if (S.view === "buscar" && $("res")) search(); }
};
const form = x => {
  const f = (n, t, v, big) => `<label class="campo">${t}${big ? `<textarea name="${n}">${h(v)}</textarea>` : `<input name="${n}" value="${h(v)}">`}</label>`;
  site.innerHTML = paper(`<h1 class="titulo">${x.old ? h(x.w) : "Palabra nueva"}</h1><form data-form="palabra">${x.old ? "" : f("w", "Palabra en " + Gram.NAMES[x.l], x.w)}${f("d", "Definición", x.d, 1)}${f("x", "Ejemplo", x.x, 1)}${x.l === "es" ? "" : f("t", "En español", x.t)}${f("c", "Categoría", x.c)}<p class="pie">${x.old ? "" : "Lo que deje vacío se completa solo, si el diccionario tiene la palabra."}</p><div class="filab"><button class="boton">Guardar</button><button type="button" class="raya" data-deja>Cancelar</button>${x.old ? '<button type="button" class="raya" data-borra>Borrar palabra</button>' : ""}</div></form>`);
};
const put = (l, row) => { ((Datos.filas ??= {})[l] ??= []).push(row); Datos.LS.set("palabras", Datos.filas); load(); };
const rowOf = x => Datos.filas[x.l].find(r => Quiz.keyOf(r[0]) === x.k);
const saveWord = (l, row) => { if (byId.has(l + "/" + Quiz.keyOf(row[0]))) return say("Ya la tenía."); put(l, row); Datos.edit({ op: "anade", l, w: row[0], f: { c: row[1], d: row[2], x: row[3], t: row[4], o: row[7], a: row[8] } }).then(() => say("«" + row[0] + "» guardada en su hoja.")).catch(() => say("Guardada en el móvil. Subirá a la hoja al recuperar la conexión.")); S.found = null; };

// PROGRESO: un edificio por idioma y una ventana por palabra
const house = l => {
  const a = S.all.filter(x => x.l === l).map(x => Quiz.stateOf(recOf(x))).sort((p, q) => ["dominada", "aprendiendo", "nueva"].indexOf(p) - ["dominada", "aprendiendo", "nueva"].indexOf(q)), per = 24, rows = Math.max(3, Math.ceil(a.length / per)), W = 360, top = 40, H = top + rows * 19 + 34;
  const col = { es: ["#f6efdf", "#b9613c", "#d9a441"], en: ["#8e4a35", "#3a3d44", "#5f2f22"], pt: ["#ef6fa0", "#0d6f73", "#c94c80"], fr: ["#dccfb2", "#5d6c7a", "#b3a586"] }[l], roof = { es: `<path d='M0 40V24h360v16zM40 24V8h54v16z' fill='${col[1]}'/><path d='M54 24V14a13 6 0 0 1 26 0v10z' fill='#22304f'/>`, en: `<path d='M0 40L60 6l60 34 60-34 60 34 60-34 60 34z' fill='${col[1]}'/><path d='M112 4h18v30h-18zM232 4h18v30h-18z' fill='#7d3f2e'/>`, pt: `<path d='M0 40V22q30-22 60 0t60 0 60 0 60 0 60 0 60 0v18z' fill='${col[1]}'/>`, fr: `<path d='M8 40L26 4h308l18 36z' fill='${col[1]}'/><path d='M60 34V16h20v18zM140 34V16h20v18zM220 34V16h20v18zM290 34V16h20v18z' fill='#ffdf8a'/>` }[l];
  const n = s => a.filter(x => x === s).length;
  return `<svg class="casa" viewBox="0 0 ${W} ${H}" role="img" aria-label="${NAME[l]}: ${n("dominada")} dominadas, ${n("aprendiendo")} aprendiendo, ${n("nueva")} nuevas">${roof}<path d="M0 40h${W}v${H - 40}H0z" fill="${col[0]}"/><path d="M0 ${H - 30}h${W}v30H0z" fill="${col[2]}"/>${a.map((s, i) => `<rect x="${6 + (i % per) * 14.6}" y="${top + 6 + Math.floor(i / per) * 19}" width="10" height="14" fill="${s === "dominada" ? "#ffd23d" : s === "aprendiendo" ? "#f08a3c" : "#27324a"}"${s === "dominada" ? ' stroke="#fff4b8" stroke-width="1.5"' : ""}/>`).join("")}<path d="M170 ${H}v-26h22v26z" fill="#1d2230"/></svg><p style="margin-top:8px"><b>${NAME[l]}</b> · ${n("dominada")} dominadas, ${n("aprendiendo")} aprendiendo, ${n("nueva")} nuevas</p>`;
};
const progress = () => {
  const t = today(), D = Object.values(Datos.days), n = D.reduce((s, d) => s + d.n, 0), ok = D.reduce((s, d) => s + d.ok, 0), at = d => Datos.days[Quiz.isoOf(d)]?.n ?? 0; let run = 0; for (let d = at(t) ? t : t - 1; at(d); d--) run++;
  const last = Array.from({ length: 14 }, (_, i) => t - 13 + i), top = Math.max(1, ...last.map(at)), hard = [...byId.values()].filter(x => Quiz.isHard(recOf(x))).sort((a, b) => Quiz.hardness(recOf(b)) - Quiz.hardness(recOf(a))).slice(0, 8);
  const when = Datos.at ? new Date(Datos.at).toLocaleString("es-ES", { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" }) : "";
  site.innerHTML = paper(`<h1 class="titulo">Ventanas encendidas</h1><p style="margin-top:8px">Cada ventana es una palabra. Naranja: la está aprendiendo. Amarilla: dominada, tras acertarla cuatro veces en días distintos.</p>${LANGS.map(house).join("")}`) +
    paper(`<h2>Gramática y uso</h2>${[["Conectores y reglas", Gram.items], ...Object.entries(Mat.NAMES).map(([g, t]) => [t, Mat.items.filter(x => x.gram === g)]), ...(S.dic.length ? [["Dictado", S.dic]] : [])].map(([t, a]) => { const c = s => a.filter(x => Quiz.stateOf(recOf(x)) === s).length, m = c("dominada"), v = c("aprendiendo"); return `<p class="tramo"><b>${t}</b> <span>${m} dominadas, ${v} aprendiendo, de ${a.length}</span><i style="--m:${m / a.length * 100}%;--v:${(m + v) / a.length * 100}%"></i></p>`; }).join("")}`) +
    paper(`<div class="datos"><div><b>${run}</b>${run === 1 ? "día seguido" : "días seguidos"}</div><div><b>${at(t)}</b>hoy</div><div><b>${n ? Math.round(ok / n * 100) : 0} %</b>de acierto</div></div><h2>Últimos 14 días</h2><div class="columnas">${last.map(d => `<div>${at(d) || ""}<i style="height:${at(d) / top * 70}%"></i>${new Date(d * 864e5).getUTCDate()}</div>`).join("")}</div>${hard.length ? `<h2>Las que más se le resisten</h2><ul class="indice">${hard.map(x => `<li><button data-ver="${h(x.l + "/" + x.k)}"><b lang="${CODE[x.l]}">${h(x.w)}${x.gram === "dic" ? " (dictado)" : ""}</b><small>${recOf(x)[2] - recOf(x)[3]} de ${recOf(x)[2]} falladas</small></button></li>`).join("")}</ul>` : ""}`) +
    paper(`<p>${Datos.busy() ? "Sincronizando con la hoja…" : Datos.error === "red" ? "No se ha podido llegar a la hoja. Lo nuevo está guardado en el móvil." : when ? "Hoja leída el " + when + "." : "Sin conectar con la hoja."}${Datos.pending() ? " Por subir: " + Datos.pending() + "." : ""}</p><div class="filab"><button class="boton" data-sinc ${Datos.linked() ? "" : "disabled"}>Sincronizar</button></div>${Datos.linked() ? '<details data-qr><summary>Conectar otro dispositivo</summary><p>Escanee este código con la cámara del otro dispositivo. Es personal: no lo comparta.</p><div id="qr"></div></details>' : ""}`) + (Datos.linked() ? "" : welcome());
};

// NAVEGACIÓN
const VIEWS = { calle: street, practicar: () => S.quiz ? quiz() : setup(), gramatica: grammar, buscar: seek, progreso: progress, corregir: () => form(S.edit) };
const draw = () => { corner(); for (const b of $("suelo").querySelectorAll("button")) b.dataset.ir === S.view ? b.setAttribute("aria-current", "page") : b.removeAttribute("aria-current"); $("suelo").className = "suelo " + S.l; VIEWS[S.view](); };
const go = v => { if (v !== "practicar" || !S.quiz?.q) S.quiz = null; S.view = v; draw(); scrollTo(0, 0); };
const step = d => { const w = walk(S.l); w.i += d; if (w.i < 0) w.i = 0; if (w.i >= w.list.length) delete S.street[S.l]; draw(); scrollTo(0, 0); };
const show = id => { const x = byId.get(id); if (!x) return; setLang(x.l); if (x.gram === "dic") return show(x.l + "/" + x.src.k); if (x.gram) { S.sec = x.gram === "rep" ? "reg" : x.gram; return go("gramatica"); } const w = walk(x.l); w.list.splice(w.i, 0, x); go("calle"); };
const start = () => begin(Quiz.session(pool(), recOf, { langs: S.langs, n: S.n, mode: ["acepciones", "dificiles"].includes(S.mode) ? S.mode : "repaso", today: today() }));
document.addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b || b.disabled) return; const d = b.dataset, has = k => k in d;
  if (has("ir")) return go(d.ir);
  if (has("l")) { S.found = null; S.shown = 60; if (S.view === "corregir") S.view = "calle"; if (setLang(d.l)) { draw(); scrollTo(0, 0); } return; }
  if (has("paso")) return step(+d.paso);
  if (has("oir")) return speak(d.ol, d.oir, has("lento") ? 0.55 : undefined);
  if (has("ver")) return show(d.ver);
  if (has("con")) { S.langs = S.langs.includes(d.con) ? S.langs.filter(x => x !== d.con) : LANGS.filter(x => x === d.con || S.langs.includes(x)); keep(); return setup(); }
  if (has("modo")) { S.mode = d.modo; keep(); return setup(); }
  if (has("n")) { S.n = +d.n; keep(); return setup(); }
  if (has("escribir")) { S.write = !S.write; keep(); return setup(); }
  if (has("empieza")) return start();
  if (has("otra")) { S.quiz = null; return start(); }
  if (has("salir")) { S.quiz = null; Datos.sync(false); return go("practicar"); }
  if (has("o")) return settle(+d.o === S.quiz.q.right ? 2 : 0, { pick: +d.o });
  if (has("nose")) return settle(0, { text: "" });
  if (has("sigue")) return next();
  if (has("valia")) return valid();
  if (has("senal")) { const o = b.getAttribute("aria-expanded") === "true"; b.setAttribute("aria-expanded", !o); b.lastChild.hidden = o; return; }
  if (has("gramtest")) { S.view = "practicar"; const g = { con: Gram.items.filter(x => x.gram === "con"), reg: Gram.items.filter(x => x.gram === "rep") }[S.sec] ?? Mat.items.filter(x => x.gram === S.sec); return begin(Quiz.session(g, recOf, { langs: [S.l], n: 10, today: today() })); }
  if (has("eq")) return $("cuatro").scrollIntoView({ behavior: "smooth" });
  if (has("sec")) { S.sec = d.sec; return grammar(); }
  if (has("rep")) { S.view = "practicar"; return begin(Gram.items.filter(x => x.l === S.l && x.id === d.rep)); }
  if (has("dic")) return lookup(d.dic || undefined);
  if (has("guarda")) { const r = S.found.fila; saveWord(S.l, r); S.find = r[0]; return seek(); }
  if (has("propia")) { S.edit = { l: S.l, w: S.find.trim(), d: "", x: "", t: "", c: "" }; return go("corregir"); }
  if (has("corrige")) { S.edit = { ...byId.get(d.corrige), old: true }; return go("corregir"); }
  if (has("deja")) return go(S.edit.old ? "calle" : "buscar");
  if (has("borra")) { if (!has("seguro")) { d.seguro = 1; b.textContent = "Pulse otra vez para borrarla"; return; } const x = S.edit; Datos.filas[x.l] = Datos.filas[x.l].filter(r => Quiz.keyOf(r[0]) !== x.k); Datos.LS.set("palabras", Datos.filas); load(); S.street = {}; Datos.edit({ op: "borra", l: x.l, w: x.w }).then(() => say("«" + x.w + "» borrada.")).catch(() => say("Se borrará de la hoja al recuperar la conexión.")); return go("calle"); }
  if (has("mas")) { S.shown += 100; return search(); }
  if (has("sinc")) { Datos.sync(); return progress(); }
});
document.addEventListener("submit", e => {
  e.preventDefault(); const f = e.target, v = n => f.elements[n]?.value.trim() ?? "";
  if (f.dataset.form === "escribe") { if (!v("t")) return $("typed").focus(); const g = Quiz.grade(S.quiz.q, v("t")); return settle(g.score, { text: v("t"), note: g.note }); }
  if (f.dataset.form === "enlace") { if (!Datos.connect(v("t"))) return say("Ese enlace no es válido."); Datos.sync(); return say("Conectando con su hoja…"); }
  const x = S.edit, F = { c: v("c"), d: v("d"), x: v("x"), t: v("t") };
  if (!x.old) { if (!/^\p{L}/u.test(v("w"))) return say("Escriba la palabra."); saveWord(x.l, [v("w"), F.c, F.d, F.x, F.t, "", "", "", ""]); S.find = v("w"); return go("buscar"); }
  const r = rowOf(x); [r[1], r[2], r[3], r[4]] = [F.c, F.d, F.x, F.t]; Datos.LS.set("palabras", Datos.filas); load(); S.street = {}; Datos.edit({ op: "cambia", l: x.l, w: x.w, f: F }).then(() => say("Cambio guardado en su hoja.")).catch(() => say("El cambio subirá al recuperar la conexión.")); show(x.l + "/" + x.k);
});
document.addEventListener("input", e => { if (e.target.id === "q") { S.find = e.target.value; S.found = null; S.shown = 60; search(); } });
document.addEventListener("keydown", e => { const Z = S.view === "practicar" && S.quiz; if (Z?.q?.options && !Z.done && /^[1-4]$/.test(e.key) && !e.ctrlKey && !e.metaKey) settle(+e.key - 1 === Z.q.right ? 2 : 0, { pick: +e.key - 1 }); if (e.key === "Enter" && e.target.id === "q" && S.find.trim()) lookup(); });
document.addEventListener("toggle", e => { if (e.target.dataset?.qr !== undefined && e.target.open) { const q = qrcode(0, "M"); q.addData(Datos.share()); q.make(); $("qr").innerHTML = q.createSvgTag({ scalable: true }); } }, true);
let tx = null; site.addEventListener("touchstart", e => { tx = e.touches.length === 1 ? [e.touches[0].clientX, e.touches[0].clientY] : null; }, { passive: true });
site.addEventListener("touchend", e => { if (!tx || S.view !== "calle") return; const x = e.changedTouches[0].clientX - tx[0], y = e.changedTouches[0].clientY - tx[1]; tx = null; if (Math.abs(x) > 70 && Math.abs(y) < 50) step(x < 0 ? 1 : -1); }, { passive: true });

// ARRANQUE
const style = document.createElement("style"); style.textContent = Calle.css(); document.head.append(style);
Datos.fromUrl(); load();
// El widget abre aquí el buscador: ?ir=buscar&l=en
{ const q = new URLSearchParams(location.search), l = q.get("l"); if (LANGS.includes(l)) S.l = l; if (q.get("ir") === "buscar") S.view = "buscar"; if (q.has("ir") || q.has("l")) history.replaceState(null, "", location.pathname); }
scene(S.l); draw();
Datos.onchange = () => { load(); if (S.view === "progreso" || (S.view === "calle" && !site.querySelector(".linea"))) { S.street = {}; draw(); } else if (S.view === "practicar" && !S.quiz) draw(); };
if (Datos.linked()) Datos.sync();
document.addEventListener("visibilitychange", () => { if (document.hidden) { if (Datos.pending() && Datos.linked()) Datos.sync(false); } else { if (Datos.linked() && Date.now() - Datos.at > 18e5) Datos.sync(); $("escena").className = Calle.light(); } });
addEventListener("online", () => Datos.linked() && Datos.sync());
if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js");
}
