const products = [
  { name: "Laptop", price: 1000, rating: 4.5 },
  { name: "Phone", price: 700, rating: 4.2 },
  { name: "Tablet", price: 500, rating: 4.0 },
  { name: "Headphones", price: 200, rating: 3.8 }
];

const productList = document.getElementById("productList");
const sortOptions = document.getElementById("sortOptions");

function displayProducts(items) {
  productList.innerHTML = "";
  items.forEach(p => {
    const div = document.createElement("div");
    div.classList.add("product");
    div.innerHTML = `<h3>${p.name}</h3><p>Price: $${p.price}</p><p>Rating: ${p.rating}</p>`;
    productList.appendChild(div);
  });
}

sortOptions.addEventListener("change", () => {
  let sorted;
  if (sortOptions.value === "price") {
    sorted = [...products].sort((a, b) => a.price - b.price);
  } else if (sortOptions.value === "rating") {
    sorted = [...products].sort((a, b) => b.rating - a.rating);
  }
  displayProducts(sorted);
});

// Initial display
displayProducts(products);
