let cart = [
  { name: "Cheese Burger", price: 120, qty: 1 },
  { name: "Pizza", price: 200, qty: 1 },
  { name: "Fries", price: 80, qty: 1 }
];

const cartItems = document.getElementById("cartItems");
const totalEl = document.getElementById("total");

function renderCart(){
  cartItems.innerHTML = "";

  let total = 0;

  cart.forEach((item, index)=>{
    total += item.price * item.qty;

    cartItems.innerHTML += `
      <div class="cart-item">
        <div>
          <h3>${item.name}</h3>
          <p>₹${item.price}</p>
        </div>

        <div class="qty">
          <button onclick="decrease(${index})">-</button>
          <span>${item.qty}</span>
          <button onclick="increase(${index})">+</button>
        </div>
      </div>
    `;
  });

  totalEl.innerText = "Total: ₹" + total;
}

function increase(i){
  cart[i].qty++;
  renderCart();
}

function decrease(i){
  if(cart[i].qty > 1){
    cart[i].qty--;
  } else {
    cart.splice(i,1);
  }
  renderCart();
}

function placeOrder(){
  if(cart.length === 0){
    alert("Cart is empty!");
    return;
  }

  alert("🎉 Order Placed Successfully!");
  cart = [];
  renderCart();
}

renderCart();