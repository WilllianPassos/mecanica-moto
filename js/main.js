// Interações principais da landing page RW Motos
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");

menuButton?.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("is-open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
});

navigation?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navigation.classList.remove("is-open");
    menuButton?.setAttribute("aria-expanded", "false");
  });
});

// Animação de entrada discreta ao rolar a página.
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

// Ano automático no rodapé.
const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();

// Máscara simples de telefone brasileiro.
const phoneInput = document.querySelector("#phone");
phoneInput?.addEventListener("input", (event) => {
  let digits = event.target.value.replace(/\D/g, "").slice(0, 11);
  if (digits.length > 10) {
    digits = digits.replace(/^(\d{2})(\d{5})(\d{0,4}).*/, "($1) $2-$3");
  } else if (digits.length > 6) {
    digits = digits.replace(/^(\d{2})(\d{4})(\d{0,4}).*/, "($1) $2-$3");
  } else if (digits.length > 2) {
    digits = digits.replace(/^(\d{2})(\d{0,5})/, "($1) $2");
  } else if (digits.length) {
    digits = digits.replace(/^(\d*)/, "($1");
  }
  event.target.value = digits;
});

// O Formcarry recebe o envio quando o endpoint real for configurado.
// Não simulamos sucesso enquanto o endpoint de demonstração estiver no HTML.
const contactForm = document.querySelector("#contact-form");
const feedback = document.querySelector("#form-feedback");
contactForm?.addEventListener("submit", (event) => {
  if (contactForm.action.includes("SEU_ENDPOINT")) {
    event.preventDefault();
    feedback.textContent = "Formulário em demonstração: configure o endpoint do Formcarry antes de publicar para receber mensagens.";
    feedback.classList.add("is-warning");
  }
});
