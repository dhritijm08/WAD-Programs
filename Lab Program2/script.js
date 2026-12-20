// Get HTML elements
const form = document.getElementById("productForm");
const productList = document.getElementById("productList");

let products = [];

// Fetch products from JSON file
fetch("products.json")
    .then(response => response.json())
    .then(data => {
        products = data;
        displayProducts();
    });

// Display products in the table
function displayProducts() {
    productList.innerHTML = "";

    products.forEach((product, index) => {
        productList.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${product.name}</td>
                <td>${product.quantity}</td>
                <td>₹${product.price}</td>
                <td><button class="btn btn-danger btn-sm" onclick="deleteProduct(${index})">Delete</button></td>
            </tr>`;
    });
}

// Add a product
form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const quantity = document.getElementById("quantity").value;
    const price = document.getElementById("price").value;

    products.push({name: name, quantity: quantity, price: price});

    displayProducts();
    form.reset();
});

// Delete a product
function deleteProduct(index) {
    products.splice(index, 1);
    displayProducts();
}
