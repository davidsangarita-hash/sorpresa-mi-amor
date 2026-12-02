const $ = id => document.getElementById(id);
const ICONO = {foto:"📷", cupon:"🎟️", mensaje:"✉️"};
const REDUCIDO = matchMedia("(prefers-reduced-motion: reduce)").matches;
$("titulo").textContent = CONFIG.titulo;
$("sub").textContent = CONFIG.subtitulo;
$("pie").textContent = CONFIG.pie;
document.title = CONFIG.titulo;

/* ---------- Estado guardado en el navegador ---------- */
let abiertas = [], ultima = 0;
try {
  abiertas = JSON.parse(localStorage.getItem("adviento-abiertas") || "[]");
  ultima = Number(localStorage.getItem("adviento-ultima") || 0);
} catch(e) {}
const guardar = () => { try {
  localStorage.setItem("adviento-abiertas", JSON.stringify(abiertas));
  localStorage.setItem("adviento-ultima", String(ultima));
} catch(e) {} };

/* ---------- Reglas de desbloqueo: por fecha y/o cada 24 horas ---------- */
const ESPERA = CONFIG.horasEntreApertura * 3600000;
const MODO = CONFIG.desbloqueo;
const [AI, MI, DI] = CONFIG.fechaInicio.split("-").map(Number);
const fechaPuerta = d => new Date(AI, MI - 1, DI + d - 1);          // 00:00 hora local de ella
const faltaFecha = d => CONFIG.modoPrueba || MODO === "24h" ? 0 : Math.max(0, fechaPuerta(d).getTime() - Date.now());
const faltaEspera = () => CONFIG.modoPrueba || MODO === "fecha" || !ultima ? 0 : Math.max(0, ultima + ESPERA - Date.now());
const faltaPuerta = d => Math.max(faltaFecha(d), faltaEspera());
const puedePuerta = d => faltaPuerta(d) === 0;
const etiquetaFecha = d => fechaPuerta(d).toLocaleDateString("es", {day: "numeric", month: "short"});
const siguiente = () => { for (let d = 1; d <= 24; d++) if (!abiertas.includes(d)) return d; return 0; };
const esc = s => { const d = document.createElement("div"); d.textContent = s; return d.innerHTML; };
const dos = n => String(n).padStart(2, "0");

function fmt(ms){
  const t = Math.ceil(ms / 1000), dd = Math.floor(t / 86400);
  return (dd ? dd + (dd === 1 ? " día " : " días ") : "") + dos(Math.floor(t % 86400 / 3600)) + ":" + dos(Math.floor(t % 3600 / 60)) + ":" + dos(t % 60);
}
function contarListas(){
  let n = 0;
  for (let d = 1; d <= 24; d++) if (!abiertas.includes(d) && puedePuerta(d)) n++;
  return CONFIG.ordenSecuencial ? Math.min(n, 1) : n;
}
function pintarAviso(){
  const av = $("aviso"), sig = siguiente();
  if (!sig) av.textContent = "¡Abriste las 24 sorpresas! Te amo ♥";
  else if (CONFIG.modoPrueba) av.textContent = "Modo prueba: todo desbloqueado";
  else {
    const f = faltaPuerta(sig);
    if (f > 0) av.textContent = "Tu próxima sorpresa se abre en " + fmt(f);
    else { const n = contarListas(); av.textContent = n > 1 ? "Tienes " + n + " sorpresas listas ♥" : "Hoy puedes abrir una puerta ♥"; }
  }
}

/* ---------- Puertas ---------- */
const botones = [];
function construir(){
  for (let d = 1; d <= 24; d++){
    const b = document.createElement("button");
    b.className = "door entrada"; b.style.setProperty("--i", d);
    b.setAttribute("aria-label", "Día " + d);
    b.innerHTML = '<span class="fondo"></span><span class="frente">' + d + '<small></small></span>';
    b.onclick = () => clic(d, b);
    $("grid").appendChild(b); botones[d] = b;
  }
  actualizar();
}
function actualizar(){
  for (let d = 1; d <= 24; d++){
    const b = botones[d], ab = abiertas.includes(d);
    const ok = ab || !razon(d);
    b.classList.toggle("bloqueada", !ok);
    b.setAttribute("aria-disabled", String(!ok));
    b.classList.toggle("abierta", ab);
    b.classList.toggle("lista", !ab && ok);
    b.querySelector(".frente small").textContent = !ab && !CONFIG.modoPrueba && MODO !== "24h" ? etiquetaFecha(d) : "";
    b.querySelector(".fondo").innerHTML = ab ? "<i>" + ICONO[DIAS[d].tipo] + "</i><small>" + d + "</small>" : "♥";
  }
  pintarAviso();
}
/* Motivo por el que una puerta no se puede abrir ("" = sí se puede) */
function razon(d){
  if (CONFIG.modoPrueba) return "";
  if (faltaFecha(d) > 0) return "Aún no es tiempo ♥ Esta sorpresa se abre el " + fechaPuerta(d).toLocaleDateString("es", {day: "numeric", month: "long"}) + ".";
  if (CONFIG.ordenSecuencial && d !== siguiente()) return "Primero abre la puerta " + siguiente() + " ♥";
  if (faltaEspera() > 0) return "Espera un poquito ♥ Tu próxima puerta se abre en " + fmt(faltaEspera()) + ".";
  return "";
}
let tt;
function toast(m){
  const t = $("toast"); t.textContent = m; t.classList.add("on");
  clearTimeout(tt); tt = setTimeout(() => t.classList.remove("on"), 3400);
}
function clic(d, b){
  if (abiertas.includes(d)) return mostrar(d);
  const motivo = razon(d);
  if (motivo){
    toast(motivo);
    b.classList.remove("sacude"); void b.offsetWidth; b.classList.add("sacude");
    return;
  }
  abiertas.push(d); ultima = Date.now(); guardar(); actualizar();
  const r = b.getBoundingClientRect();
  burst(r.left + r.width/2, r.top + r.height/2, 70);
  setTimeout(() => mostrar(d), 750);
}

