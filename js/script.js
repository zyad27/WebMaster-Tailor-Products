const productsRow = document.getElementById("products-row");

Promise.all([
    fetch("https://dummyjson.com/products/category/mens-shirts").then(res => res.json()),
    fetch("https://dummyjson.com/products/category/womens-dresses").then(res => res.json()),
    fetch("https://dummyjson.com/products/category/womens-shoes").then(res => res.json())
])
.then(allData => {
    const products = [
        ...allData[0].products,
        ...allData[1].products,
        ...allData[2].products
    ].slice(0, 12);
    products.forEach(product => {
        const col = document.createElement("div");
        col.className = "col-md-3 px-3 d-flex justify-content-center";

        col.innerHTML = `
        <div class="position-relative inner-card">
            <img src="${product.thumbnail}" alt="${product.title}" class="rounded">
            <h6 class="text-center mt-3 fw-bold">${product.title}</h6>
            <p class="text-center fw-medium">₹ ${product.price}</p>
            <div class="card-icons d-flex flex-column">
                <p class="icon add-to-cart" title="Add to Cart">
                    <i class="fa-solid fa-cart-shopping text-dark"></i>
                </p>
                <p class="icon add-to-wishlist" title="Add to Wishlist">
                    <i class="fa-solid fa-heart text-dark"></i>
                </p>
            </div>
        </div>`;
        productsRow.appendChild(col);


        col.querySelector(".add-to-cart").addEventListener("click", () => {
            let cart = JSON.parse(localStorage.getItem("cart")) || [];
            cart.push({
                id: product.id,
                title: product.title,
                price: product.price,
                thumbnail: product.thumbnail
            });
            localStorage.setItem("cart", JSON.stringify(cart));
        });

        col.querySelector(".add-to-wishlist").addEventListener("click", () => {
            let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
            wishlist.push({
                id: product.id,
                title: product.title,
                price: product.price,
                thumbnail: product.thumbnail
            });
            localStorage.setItem("wishlist", JSON.stringify(wishlist));
        });
    });
})