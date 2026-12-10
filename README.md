# Ex.05 Restaurant Website

# Date:16/11/2026

# AIM:
To develop a static Restaurant website to display the food items and services provided by them.

# DESIGN STEPS:

## Step 1:
Collect the requirements for designing the Spice Garden Restaurant website.

## Step 2:
Create the Home, Menu, Administration and Contact pages using HTML.

## Step 3:
Add the restaurant details, food images, food names, prices and customer feedback form.

## Step 4:
Design the website using CSS with appropriate colors, fonts, spacing and alignment.

## Step 5:
Implement JavaScript to add food items, update the food count and display feedback confirmation.

## Step 6:
Validate the HTML code, navigation links and functionality of the website using Live Server.

## Step 7:
Publish the website in the given GitHub repository.

# PROGRAM:

## Home Page
~~~
<!DOCTYPE html>
<html>
<head>
    <title>Spice Garden - Home</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

<header>
    <h1>🍽️ Spice Garden</h1>
    <p>Delicious Food, Happy Moments!</p>
</header>

<nav>
    <a href="index.html">Home</a>
    <a href="menu.html">Menu</a>
    <a href="admin.html">Administration</a>
    <a href="contact.html">Contact</a>
</nav>

<section class="hero">
    <h2>Welcome to Spice Garden</h2>
    <p>Enjoy fresh, tasty and delicious food with us.</p>
    <a href="menu.html" class="btn">Explore Our Menu</a>
</section>

<section class="about">
    <h2>About Our Restaurant</h2>
    <p>
        Spice Garden is a family restaurant offering
        delicious food, friendly service and a pleasant
        dining experience.
    </p>
</section>

<section class="features">
    <h2>Why Choose Us?</h2>

    <div class="food-container">

        <div class="food">
            <h3>🍕 Fresh Food</h3>
            <p>Fresh ingredients and delicious taste.</p>
        </div>

        <div class="food">
            <h3>🛵 Fast Delivery</h3>
            <p>Quick and safe home delivery.</p>
        </div>

        <div class="food">
            <h3>😊 Best Service</h3>
            <p>Friendly service and happy moments.</p>
        </div>

    </div>
</section>

<footer>
    <p>© 2026 Spice Garden Restaurant. All Rights Reserved.</p>
</footer>

</body>
</html>
~~~
## Menu Page
~~~
[menu.html](menu.html)

## Administration Page
<!DOCTYPE html>
<html>
<head>
    <title>Spice Garden - Administration</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

<header>
    <h1>🍽️ Spice Garden</h1>
    <p>Administration Dashboard</p>
</header>

<nav>
    <a href="index.html">Home</a>
    <a href="menu.html">Menu</a>
    <a href="admin.html">Administration</a>
    <a href="contact.html">Contact</a>
</nav>

<section>
    <h2>Admin Dashboard</h2>
    <p>Welcome to Spice Garden Administration!</p>

    <div class="food-container">

        <div class="food">
            <h3>Total Food Items</h3>
            <h2 id="foodCount">10</h2>
        </div>

        <div class="food">
            <h3>Total Orders</h3>
            <h2>25</h2>
        </div>

        <div class="food">
            <h3>Customers</h3>
            <h2>40</h2>
        </div>

    </div>
</section>

<section class="admin-form">
    <h2>Add New Food Item</h2>

    <form id="foodForm">

        <input type="text" id="foodName"
            placeholder="Enter Food Name" required>

        <input type="number" id="foodPrice"
            placeholder="Enter Food Price" required min="1">

        <button type="submit" class="btn">
            Add Food Item
        </button>

    </form>

    <h2>Food Management</h2>

    <ul id="foodList">
        <li>Paneer Butter Masala - ₹180</li>
        <li>Paneer Pizza - ₹250</li>
        <li>Chicken Burger - ₹120</li>
        <li>Idli with Coconut Chutney - ₹90</li>
        <li>Veg Samosa - ₹40</li>
        <li>Chocolate Ice Cream - ₹80</li>
        <li>Paneer Roast - ₹50</li>
        <li>Butter Chicken - ₹220</li>
        <li>Cheese Pizza - ₹160</li>
        <li>Caramelised Vanilla Ice Cream - ₹70</li>
    </ul>

