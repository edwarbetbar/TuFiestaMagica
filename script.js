const images = [
  { src: "images/bautizo1.jpg", category: "infantil", subcategory: "bautizo", tags: "bautizo niño decoración iglesia" },
  { src: "images/comunion1.jpg", category: "infantil", subcategory: "comunion", tags: "comunion blanco dorado elegante" },
  { src: "images/cumple_infantil.jpg", category: "infantil", subcategory: "cumple", tags: "cumpleaños infantil colores globos" },
  { src: "images/baby1.jpg", category: "infantil", subcategory: "baby", tags: "baby shower tierno pastel" },
  { src: "images/genero1.jpg", category: "infantil", subcategory: "genero", tags: "revelacion genero azul rosa" },

  { src: "images/15anos1.jpg", category: "social", subcategory: "15", tags: "15 años elegante fiesta" },
  { src: "images/cumple_adulto.jpg", category: "social", subcategory: "cumple", tags: "cumpleaños adulto decoracion moderna" },
  { src: "images/matrimonio1.jpg", category: "social", subcategory: "matrimonio", tags: "matrimonio boda elegante blanco" },
  { src: "images/recepcion1.jpg", category: "social", subcategory: "recepcion", tags: "recepcion evento elegante" },
  { src: "images/despedida1.jpg", category: "social", subcategory: "despedida", tags: "despedida fiesta amigos" },
];

const names = {
  bautizo: "Bautizo",
  comunion: "Primera Comunión",
  cumple: "Cumpleaños",
  baby: "Baby Shower",
  genero: "Revelación de Género",
  "15": "15 Años",
  matrimonio: "Matrimonio",
  recepcion: "Recepción",
  despedida: "Despedida"
};

const gallery = document.getElementById("gallery");
const subFiltersContainer = document.getElementById("subFilters");
const searchInput = document.getElementById("searchInput");
const scrollBtn = document.getElementById("scrollTopBtn");

let currentCategory = "all";
let currentSubcategory = "all";
let searchText = "";

/* MOSTRAR */
function displayImages() {
  gallery.innerHTML = "";

  const filtered = images.filter(img => {
    return (currentCategory === "all" || img.category === currentCategory) &&
           (currentSubcategory === "all" || img.subcategory === currentSubcategory) &&
           (img.tags.toLowerCase().includes(searchText));
  });

  filtered.forEach((img, index) => {
    const div = document.createElement("div");
    div.classList.add("card");
    div.style.animationDelay = `${index * 0.05}s`;

    const image = document.createElement("img");
    image.src = img.src;

    image.onclick = () => {
      document.getElementById("modal").style.display = "block";
      document.getElementById("modalImg").src = img.src;
    };

    div.appendChild(image);
    gallery.appendChild(div);
  });
}

/* SUBFILTROS */
function updateSubFilters() {
  subFiltersContainer.innerHTML = "";

  const subs = [...new Set(
    images
      .filter(i => currentCategory === "all" || i.category === currentCategory)
      .map(i => i.subcategory)
  )];

  const allBtn = document.createElement("button");
  allBtn.textContent = "Todos";
  allBtn.onclick = () => {
    currentSubcategory = "all";
    displayImages();
  };
  subFiltersContainer.appendChild(allBtn);

  subs.forEach(sub => {
    const btn = document.createElement("button");
    btn.textContent = names[sub];
    btn.onclick = () => {
      currentSubcategory = sub;
      displayImages();
    };
    subFiltersContainer.appendChild(btn);
  });
}

/* NAV */
document.querySelectorAll(".nav-btn").forEach(btn => {
  btn.onclick = () => {
    document.querySelectorAll(".nav-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    currentCategory = btn.dataset.filter;
    currentSubcategory = "all";

    updateSubFilters();
    displayImages();

    // 👇 SCROLL AUTOMÁTICO ARRIBA
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };
});

/* BUSCADOR */
searchInput.addEventListener("input", e => {
  searchText = e.target.value.toLowerCase();
  displayImages();
});

/* MODAL */
document.getElementById("closeModal").onclick = () =>
  document.getElementById("modal").style.display = "none";

window.onclick = e => {
  if (e.target.id === "modal") {
    document.getElementById("modal").style.display = "none";
  }
};

/* INIT */
updateSubFilters();
displayImages();

window.onscroll = () => {
  scrollBtn.style.display = window.scrollY > 300 ? "block" : "none";
};

scrollBtn.onclick = () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
};

const navContainer = document.getElementById("navContainer");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navContainer.classList.add("scrolled");
  } else {
    navContainer.classList.remove("scrolled");
  }
});