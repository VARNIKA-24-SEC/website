let foods = JSON.parse(localStorage.getItem("foods") || "[]");

let foodForm = document.getElementById("foodForm");
let foodList = document.getElementById("foodList");
let foodCount = document.getElementById("foodCount");
let menuItems = document.getElementById("menuItems");

function addToList(food) {
    let li = document.createElement("li");
    li.textContent = food.name + " - ₹" + food.price;
    foodList.appendChild(li);
}

if (foodForm) {

    foods.forEach(addToList);

    foodCount.textContent = 10 + foods.length;

    foodForm.addEventListener("submit", function(e) {

        e.preventDefault();

        let food = {
            name: document.getElementById("foodName").value,
            price: document.getElementById("foodPrice").value
        };

        foods.push(food);

        localStorage.setItem("foods", JSON.stringify(foods));

        addToList(food);

        foodCount.textContent = 10 + foods.length;

        foodForm.reset();
    });
}

if (menuItems) {

    foods.forEach(function(food) {

        let card = document.createElement("div");
        card.className = "food";

        let name = document.createElement("h3");
        name.textContent = food.name;

        let price = document.createElement("p");
        price.textContent = "₹" + food.price;

        card.append(name, price);
        menuItems.appendChild(card);
    });
}

let contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(e) {

        e.preventDefault();

        document.getElementById("feedbackMessage").textContent =
            "Thank you for your feedback!";

        contactForm.reset();
    });
}