</section>

<footer>
    <p>© 2026 Spice Garden Restaurant. All Rights Reserved.</p>
</footer>

<script src="script.js"></script>

</body>
</html>
~~~
## Contact Page
~~~<!DOCTYPE html>
<html>
<head>
    <title>Spice Garden - Contact</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

<header>
    <h1>🍽️ Spice Garden</h1>
    <p>We Would Love to Hear From You!</p>
</header>

<nav>
    <a href="index.html">Home</a>
    <a href="menu.html">Menu</a>
    <a href="admin.html">Administration</a>
    <a href="contact.html">Contact</a>
</nav>

<section>
    <h2>Contact Us</h2>

    <div class="contact-info">

        <h3>📧 Email</h3>
        <p>spicegarden@example.com</p>

        <h3>📞 Phone</h3>
        <p>9876543210</p>

        <h3>📍 Location</h3>
        <p>Chennai, Tamil Nadu</p>

    </div>
</section>

<section>
    <h2>Send Your Feedback</h2>

    <form id="contactForm">

        <input type="text"
            placeholder="Your Name" required>

        <input type="email"
            placeholder="Your Email" required>

        <textarea placeholder="Write Your Message"
            rows="5" required></textarea>

        <button type="submit" class="btn">
            Submit Feedback
        </button>

    </form>

    <p id="feedbackMessage"></p>
</section>

<footer>
    <p>© 2026 Spice Garden Restaurant. All Rights Reserved.</p>
</footer>

<script src="script.js"></script>

</body>
</html>

## CSS Program
* {
    box-sizing: border-box;
}

body {
    margin: 0;
    font-family: Arial, sans-serif;
    background-color: #fff5e6;
    text-align: center;
}

header {
    background-color: #8b2500;
    color: white;
    padding: 25px;
}

header h1 {
    margin: 0;
    font-size: 36px;
}

nav {
    background-color: #333;
    padding: 15px;
}

nav a {
    color: white;
    text-decoration: none;
    margin: 15px;
    display: inline-block;
}

nav a:hover {
    color: orange;
}

section {
    padding: 30px;
}

.hero {
    background-color: #ffdab9;
    padding: 60px 20px;
}

h2 {
    color: #8b2500;
}

.food-container {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 25px;
}

.food {
    background-color: white;
    width: 250px;
    padding: 15px;
    border-radius: 10px;
    box-shadow: 0 4px 8px #0002;
}

.food img {
    width: 100%;
    height: 170px;
    object-fit: cover;
    border-radius: 8px;
}

.food p {
    color: #8b2500;
    font-weight: bold;
}

.btn {
    display: inline-block;
    background-color: #8b2500;
    color: white;
    padding: 12px 20px;
    border: none;
    border-radius: 5px;
    text-decoration: none;
    cursor: pointer;
}

.btn:hover {
    background-color: #b33c00;
}

form {
    max-width: 400px;
    margin: auto;
}

input, textarea {
    display: block;
    width: 100%;
    padding: 12px;
    margin: 12px auto;
    border: 1px solid #ccc;
    border-radius: 5px;
}

#foodList {
    list-style: none;
    padding: 0;
    max-width: 500px;
    margin: auto;
}

#foodList li {
    background-color: white;
    padding: 12px;
    margin: 8px;
    border-radius: 5px;
}

.contact-info {
    background-color: white;
    max-width: 400px;
    margin: auto;
    padding: 20px;
    border-radius: 10px;
}

#feedbackMessage {
    color: green;
    font-weight: bold;
}

footer {
    background-color: #333;
    color: white;
    padding: 15px;
}
~~~
## JavaScript Program
~~~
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
~~~
# OUTPUT:

## Home Page
![alt text](image.png)
## Menu Page
![alt text](image-2.png)

## Administration Page
![alt text](image-1.png)

## Contact Page
![alt text](image-3.png)

# RESULT:
Thus, the program for designing a restaurant website using HTML, CSS and JavaScript was completed successfully.