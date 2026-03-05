const products = [
  { id: 1, name: "Bánh Chưng", price: 150000 },
  { id: 2, name: "Giò Lụa", price: 180000 },
  { id: 3, name: "Cành Đào", price: 500000 },
  { id: 4, name: "Mứt Tết", price: 120000 },
  { id: 5, name: "Bao Lì Xì", price: 25000 },
  { id: 6, name: "Dưa Hấu Tết", price: 80000 },
];

const productList = document.createElement("ul");
productList.id = "product-list";
document.body.appendChild(productList);

const formatPrice = (price) => {
  return price.toLocaleString("vi-VN") + " VND";
};

const renderProducts = (list) => {
  productList.innerHTML = "";

  list.forEach((product) => {
    const li = document.createElement("li");

    const div = document.createElement("div");
    div.classList.add("product");

    const nameElement = document.createElement("span");
    nameElement.classList.add("product-name");
    nameElement.textContent = product.name;

    const priceElement = document.createElement("span");
    priceElement.classList.add("product-price");
    priceElement.textContent = formatPrice(product.price);

    div.appendChild(nameElement);
    div.appendChild(priceElement);
    li.appendChild(div);
    productList.appendChild(li);
  });
};

renderProducts(products);

const form = document.getElementById("product-form");
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const nameInput = document.getElementById("product-name");
  const priceInput = document.getElementById("product-price");

  const name = nameInput.value.trim();
  const price = parseInt(priceInput.value);

  const newProduct = {
    id: products.length + 1,
    name,
    price,
  };

  products.push(newProduct);
  renderProducts(products);

  nameInput.value = "";
  priceInput.value = "";
});
