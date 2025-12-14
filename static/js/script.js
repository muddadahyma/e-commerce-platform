console.log("MyShop Website Loaded Successfully");
document.querySelector(".search-btn").addEventListener("click", function () {
    let category = document.querySelector(".search-category").value;
    let text = document.querySelector(".search-input").value;
    alert("You searched for: " + text + " in " + category);
});