/* ---------- Contenido de cada día ---------- */
function mostrar(d){
  const x = DIAS[d], c = $("contenido");
  if (x.tipo === "foto"){
    c.innerHTML = '<div class="cuelga"><div class="polaroid"><div class="foto"><img alt="" src="'+esc(x.img)+'"></div><p>'+esc(x.texto)+'</p></div></div>';
    const img = c.querySelector("img");
    img.onerror = () => { img.parentNode.innerHTML = '<div class="vacio">Aquí va tu foto.<br>Guárdala como <b>'+esc(x.img)+'</b></div>'; };
  } else if (x.tipo === "cupon"){
    c.innerHTML = '<div class="cupon"><div class="tag">Cupón de '+esc(CONFIG.de)+' para '+esc(CONFIG.nombre)+'</div><h2>'+esc(x.titulo)+'</h2><p>'+esc(x.texto)+'</p><button class="btn" id="dl">Descargar cupón</button></div>';
    $("dl").onclick = () => descargarCupon(d);
  } else {
    const palabras = x.texto.split(" ").map((w,i) => '<span style="animation-delay:'+(0.7+i*0.07)+'s">'+esc(w)+' </span>').join("");
    c.innerHTML = '<div class="carta"><h2>'+esc(x.titulo)+'</h2><p>'+palabras+'</p></div>';
  }
  $("modal").classList.add("on");
  setTimeout(() => burst(innerWidth/2, innerHeight*0.35, 45), 500);
  if (d === 24) [900, 1700, 2500].forEach(t => setTimeout(() => burst(Math.random()*innerWidth, innerHeight*0.4, 60), t));
}
const cerrar = () => $("modal").classList.remove("on");
$("cerrar").onclick = cerrar;
$("modal").onclick = e => { if (e.target.id === "modal") cerrar(); };
document.addEventListener("keydown", e => { if (e.key === "Escape") cerrar(); });

/* ---------- Partículas (canvas): confeti de corazones y pétalos ---------- */
const cv = $("fx"), cx = cv.getContext("2d");
let parts = [], corriendo = false;
const COLORES = ["#e6477f","#ff8fb8","#ffc2d8","#ffffff","#f7a8c4","#ffd166"];
const ajustar = () => { cv.width = innerWidth; cv.height = innerHeight; };
addEventListener("resize", ajustar); ajustar();

function corazon(s){
  cx.beginPath(); cx.moveTo(0, s*.3);
  cx.bezierCurveTo(-s*.95, -s*.35, -s*.5, -s, 0, -s*.45);
  cx.bezierCurveTo(s*.5, -s, s*.95, -s*.35, 0, s*.3);
  cx.fill();
}
function burst(x, y, n){
  if (REDUCIDO) return;
  for (let i = 0; i < n; i++){
    const a = Math.random() * Math.PI * 2, v = 3 + Math.random() * 10, r = Math.random();
    parts.push({x, y, vx: Math.cos(a)*v, vy: Math.sin(a)*v - 5, g: .18, rot: Math.random()*6, vr: (Math.random()-.5)*.3,
      s: 7 + Math.random()*11, c: COLORES[i % COLORES.length], forma: r < .5 ? 0 : r < .8 ? 1 : 2, vida: 90 + Math.random()*70, max: 160});
  }
  arrancar();
}
function arrancar(){ if (!corriendo){ corriendo = true; requestAnimationFrame(loop); } }
function loop(){
  cx.clearRect(0, 0, cv.width, cv.height);
  parts = parts.filter(p => p.vida > 0);
  for (const p of parts){
    p.vx *= .985; p.vy += p.g; p.x += p.vx; p.y += p.vy; p.rot += p.vr; p.vida--;
    cx.save(); cx.translate(p.x, p.y); cx.rotate(p.rot);
    cx.globalAlpha = Math.min(1, p.vida / 35); cx.fillStyle = p.c;
    if (p.forma === 0) corazon(p.s);
    else if (p.forma === 1){ cx.beginPath(); cx.arc(0, 0, p.s*.35, 0, 7); cx.fill(); }
    else { cx.beginPath(); cx.ellipse(0, 0, p.s*.6, p.s*.3, 0, 0, 7); cx.fill(); }
    cx.restore();
  }
  if (parts.length) requestAnimationFrame(loop); else corriendo = false;
}

