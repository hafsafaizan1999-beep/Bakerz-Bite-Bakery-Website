/* =================================
   Bakerz Bite - Cakes & Pastries
   JavaScript Functions
================================= */

// Show Product Details
function showProduct(name, description, ingredients) {

    document.getElementById("modalTitle").textContent = name;

    document.getElementById("modalDescription").textContent = description;

    document.getElementById("modalIngredients").textContent = ingredients;

    const modalElement = document.getElementById("productModal");

    const productModal = bootstrap.Modal.getOrCreateInstance(modalElement);

    productModal.show();
}


// Search and Category Filter
function filterProducts() {

    const searchInput = document.getElementById("productSearch");

    const categoryInput = document.getElementById("categoryFilter");

    const searchText = searchInput.value.toLowerCase().trim();

    const selectedCategory = categoryInput.value;

    const products = document.querySelectorAll(".product-item");

    let visibleProducts = 0;

    products.forEach(function(product) {

        const productName = product.dataset.name.toLowerCase();

        const productCategory = product.dataset.category;

        const matchesSearch = productName.includes(searchText);

        const matchesCategory =
            selectedCategory === "all" ||
            productCategory === selectedCategory;

        if (matchesSearch && matchesCategory) {

            product.style.display = "";

            visibleProducts++;

        } else {

            product.style.display = "none";

        }

    });

    const noProducts = document.getElementById("noProducts");

    if (noProducts) {

        noProducts.style.display =
            visibleProducts === 0 ? "block" : "none";

    }
}