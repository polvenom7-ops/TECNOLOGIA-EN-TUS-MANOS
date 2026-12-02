var NUMEROS = [
  { nombre: "Renata Liz", numero: "51927180642" },
  { nombre: "Azumi", numero: "51981318426" }
];
var NUMERO = NUMEROS[0].numero;


var celulares = [
  {
    nombre: "Redmi 15C", marca: "XIAOMI", detalle: "256 GB · 8 GB RAM", precio: 720,
    foto: "15c.jpg",
    galeria: ["f15c.jpg"],
    descripcion: "Pantalla fluida, cámara de 50 MP y batería para todo el día.",
    specs: {
      "Pantalla": "6.5 pulgadas",
      "Memoria": "128 GB",
      "RAM": "4 GB",
      "Cámara": "50 MP",
      "Batería": "5000 mAh",
      "Garantía": "6 meses",
      "RED":"4G",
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
      "Garantía": "6 meses",
      "RED":"4G"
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
      "Garantía": "6 meses",
      "RED":"4G"
    }
  },
  {
    nombre: "Honor play 10", marca: "HONOR", detalle: "64 GB · 3 GB RAM", precio: 459,
    foto: "P10.jpg",
    galeria: ["P10.jpg"],
    descripcion: "La opción más económica, con buena memoria y batería.",
    specs: {
      "Pantalla": "6.74 720x1600 pixels",
      "Memoria": "64 GB",
      "RAM": "3 GB",
      "Cámara": "13 MP",
      "Batería": "5000 mAh",
      "Garantía": "6 meses",
      "RED": "4G"
    }
  },
  {
    nombre: "Xiaomi 12", marca: "XIAOMI", detalle: "256 GB . 8 GB RAM", precio: 1099,
    foto: "x12.jpg",
    galeria: ["x12.jpg"],
    descripcion: "muy buen equipo para el uso diario",
    specs: {
      "pantalla": "6.28 1080x2400 pixels",
      "Memoria": "256 GB",
      "RAM": "8 GB",
      "Cámara": "50 MP",
      "Bateria": "4500 mAh",
      "RED": "5G"
   }
  },
  {
    nombre: "Honor play 20A", marca:"HONOR", detalle: "256 GB . 8 GB RAM", precio: 579,
    foto: "p20.jpg",
    galeria: ["p20.jpg"],
    descripcion: "con una pantalla trasera",
    specs:{
      "pantalla": "6.9 720x1600 pixels",
      "Memoria": "256 GB",
      "RAM": "4 GB",
      "Cámara": "13 MP",
      "Bateria": "6000 mAh",
      "RED": "4G"

    }
  },
  {
    nombre: "Honor x5d", marca: "HONOR", detalle: "64 GB . 4 GB RAM", precio: 450,
    foto: "x5d.jpg",
    galeria: ["x5d.jpg"],
    descripcion: "disponinle",
    specs:{
      "pantalla": "6.74 720x1600 pixels",
      "Memoria": "64 GB",
      "RAM": "4 GB",
      "Cámara": "13 MP",
      "Bateria": "5260 mAh",
      "RED": "4G"

    }
  },
  {
    nombre: "Moto g06", marca: "MOTOROLA", detalle: "64 GB . 4 RAM", precio: 500,
    foto: "m06.jpg",
    galeria: ["g06.jpg"],
    descripcion: "Resistencia al maximo",
    specs:{
      "pantalla": "6.88 720x1640 pixels",
      "Memoria": "128 GB",
      "RAM": "4 GB",
      "Cámara": "50 MP",
      "Bateria": "5200mAh",
      "RED":"4G"

    }
  },
  {
    nombre: "Redmi A05", marca:"XIAOMI", detalle: "64 GB . 3 GB RAM", precio: 559,
    foto: "a05.jpg",
    galeria: ["g05.jpg"],
    descripcion: "pontencia al maximo",
    specs:{
      "pantalla": "6.88 720x1640 pixels",
      "Memoria": "64 GB",
      "RAM": "3 GB",
      "Cámara": "32 MP",
      "Bateria": "5200 mAh",
      "RED":"4G"

    }
  },
  {
    nombre: "Samsung A07", marca:"SAMSUNG", detalle: "64 GB . 4 GB RAM", precio: 520,
    foto: "a07.jpg",
    galeria: ["g07.jpg"],
    descripcion: "energia en tus manos",
    specs:{
      "pantalla": "6.7 720x1600 pixels",
      "Memoria": "64 GB",
      "RAM": "4 GB",
      "Cámara": "50 MP",
      "Bateria": "6000 mAh",
      "RED":"4G"

    }
  },
  {
    nombre: "Redmi A7 pro", marca:"XIAOMI", detalle: "128 GB . 4 GB RAM", precio: 559,
    foto: "a7p.jpg",
    galeria: ["g7p.jpg"],
    descripcion: "con una pantalla trasera",
    specs:{
      "pantalla": "6.9 720x1600 pixels",
      "Memoria": "256 GB",
      "RAM": "4 GB",
      "Cámara": "13 MP",
      "Bateria": "6000 mAh",
      "RED":"4G"

    }
  },
  {
    nombre: "Samsung A57", marca:"SAMSUNG", detalle: "256 GB . 8 GB RAM", precio: 559,
    foto: "fa57.jpg",
    galeria: ["ga57.jpg"],
    descripcion: "Lo mejor",
    specs:{
      "pantalla": "6.7 1080x2340 pixels",
      "Memoria": "256 GB",
      "RAM": "4 GB",
      "Cámara": "50 MP",
      "Bateria": "5000 mAh",
      "RED":"5G"

    }
  },
  {
    nombre: "Meizu  Note 21 pro", marca:"MEIZU", detalle: "256 GB . 8 GB RAM", precio: 559,
    foto: "fm21.jpg",
    galeria: ["gm21.jpg"],
    descripcion: "IDEAL PARA USO DIARIO",
    specs:{
      "pantalla": "6.78 1080x2400 pixels",
      "Memoria": "256 GB",
      "RAM": "8 GB",
      "Cámara": "64 MP",
      "Bateria": "5000 mAh",
      "RED":"4G"

    }
  },
  {
    nombre: "POCO C71 ", marca:"XIAOMI", detalle: "128 GB . 4+4 GB RAM", precio: 559,
    foto: "fc71.jpg",
    galeria: ["gc71.jpg"],
    descripcion: "LA NUEVA ERA DE POCO",
    specs:{
      "pantalla": "6.88 720x1640 pixels",
      "Memoria": "128 GB",
      "RAM": "4+4 GB",
      "Cámara": "32 MP",
      "Bateria": "5200 mAh",
      "RED":"4G"

    }
  },
  {
    nombre: "ITEL A50Cs", marca:"ITEL", detalle: "64 GB . 2+4 GB RAM", precio: 350,
    foto: "fi50.jpg",
    galeria: ["gi50.jpg"],
    descripcion: "Bueno Bonito Barato",
    specs:{
      "pantalla": "6.56 540x1208 pixels",
      "Memoria": "64 GB",
      "RAM": "2+4 GB",
      "Cámara": "8 MP",
      "Bateria": "4000 mAh",
      "RED":"4G"

    }
  },
  {
    nombre: "REDMI 17", marca:"XIAOMI", detalle: "256 GB / 4+4 GB RAM", precio: 820,
    foto: "f17.jpg",
    galeria: ["g17.jpg"],
    descripcion: "MAS BATERIA MAS CONEXION",
    specs:{
      "pantalla": "6.9 720x1600 pixels",
      "Memoria": "256 GB",
      "RAM": "4+4 GB",
      "Cámara": "50 MP",
      "Bateria": "7500 mAh",
      "RED":"4G"

    }
  },
  {
    nombre: "CHOICE T10", marca:"HONOR", detalle: "128 GB / 4+4 GB RAM", precio: 599,
    foto: "fch10.jpg",
    galeria: ["gch10.jpg"],
    descripcion: "honor siempre al alcance",
    specs:{
      "pantalla": "6.75 720x1600 pixels",
      "Memoria": "128 GB",
      "RAM": "4+4 GB",
      "Cámara": "13 MP",
      "Bateria": "5000 mAh",
      "RED":"4G"

    }
  },
  {
    nombre: "Honor X5C PLUS", marca:"HONOR", detalle: "128 GB / 4+4 GB RAM", precio: 629,
    foto: "fx5c.jpg",
    galeria: ["gx5c.jpg"],
    descripcion: "PLUS",
    specs:{
      "pantalla": "6.74 720x1600 pixels",
      "Memoria": "128 GB",
      "RAM": "4+4 GB",
      "Cámara": "50 MP",
      "Bateria": "5260 mAh",
      "Red": "4G",

    }
  },
  {
    nombre: "OUKITEL C66", marca:"OUKITEL", detalle: "128 GB /  4GB RAM", precio: 650,
    foto: "fou66.jpg",
    galeria: ["gou66.jpg"],
    descripcion: "CON LA FORMA PERFECTA",
    specs:{
      "pantalla": "6.73 720x1640 pixels",
      "Memoria": "256 GB",
      "RAM": "4 GB",
      "Cámara": "13 MP",
      "Bateria": "5000 mAh",
      "RED":"4G",

    }
  },
  {
    nombre: "Honor play 20A", marca:"HONOR", detalle: "256 GB . 8 GB RAM", precio: 559,
    foto: "p20.jpg",
    galeria: ["p20.jpg"],
    descripcion: "con una pantalla trasera",
    specs:{
      "pantalla": "6.9 720x1600 pixels",
      "Memoria": "256 GB",
      "RAM": "4 GB",
      "Cámara": "13 MP",
      "Bateria": "6000 mAh",

    }
  },
  {
    nombre: "OUKITEL C68 PLUS", marca:"OPUKITEL", detalle: "512 GB . 8+24 GB RAM", precio: 680,
    foto: "fc68.jpg",
    galeria: ["gc68.jpg"],
    descripcion: "con una pantalla trasera 1.81 PULGADAS",
    specs:{
      "pantalla": "7.2 720x1600 pixels",
      "Memoria": "512 GB",
      "RAM": "8 GB",
      "Cámara": "64 MP",
      "Bateria": "6000 mAh",
      "RED": "4G",

    }
  },
  {
    nombre: "SKY ROCK 2", marca:"SKY", precio: 80,
    foto: "fsky.jpg",
    galeria: ["gsky.jpg"],
    descripcion: "CELULAR BASICO",
    specs:{
      "pantalla": "1.77 128X160 pixels",
      "Memoria": "32 MB",
      "Funciones": "bluetooth radio FM linterna",
      "Cámara": "0.08 MP",
      "Bateria": "600 mAh",
      "RED":"2G"

    }
  },
  {
    nombre: "LOGIC A8", marca:"LOGIC", precio: 79,
    foto: "fla8.jpg",
    galeria: ["gla8.jpg"],
    descripcion: "CELULAR BASICO",
    specs:{
      "pantalla": "1.77 128x160 pixels",
      "Memoria": "32 MB",
      "RAM": "32 ROM",
      "Cámara": "0.08 MP",
      "Bateria": "600 mAh",
      "RED":"2G"

    }
  },
  {
    nombre: "IPRO K6", marca:"IPRO", precio: 120,
    foto: "fip.jpg",
    galeria: ["gip.jpg"],
    descripcion: "CELULAR BASICO",
    specs:{
      "pantalla": "1.77 120x160 pixels",
      "Memoria": "128 MB",
      "RAM": "64 MB",
      "Cámara": "1 MP",
      "Bateria": "1400 mAh",
      "RED":"4G"

    }
  },
  {
    nombre: "IPRO L183s", marca:"IPRO", precio: 119,
    foto: "fipl.jpg",
    galeria: ["gipl.jpg"],
    descripcion: "CELULAR BASICO",
    specs:{
      "pantalla": "1.77 120x160 pixels",
      "Memoria": "32 MB ROM",
      "RAM": "32  MB RAM",
      "Cámara": " 1 MP",
      "Bateria": "800 mAh",
      "RED":"4G"

    }
  },
  {
    nombre: "VERYKOOL I880", marca:"VERYKOOL",  precio: 150,
    foto: "fvery.jpg",
    galeria: ["gvery.jpg"],
    descripcion: "CELULAR BASICO",
    specs:{
      "pantalla": "2.4 120x160 pixels",
      "Memoria": "32 ROM",
      "RAM": "32 MB RAM",
      "Cámara": "0.3 MP",
      "Bateria": "5000 mAh",
      "RED":"2G"

    }
  },
  {
    nombre: "VERYKOOL I660", marca:"VERYKOOL",  precio: 129,
    foto: "fi660.jpg",
    galeria: ["gi66.jpg"],
    descripcion: "CELULAR BASICO",
    specs:{
      "pantalla": "2.4 120x160 pixels",
      "Memoria": "32 ROM",
      "RAM": "32 MB RAM",
      "Cámara": "0.3 MP",
      "Bateria": "1800 mAh",
      "RED":"2G/3G/4G"

    }
  },
  {
    nombre: "BLU BOLD", marca:"BLU", precio: 79,
    foto: "fblu.jpg",
    galeria: ["gblu.jpg"],
    descripcion: "CELULAR BASICO",
    specs:{
      "pantalla": "1.77 120x160 pixels",
      "Memoria": "32 ROM",
      "RAM": "32 MB ",
      "Cámara": "0.1 MP",
      "Bateria": "600 mAh",
      "RED":"2G"

    }
  },
  {
    nombre: "ISWAG PARACHUTE", marca:"ISWAG", precio: 120,
    foto: "fis.jpg",
    galeria: ["gis.jpg"],
    descripcion: "CELULAR BASICO",
    specs:{
      "pantalla": "2.1 120x160 pixels",
      "Memoria": "32 MB",
      "RAM": "32 MB",
      "Cámara": "0.3 MP",
      "Bateria": "5000 mAh",
      "RED":"4G"

    }
  },
  {
    nombre: "PROLINK NEO3G", marca:"PROLINK", precio: 99,
    foto: "fneo.jpg",
    galeria: ["gneo.jpg"],
    descripcion: "CELULAR BASICO",
    specs:{
      "pantalla": "1.77 120x160 pixels",
      "Memoria": "32 ROM",
      "RAM": "32 MB RAM",
      "Cámara": "0.1 MP",
      "Bateria": "600 mAh",
      "RED":"3G"

    }
  },
  {
    nombre: "LESIA SMART", marca:"LESIA", precio: 120,
    foto: "fsm.jpg",
    galeria: ["gsm.jpg"],
    descripcion: "CELULAR BASICO",
    specs:{
      "pantalla": "2.4 120x160 pixels",
      "Memoria": "256 GB",
      "RAM": "128 MB",
      "Cámara": "2 MP",
      "Bateria": "1400 mAh",
      "RED": "4G"

    }
  },
  {
    nombre: "CORN GT50", marca:"CORN",  precio: 150,
    foto: "fgt.jpg",
    galeria: ["ggt.jpg"],
    descripcion: "CELULAR BASICO",
    specs:{
      "pantalla": "2.4 120x160 pixels",
      "Memoria": "128 ROM",
      "RAM": "1 MB RAM",
      "Cámara": "1 MP",
      "Bateria": "1800 mAh",
      "RED":"4G"

    }
  },
  {
    nombre: "POWER K pro", marca:"POWER K",  precio: 179,
    foto: "fpo.jpg",
    galeria: ["gpo.jpg"],
    descripcion: "CELULAR BASICO CON TECLAS",
    specs:{
      "pantalla": "3.5 120x160 pixels",
      "Memoria": "128 MB",
      "RAM": "32 MB RAM",
      "Cámara": "3 MP",
      "Bateria": "4000 mAh",
      "RED":"2G/3G/4G"

    }
  },
  {
    nombre: "LESIA L176", marca:"LESIA", precio: 79,
    foto: "fl76.jpg",
    galeria: ["gl76.jpg"],
    descripcion: "CELULAR BASICO CON TECLAS",
    specs:{
      "pantalla": "1.77 120x160 pixels",
      "Memoria": "32 MB ROM",
      "RAM": "32 MB RAM",
      "Cámara": "1 MP",
      "Bateria": "800 mAh",
      "RED":"2G"

    }
  },
  {
    nombre: "LESIA L179", marca:"LESIA", precio: 79,
    foto: "f79.jpg",
    galeria: ["g79.jpg"],
    descripcion: "CELULAR BASICO CON TECLAS",
    specs:{
      "pantalla": "1.77 120x160 pixels",
      "Memoria": "32 MB ROM",
      "RAM": "32 MB RAM",
      "Cámara": "0.08 MP",
      "Bateria": "2500 mAh",
      "RED":"2G"

    }
  },
  {
    nombre: "NOKIA 110 4G", marca:"NOKIA",  precio: 189,
    foto: "fnok.jpg",
    galeria: ["gnok.jpg"],
    descripcion: "CELULAR BASICO NOKIA",
    specs:{
      "pantalla": "2.0 120x160 pixels",
      "Memoria": "48 MB",
      "RAM": "1 MB RAM",
      "Cámara": "0.03 MP",
      "Bateria": "1450 mAh",
      "RED":"2G/3G/4G"

    }
  },
  {
    nombre: "Honor x5c", marca: "HONOR", detalle: "4 GB x 64 GB", precio: 450,
    foto: "x5c.jpg",
    galeria: ["x5c.jpg"],
    descripcion: "Al alcance de  tu bolsillo",
    specs:{
      "pantalla": "6.74 720x1600 pixels",
      "Memoria": "64 GB",
      "RAM": "4 GB",
      "Cámara": "50 MP",
      "Bateria": "5260mAh",

    }
  },
  {
    nombre: "Magic 8 lite", marca: "HONOR", detalle: "8 GB .512 GB", precio: 1599,
    foto: "m8l.jpg",
    galeria: ["g8l.jpg"],
    descripcion: "Para mayor durabilidad y resistencia",
    specs:{
      "pantalla": "6.79 1200x2640 pixels",
      "Memoria": "512 GB/256 GB",
      "RAM": "8 GB",
      "Cámara": "108 MP",
      "Bateria": "7500mAh"

    }
  },
  {
    nombre: "SamsungGalaxy A16", marca: "SAMSUNG", detalle: "4 GB . 128 GB", precio: 529,
    foto: "a16.jpg",
    galeria: ["g16.jpg"],
    descripcion: "para los  amantes del samnsung",
    specs:{
      "pantalla": "6.7 1080x2340 pixels",
      "Memoria": "128 GB",
      "RAM": "4 GB",
      "Cámara": "50 MP",
      "Bateria": "5000 mAh",

    }
  },
  {
    nombre:"ACCESORIOS Y MICAS",
    foto:"fac.jpg",
    galeria: ["gac.jpg"],
    descripcion:"PARA TODAS LAS MARCAS Y MODELOS",
    specs:{
      "cargadores":"samsung/iphone/redmi/etc",
      "carcasas":"todas las marcas y modelos",
    }
  }
  

];

