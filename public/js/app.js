let allProducts = [];

// Load Products
async function loadProducts() {

    try {

        const response = await fetch("/api/products");

        allProducts = await response.json();

        displayProducts(allProducts);

    } catch (error) {

        console.error("Error loading products:", error);

    }
}

// Display Products
function displayProducts(products) {

    const container = document.getElementById("products");

    if (!container) return;

    container.innerHTML = "";

    products.forEach(product => {

        container.innerHTML += `

            <div class="card">

                <div class="badge">
                    🔥 20% OFF
                </div>

                <img
                    src="${product.image}"
                    alt="${product.name}"
                    width="220"
                    onclick="openProduct(${product.id})"
                    style="cursor:pointer"
                >

                <h3>${product.name}</h3>

                <div class="rating">
                    ⭐⭐⭐⭐⭐
                    <span>(4.8)</span>
                </div>

                <p>₹${product.price}</p>

                <div class="buttons">

                    <button onclick="addToCart(${product.id})">
                        🛒 Add To Cart
                    </button>

                    <button onclick="addToWishlist(${product.id})">
                        ❤️ Wishlist
                    </button>

                </div>

            </div>

        `;
    });
}

// Add To Cart
async function addToCart(id) {

    const response = await fetch("/api/products");

    const products = await response.json();

    const product = products.find(
        p => p.id === id
    );

    let cart =
        JSON.parse(
            localStorage.getItem("cart")
        ) || [];

    cart.push(product);

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    updateCartCount();

    alert(product.name + " added to cart!");
}

// Add To Wishlist
function addToWishlist(id) {

    const product =
        allProducts.find(
            p => p.id === id
        );

    let wishlist =
        JSON.parse(
            localStorage.getItem("wishlist")
        ) || [];

    wishlist.push(product);

    localStorage.setItem(
        "wishlist",
        JSON.stringify(wishlist)
    );

    updateWishlistCount();

    alert(product.name + " added to wishlist ❤️");
}

// Cart Counter
function updateCartCount() {

    const cart =
        JSON.parse(
            localStorage.getItem("cart")
        ) || [];

    const cartCount =
        document.getElementById("cartCount");

    if (cartCount) {

        cartCount.textContent =
            cart.length;

    }
}

// Wishlist Counter
function updateWishlistCount() {

    const wishlist =
        JSON.parse(
            localStorage.getItem("wishlist")
        ) || [];

    const wishlistCount =
        document.getElementById("wishlistCount");

    if (wishlistCount) {

        wishlistCount.textContent =
            wishlist.length;

    }
}

// Search Products
const searchInput =
    document.getElementById("searchInput");

if (searchInput) {

    searchInput.addEventListener(
        "keyup",
        () => {

            const keyword =
                searchInput.value.toLowerCase();

            const filtered =
                allProducts.filter(product =>
                    product.name
                        .toLowerCase()
                        .includes(keyword)
                );

            displayProducts(filtered);

        }
    );
}

// Category Filter
const categoryFilter =
    document.getElementById("categoryFilter");

if (categoryFilter) {

    categoryFilter.addEventListener("change", () => {

        const selected =
            categoryFilter.value;

        if (selected === "All") {

            displayProducts(allProducts);

            return;
        }

        const filtered =
            allProducts.filter(
                p => p.category === selected
            );

        displayProducts(filtered);

    });

}

// Start App
loadProducts();

updateCartCount();

updateWishlistCount();
function openProduct(id){

    const product =
        allProducts.find(
            p => p.id === id
        );

    document.getElementById(
        "productModal"
    ).style.display = "block";

    document.getElementById(
        "modalImage"
    ).src = product.image;

    document.getElementById(
        "modalName"
    ).innerText = product.name;

    document.getElementById(
        "modalPrice"
    ).innerText = "₹" + product.price;

    document.getElementById(
        "modalCartBtn"
    ).onclick = () => addToCart(id);
}

const closeBtn =
    document.querySelector(".close");

if(closeBtn){

    closeBtn.onclick = () => {

        document.getElementById(
            "productModal"
        ).style.display = "none";

    };

}
const user =
    JSON.parse(
        localStorage.getItem(
            "loggedInUser"
        )
    );

if(user){

    const logo =
        document.querySelector(".logo");

    logo.innerHTML +=
        `<p>Welcome, ${user.name}</p>`;
}
// Show Logged In User
const loggedUser =
    JSON.parse(
        localStorage.getItem(
            "loggedInUser"
        )
    );

const welcomeUser =
    document.getElementById(
        "welcomeUser"
    );

if(loggedUser && welcomeUser){

    welcomeUser.innerHTML =
        `👋 ${loggedUser.name}`;

}

// Logout
function logoutUser(){

    localStorage.removeItem(
        "loggedInUser"
    );

    alert("Logged Out");

    window.location.href =
        "login.html";

}
function toggleTheme(){

    document.body.classList.toggle(
        "dark-mode"
    );

    localStorage.setItem(
        "theme",
        document.body.classList.contains(
            "dark-mode"
        )
    );
}

// Load Theme
if(
    localStorage.getItem("theme")
    === "true"
){
    document.body.classList.add(
        "dark-mode"
    );
}
function viewProduct(id){

    const product =
        allProducts.find(
            p => p.id === id
        );

    localStorage.setItem(
        "selectedProduct",
        JSON.stringify(product)
    );

    window.location.href =
        "product.html";
}
const token = localStorage.getItem("token");

if (token) {
    document.getElementById("welcomeUser").innerHTML =
        "✅ Logged In";
}