/* Estela de corazoncitos que sigue al mouse */
let ultimoRastro = 0;
addEventListener("pointermove", e => {
  if (REDUCIDO || e.pointerType !== "mouse" || Date.now() - ultimoRastro < 45) return;
  ultimoRastro = Date.now();
  parts.push({x: e.clientX, y: e.clientY, vx: (Math.random()-.5)*1.2, vy: -1 - Math.random(), g: -.02, rot: 0, vr: (Math.random()-.5)*.1,
    s: 5 + Math.random()*5, c: COLORES[Math.floor(Math.random()*3)], forma: 0, vida: 38, max: 38});
  arrancar();
});

/* ---------- Fondo: pétalos que caen y brillos ---------- */
function petalo(){
  if (REDUCIDO) return;
  const p = document.createElement("span"); p.className = "petalo";
  p.style.cssText = "--x:" + Math.random()*100 + "%;--s:" + (9 + Math.random()*13) + "px;--d:" + (9 + Math.random()*9) + "s;--sw:" + (Math.random()*220-110) + "px";
  $("fondo").appendChild(p);
  p.addEventListener("animationend", ev => { if (ev.animationName === "cae") p.remove(); });
}
setInterval(petalo, 650);
for (let i = 0; i < 10; i++) setTimeout(petalo, i * 200);
if (!REDUCIDO) for (let i = 0; i < 28; i++){
  const b = document.createElement("span"); b.className = "brillo";
  b.style.cssText = "--x:" + Math.random()*100 + "%;--y:" + Math.random()*100 + "%;--s:" + (2 + Math.random()*3) + "px;--d:" + (2.5 + Math.random()*3) + "s;--t:" + Math.random()*4 + "s";
  $("fondo").appendChild(b);
}

/* ---------- Cronómetro: desbloquea solo cuando se cumplen 24 h ---------- */
let listasAntes = contarListas();
setInterval(() => {
  const n = contarListas();
  if (n > listasAntes){ actualizar(); burst(innerWidth/2, 140, 60); }
  else if (n < listasAntes) actualizar();
  listasAntes = n; pintarAviso();
}, 1000);

/* ---------- Descargar cupón como imagen ---------- */
function lineas(ctx, texto, ancho){
  const out = []; let l = "";
  texto.split(" ").forEach(p => {
    const t = l ? l + " " + p : p;
    if (ctx.measureText(t).width > ancho && l){ out.push(l); l = p; } else l = t;
  });
  if (l) out.push(l);
  return out;
}
function descargarCupon(d){
  const x = DIAS[d], W = 1000, H = 520;
  const c = document.createElement("canvas"); c.width = W; c.height = H;
  const ctx = c.getContext("2d");
  const g = ctx.createLinearGradient(0,0,W,H); g.addColorStop(0,"#fff6f9"); g.addColorStop(1,"#ffd9e6");
  ctx.fillStyle = g; ctx.fillRect(0,0,W,H);
  ctx.strokeStyle = "#e6477f"; ctx.lineWidth = 8; ctx.setLineDash([26,14]);
  ctx.strokeRect(24,24,W-48,H-48); ctx.setLineDash([]);
  ctx.textAlign = "center";
  ctx.fillStyle = "#b02a5c"; ctx.font = "700 28px Nunito, sans-serif";
  ctx.fillText("Cupón de " + CONFIG.de + " para " + CONFIG.nombre, W/2, 100);
  ctx.fillStyle = "#e6477f"; ctx.font = "56px Gloock, Georgia, serif";
  ctx.fillText(x.titulo, W/2, 190);
  ctx.fillStyle = "#5a1a38"; ctx.font = "32px Nunito, sans-serif";
  lineas(ctx, x.texto, W-200).forEach((l,i) => ctx.fillText(l, W/2, 270 + i*46));
  ctx.fillStyle = "#b02a5c"; ctx.font = "26px Nunito, sans-serif";
  ctx.fillText("Válido para canjear cuando quieras ♥", W/2, H-62);
  const a = document.createElement("a");
  a.download = "cupon-dia-" + d + ".png"; a.href = c.toDataURL("image/png"); a.click();
}

construir();