var RUTA = "img/productos/";
var lista = document.getElementById("lista");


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
  if (e.target.closest("a")) return; 
  var t = e.target.closest(".tarjeta");
  if (t) abrir(+t.dataset.i);
});

lista.addEventListener("keydown", function (e) {
  if (e.key === "Enter" && e.target.classList.contains("tarjeta")) abrir(+e.target.dataset.i);
});

document.getElementById("cerrar").onclick = function () { dlg.close(); };
dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });

// Formulario contacto
document.getElementById("formulario").addEventListener("submit", function (e) {
  e.preventDefault();
  var texto = "Hola, soy " + document.getElementById("f-nombre").value +
    ". Busco: " + (document.getElementById("f-modelo").value || "un celular") +
    ". " + document.getElementById("f-mensaje").value;
  elegirWhatsApp(texto);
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
// Luces navideñas
var luces = document.getElementById("luces");
for (var i = 0; i < 30; i++) {
  luces.appendChild(document.createElement("span"));
}
// Nieve
var nieve = document.getElementById("nieve");
for (var n = 0; n < 40; n++) {
  var copo = document.createElement("span");
  copo.className = "copo";
  copo.textContent = "❄";
  copo.style.left = Math.random() * 100 + "%";
  copo.style.fontSize = 10 + Math.random() * 16 + "px";
  copo.style.opacity = 0.5 + Math.random() * 0.5;
  copo.style.animationDuration = 7 + Math.random() * 8 + "s";
  copo.style.animationDelay = "-" + Math.random() * 12 + "s";
  nieve.appendChild(copo);
}
// Elegir con qué WhatsApp hablar
var dlgWa = document.getElementById("elegir");

function elegirWhatsApp(mensaje) {
  document.getElementById("elegir-lista").innerHTML = NUMEROS.map(function (n) {
    return '<a class="boton" target="_blank" rel="noopener" href="https://wa.me/' + n.numero +
      '?text=' + encodeURIComponent(mensaje) + '">' + n.nombre + ' · +' + n.numero + '</a>';
  }).join("");
  dlgWa.showModal();
}

// Cualquier enlace de WhatsApp de la página abre la ventana para elegir
document.addEventListener("click", function (e) {
  var a = e.target.closest('a[href^="https://wa.me/"]');
  if (!a || a.closest("#elegir")) return;
  e.preventDefault();
  var texto = new URL(a.href).searchParams.get("text") || "Hola, quiero más información";
  elegirWhatsApp(texto);
});

document.getElementById("elegir-cerrar").onclick = function () { dlgWa.close(); };
dlgWa.addEventListener("click", function (e) { if (e.target === dlgWa) dlgWa.close(); });

