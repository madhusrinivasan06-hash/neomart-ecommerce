const cartItems = document.getElementById("cartItems");
const totalEl = document.getElementById("total");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

let total = 0;

cart.forEach((item, index) => {

    total += item.price;

    cartItems.innerHTML += `
        <div class="card">
            <img src="${item.image}" width="200">
            <h3>${item.name}</h3>
            <p>₹${item.price}</p>

            <button onclick="removeItem(${index})">
                Remove
            </button>
        </div>
    `;
});

totalEl.innerHTML = `Total: ₹${total}`;

function removeItem(index) {
    cart.splice(index, 1);

    localStorage.setItem("cart", JSON.stringify(cart));

    location.reload();
}
const cartItems = document.getElementById("cartItems");
const totalEl = document.getElementById("total");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

let total = 0;

function renderCart() {

    cartItems.innerHTML = "";

    total = 0;

    cart.forEach((item, index) => {

        total += item.price;

        cartItems.innerHTML += `
        <div class="card">

            <img src="${item.image}" alt="${item.name}">

            <h3>${item.name}</h3>

            <p>₹${item.price}</p>

            <button onclick="removeItem(${index})">
                Remove
            </button>

        </div>
        `;
    });

    totalEl.innerHTML = `Total: ₹${total}`;
}

function removeItem(index) {

    cart.splice(index, 1);

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    renderCart();
}

renderCart();