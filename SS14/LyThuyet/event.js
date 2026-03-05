const btnElement = document.querySelector("#btn");
const inputElement = document.querySelector("#input");
// Lắng nghe sự kiện(Cách 1)
const handleClick = () => {
  console.log("Clicked");
};

// Lắng nghe sự kiện(Cách 2)
btnElement.onClick = () => {
  console.log("Clicked");
};
// Lắng nghe sự kiện(Cách 3)
btnElement.addEventListener("click", (event) => {
  console.log("Clicked", event.target);
});

inputElement.addEventListener("input", () => {
    console.log();
    
})
