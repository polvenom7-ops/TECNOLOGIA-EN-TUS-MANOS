var NUMERO = "51999999999";

// Para cada celular: foto principal, galería (opcional), descripción y ficha técnica.
// Estos datos son de ejemplo: verifícalos con la caja o ficha de cada equipo.
var celulares = [
  {
    nombre: "Redmi 15C", marca: "XIAOMI", detalle: "256 GB · 8 GB RAM", precio: 720,
    foto: "15c.jpg",
    galeria: ["15c.jpg"],
    descripcion: "Pantalla fluida, cámara de 50 MP y batería para todo el día.",
    specs: {
      "Pantalla": "6.5 pulgadas Super AMOLED",
      "Memoria": "128 GB",
      "RAM": "4 GB",
      "Cámara": "50 MP",
      "Batería": "5000 mAh",
      "Garantía": "6 meses"
    }
  },
  {
    nombre: "Redmi Note 15", marca: "XIAOMI", detalle: "256 GB · 8 GB RAM", precio: 950,
    foto: "n15.jpg",
    galeria: ["n15.jpg"],
    descripcion: "Pantalla AMOLED y cámara de 108 MP.",
    specs: {
      "Pantalla": "6.77 pulgadas AMOLED",
      "Memoria": "256 GB",
      "RAM": "8 GB",
      "Cámara": "108 MP",
      "Batería": "6000 mAh",
      "Garantía": "6 meses"
    }
  },
  {
    nombre: "Itel A100c", marca: "ITEL", detalle: "64 GB · 3 GB RAM", precio: 350,
    foto: "A100.jpg",
    galeria: ["A100.jpg"],
    descripcion: "Conexión 4G, pantalla de 90 Hz y BUENO BONITO BARATO.",
    specs: {
      "Pantalla": "6.6 pulgadas 720x1612 pixels",
      "Memoria": "64 GB",
      "RAM": "3 GB",
      "Cámara": "8 MP",
      "Batería": "5000 mAh",
      "Garantía": "6 meses"
    }
  },
  {
    nombre: "Honor play 10", marca: "HONOR", detalle: "64 GB · 3 GB RAM", precio: 480,
    foto: "P10.jpg",
    galeria: ["P10.jpg"],
    descripcion: "La opción más económica, con buena memoria y batería.",
    specs: {
      "Pantalla": "6.74 720x1600 pixels",
      "Memoria": "64 GB",
      "RAM": "3 GB",
      "Cámara": "13 MP",
      "Batería": "5000 mAh",
      "Garantía": "6 meses"
    }
  }
];

var RUTA = "img/productos/";
var lista = document.getElementById("lista");

// Tarjetas del catálogo
lista.innerHTML = celulares.map(function (c, i) {
  var mensaje = encodeURIComponent("Hola, quiero consultar por el " + c.nombre);
  return `
    <article class="tarjeta" data-i="${i}" tabindex="0" role="button" aria-label="Ver detalles de ${c.nombre}">
      <div class="foto"><img src="${RUTA}${c.foto}" alt="${c.nombre}" loading="lazy"></div>
      <h3>${c.nombre}</h3>
      <small>${c.marca} · ${c.detalle}</small>
      <div class="fila">
        <span class="precio">S/ ${c.precio}</span>
        <a class="boton" href="https://wa.me/${NUMERO}?text=${mensaje}" target="_blank">Consultar</a>
      </div>
      <span class="ver">Ver detalles →</span>
    </article>`;
}).join("");

// Ventana de detalle
var dlg = document.getElementById("detalle");
var dFoto = document.getElementById("d-foto");
var dMini = document.getElementById("d-mini");

function abrir(i) {
  var c = celulares[i];
  var fotos = c.galeria || [c.foto];

  dFoto.src = RUTA + fotos[0];
  dFoto.alt = c.nombre;
  document.getElementById("d-marca").textContent = c.marca;
  document.getElementById("d-nombre").textContent = c.nombre;
  document.getElementById("d-precio").textContent = "S/ " + c.precio;
  document.getElementById("d-desc").textContent = c.descripcion;
  document.getElementById("d-specs").innerHTML = Object.keys(c.specs).map(function (k) {
    return "<tr><th>" + k + "</th><td>" + c.specs[k] + "</td></tr>";
  }).join("");
  document.getElementById("d-wa").href =
    "https://wa.me/" + NUMERO + "?text=" + encodeURIComponent("Hola, quiero consultar por el " + c.nombre);

  // Miniaturas (solo si hay más de una foto)
  dMini.innerHTML = "";
  if (fotos.length > 1) {
    fotos.forEach(function (f, n) {
      var m = document.createElement("img");
      m.src = RUTA + f;
      m.alt = "Foto " + (n + 1) + " de " + c.nombre;
      if (n === 0) m.className = "activa";
      m.onclick = function () {
        dFoto.src = RUTA + f;
        dMini.querySelectorAll("img").forEach(function (x) { x.classList.remove("activa"); });
        m.classList.add("activa");
      };
      dMini.appendChild(m);
    });
  }
  dlg.showModal();
}

lista.addEventListener("click", function (e) {
  if (e.target.closest("a")) return; // el botón Consultar abre WhatsApp
  var t = e.target.closest(".tarjeta");
  if (t) abrir(+t.dataset.i);
});

lista.addEventListener("keydown", function (e) {
  if (e.key === "Enter" && e.target.classList.contains("tarjeta")) abrir(+e.target.dataset.i);
});

document.getElementById("cerrar").onclick = function () { dlg.close(); };
dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });

// Formulario de contacto
document.getElementById("formulario").addEventListener("submit", function (e) {
  e.preventDefault();
  var texto = "Hola, soy " + document.getElementById("f-nombre").value +
    ". Busco: " + (document.getElementById("f-modelo").value || "un celular") +
    ". " + document.getElementById("f-mensaje").value;
  window.open("https://wa.me/" + NUMERO + "?text=" + encodeURIComponent(texto), "_blank");
});

// Cinta de marcas
var cinta = document.getElementById("cinta");
cinta.innerHTML += cinta.innerHTML;

// Aparecer al hacer scroll
var observador = new IntersectionObserver(function (entradas) {
  entradas.forEach(function (e) {
    if (e.isIntersecting) {
      e.target.classList.add("visible");
      observador.unobserve(e.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll(".catalogo h2, .sub, .tarjeta, .contacto > *").forEach(function (el) {
  el.classList.add("oculto");
  observador.observe(el);
});

