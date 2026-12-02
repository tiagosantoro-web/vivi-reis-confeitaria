/* =========================================================
   VIVI REIS CONFEITARIA — script
   1. Configuração (edite aqui)  2. WhatsApp  3. Mapa, Instagram,
   avaliação  4. Menu e cabeçalho  5. Carrossel de estilos
   6. Lightbox  7. Formulário  8. Animações  9. Botão flutuante
   ========================================================= */

/* ---------- 1. Configuração ---------- */
const vrConfig = {
  // WhatsApp: DDI 55 + DDD + número, só dígitos.
  whatsappNumber: "5511978271111",

  // Mensagens que já abrem escritas. {categoria} é trocado pelo item escolhido.
  messages: {
    geral: "Olá, Vivi! Conheci a confeitaria pelo site e gostaria de mais informações.",
    encomenda: "Olá, Vivi! Conheci a confeitaria pelo site e quero encomendar meu bolo. Pode me ajudar?",
    categoria: "Olá, Vivi! Conheci a confeitaria pelo site e gostaria de um orçamento para {categoria}.",
    referencia: "Olá, Vivi! Conheci a confeitaria pelo site e tenho uma referência de bolo para te mostrar. Vou enviar a foto aqui.",
  },

  // Perfil oficial da marca no Instagram (sem @).
  instagram: "vivireis_confeitaria",

  // Ficha no Google Maps (conferida em 02/12/2026: nota 5,0).
  mapsUrl: "https://www.google.com/maps/place/Vivi+Reis+Confeitaria/@-23.4458496,-46.9167295,17z/data=!3m1!4b1!4m6!3m5!1s0x94cf1befb3411811:0x65d271173ae1c13a!8m2!3d-23.4458496!4d-46.9167295!16s%2Fg%2F11ld49pzvf?hl=pt-BR",
  latitude: -23.4458496,
  longitude: -46.9167295,

  // "total" = quantidade de avaliações (null esconde). PENDENTE: confirmar (o briefing cita 14).
  googleRating: { nota: "5,0", total: null },

  // Depoimentos reais, só com autorização. Ex.: { texto: "...", autor: "Nome S.", ocasiao: "Mesversário" }
  depoimentos: [],
};

/* ---------- 2. WhatsApp ---------- */
function vrWhatsappUrl(texto) {
  return `https://api.whatsapp.com/send?phone=${vrConfig.whatsappNumber}&text=${encodeURIComponent(texto)}`;
}

document.querySelectorAll("[data-wa]").forEach((link) => {
  let texto = vrConfig.messages[link.dataset.wa] || vrConfig.messages.geral;
  if (link.dataset.categoria) texto = texto.replace("{categoria}", link.dataset.categoria);
  link.href = vrWhatsappUrl(texto);
  link.target = "_blank";
  link.rel = "noopener";
});

/* ---------- 3. Mapa, Instagram e avaliação ---------- */
document.querySelectorAll("[data-maps-link]").forEach((a) => (a.href = vrConfig.mapsUrl));
document.querySelectorAll("[data-route-link]").forEach((a) => {
  a.href = `https://www.google.com/maps/dir/?api=1&destination=${vrConfig.latitude},${vrConfig.longitude}`;
});
const vrMapa = document.querySelector("[data-map-src]");
if (vrMapa) vrMapa.src = `https://maps.google.com/maps?q=${vrConfig.latitude},${vrConfig.longitude}&z=16&output=embed`;

document.querySelectorAll("[data-instagram-link]").forEach((a) => (a.href = `https://www.instagram.com/${vrConfig.instagram}/`));
document.querySelectorAll("[data-instagram-handle]").forEach((s) => (s.textContent = `@${vrConfig.instagram}`));

if (vrConfig.googleRating) {
  document.querySelectorAll("[data-rating-value]").forEach((el) => (el.textContent = vrConfig.googleRating.nota));
  if (vrConfig.googleRating.total) {
    document.querySelectorAll("[data-rating-total]").forEach((el) => (el.textContent = ` · ${vrConfig.googleRating.total} avaliações`));
  }
} else {
  document.querySelectorAll("[data-google-rating]").forEach((el) => (el.hidden = true));
}

