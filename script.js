const meals = [
  {
    item: 1,
    name: "Jollof Rice",
    description: "Spicy tomato-based rice served with chicken.",
    price: 2500,
    image: "jollof.jpg"
  },
  {
    item: 2,
    name: "Egusi Soup with Pounded Yam",
    description: "Egusi soup cooked with leafy vegetables and served with pounded yam.",
    price: 3000,
    image: "Egusi.jpg"
  },
  {
    item: 3,
    name: "Suya ",
    description: "Spicy grilled beef skewers served with onions and tomatoes.",
    price: 2000,
    image: "suya.jpg"
  },
  {
    item: 4,
    name: "Akpu with Ogbono Soup",
    description: "Cassava dough (akpu) served with rich ogbono soup.",
    price: 2800,
    image: "ogbono soup.jpg"
  },
  {
    item: 5,
    name: "Shawarma",
    description: "bread stuffed with beef, sausage, carbbage, our secret source",
    price: 3500,
    image: "shawarma.jpeg"
  },
  {
    item: 6,
    name: "Nnkwobi",
    description: "sauced cow head with utazi leave",
    price: 5000,
    image: "nkwobi.jpg"
  },
];


let cart = [];
const menuSection = document.getElementById("menu");
const cartItemsList = document.getElementById("cartItems");
const totalDiv = document.getElementById("total");
const submitOrderButton = document.getElementById("submitOrder");
const printOrderButton = document.getElementById("printOrder");


function renderMenu() {
  meals.forEach(meal => {
    const card = document.createElement("div");
    card.classList.add("card");

    const img = document.createElement("img");
    img.src = meal.image;
    img.alt = meal.name;

    const cardContent = document.createElement("div");
    cardContent.classList.add("card-content");

    const title = document.createElement("h3");
    title.textContent = meal.name;

    const desc = document.createElement("p");
    desc.textContent = meal.description;

    const price = document.createElement("div");
    price.classList.add("price");
    price.textContent = `₦${meal.price}`;

    const btn = document.createElement("button");
    btn.textContent = "Add to Plate";
    btn.addEventListener("click", () => {
      addToCart(meal.id);
    });

    cardContent.append(title, desc, price, btn);
    card.append(img, cardContent);
    menuSection.append(card);
  });
}


function addToCart(mealId) {
  const found = cart.find(item => item.id === mealId);
  if (found) {
    found.quantity += 1;
  } else {
    const meal = meals.find(m => m.id === mealId);
    cart.push({
      id: meal.id,
      name: meal.name,
      price: meal.price,
      quantity: 1
    });
  }
  updateCartDisplay();
}


function updateCartDisplay() {
  //to clear current list
  cartItemsList.innerHTML = "";

  // Render each cart item
  cart.forEach(item => {
    const li = document.createElement("li");
    li.textContent = `${item.name} x ${item.quantity} – ₦${item.price * item.quantity}`;
    cartItemsList.append(li);
  });

  // Calculate total
  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  totalDiv.textContent = `Total: ₦${total}`;
}


function handleSubmit() {
  if (cart.length === 0) {
    alert("Please add at least one item to your plate before submitting.");
    return;
  }
  alert("Success! Your order has been submitted.");
  // to clear the cart
  cart = [];
  updateCartDisplay();
}


function handlePrint() {
  window.print();
}

// Initial setup
renderMenu();
submitOrderButton.addEventListener("click", handleSubmit);
printOrderButton.addEventListener("click", handlePrint);
