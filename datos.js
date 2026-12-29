// Datos: copia en el dispositivo, cola de cambios y conexión con el script. Aquí no hay direcciones ni claves:
// llegan con el enlace personal (#enlace=dirección|clave) y se quedan en este dispositivo.
const Datos = (() => {
  const LS = { get(k, d) { try { return JSON.parse(localStorage.getItem("idiomas-" + k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem("idiomas-" + k, JSON.stringify(v)); return true; } catch { return false; } } };
  const OKURL = /^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/;
  let link = LS.get("enlace", null), queue = LS.get("cola", { p: {}, s: {}, w: [] }), busy = null, bad = false;
  const D = { filas: LS.get("palabras", null), prog: LS.get("prog", {}), days: LS.get("dias", {}), at: LS.get("fecha", 0), onchange: () => {} };
  const saveQueue = () => LS.set("cola", queue), saveProg = () => { LS.set("prog", D.prog); LS.set("dias", D.days); };

  const connect = text => {
    let t = String(text || "").trim(); const m = /#enlace=([^&\s]+)/.exec(t); if (m) t = m[1];
    try { t = decodeURIComponent(t); } catch { return false; }
    const [u, k] = t.split("|"); if (!OKURL.test(u) || !/^[\w-]{20,}$/.test(k ?? "")) return false;
    link = { u, k }; bad = false; LS.set("enlace", link); navigator.storage?.persist?.().catch(() => {}); return true;
  };
  const fromUrl = () => { if (!/^#enlace=/.test(location.hash)) return false; const ok = connect(location.hash); history.replaceState(null, "", location.pathname + location.search); return ok; };
  const call = async (op, data = {}, wait = 60000) => {
    if (!link) throw new Error("sin enlace");
    const c = new AbortController(), t = setTimeout(() => c.abort(), wait);
    try { const r = await (await fetch(link.u, { method: "POST", body: JSON.stringify({ ...data, op, k: link.k }), signal: c.signal })).json(); if (!r.ok) { if (r.error === "clave") bad = true; throw new Error(r.error || "error"); } return r; } finally { clearTimeout(t); }
  };

  const record = (l, k, rec) => { (D.prog[l] ??= {})[k] = rec; queue.p[l + "|" + k] = rec; saveProg(); saveQueue(); };
  const day = (id, o) => { D.days[id] = o; queue.s[id] = o; saveProg(); saveQueue(); };
  const edit = job => { queue.w.push(job); saveQueue(); return push(); };

  // Sube la cola en orden. Lo que falla por falta de red se queda para la próxima vez
  const push = async () => {
    if (!link || bad) return;
    while (queue.w.length) {
      const j = queue.w[0];
      try { await call(j.op, j); } catch (e) { if (/abort|fetch|network|ocupado|JSON|token/i.test(e.message + e.name) || bad) throw e; }
      queue.w.shift(); saveQueue();
    }
    const p = { ...queue.p }, s = { ...queue.s };
    if (Object.keys(p).length || Object.keys(s).length) {
      await call("avance", { p: Object.entries(p).slice(0, 400).map(([id, r]) => { const i = id.indexOf("|"); return [id.slice(0, i), id.slice(i + 1), ...r]; }), s: Object.entries(s).slice(0, 60).map(([id, o]) => [id, o.n, o.ok, JSON.stringify({ l: o.l, t: o.t })]) });
      for (const k of Object.keys(p).slice(0, 400)) if (queue.p[k] === p[k]) delete queue.p[k];
      for (const k of Object.keys(s).slice(0, 60)) if (queue.s[k] === s[k]) delete queue.s[k];
      saveQueue();
    }
  };
  const pull = async () => {
    const r = await call("todo"), n = f => Object.values(f ?? {}).reduce((s, x) => s + x.length, 0);
    if (n(r.filas) >= n(D.filas) / 2) { D.filas = r.filas; LS.set("palabras", D.filas); }
    for (const [l, k, ...rec] of r.prog) { const id = l + "|" + k, mine = queue.p[id]; if (!mine || mine[2] < rec[2]) (D.prog[l] ??= {})[k] = rec.map(Number); }
    for (const [id, q, ok, j] of r.dias) if (!queue.s[id] || queue.s[id].n < q) { let o = {}; try { o = JSON.parse(j); } catch {} D.days[id] = { n: +q, ok: +ok, l: o.l ?? {}, t: o.t ?? {} }; }
    D.at = Date.now(); LS.set("fecha", D.at); saveProg();
  };
  const sync = (full = true) => busy ??= (async () => { try { await push(); if (full) await pull(); D.error = ""; } catch (e) { D.error = !link ? "" : bad ? "clave" : "red"; } finally { busy = null; D.onchange(); } })();
  const pending = () => queue.w.length + Object.keys(queue.p).length;
  return Object.assign(D, { LS, connect, fromUrl, call, record, day, edit, sync, pending, linked: () => !!link && !bad, bad: () => bad, busy: () => !!busy, share: () => link && location.origin + location.pathname + "#enlace=" + encodeURIComponent(link.u + "|" + link.k) });
})();
