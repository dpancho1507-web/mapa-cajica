// Icono
const iconoExhibidor = L.icon({
  iconUrl: 'https://cdn-icons-png.flaticon.com/512/684/684908.png',
  iconSize: [35, 35],
  iconAnchor: [17, 35],
  popupAnchor: [0, -30]
});

// Datos
const exhibidores = [
  { nombre: "PARQUE CAPELLANÍA", descripcion: "Frente panadería Coco", coords: [4.938161, -74.020901] },
  { nombre: "PUENTE CAPELLANÍA", descripcion: "Exhibidor de predicación", coords: [4.933709, -74.019865] },
  { nombre: "TEXACO", descripcion: "Exhibidor de predicación", coords: [4.929008, -74.022305] },
  { nombre: "DIDO", descripcion: "Exhibidor de predicación", coords: [4.922186, -74.025056] },
  { nombre: "DIANE & GEORDI", descripcion: "Exhibidor de predicación", coords: [4.920325, -74.025566] },
  { nombre: "FONTANA PARK", descripcion: "Exhibidor de predicación", coords: [4.923717, -74.032959] },
  { nombre: "PABLO HERRERA", descripcion: "Exhibidor de predicación", coords: [4.920741, -74.033890] },
  { nombre: "LA CUMBRE", descripcion: "Exhibidor de predicación", coords: [4.942167, -74.030578] },
  { nombre: "UNIVERSIDAD MILITAR", descripcion: "Exhibidor de predicación", coords: [4.942780, -74.015776] }
];

// Contenedor lista (UNA SOLA VEZ)
const lista = document.getElementById("lista");

// Control de item activo
let itemActivo = null;

// Crear TODO (puntos + lista)
exhibidores.forEach(punto => {

  // Crear marcador (UNA SOLA VEZ)
  const marker = L.marker(punto.coords, { icon: iconoExhibidor })
    .addTo(map)
    .bindPopup(`
      <b>${punto.nombre}</b><br>
      ${punto.descripcion}
    `);

  // Crear item
  const item = document.createElement("div");
  item.className = "item";
  item.innerHTML = `
    <b>${punto.nombre}</b>
    <small>${punto.descripcion}</small>
  `;

  // Evento click
  item.addEventListener("click", () => {

    // Quitar anterior
    if (itemActivo) itemActivo.classList.remove("active");

    // Activar actual
    item.classList.add("active");
    itemActivo = item;

    // 📍 Mover mapa
    map.setView(punto.coords, 17);
    marker.openPopup();
  });

  // Agregar a lista
  lista.appendChild(item);
});