if (vrConfig.depoimentos.length) {
  const caixa = document.querySelector("[data-testimonials]");
  vrConfig.depoimentos.forEach((d) => {
    const fig = document.createElement("figure");
    fig.className = "vr-testimonial";
    const q = document.createElement("blockquote");
    q.textContent = `“${d.texto}”`;
    const cap = document.createElement("figcaption");
    cap.textContent = d.ocasiao ? `${d.autor} · ${d.ocasiao}` : d.autor;
    fig.append(q, cap);
    caixa.append(fig);
  });
  caixa.hidden = false;
}

document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));

/* ---------- 4. Menu e cabeçalho ---------- */
const vrHeader = document.querySelector("[data-header]");
const vrMenu = document.querySelector("[data-menu]");
const vrToggle = document.querySelector("[data-menu-toggle]");

function vrSetMenu(aberto) {
  vrMenu.classList.toggle("is-open", aberto);
  vrToggle.setAttribute("aria-expanded", String(aberto));
  vrToggle.querySelector(".vr-sr").textContent = aberto ? "Fechar menu" : "Abrir menu";
  document.body.classList.toggle("vr-menu-open", aberto);
}
vrToggle.addEventListener("click", () => vrSetMenu(!vrMenu.classList.contains("is-open")));
vrMenu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => vrSetMenu(false)));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && vrMenu.classList.contains("is-open")) {
    vrSetMenu(false);
    vrToggle.focus();
  }
});
window.matchMedia("(min-width: 1061px)").addEventListener("change", (e) => e.matches && vrSetMenu(false));

function vrOnScroll() {
  vrHeader.classList.toggle("is-scrolled", window.scrollY > 30);
}
vrOnScroll();
window.addEventListener("scroll", vrOnScroll, { passive: true });

const vrNavLinks = [...vrMenu.querySelectorAll('a[href^="#"]:not(.vr-btn)')];
if ("IntersectionObserver" in window) {
  const obs = new IntersectionObserver(
    (entradas) => entradas.forEach((en) => {
      if (en.isIntersecting) vrNavLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === `#${en.target.id}`));
    }),
    { rootMargin: "-45% 0px -50% 0px" }
  );
  vrNavLinks.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean).forEach((s) => obs.observe(s));
}

/* ---------- 5. Carrossel de estilos ---------- */
const vrTrilho = document.querySelector("[data-styles]");
function vrRolarEstilos(direcao) {
  const item = vrTrilho.querySelector(".vr-style");
  const passo = item ? item.getBoundingClientRect().width + 18 : 300;
  vrTrilho.scrollBy({ left: direcao * passo * 2, behavior: "smooth" });
}
document.querySelector("[data-styles-prev]").addEventListener("click", () => vrRolarEstilos(-1));
document.querySelector("[data-styles-next]").addEventListener("click", () => vrRolarEstilos(1));

/* ---------- 6. Lightbox (criações e estilos) ---------- */
const vrLightbox = document.querySelector("[data-lightbox]");
const vrLbImg = vrLightbox.querySelector("[data-lightbox-img]");
const vrLbCap = vrLightbox.querySelector("[data-lightbox-cap]");
const vrLbCount = vrLightbox.querySelector("[data-lightbox-count]");
let vrGrupo = [];
let vrAtual = 0;

function vrMostrar(i) {
  vrAtual = (i + vrGrupo.length) % vrGrupo.length;
  const botao = vrGrupo[vrAtual];
  const img = botao.querySelector("img");
  vrLbImg.src = botao.dataset.zoom;
  vrLbImg.alt = img.alt;
  vrLbCap.textContent = `${botao.getAttribute("aria-label").replace(/^Ampliar( foto)?: /, "")} · imagem ilustrativa`;
  vrLbCount.textContent = `${vrAtual + 1} / ${vrGrupo.length}`;
}

document.querySelectorAll("[data-zoom]").forEach((botao) => {
  botao.addEventListener("click", () => {
    vrGrupo = [...botao.closest("[data-gallery]").querySelectorAll("[data-zoom]")];
    vrMostrar(vrGrupo.indexOf(botao));
    if (typeof vrLightbox.showModal === "function") vrLightbox.showModal();
    else vrLightbox.setAttribute("open", "");
    document.body.style.overflow = "hidden";
  });
});

