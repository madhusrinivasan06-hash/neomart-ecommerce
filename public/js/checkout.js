// Load Cart
let cart =
    JSON.parse(
        localStorage.getItem("cart")
    ) || [];

let total = 0;

// Calculate Total
cart.forEach(item => {
    total += item.price;
});

// Show Total
const totalPrice =
    document.getElementById("totalPrice");

if(totalPrice){
    totalPrice.innerText =
        `Total: ₹${total}`;
}

// Checkout Form
const form =
    document.getElementById("checkoutForm");

if(form){

    form.addEventListener("submit", (e) => {

        e.preventDefault();

        const order = {

            name:
                document.getElementById("name").value,

            address:
                document.getElementById("address").value,

            city:
                document.getElementById("city").value,

            phone:
                document.getElementById("phone").value,

            total: total,

            items: cart,

            date:
                new Date().toLocaleString()

        };

        let orders =
            JSON.parse(
                localStorage.getItem("orders")
            ) || [];

        orders.push(order);

        localStorage.setItem(
            "orders",
            JSON.stringify(orders)
        );

        localStorage.removeItem("cart");

        window.location.href =
            "success.html";

    });

}

// Coupon System
function applyCoupon(){

    const code =
        document.getElementById(
            "couponCode"
        ).value.trim().toUpperCase();

    if(code === "WELCOME10"){

        total = total * 0.90;

    }
    else if(code === "NEOMART20"){

        total = total * 0.80;

    }
    else if(code === "STUDENT15"){

        total = total * 0.85;

    }
    else{

        alert("❌ Invalid Coupon");
        return;

    }

    document.getElementById(
        "totalPrice"
    ).innerText =
        `Total: ₹${Math.round(total)}`;

    alert("✅ Coupon Applied Successfully!");
}