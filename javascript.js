const mainImages = document.querySelectorAll(".section-1 .product-image");
const mainThumbs = document.querySelectorAll(".section-1 .thumbnail-product");

const lightboxImages = document.querySelectorAll(".lightbox .product-image");
const lightboxThumbs = document.querySelectorAll(".lightbox .thumbnail-product");

const lightbox = document.querySelector(".lightbox");
const closeLightbox = document.querySelector(".close-icon");

let currentIndex = 0;

function updateGallery() {

    mainImages.forEach(img => img.classList.remove("active"));
    mainThumbs.forEach(thumb => thumb.classList.remove("active"));

    lightboxImages.forEach(img => img.classList.remove("active"));
    lightboxThumbs.forEach(thumb => thumb.classList.remove("active"));

    mainImages[currentIndex].classList.add("active");
    mainThumbs[currentIndex].classList.add("active");

    lightboxImages[currentIndex].classList.add("active");
    lightboxThumbs[currentIndex].classList.add("active");
}

mainImages.forEach(img => {
    img.addEventListener("click", () => {
        if (window.innerWidth <= 768) return; // ❌ don't open lightbox on mobile
        lightbox.classList.add("active");
        updateGallery();
    });
});

closeLightbox.addEventListener("click", () => {
    lightbox.classList.remove("active");
});


// Desktop - lightbox arrows
const nextBtn = document.querySelector(".lightbox .next-circle");
const prevBtn = document.querySelector(".lightbox .previous-circle");

// Mobile - main gallery arrows
const nextBtnMobile = document.querySelector(".section-1 .next-circle");
const prevBtnMobile = document.querySelector(".section-1 .previous-circle");

// Desktop arrows (lightbox)
nextBtn.addEventListener("click", () => {
    currentIndex++;
    if (currentIndex > mainImages.length - 1) currentIndex = 0;
    updateGallery();
});

prevBtn.addEventListener("click", () => {
    currentIndex--;
    if (currentIndex < 0) currentIndex = mainImages.length - 1;
    updateGallery();
});

// Mobile arrows (main gallery)
nextBtnMobile.addEventListener("click", () => {
    currentIndex++;
    if (currentIndex > mainImages.length - 1) currentIndex = 0;
    updateGallery();
});

prevBtnMobile.addEventListener("click", () => {
    currentIndex--;
    if (currentIndex < 0) currentIndex = mainImages.length - 1;
    updateGallery();
});


mainThumbs.forEach((thumb, index) => {
    thumb.addEventListener("click", () => {
        currentIndex = index;
        updateGallery();
    });
});

lightboxThumbs.forEach((thumb, index) => {
    thumb.addEventListener("click", () => {
        currentIndex = index;
        updateGallery();
    });
});


const opensideBar = document.querySelector(".menu");
const sidebar = document.querySelector(".side-bar")
const closesidebar = document.querySelector(".close")

opensideBar.addEventListener("click", () =>{
    sidebar.classList.toggle("active")
})

closesidebar.addEventListener("click", () =>{
    sidebar.classList.remove("active")
})

const background = document.querySelector(".background");

opensideBar.addEventListener("click", () =>{
    background.classList.add("active")
})

closesidebar.addEventListener("click", () =>{
    background.classList.remove("active")
})

const cart = document.querySelector(".cart")
const dropdownCart = document.querySelector(".dropdown")

cart.addEventListener("click", (e) =>{
    dropdownCart.classList.toggle("active")
})


// increase and descrease quantity of product
const minusBtn = document.querySelector(".minus-btn");
const plusBtn = document.querySelector(".plus-btn");
const valueDisplay = document.querySelector(".value");

let quantity = 0;

function updateQuantity() {
    valueDisplay.textContent = quantity;
}

plusBtn.addEventListener("click", () => {
    quantity++;
    updateQuantity();
});

minusBtn.addEventListener("click", () => {
    if (quantity > 0) {
        quantity--;
        updateQuantity();
    }
});

// add to cart functionality

const addToCartBtn = document.querySelector(".add-btn button");


const products = [
    {
        name: "Fall Limited Edition Sneakers",
        price: 125,
        image: "images/image-product-1-thumbnail.jpg"
    },
    {
        name: "Fall Limited Edition Sneakers",
        price: 125,
        image: "images/image-product-2-thumbnail.jpg"
    },
    {
        name: "Fall Limited Edition Sneakers",
        price: 125,
        image: "images/image-product-3-thumbnail.jpg"
    },
    {
        name: "Fall Limited Edition Sneakers",
        price: 125,
        image: "images/image-product-4-thumbnail.jpg"
    }
];



let cartItem = null; // store real cart data

addToCartBtn.addEventListener("click", () => {

    if (quantity === 0) {
        alert("Add at least 1 item");
        return;
    }

    const selectedProduct = products[currentIndex]; 

    if (cartItem) {
        cartItem.quantity += quantity;
    } else {
        cartItem = {
            ...selectedProduct, 
            quantity: quantity
        };
    }

    renderCart();
    updateCartBadge();
    saveCart()

    quantity = 0;
    updateQuantity();
});

function renderCart() {

    if (!cartItem) {
        dropdownCart.innerHTML = `
            <h3>Cart</h3>
            <p>Your cart is empty</p>
        `;
        return;
    }

    const total = cartItem.price * cartItem.quantity;

    dropdownCart.innerHTML = `
        <h3>Cart</h3>

        <div class="display">
            <img src="${cartItem.image}" alt="">
            
            <div>
                <p>${cartItem.name}</p>
                <p>$${cartItem.price} x ${cartItem.quantity} 
                <strong>$${total}</strong></p>
            </div>

            <button class="delete-btn">🗑</button>
        </div>

        <button class="checkout-btn">Checkout</button>
    `;

    document.querySelector(".delete-btn").addEventListener("click", () => {
        cartItem = null;
        renderCart();
        saveCart()
        updateCartBadge();
    });
}

// Cart Badge Notification

const cartBadge = document.querySelector(".cart-badge");

function updateCartBadge() {
    if (cartItem && cartItem.quantity > 0) {
        cartBadge.style.display = "block";
        cartBadge.textContent = cartItem.quantity;
    } else {
        cartBadge.style.display = "none";
    }
}


// Save cart to localStorage
function saveCart() {
    localStorage.setItem("cartItem", JSON.stringify(cartItem));
}

// Load cart from localStorage
function loadCart() {
    const saved = localStorage.getItem("cartItem");
    if (saved) {
        cartItem = JSON.parse(saved);
        renderCart();
        updateCartBadge();
    }
}

// Call loadCart when page loads
loadCart();
