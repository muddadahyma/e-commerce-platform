function performSearch() {
    const query = document.getElementById("searchInput").value.trim();
    if (query === "") {
        alert("Please enter a product name!");
        return;
    }
    alert("Searching for: " + query);
    window.location.href = "products.html?search=" + query; // redirect to products page
}

function logout() {
    alert("Logged out successfully!");
    window.location.href = "login.html";
}
