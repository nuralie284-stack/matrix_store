// let count = 0;
// let total = 0;

// function addToCart(price) {
//     count++;
//     total += price;

//     document.getElementById("count").textContent = count;
//     document.getElementById("total").textContent = total;

//     alert("Товар себетке кошулду ✅");
// }
let themeBtn = document.getElementById("themeBtn");
themeBtn.addEventListener("click" , () => {
    document.body.classList.toggle("dark");
    if
    (document.body.classList.contains("dark"))
    {
        themeBtn.textContent = "light Mode";
    } else {
  themeBtn.textContent = "Dark mode"
    }
})