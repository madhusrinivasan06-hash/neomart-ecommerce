async function loadProducts(){

    const response =
        await fetch("/api/products");

    const products =
        await response.json();

    let html = "";

    products.forEach(product => {

        html += `
            <div style="border:1px solid gray;padding:10px;margin:10px">
                <h3>${product.name}</h3>
                <p>₹${product.price}</p>

                <button onclick="deleteProduct('${product._id}')">
                    Delete
                </button>
            </div>
        `;

    });

    document.getElementById(
        "productList"
    ).innerHTML = html;
}
async function deleteProduct(id){

    const response =
        await fetch(`/api/products/${id}`, {

            method: "DELETE"

        });

    const data =
        await response.json();

    alert(data.message);

    loadProducts();
}
loadProducts();