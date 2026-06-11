const ordersContainer =
    document.getElementById("orders");

const orders =
    JSON.parse(
        localStorage.getItem("orders")
    ) || [];

orders.forEach(order => {

    ordersContainer.innerHTML += `

    <div class="card">

        <h2>${order.name}</h2>

        <p>${order.address}</p>

        <p>${order.city}</p>

        <p>${order.phone}</p>

        <p>${order.date}</p>

        <h3>
            Products:
            ${order.items.length}
        </h3>

    </div>

    `;
});