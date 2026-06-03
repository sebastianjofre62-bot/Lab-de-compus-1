document.addEventListener("DOMContentLoaded", () => {
 
  
  const header    = document.querySelector("header");
  const perfil    = document.querySelector(".perfil");
  const logros    = document.querySelector(".logros");
  const footer    = document.querySelector("footer");
  const imagenMessi = document.querySelector(".imagen-messi");
 
  
  const elementosConAnimacion = [header, perfil, logros, footer];
  elementosConAnimacion.forEach(el => {
    if (el) {
      el.style.opacity    = "0";
      el.style.transform  = "translateY(30px)";
      el.style.transition = "opacity 0.8s ease, transform 0.8s ease";
    }
  });
 
  
  setTimeout(() => animarElemento(header),  100);
  setTimeout(() => animarElemento(perfil),  400);
  setTimeout(() => animarElemento(logros),  700);
  setTimeout(() => animarElemento(footer), 1000);
 
  function animarElemento(el) {
    if (!el) return;
    el.style.opacity   = "1";
    el.style.transform = "translateY(0)";
  }
 
 
  
  if (imagenMessi) {
    imagenMessi.addEventListener("mouseenter", () => {
      imagenMessi.style.transform  = "scale(1.07)";
      imagenMessi.style.boxShadow  = "0 0 20px rgba(67, 161, 213, 0.8)";
      imagenMessi.style.transition = "transform 0.4s ease, box-shadow 0.4s ease";
    });
 
    imagenMessi.addEventListener("mouseleave", () => {
      imagenMessi.style.transform = "scale(1)";
      imagenMessi.style.boxShadow = "none";
    });
  }
 
 
  
 
  const items = document.querySelectorAll(".logros li");
 
  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada, indice) => {
      if (entrada.isIntersecting) {
        setTimeout(() => {
          entrada.target.style.opacity   = "1";
          entrada.target.style.transform = "translateX(0)";
        }, indice * 150); 
        observador.unobserve(entrada.target); 
      }
    });
  }, { threshold: 0.2 });
 
  items.forEach(item => {
    item.style.opacity    = "0";
    item.style.transform  = "translateX(-40px)";
    item.style.transition = "opacity 0.5s ease, transform 0.5s ease";
    observador.observe(item);
  });
 
 
  
 
  let visitas = parseInt(localStorage.getItem("visitas_messi") || "0") + 1;
  localStorage.setItem("visitas_messi", visitas);
 
  const contadorDiv = document.createElement("p");
  contadorDiv.textContent = `👁️ Esta página fue visitada ${visitas} ${visitas === 1 ? "vez" : "veces"}`;
  contadorDiv.style.cssText = `
    text-align: center;
    color: #aaa;
    font-size: 0.85rem;
    margin-top: 8px;
    letter-spacing: 0.5px;
  `;
 
  const footerEl = document.querySelector("footer");
  if (footerEl) footerEl.appendChild(contadorDiv);
 
 
  
  const botonArriba = document.createElement("button");
  botonArriba.textContent = "▲";
  botonArriba.title = "Volver al inicio";
  botonArriba.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    background-color: #43A1D5;
    color: white;
    border: none;
    border-radius: 50%;
    width: 48px;
    height: 48px;
    font-size: 1.2rem;
    cursor: pointer;
    box-shadow: 0 4px 12px rgba(0,0,0,0.3);
    display: none;
    transition: background-color 0.3s ease, transform 0.2s ease;
    z-index: 1000;
  `;
 
  document.body.appendChild(botonArriba);
 
  // Mostrar/ocultar según posición del scroll
  window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
      botonArriba.style.display = "block";
    } else {
      botonArriba.style.display = "none";
    }
  });
 
  botonArriba.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
 
  botonArriba.addEventListener("mouseenter", () => {
    botonArriba.style.backgroundColor = "#FFD700";
    botonArriba.style.transform        = "scale(1.1)";
  });
 
  botonArriba.addEventListener("mouseleave", () => {
    botonArriba.style.backgroundColor = "#43A1D5";
    botonArriba.style.transform        = "scale(1)";
  });
 
 
  // ── 6. SALUDO SEGÚN HORA DEL DÍA ────────────────────────────
  // Cambia el subtítulo del header según si es mañana, tarde o noche
 
  const hora = new Date().getHours();
  let saludo = "";
 
  if (hora >= 6  && hora < 12) saludo = "☀️ ¡Buenos días! Bienvenido al tributo de la leyenda";
  else if (hora >= 12 && hora < 20) saludo = "⚽ ¡Buenas tardes! Bienvenido al tributo de la leyenda";
  else                               saludo = "🌙 ¡Buenas noches! Bienvenido al tributo de la leyenda";
 
  const subtitulo = document.querySelector("header p");
  if (subtitulo) {
    subtitulo.textContent = saludo;
  }
 
});