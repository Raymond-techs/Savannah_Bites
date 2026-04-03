let cart = [];

function addToCart(item, price){
  cart.push({item,price});
  renderCart();
}

function renderCart(){
  let box = document.getElementById("cartItems");
  let total = 0;
  box.innerHTML = "";

  cart.forEach(c=>{
    total += c.price;
    box.innerHTML += `<p>${c.item} - UGX ${c.price}</p>`;
  });

  document.getElementById("total").innerText = total;
}

function toggleCart(){
  let cartBox = document.getElementById("cartBox");
  cartBox.style.display = cartBox.style.display === "block" ? "none":"block";
}

function toggleDark(){
  document.body.classList.toggle("dark");
}

/* LIGHTBOX */
function openImg(src){
  document.getElementById("lightbox").style.display="flex";
  document.getElementById("lightImg").src=src;
}
function closeImg(){
  document.getElementById("lightbox").style.display="none";
}