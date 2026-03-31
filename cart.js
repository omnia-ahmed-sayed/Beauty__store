fetch('/products')
.then(res => res.json())
.then(products => {

  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  let container = document.getElementById('cart');
  let total = 0;

  cart.forEach(id => {
    let product = products.find(p => p.id === id);

    if (product) {
      total += product.price;

     container.innerHTML += `
  <div class="product-card">
    <h3>${product.name}</h3>
    <img src="${product.image}" width="100" />
    <p>Price: ${product.price} EGP</p>
    <p>Quantity: 
      <button onclick="changeQuantity(${product.id}, -1)">-</button>
      <span id="qty-${product.id}">1</span>
      <button onclick="changeQuantity(${product.id}, 1)">+</button>
    </p>
    <button onclick="removeFromCart(${product.id})">Remove</button>
  </div>
`;
    }
  });

  document.getElementById('total').innerText = "Total: " + total + " EGP";
});




function changeQuantity(id, delta) {
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  
  let qtySpan = document.getElementById('qty-' + id);
  let qty = parseInt(qtySpan.innerText);

  qty += delta;
  if (qty < 1) qty = 1;

  qtySpan.innerText = qty;

  fetch('/products')
  .then(res => res.json())
  .then(products => {
    let total = 0;
    cart.forEach(cartId => {
      let product = products.find(p => p.id === cartId);
      if (product) total += product.price * qty; 
    });
    document.getElementById('total').innerText = "Total: " + total + " EGP";
  });
}


 function toggleMenu() {
  document.getElementById("navMenu").classList.toggle("show");
}




const scriptUrl = "https://script.google.com/macros/s/AKfycby39RChcyNLoAUyLZjm0FoJfkwQAeBLHPuysgjl8_HKFb8Q-tkOn2ZJd5nQo6JLBB1o/exec"; 






function removeFromCart(id) {
  let cart = JSON.parse(localStorage.getItem('cart')) || [];

  cart = cart.filter(item => item !== id);

  localStorage.setItem('cart', JSON.stringify(cart));

  location.reload();
}


// جلب المنتجات والكارت
const cartContainer = document.getElementById('cart');
const totalDisplay = document.getElementById('total');

fetch('/products')
.then(res => res.json())
.then(products => {
  let cart = JSON.parse(localStorage.getItem('cart')) || [];

  function renderCart() {
    cartContainer.innerHTML = "";
    let totalPrice = 0;

    cart.forEach(item => {
      const product = products.find(p => p.id === item.id);
      if(!product) return;

      const itemTotal = product.price * item.qty;
      totalPrice += itemTotal;

      cartContainer.innerHTML += `
        <div class="cart-item">
          <img src="${product.image}" alt="${product.name}">
          <h3>${product.name}</h3>
          <p>Price: ${product.price} EGP</p>
          <p>Quantity: 
            <button onclick="changeQty(${item.id}, -1)">-</button>
            ${item.qty}
            <button onclick="changeQty(${item.id}, 1)">+</button>
          </p>
          <button onclick="removeItem(${item.id})">Remove</button>
        </div>
      `;
    });

    totalDisplay.innerText = `Total: ${totalPrice} EGP`;

    // ✅ زرار Checkout
    if(cart.length > 0) {
      cartContainer.innerHTML += `
        <button id="checkout-btn" onclick="goToCheckout()">Proceed to Checkout</button>
      `;
    }
  }

  // تعديل الكمية
  window.changeQty = (id, delta) => {
    const product = cart.find(item => item.id === id);
    if(!product) return;
    product.qty += delta;
    if(product.qty < 1) product.qty = 1;
    localStorage.setItem('cart', JSON.stringify(cart));
    renderCart();
    updateCartCount();
  }

  // حذف منتج
  window.removeItem = (id) => {
    cart = cart.filter(item => item.id !== id);
    localStorage.setItem('cart', JSON.stringify(cart));
    renderCart();
    updateCartCount();
  }

  // الذهاب لصفحة Checkout
  window.goToCheckout = () => {
    window.location.href = "checkout.html";
  }

  renderCart();
});


