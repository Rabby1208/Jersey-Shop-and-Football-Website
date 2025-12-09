
// Select elements
let search = document.querySelector('.search-box');
let navbar = document.querySelector('.navbar');

// Search icon toggle
document.querySelector('#search-icon').onclick = () => {
    search.classList.toggle('active');
    navbar.classList.remove('active');
}

// Menu icon toggle
document.querySelector('#menu-icon').onclick = () => {
    navbar.classList.toggle('active');
    search.classList.remove('active');
}

// Remove all active states on scroll
window.onscroll = () => {
    navbar.classList.remove('active');
    search.classList.remove('active');
}

// Hero Slideshow
let slides = document.querySelectorAll(".hero-slide");
let index = 0;

function changeSlide() {
    slides.forEach(s => s.classList.remove("active"));
    slides[index].classList.add("active");
    index = (index + 1) % slides.length;
}


setInterval(changeSlide, 3000);


// CART SYSTEM
let cartCount = 0;
let total = 0;

const cartIcon = document.getElementById("cart-icon");
const cartBox = document.getElementById("cart-box");
const cartCountDisplay = document.getElementById("cart-count");
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");

// Open Cart
cartIcon.onclick = () => {
    cartBox.classList.toggle("active");
};

// Add to Cart Buttons
const addButtons = document.querySelectorAll(".products-container .content a");

addButtons.forEach(button => {
    button.addEventListener("click", (event) => {
        event.preventDefault();

        const productBox = event.target.closest(".box");
        const productName = productBox.querySelector("h3").innerText;
        const priceText = productBox.querySelector(".content span").innerText;
        const price = parseFloat(priceText.replace("$", ""));

        // Update cart
        cartCount++;
        total += price;

        // Display in sidebar
        const li = document.createElement("li");
        li.textContent = `${productName} - $${price}`;
        cartItems.appendChild(li);

        // Update counts
        cartCountDisplay.innerText = cartCount;
        cartTotal.innerText = total.toFixed(2);
    });
});

document.getElementById("close-cart").onclick = () => {
    cartBox.classList.remove("active");
};

  let loginIcon = document.getElementById("loginIcon");
  let loginPopup = document.getElementById("loginPopup");
  let closePopup = document.getElementById("closePopup");

  loginIcon.onclick = function() {
    loginPopup.style.display = "flex";
  }

  closePopup.onclick = function() {
    loginPopup.style.display = "none";
  }

  // Close when clicking outside the box
  window.onclick = function(e) {
    if (e.target == loginPopup) {
      loginPopup.style.display = "none";
    }
  }


