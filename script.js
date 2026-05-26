let cartCount = 0;

/* Add To Cart Function */

function addToCart(){

  cartCount++;

  document.getElementById("cart-count").innerText = cartCount;

  alert("Product Added To Cart 💄");
}

/* Contact Form */

document.addEventListener("DOMContentLoaded", function(){

  const form = document.getElementById("contactForm");

  form.addEventListener("submit", function(e){

    e.preventDefault();

    alert("Message Sent Successfully ✨");

    form.reset();

  });

});