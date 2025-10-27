// Redirección del botón principal
document.addEventListener("DOMContentLoaded", () => {
  const btnOferta = document.getElementById("btnOferta");
  if (btnOferta) {
    btnOferta.addEventListener("click", () => {
      window.location.href = "oferta.html";
    });
  }
});

// Simulación de envío del formulario de contacto
const form = document.querySelector(".form-contacto");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Gracias por contactarnos. Te responderemos pronto.");
    form.reset();
  });
}
// ===== GALERÍA DESTACADA =====
document.addEventListener("DOMContentLoaded", () => {
  const slider = document.querySelector(".galeria-slider");
  const items = document.querySelectorAll(".galeria-slider .item");
  const flechaIzq = document.querySelector(".flecha.izquierda");
  const flechaDer = document.querySelector(".flecha.derecha");
  let index = 0;
  let intervalo;

  if (!slider || items.length === 0) return;

  const moverSlider = () => {
    const anchoItem = items[0].offsetWidth + 20;
    slider.style.transform = `translateX(${-index * anchoItem}px)`;
  };

  const siguiente = () => {
    index = (index + 1) % items.length;
    moverSlider();
  };

  const anterior = () => {
    index = (index - 1 + items.length) % items.length;
    moverSlider();
  };

  flechaDer.addEventListener("click", siguiente);
  flechaIzq.addEventListener("click", anterior);

  // Movimiento automático cada 4 segundos
  const iniciarAuto = () => {
    intervalo = setInterval(siguiente, 4000);
  };

  const detenerAuto = () => {
    clearInterval(intervalo);
  };

  slider.addEventListener("mouseenter", detenerAuto);
  slider.addEventListener("mouseleave", iniciarAuto);

  iniciarAuto();
});
// ===== FORMULARIO BOLETÍN DIGITAL =====
const formBoletin = document.querySelector(".form-boletin");
if (formBoletin) {
  formBoletin.addEventListener("submit", (e) => {
    e.preventDefault();
    const dni = document.getElementById("dni").value.trim();
    const pass = document.getElementById("password").value.trim();

    if (dni === "" || pass === "") {
      alert("Por favor, completá todos los campos.");
      return;
    }

    // Simulación de acceso
    if (dni === "12345678" && pass === "alumno") {
      alert("Acceso exitoso. Bienvenido al boletín digital.");
      window.location.href = "boletin.html";
    } else {
      alert("DNI o contraseña incorrectos.");
    }
  });
}

