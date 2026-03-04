let cart = JSON.parse(localStorage.getItem("cart")) || [];

function saveCart(){
    localStorage.setItem("cart", JSON.stringify(cart));
}

function addToCart(name, price){
    cart.push({name, price});
    saveCart();
    displayCart();
}

function displayCart(){
    let cartItems = document.getElementById("cartItems");
    let totalDisplay = document.getElementById("total");

    cartItems.innerHTML = "";
    let total = 0;

    cart.forEach((item, index)=>{
        total += item.price;
        cartItems.innerHTML += `
            <p>${item.name} - ₹${item.price}
            <button onclick="removeItem(${index})">Remove</button>
            </p>
        `;
    });

    totalDisplay.innerText = "Total: ₹" + total;
}

function removeItem(index){
    cart.splice(index,1);
    saveCart();
    displayCart();
}

function placeOrder(){
    let name = document.getElementById("customerName").value;
    let address = document.getElementById("customerAddress").value;

    if(!name || !address || cart.length === 0){
        alert("Please fill all details and add items to cart.");
        return;
    }

    alert("Order placed successfully!");

    cart = [];
    saveCart();
    displayCart();
}

displayCart();