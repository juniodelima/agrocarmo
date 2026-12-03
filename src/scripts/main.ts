// =====================================================
//  AgroCarmo · interações do site (vanilla, sem libs)
// =====================================================
const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => Array.from(r.querySelectorAll<T>(s));
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

/* ---------- 1. Títulos: palavras que sobem ---------- */
function splitWords(el: HTMLElement) {
  let i = 0;
  const walk = (node: Node) => {
    Array.from(node.childNodes).forEach((child) => {
      if (child.nodeType === 3) {
        const parts = (child.textContent || "").split(/(\s+)/);
        const frag = document.createDocumentFragment();
        parts.forEach((p) => {
          if (!p) return;
          if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(" ")); return; }
          const w = document.createElement("span");
          w.className = "w";
          const inner = document.createElement("span");
          inner.style.setProperty("--i", String(i++));
          inner.textContent = p;
          w.appendChild(inner);
          frag.appendChild(w);
        });
        child.replaceWith(frag);
      } else if (child.nodeType === 1 && (child as Element).tagName !== "A") walk(child);
    });
  };
  walk(el);
}
$$("[data-split]").forEach((el) => splitWords(el));

/* ---------- 2. Reveal ao rolar ---------- */
const io = new IntersectionObserver(
  (entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }),
  { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
);
$$(".rv, .rv-img, [data-rv], [data-split]").forEach((el) => {
  if (el.hasAttribute("data-split-now") || el.hasAttribute("data-rv-now")) requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add("in")));
  else io.observe(el);
});