const vrFechar = () => vrLightbox.open && vrLightbox.close();
vrLightbox.addEventListener("close", () => (document.body.style.overflow = ""));
vrLightbox.querySelector("[data-lightbox-close]").addEventListener("click", vrFechar);
vrLightbox.querySelector("[data-lightbox-prev]").addEventListener("click", () => vrMostrar(vrAtual - 1));
vrLightbox.querySelector("[data-lightbox-next]").addEventListener("click", () => vrMostrar(vrAtual + 1));
vrLightbox.addEventListener("click", (e) => {
  if (e.target === vrLightbox || e.target.classList.contains("vr-lightbox__figure")) vrFechar();
});
vrLightbox.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") vrMostrar(vrAtual - 1);
  if (e.key === "ArrowRight") vrMostrar(vrAtual + 1);
});
let vrToqueX = null;
vrLightbox.addEventListener("touchstart", (e) => (vrToqueX = e.touches[0].clientX), { passive: true });
vrLightbox.addEventListener("touchend", (e) => {
  if (vrToqueX === null) return;
  const dx = e.changedTouches[0].clientX - vrToqueX;
  if (Math.abs(dx) > 50) vrMostrar(vrAtual + (dx < 0 ? 1 : -1));
  vrToqueX = null;
});

/* ---------- 7. Formulário (monta a mensagem do WhatsApp) ---------- */
const vrForm = document.querySelector("[data-order-form]");
const vrData = vrForm.querySelector("#vr-data");
vrData.min = new Date().toISOString().slice(0, 10);
const vrNome = vrForm.querySelector("#vr-nome");
const vrErro = vrForm.querySelector("#vr-nome-erro");

vrForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const nome = vrNome.value.trim();
  if (!nome) {
    vrNome.setAttribute("aria-invalid", "true");
    vrNome.setAttribute("aria-describedby", "vr-nome-erro");
    vrErro.hidden = false;
    vrNome.focus();
    return;
  }
  vrNome.removeAttribute("aria-invalid");
  vrErro.hidden = true;

  const f = vrForm.elements;
  const linhas = [`Olá, Vivi! Meu nome é ${nome}. Conheci a confeitaria pelo site e gostaria de fazer uma encomenda.`];
  if (f.ocasiao.value) linhas.push(`Pedido: ${f.ocasiao.value}`);
  if (vrData.value) {
    const [a, m, d] = vrData.value.split("-");
    linhas.push(`Data da festa: ${d}/${m}/${a}`);
  }
  if (f.pessoas.value) linhas.push(`Pessoas (aprox.): ${f.pessoas.value}`);
  if (f.cobertura.value) linhas.push(`Cobertura: ${f.cobertura.value}`);
  if (f.ideia.value.trim()) linhas.push(`Minha ideia: ${f.ideia.value.trim()}`);

  window.open(vrWhatsappUrl(linhas.join("\n")), "_blank", "noopener");
});

vrNome.addEventListener("input", () => {
  if (vrNome.value.trim()) {
    vrNome.removeAttribute("aria-invalid");
    vrErro.hidden = true;
  }
});

/* ---------- 8. Animações de entrada ---------- */
const vrReveals = document.querySelectorAll(".vr-reveal");
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const obs = new IntersectionObserver(
    (entradas) => entradas.forEach((en) => {
      if (en.isIntersecting) {
        en.target.classList.add("is-in");
        obs.unobserve(en.target);
      }
    }),
    { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
  );
  vrReveals.forEach((el) => obs.observe(el));
} else {
  vrReveals.forEach((el) => el.classList.add("is-in"));
}

/* ---------- 9. Botão flutuante ---------- */
const vrFloat = document.querySelector(".vr-float");
function vrFloatScroll() {
  vrFloat.classList.toggle("is-visible", window.scrollY > window.innerHeight * 0.6);
}
vrFloatScroll();
window.addEventListener("scroll", vrFloatScroll, { passive: true });
