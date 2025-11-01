// Render dinámico de productos y posts
const productos = [
  { nombre: "Vela de Lavanda", descripcion: "Aroma relajante con cera natural y esencia floral.", imagen: "imagenes/mas-fresas-y-postres.jpg", boton: "Comprar" },
  { nombre: "Vela de Vainilla", descripcion: "Dulce y cálida, perfecta para un ambiente acogedor.", imagen: "imagenes/vela de rosas.jpg", boton: "Comprar" },
  { nombre: "Vela de Cítricos", descripcion: "Refrescante mezcla de naranja y limón artesanal.", imagen: "imagenes/vela-dulces-fresas.jpg", boton: "Comprar" }
];

const posts = [
  { nombre: "Cómo crear un ambiente relajante con velas", descripcion: "Aprende a combinar aromas y colores para transformar tu hogar.", imagen: "imagenes/vela-nata-galletas-y-chocolate.jpg", boton: "Leer más" },
  { nombre: "El arte detrás de las velas artesanales", descripcion: "Conoce el proceso y los materiales que usamos en Candle Shop.", imagen: "imagenes/vela-postres-y-galletasjpg.jpg", boton: "Leer más" },
  { nombre: "Decoración natural para tu sala", descripcion: "Consejos para equilibrar iluminación, aroma y textura.", imagen: "imagenes/vela-decoracion-natural.jpg", boton: "Leer más" }
];

function renderCards(data, containerId) {
  const container = document.getElementById(containerId);
  data.forEach(item => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `
      <img src="${item.imagen}" alt="${item.nombre}">
      <div class="card-content">
        <h3>${item.nombre}</h3>
        <p>${item.descripcion}</p>
        <button class="btn-primary">${item.boton}</button>
      </div>
    `;
    card.addEventListener("click", () => openModal(item));
    container.appendChild(card);
  });
}

renderCards(productos, "productos-container");
renderCards(posts, "blog-container");

// MODAL
const modal = document.getElementById("modal");
const modalImg = document.getElementById("modal-img");
const modalTitle = document.getElementById("modal-title");
const modalDesc = document.getElementById("modal-desc");
const modalAction = document.getElementById("modal-action");
const closeBtn = document.querySelector(".close-btn");

function openModal(item) {
  modalImg.src = item.imagen;
  modalTitle.textContent = item.nombre;
  modalDesc.textContent = item.descripcion;
  modalAction.textContent = item.boton;
  modal.style.display = "flex";
}

closeBtn.addEventListener("click", () => (modal.style.display = "none"));
modal.addEventListener("click", e => {
  if (e.target === modal) modal.style.display = "none";
});