/* ---------- 3. Header e voltar ao topo ---------- */
const header = $("[data-header]");
const toTop = $("[data-totop]");
let lastY = window.scrollY;
let ticking = false;
function onScroll() {
  const y = window.scrollY;
  toTop?.classList.toggle("show", y > 700);
  if (header) {
    header.classList.toggle("is-scrolled", y > 20);
    const menuOpen = document.documentElement.classList.contains("menu-open");
    header.classList.toggle("is-hidden", !menuOpen && y > 500 && y > lastY + 4);
    if (y < lastY - 4) header.classList.remove("is-hidden");
  }
  lastY = y;
  ticking = false;
}
addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
onScroll();
toTop?.addEventListener("click", () => scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" }));

/* ---------- 4. Menu mobile ---------- */
const burger = $("[data-burger]");
const mnav = $("[data-mnav]");
function setMenu(open: boolean) {
  document.documentElement.classList.toggle("menu-open", open);
  burger?.setAttribute("aria-expanded", String(open));
  burger?.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  mnav?.setAttribute("aria-hidden", String(!open));
}
burger?.addEventListener("click", () => setMenu(!document.documentElement.classList.contains("menu-open")));
$$("a", mnav || document.createElement("div")).forEach((a) => a.addEventListener("click", () => setMenu(false)));
addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

/* ---------- 5. Lista de serviços: foto que segue o cursor ---------- */
const svl = $("[data-svl]");
const float = $("[data-svl-float]");
if (svl && float && finePointer && !reduce) {
  const fimg = float.querySelector("img")!;
  let tx = 0, ty = 0, cx = 0, cy = 0, raf = 0, on = false;
  const loop = () => {
    cx += (tx - cx) * 0.16;
    cy += (ty - cy) * 0.16;
    float.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0)`;
    raf = on || Math.abs(tx - cx) > 0.5 ? requestAnimationFrame(loop) : 0;
  };
  svl.addEventListener("pointermove", (e) => {
    tx = e.clientX + 28; ty = e.clientY - 110;
    if (!raf) raf = requestAnimationFrame(loop);
  });
  $$<HTMLAnchorElement>("a[data-img]", svl).forEach((a) => {
    a.addEventListener("pointerenter", (e) => {
      const src = a.dataset.img;
      if (!src) { float.classList.remove("show"); return; }
      if (!float.classList.contains("show")) { cx = tx = e.clientX + 28; cy = ty = e.clientY - 110; }
      if (fimg.getAttribute("src") !== src) fimg.src = src;
      on = true;
      float.classList.add("show");
      if (!raf) raf = requestAnimationFrame(loop);
    });
  });
  svl.addEventListener("pointerleave", () => { on = false; float.classList.remove("show"); });
}

/* ---------- 6. Aberto agora (horário de Brasília) ---------- */
type Hor = { dias: string; abre: string; fecha: string; schema: string[] };
function statusAgora(hours: Hor[]) {
  const now = new Date(new Date().toLocaleString("en-US", { timeZone: "America/Sao_Paulo" }));
  const dia = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][now.getDay()];
  const min = now.getHours() * 60 + now.getMinutes();
  const toMin = (s: string) => { const [h, m] = s.split(":").map(Number); return h * 60 + m; };
  const hoje = hours.find((h) => h.schema.includes(dia));
  if (hoje && min >= toMin(hoje.abre) && min < toMin(hoje.fecha)) return { open: true, txt: `Aberto agora · até ${hoje.fecha.replace(":00", "h")}` };
  return { open: false, txt: "Fechado agora · chame no WhatsApp" };
}
$$("[data-open-status]").forEach((el) => {
  try {
    const st = statusAgora(JSON.parse(el.dataset.hours || "[]"));
    el.textContent = el.classList.contains("open-pill") ? (st.open ? "Aberto agora" : "Fechado agora") : st.txt;
    el.classList.toggle("is-closed", !st.open);
    el.parentElement?.querySelector("[data-open-dot]")?.classList.toggle("is-closed", !st.open);
  } catch { /* mantém texto padrão */ }
});

/* ---------- 7. Mito ou verdade ---------- */
const myths = $$("[data-myth]");
const mythCount = $("[data-myth-count]");
const revealed = new Set<number>();
myths.forEach((btn, i) => {
  btn.addEventListener("click", () => {
    const open = btn.getAttribute("aria-expanded") !== "true";
    btn.setAttribute("aria-expanded", String(open));
    const ans = btn.nextElementSibling as HTMLElement | null;
    if (ans) ans.hidden = !open;
    btn.parentElement?.classList.toggle("is-open", open);
    if (open) revealed.add(i);
    if (mythCount) mythCount.textContent = String(revealed.size);
  });
});

/* ---------- 8. Galeria: lightbox + carrossel mobile ---------- */
const lb = $("#lb-overlay");
if (lb) {
  const imgs = $$<HTMLImageElement>('img[data-lb-group="galeria"]');
  const lbImg = $<HTMLImageElement>("#lb-img", lb)!;
  const lbCap = $("#lb-cap", lb);
  const dotsBox = $("#lb-dots", lb);
  let cur = 0;
  const show = (i: number) => {
    cur = (i + imgs.length) % imgs.length;
    lbImg.style.opacity = "0";
    setTimeout(() => {
      lbImg.src = imgs[cur].dataset.lbSrc || imgs[cur].src;
      lbImg.alt = imgs[cur].alt;
      if (lbCap) lbCap.textContent = imgs[cur].alt;
      lbImg.onload = () => (lbImg.style.opacity = "1");
    }, 120);
    dotsBox?.querySelectorAll(".lb-dot").forEach((d, k) => d.classList.toggle("active", k === cur));
  };
  if (dotsBox) {
    imgs.forEach((_, k) => {
      const d = document.createElement("button");
      d.className = "lb-dot";
      d.setAttribute("aria-label", `Foto ${k + 1}`);
      d.addEventListener("click", () => show(k));
      dotsBox.appendChild(d);
    });
  }
  const single = imgs.length < 2;
  ["#lb-prev", "#lb-next", "#lb-dots"].forEach((s) => { const el = $(s, lb); if (el && single) el.style.display = "none"; });
  const open = (i: number) => {
    lb.hidden = false;
    lb.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => lb.classList.add("open"));
    show(i);
    $<HTMLButtonElement>("#lb-close", lb)?.focus();
  };
  const close = () => {
    lb.classList.remove("open");
    lb.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    setTimeout(() => (lb.hidden = true), 300);
  };
  $$("[data-lb-open]").forEach((b) => b.addEventListener("click", () => open(Number(b.dataset.lbOpen))));
  $("#lb-close", lb)?.addEventListener("click", close);
  $("#lb-prev", lb)?.addEventListener("click", () => show(cur - 1));
  $("#lb-next", lb)?.addEventListener("click", () => show(cur + 1));
  lb.addEventListener("click", (e) => { if (e.target === lb || (e.target as HTMLElement).classList.contains("lb-fig")) close(); });
  addEventListener("keydown", (e) => {
    if (lb.hidden) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") show(cur - 1);
    if (e.key === "ArrowRight") show(cur + 1);
  });
  let sx = 0;
  lb.addEventListener("touchstart", (e) => { sx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1));
  });
}

const carousel = $("[data-carousel]");
const cDots = $("[data-carousel-dots]");
if (carousel) {
  const items = $$(".gal__item", carousel);
  const mq = window.matchMedia("(max-width: 540px)");
  let timer: number | undefined;
  let idx = 0;
  let visible = false;
  let paused = false;
  if (cDots) items.forEach(() => { const d = document.createElement("span"); d.className = "dot"; cDots.appendChild(d); });
  const upd = () => cDots?.querySelectorAll(".dot").forEach((d, k) => d.classList.toggle("active", k === idx));
  const goTo = (i: number) => {
    idx = (i + items.length) % items.length;
    const it = items[idx];
    carousel.scrollTo({ left: it.offsetLeft - (carousel.offsetWidth - it.offsetWidth) / 2, behavior: "smooth" });
    upd();
  };
  const stop = () => { if (timer) clearInterval(timer); timer = undefined; };
  const play = () => { stop(); if (mq.matches && !reduce) timer = window.setInterval(() => goTo(idx + 1), 3500); };
  let deb: number | undefined;
  carousel.addEventListener("scroll", () => {
    clearTimeout(deb);
    deb = window.setTimeout(() => {
      const mid = carousel.scrollLeft + carousel.offsetWidth / 2;
      const f = items.findIndex((el) => el.offsetLeft + el.offsetWidth / 2 >= mid - 1);
      if (f >= 0) { idx = f; upd(); }
    }, 80);
  }, { passive: true });
  carousel.addEventListener("touchstart", () => { paused = true; stop(); }, { passive: true });
  carousel.addEventListener("touchend", () => { paused = false; setTimeout(() => visible && play(), 2500); });
  new IntersectionObserver((en) => {
    visible = en[0].isIntersecting;
    if (visible && !paused) play(); else stop();
  }, { threshold: 0.4 }).observe(carousel);
  document.addEventListener("visibilitychange", () => (document.hidden ? stop() : visible && !paused && play()));
  mq.addEventListener("change", () => (visible ? play() : stop()));
  upd();
}

/* ---------- 9. Mapa sob demanda (economiza ~1MB no carregamento) ---------- */
$$("[data-map]").forEach((frame) => {
  const load = () => {
    if (frame.querySelector("iframe")) return;
    const f = document.createElement("iframe");
    f.src = frame.dataset.src || "";
    f.title = "Mapa da AgroCarmo em Ceilândia";
    f.loading = "lazy";
    f.referrerPolicy = "no-referrer-when-downgrade";
    f.allowFullscreen = true;
    frame.appendChild(f);
    frame.querySelector("[data-map-load]")?.remove();
  };
  frame.querySelector("[data-map-load]")?.addEventListener("click", load);
  // carrega sozinho quando o visitante chega perto (sem pesar no início da página)
  new IntersectionObserver((en, o) => { if (en[0].isIntersecting) { o.disconnect(); setTimeout(load, 600); } }, { rootMargin: "200px" }).observe(frame);
});

/* ---------- 10. Formulário -> WhatsApp ---------- */
const form = $<HTMLFormElement>("[data-wa-form]");
form?.addEventListener("submit", (e) => {
  e.preventDefault();
  const fd = new FormData(form);
  const g = (k: string) => String(fd.get(k) || "").trim();
  const nome = g("nome");
  const tel = g("telefone");
  if (!nome || !tel) { form.reportValidity(); return; }
  const linhas = [
    `Olá! Me chamo *${nome}* e vim pelo site da AgroCarmo.`,
    "",
    `*Assunto:* ${g("assunto") || "Não informado"}`,
    `*Telefone:* ${tel}`,
    g("pet") ? `*Pet:* ${g("pet")}` : "",
    g("mensagem") ? `*Mensagem:* ${g("mensagem")}` : "",
  ].filter((l, i) => l !== "" || i === 1);
  window.open(`https://wa.me/${form.dataset.wa}?text=${encodeURIComponent(linhas.join("\n"))}`, "_blank", "noopener");
});

