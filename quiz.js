// Motor de «Idiomas»: palabras, preguntas, corrección y repaso espaciado.
// No toca la pantalla ni la red, para poder probarlo aparte.
const Quiz = (() => {
  const norm = s => String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ").trim();
  const keyOf = w => norm(w).slice(0, 60);
  const tidy = (s, n = 190) => {
    s = String(s ?? "").trim();
    if (!s) return "";
    if (s.length > n) s = s.slice(0, n).replace(/\s+\S*$/, "").replace(/[,;:.]$/, "") + "…";
    s = s[0].toUpperCase() + s.slice(1);
    return /[.!?…»)]$/.test(s) ? s : s + ".";
  };
  const shuffle = (a, rnd = Math.random) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  // PALABRAS. Fila de la hoja: Palabra, Categoría, Definición, Ejemplo, Traducción, Entrada, Origen, Etimología, Acepciones
  const sensesOf = text => String(text ?? "").split("\n").map(line => {
    const m = /^\d+\.\s*(.*)$/.exec(line.trim());
    if (!m) return null;
    let t = m[1], c = "", x = "", tag = [];
    const e = /«([^«]*)»\s*$/.exec(t);
    if (e) { x = e[1]; t = t.slice(0, e.index).trim(); }
    for (let p; (p = /^\(([^()]*)\)\s*/.exec(t)); t = t.slice(p[0].length)) c ? tag.push(p[1]) : (c = p[1]);
    return t ? { c, tag: tag.join(", "), d: t, x } : null;
  }).filter(Boolean);
  const classOf = c => { c = norm(c); return /^(nom|noun|sust|subst|n\.)/.test(c) ? "n" : /verb|locucion verbal/.test(c) && !/adverb/.test(c) ? "v" : /^adj/.test(c) ? "a" : c ? "o" : ""; };
  const word = (l, r) => {
    const clean = t => (/^Sin datos/.test(t ?? "") ? "" : String(t ?? "").trim());
    const s = sensesOf(clean(r[8])), w = String(r[0] ?? "").trim(), c = clean(r[1]) || s[0]?.c || "";
    return { l, k: keyOf(w), w, c, d: clean(r[2]) || s[0]?.d || "", x: clean(r[3]), t: clean(r[4]), v: clean(r[5]), o: clean(r[7]), s: s.length > 1 ? s : [], g: classOf(c) };
  };

  // PARECIDOS. Dos textos se parecen si comparten un tercio de sus palabras con contenido: no sirven como respuestas rivales
  const EMPTY = new Set("para como sobre entre desde hasta cuando donde quien cual that with from which into some used something someone person people having being para como mais pelo pela dans avec pour quelque quelqu chose personne dicho relativo perteneciente accion efecto alguien algo otra otro cosa".split(" "));
  const stems = s => new Set((norm(s).match(/[a-zñ]+/g) ?? []).filter(x => x.length > 3 && !EMPTY.has(x)).map(x => x.slice(0, 6)));
  const alike = (a, b) => { if (norm(a) === norm(b)) return true; const A = stems(a), B = stems(b), n = Math.min(A.size, B.size); if (!n) return false; let k = 0; for (const x of A) if (B.has(x)) k++; return k / n >= 0.34; };

  // HUECOS. Busca la forma de la palabra que aparece en una frase (con sus terminaciones)
  const letters = /[\p{L}\p{M}]+(?:-[\p{L}\p{M}]+)*/gu;
  const common = (a, b) => { let i = 0; while (i < a.length && a[i] === b[i]) i++; return i; };
  const bare = w => norm(w).replace(/^(se |s'|to |a |o |le |la |the )/, "");
  const formIn = (text, w, least = 0.6) => {
    const b = bare(w);
    if (/[ ]/.test(b)) { const i = norm(text).indexOf(b); return i >= 0 && norm(text).length === text.length ? { i, n: b.length } : null; }
    let best = null;
    for (const m of String(text).matchAll(letters)) {
      const t = norm(m[0]), n = common(t, b);
      if (t === b || (n >= 3 && n / b.length >= least && t.length <= b.length + 5)) { const score = t === b ? 99 : n; if (!best || score > best.score) best = { i: m.index, n: m[0].length, score }; }
    }
    return best;
  };
  const GAP = "_____";
  const hide = (text, w) => { for (let k = 0, f; k < 4 && (f = formIn(text, w, 0.7)); k++) text = text.slice(0, f.i) + GAP + text.slice(f.i + f.n); return text; };

  // PREGUNTAS
  const TYPES = { sig: "Significado", def: "De la definición a la palabra", tra: "Traducción", hue: "Completar el ejemplo", ace: "Otras acepciones", edef: "Escribir desde la definición", etra: "Escribir desde la traducción", ehue: "Escribir en el ejemplo", con: "Conectores", reg: "Reglas de gramática", fal: "Falsos amigos", ver: "Verbos", pre: "Preposiciones", fra: "Expresiones", dic: "Dictado" };
  const isWriting = q => q.type[0] === "e";
  const rivals = (all, x, text, ok, rnd) => {
    const out = [], used = [text(x)];
    const take = list => { for (const y of shuffle(list, rnd)) { if (out.length === 3) return; const t = text(y); if (!t || y.k === x.k || !ok(y) || used.some(u => alike(u, t))) continue; used.push(t); out.push(t); } };
    take(all.filter(y => y.l === x.l && y.g && y.g === x.g));
    if (out.length < 3) take(all.filter(y => y.l === x.l && y.g !== x.g));
    return out.length === 3 ? out : null;
  };
  const otherSenses = x => x.s.slice(1, 6).filter(y => y.d.length > 12 && y.d.length < 200 && !alike(y.d, x.d) && !formIn(y.d, x.w, 0.7) && !/^(plural|alternative|obsolete|variante|forme)/i.test(y.d));
  const can = {
    sig: x => !!x.d, def: x => !!x.d, tra: x => x.l !== "es" && !!x.t,
    hue: x => !!x.x && !!formIn(x.x, x.w), ace: x => otherSenses(x).length > 0,
    edef: x => !!x.d, etra: x => x.l !== "es" && !!x.t, ehue: x => !!x.x && !!formIn(x.x, x.w),
  };
  const make = (type, x, all, rnd = Math.random) => {
    if (!can[type](x)) return null;
    const q = { type, l: x.l, k: x.k, w: x.w }, pick = (right, wrong) => { if (!wrong) return null; q.options = shuffle([right, ...wrong], rnd); q.right = q.options.indexOf(right); return q; };
    const free = y => !alike(y.d, x.d) && !(x.t && y.t && alike(y.t, x.t));
    const gap = () => { const f = formIn(x.x, x.w); q.form = x.x.slice(f.i, f.i + f.n); q.text = x.x.slice(0, f.i) + GAP + x.x.slice(f.i + f.n); q.clue = tidy(hide(x.d, x.w)); };
    if (type === "sig") return pick(tidy(hide(x.d, x.w)), rivals(all, x, y => tidy(hide(y.d, y.w)), free, rnd));
    if (type === "def") { q.text = tidy(hide(x.d, x.w)); return pick(x.w, rivals(all, x, y => y.w, free, rnd)); }
    if (type === "tra") return pick(tidy(x.t), rivals(all, x, y => tidy(y.t), free, rnd));
    if (type === "hue") { gap(); return pick(x.w, rivals(all, x, y => y.w, free, rnd)); }
    if (type === "ace") {
      const list = otherSenses(x), s = list[Math.floor(rnd() * list.length)], g = classOf(s.c);
      q.text = tidy(x.d);
      const out = [], used = [s.d];
      for (const y of shuffle(all.filter(y => y.l === x.l && y.k !== x.k && y.s.length), rnd)) {
        const c = otherSenses(y).find(z => classOf(z.c) === g);
        if (!c || used.some(u => alike(u, c.d)) || x.s.some(z => alike(z.d, c.d)) || alike(x.d, c.d)) continue;
        used.push(c.d); out.push(tidy(c.d));
        if (out.length === 3) break;
      }
      return pick(tidy(s.d), out.length === 3 ? out : null);
    }
    const b = x.w.replace(/^(Se |To )/, "");
    if (type === "ehue") gap(); else q.text = type === "etra" ? tidy(x.t) : tidy(hide(x.d, x.w));
    if (type === "etra") q.clue = tidy(hide(x.d, x.w));
    q.accept = [...new Set([x.w, b, q.form].filter(Boolean))];
    const show = q.form ?? x.w;
    q.hint = show[0].toUpperCase() + " · " + show.length + (show.includes(" ") ? " caracteres" : " letras");
    return q;
  };
  // Lo primero, reconocer; después, completar y matizar; al final, escribir de memoria
  const plan = (level, write) => level <= 1 ? ["sig", "def", "tra", "tra"] : level === 2 ? ["hue", "ace", "def", "tra"] : write ? ["ehue", "edef", "etra", "ace", "ehue"] : ["hue", "ace", "def", "hue"];
  const ask = (x, all, { level = 0, write = true, only = null, avoid = null, rnd = Math.random } = {}) => {
    const first = only ? [only] : shuffle(plan(level, write), rnd).filter(t => t !== avoid);
    for (const t of [...first, "sig", "def"]) { const q = make(t, x, all, rnd); if (q) return q; }
    return null;
  };

  // CORRECCIÓN de lo escrito: 2 bien, 1 casi (una letra), 0 mal
  const distance = (a, b) => { let p = Array.from({ length: b.length + 1 }, (_, i) => i); for (let i = 1; i <= a.length; i++) { const c = [i]; for (let j = 1; j <= b.length; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] !== b[j - 1])); p = c; } return p[b.length]; };
  // Dictado de una frase: se comparan las palabras en orden, sin contar mayúsculas ni puntuación
  const tokens = s => norm(s).replace(/['-]/g, " ").match(/[\p{L}\p{N}]+/gu) ?? [];
  const dictation = (q, text) => {
    const a = tokens(q.form), b = tokens(text), t = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0));
    for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) t[i][j] = a[i] === b[j] ? 1 + t[i + 1][j + 1] : Math.max(t[i + 1][j], t[i][j + 1]);
    const miss = []; for (let i = 0, j = 0; i < a.length;) if (j < b.length && a[i] === b[j]) { i++; j++; } else if (j < b.length && t[i][j + 1] > t[i + 1][j]) j++; else miss.push(a[i++]);
    const extra = b.length - (a.length - miss.length);
    if (!miss.length && !extra) return { score: 2 };
    const note = miss.length ? "Falla en: " + miss.join(", ") + "." : "Sobra alguna palabra.";
    return { score: (miss.length + Math.max(0, extra - miss.length)) / a.length <= 0.25 ? 1 : 0, note };
  };
  const spoken = (x, src, { level = 0, rnd = Math.random } = {}) => {
    const n = tokens(src.x).length, frase = n >= 3 && n <= 12 && rnd() < (level ? 0.65 : 0.35), form = frase ? src.x : src.w;
    return { type: "dic", l: x.l, k: x.k, w: src.w, form, frase, accept: [form], hint: frase ? "Escriba la frase" : "Escriba la palabra", kind: frase ? "Dictado: una frase" : "Dictado: una palabra", clue2: src.d ? tidy(hide(src.d, src.w)) : "" };
  };
  const grade = (q, text) => {
    const raw = s => String(s).normalize("NFC").toLowerCase().replace(/[’]/g, "'").replace(/\s+/g, " ").trim(), t = raw(text);
    if (!t) return { score: 0 };
    if (q.accept.some(a => raw(a) === t)) return { score: 2 };
    if (q.accept.some(a => norm(a) === norm(t))) return { score: 2, note: "Atención a las tildes." };
    if (q.frase) return dictation(q, text);
    if (!q.strict && q.accept.some(a => a.length >= 5 && distance(norm(a), norm(t)) === 1)) return { score: 1, note: "Casi: falla una letra." };
    return { score: 0 };
  };

  // REPASO ESPACIADO. Registro: [nivel, día en que toca, veces vista, aciertos, olvidos, último día]
  const WAIT = [1, 1, 3, 7, 16, 35, 90], MASTER = 4;
  const dayOf = (d = new Date()) => Math.floor((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())) / 864e5);
  const isoOf = n => new Date(n * 864e5).toISOString().slice(0, 10);
  const next = (rec, score, today) => {
    let [lv, due, seen, ok, lapses] = rec ?? [0, today, 0, 0, 0];
    seen++;
    if (score === 2) { ok++; if (today >= due) { lv = Math.min(lv + 1, WAIT.length - 1); due = today + WAIT[lv]; } }
    else if (score === 1) { ok++; due = Math.max(due, today + Math.max(1, Math.ceil(WAIT[lv] / 2))); }
    else { if (lv > 0) lapses++; lv = lv >= MASTER ? 2 : lv > 1 ? 1 : 0; due = today + 1; }
    return [lv, due, seen, ok, lapses, today];
  };
  const stateOf = rec => !rec || !rec[2] ? "nueva" : rec[0] >= MASTER ? "dominada" : "aprendiendo";
  const isHard = rec => !!rec && rec[2] - rec[3] > 0 && rec[0] < MASTER;
  const hardness = rec => rec[4] * 2 + (rec[2] - rec[3]) / rec[2] * 3 + (rec[2] - rec[3]) * 0.5;

  const weave = groups => { const out = []; for (let i = 0; groups.some(g => i < g.length); i++) for (const g of groups) if (i < g.length) out.push(g[i]); return out; };
  const session = (words, recOf, { langs, n = 10, mode = "repaso", today, rnd = Math.random }) => {
    const mine = words.filter(x => langs.includes(x.l) && x.d), byLang = list => weave(shuffle(langs, rnd).map(l => list.filter(x => x.l === l)));
    if (mode === "dificiles") return mine.filter(x => isHard(recOf(x))).sort((a, b) => hardness(recOf(b)) - hardness(recOf(a))).slice(0, n);
    if (mode === "acepciones") return byLang(shuffle(mine.filter(can.ace), rnd)).slice(0, n);
    const seen = mine.filter(x => recOf(x)?.[2]), fresh = byLang(shuffle(mine.filter(x => !recOf(x)?.[2]), rnd));
    const late = x => (today - recOf(x)[1] + 1) / WAIT[recOf(x)[0]];
    const due = shuffle(seen.filter(x => recOf(x)[1] <= today), rnd).sort((a, b) => late(b) - late(a));   // primero las más atrasadas respecto a su propio plazo
    const room = due.length <= 2 * n ? Math.min(2, fresh.length) : 0;   // con mucho atraso no se añaden palabras nuevas
    const pick = due.slice(0, n - room);
    pick.push(...fresh.slice(0, n - pick.length));
    if (pick.length < n) pick.push(...shuffle(seen.filter(x => !pick.includes(x)), rnd).sort((a, b) => recOf(a)[1] - recOf(b)[1]).slice(0, n - pick.length));
    return shuffle(pick, rnd);
  };
  return { norm, keyOf, tidy, word, sensesOf, alike, formIn, hide, make, ask, can, grade, spoken, next, stateOf, isHard, hardness, session, dayOf, isoOf, isWriting, TYPES, MASTER, WAIT, GAP };
})();
if (typeof module !== "undefined") module.exports = Quiz;
