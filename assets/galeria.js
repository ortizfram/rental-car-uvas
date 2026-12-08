(() => {
  const visor = document.querySelector(".visor");
  const fotos = Array.from(document.querySelectorAll(".abrir-foto"));
  if (!visor || typeof visor.showModal !== "function" || !fotos.length) return;

  const imagen = visor.querySelector(".visor-imagen");
  const titulo = visor.querySelector("#visor-titulo");
  const descripcion = visor.querySelector("#visor-descripcion");
  const posicion = visor.querySelector(".visor-posicion");
  let actual = 0;
  let origen;

  function mostrar(indice) {
    actual = (indice + fotos.length) % fotos.length;
    const enlace = fotos[actual];
    const pie = enlace.closest("figure").querySelector("figcaption");
    imagen.alt = enlace.querySelector("img").alt;
    imagen.src = enlace.href;
    titulo.textContent = pie.querySelector("h3").textContent;
    descripcion.textContent = pie.querySelector("p").textContent;
    posicion.textContent = `Foto ${actual + 1} de ${fotos.length}`;
  }

  fotos.forEach((enlace, indice) => {
    enlace.addEventListener("click", evento => {
      if (evento.button !== 0 || evento.metaKey || evento.ctrlKey || evento.shiftKey || evento.altKey) return;
      evento.preventDefault();
      origen = enlace;
      mostrar(indice);
      visor.showModal();
    });
  });
  visor.querySelector("[data-cerrar]").addEventListener("click", () => visor.close());
  visor.querySelectorAll("[data-paso]").forEach(boton => {
    boton.addEventListener("click", () => mostrar(actual + Number(boton.dataset.paso)));
  });
  visor.addEventListener("keydown", evento => {
    if (evento.key === "ArrowLeft" || evento.key === "ArrowRight") {
      evento.preventDefault();
      mostrar(actual + (evento.key === "ArrowLeft" ? -1 : 1));
    }
  });
  visor.addEventListener("click", evento => {
    if (evento.target !== visor) return;
    const rect = visor.getBoundingClientRect();
    if (evento.clientX < rect.left || evento.clientX > rect.right ||
        evento.clientY < rect.top || evento.clientY > rect.bottom) visor.close();
  });
  visor.addEventListener("close", () => origen?.focus({preventScroll: true}));
})();
