let allProducts = [];

fetch('/products')
  .then(res => res.json())
  .then(data => {
    allProducts = data;
    displayProducts(allProducts);   
    updateCartCount();             
  });

function displayProducts(products) {
  const container = document.getElementById('products');
  container.innerHTML = "";

  products.forEach(p => {
    container.innerHTML += `
      <div class="product-card">
        <img src="${p.image}" alt="${p.name}">
        <h3>${p.name}</h3>
        <p>${p.price} EGP</p>
        <button onclick="addToCart(${p.id})">Add to Cart</button>
      </div>
    `;
  });
}

function addToCart(id) {
  let cart = JSON.parse(localStorage.getItem('cart')) || [];

  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id: id, qty: 1 });
  }

  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartCount();  
}

function updateCartCount() {
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById('cart-count').innerText = totalCount;
}

function filterProducts(type) {
  const makeupBar = document.getElementById("makeupFilters");

  const makeupTypes = ["makeup","eyeliner","eyeshadow","blusher","highlighter",
                       "Beauty Blender","brush","concealer","cream","eyebrow",
                       "foundation","lip","mascara"];
  if (makeupTypes.includes(type)) {
    makeupBar.classList.add("show");
  } else {
    makeupBar.classList.remove("show");
  }

  let filtered;
  if (type === "all") filtered = allProducts;
  else if (type === "makeup") filtered = allProducts.filter(p => p.category === "makeup");
  else if (type === "skincare") filtered = allProducts.filter(p => p.category === "skincare");
  else filtered = allProducts.filter(p => p.type === type);

  displayProducts(filtered);
  setActiveButton(type);
}

function setActiveButton(type) {
  const buttons = document.querySelectorAll(".filter-bar button, .sub-filter button");
  buttons.forEach(btn => btn.classList.remove("active"));
  const activeBtn = document.querySelector(`button[onclick="filterProducts('${type}')"]`);
  if(activeBtn) activeBtn.classList.add("active");
}

function goToCart() {
  window.location.href = "cart.html";
}



window.onload = function () {
  localStorage.setItem("cartCount", 0);
  document.getElementById("cart-count").innerText = 0;
};







