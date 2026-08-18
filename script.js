const foods = [
    {
        name: "Cheesy Loaded Pizza",
        description: "Cheesy loaded pizza with...",
        price: 199,
        image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=200"
    },
    {
        name: "Classic Chicken Burger",
        description: "Crispy chicken patty with...",
        price: 149,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=200"
    },
    {
        name: "Spicy Hyderabadi Biryani",
        description: "Authentic cooked long grain...",
        price: 249,
        image: "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=200"
    },
    {
        name: "Crispy Golden Fries",
        description: "Deep fried golden potato...",
        price: 99,
        image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=200"
    },
    {
        name: "Vanilla Chocolate Swirl",
        description: "Cold creamy vanilla soft...",
        price: 79,
        image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=200"
    }
];

let cart = [];


function createFoodCard(food, index) {

    return `
        <div class="food-card">

            <img src="${food.image}">

            <div class="food-info">
                <h4>${food.name}</h4>
                <p>${food.description}</p>
                <p class="price">₹${food.price}</p>
            </div>

            <button class="add" onclick="addToCart(${index})">
                Add
            </button>

        </div>
    `;
}


function loadFoods() {

    document.getElementById("homeFoods").innerHTML =
        foods.slice(0, 3)
        .map((food, index) => createFoodCard(food, index))
        .join("");

    document.getElementById("menuFoods").innerHTML =
        foods.map((food, index) => createFoodCard(food, index))
        .join("");
}


function addToCart(index) {

    cart.push(foods[index]);

    alert(foods[index].name + " added to cart!");

    updateCart();
}


function updateCart() {

    const cartContainer =
        document.getElementById("cartItems");

    if (cart.length === 0) {

        cartContainer.innerHTML =
            "<p>Your cart is empty.</p>";

        document.getElementById("subtotal").innerText = "₹0";
        document.getElementById("total").innerText = "₹0";

        return;
    }

    cartContainer.innerHTML = cart.map((food) => {

        return `
            <div class="food-card">

                <img src="${food.image}">

                <div class="food-info">

                    <h4>${food.name}</h4>

                    <p class="price">
                        ₹${food.price}
                    </p>

                </div>

            </div>
        `;

    }).join("");

    let total = cart.reduce(
        (sum, food) => sum + food.price,
        0
    );

    document.getElementById("subtotal").innerText =
        "₹" + total;

    document.getElementById("total").innerText =
        "₹" + total;
}


function hideAllPages() {

    document.querySelectorAll(".page")
        .forEach(page => {
            page.classList.remove("active");
        });
}


function showHome() {

    hideAllPages();

    document.getElementById("homePage")
        .classList.add("active");
}


function showMenu() {

    hideAllPages();

    document.getElementById("menuPage")
        .classList.add("active");
}


function showCart() {

    hideAllPages();

    updateCart();

    document.getElementById("cartPage")
        .classList.add("active");
}


function placeOrder() {

    let total =
        document.getElementById("total").innerText;

    document.getElementById("orderTotal")
        .innerText = total;

    hideAllPages();

    document.getElementById("orderPage")
        .classList.add("active");

    cart = [];
}


loadFoods();