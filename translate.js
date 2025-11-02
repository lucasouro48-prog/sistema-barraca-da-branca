const languageSelector = document.getElementById("languageSelector");
const elements = document.querySelectorAll("[data-translate]");

const translations = {
  en: {
    "Bem-vindo ao Barraca Paraíso 🍃": "Welcome to Barraca Paraíso 🍃",
    "Sabores incríveis da culinária praiana em um ambiente acolhedor, fresco e cheio de energia! Reserve agora e experimente a magia do Paraíso.":
      "Incredible flavors of beach cuisine in a cozy, fresh, and vibrant environment! Reserve now and experience the magic of Paradise.",
    "Saladas e Caldos / Salads and Broths": "Salads and Broths",
    "Reservar Itens": "Reserve Items",
    // Adicione aqui todas as traduções de itens do cardápio
  },
  es: {
    "Bem-vindo ao Barraca Paraíso 🍃": "Bienvenido a Barraca Paraíso 🍃",
    "Sabores incríveis da culinária praiana em um ambiente acolhedor, fresco e cheio de energia! Reserve agora e experimente a magia do Paraíso.":
      "¡Sabores increíbles de la cocina de playa en un ambiente acogedor, fresco y lleno de energía! Reserve ahora y experimente la magia del Paraíso.",
    "Saladas e Caldos / Salads and Broths": "Ensaladas y Caldos",
    "Reservar Itens": "Reservar Artículos",
  },
  // Adicione outros idiomas...
};

languageSelector.addEventListener("change", () => {
  const lang = languageSelector.value;
  elements.forEach((el) => {
    const key = el.getAttribute("data-translate");
    if (translations[lang] && translations[lang][key]) {
      el.textContent = translations[lang][key];
    } else if (lang === "pt") {
      el.textContent = key; // volta para português
    }
  });
});