/* ---------- 11. Blog: filtro, índice ativo, compartilhar ---------- */
const filter = $("[data-cat-filter]");
if (filter) {
  const cards = $$("[data-cat]");
  filter.addEventListener("click", (e) => {
    const b = (e.target as HTMLElement).closest("button");
    if (!b) return;
    filter.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    const c = b.dataset.filter;
    cards.forEach((card) => card.classList.toggle("is-hidden", c !== "todos" && card.dataset.cat !== c));
  });
}
const tocLinks = $$<HTMLAnchorElement>(".toc ol a");
if (tocLinks.length) {
  const heads = tocLinks.map((a) => document.getElementById(decodeURIComponent(a.hash.slice(1)))).filter(Boolean) as HTMLElement[];
  const tio = new IntersectionObserver((en) => {
    const vis = en.filter((x) => x.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
    if (vis[0]) tocLinks.forEach((a) => a.classList.toggle("active", a.hash === `#${vis[0].target.id}`));
  }, { rootMargin: "-100px 0px -70% 0px" });
  heads.forEach((h) => tio.observe(h));
}
$("[data-copy-link]")?.addEventListener("click", async () => {
  try { await navigator.clipboard.writeText(location.href); } catch { /* sem permissão */ }
  const t = document.createElement("div");
  t.className = "toast";
  t.textContent = "Link copiado!";
  document.body.appendChild(t);
  requestAnimationFrame(() => t.classList.add("show"));
  setTimeout(() => { t.classList.remove("show"); setTimeout(() => t.remove(), 400); }, 2000);
});

/* ---------- 12. Vídeos em loop só quando visíveis ---------- */
$$<HTMLVideoElement>("video[data-autoplay]").forEach((v) => {
  new IntersectionObserver((en) => { en[0].isIntersecting ? v.play().catch(() => {}) : v.pause(); }, { threshold: 0.3 }).observe(v);
});

/* ---------- 13. Data de hoje no rodapé ---------- */
$$("[data-today]").forEach((el) => {
  el.textContent = new Date().toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric", timeZone: "America/Sao_Paulo" });
});

/* ---------- 14. Popup de saída ---------- */
(function exitPopup() {
  const KEY = "agrocarmo_exit_shown";
  const ov = $("#exit-overlay");
  if (!ov) return;
  let tid: number | undefined;
  const show = () => {
    clearTimeout(tid);
    ov.hidden = false;
    ov.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    $<HTMLAnchorElement>("#exit-cta")?.focus();
  };
  const close = () => {
    ov.hidden = true;
    ov.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };
  const tryShow = () => {
    try { if (sessionStorage.getItem(KEY)) return; sessionStorage.setItem(KEY, "1"); } catch { return; }
    if (!$("#lb-overlay")?.hidden && $("#lb-overlay")) return;
    show();
  };
  tid = window.setTimeout(tryShow, 95_000);
  document.addEventListener("mouseleave", (e) => { if (e.clientY <= 5 && !e.relatedTarget) tryShow(); });
  $("#exit-close")?.addEventListener("click", close);
  $("#exit-dismiss")?.addEventListener("click", close);
  $("#exit-cta")?.addEventListener("click", close);
  ov.addEventListener("click", (e) => { if (e.target === ov) close(); });
  addEventListener("keydown", (e) => { if (e.key === "Escape" && !ov.hidden) close(); });
})();

/* ---------- 15. Proteção de conteúdo (não afeta SEO/IA) ---------- */
(function protect() {
  const EDIT = 'input, textarea, select, [contenteditable="true"]';
  const isEdit = (t: EventTarget | null) => t instanceof Element && !!t.closest(EDIT);
  ["contextmenu", "copy", "cut", "selectstart", "dragstart"].forEach((ev) =>
    document.addEventListener(ev, (e) => {
      if (isEdit(e.target)) return;
      // o texto dos artigos do blog continua selecionável (melhor experiência de leitura)
      if (ev !== "contextmenu" && ev !== "dragstart" && e.target instanceof Node && (e.target.parentElement ?? (e.target as Element))?.closest?.(".prose")) return;
      e.preventDefault();
    }),
  );
  const BLOCK = new Set(["c", "a", "x", "s", "p", "u"]);
  document.addEventListener("keydown", (e) => {
    if (isEdit(e.target)) return;
    if ((e.ctrlKey || e.metaKey) && BLOCK.has(e.key.toLowerCase())) {
      if (e.key.toLowerCase() === "c" && window.getSelection()?.anchorNode?.parentElement?.closest(".prose")) return;
      e.preventDefault();
    }
  });
})();
