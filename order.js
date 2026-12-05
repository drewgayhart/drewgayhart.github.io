
// Select all quantity inputs

const quantities = document.querySelectorAll(".quantity");
const orderForm = document.getElementById("orderForm");

// Calculate the order

function calculateOrder() {

    let totalItems = 0;
    let subtotal = 0;
    let discount = 0;

    // Loop through each product

    quantities.forEach(function(item) {

        let quantity = Number(item.value);
        let price = Number(item.dataset.price);

        // Prevent invalid quantities

        if (!Number.isInteger(quantity) ||
            quantity < 0 || quantity > 99) {
            quantity = 0;
        }

        totalItems += quantity;
        subtotal += quantity * price;

    });

    // Apply a 10% discount for orders over $100

    if (subtotal > 100) {
        discount = subtotal * 0.10;
    }
    else {
        discount = 0;
    }

    let total = subtotal - discount;

    // Update the order summary

    document.getElementById("totalItems").textContent =
        totalItems;

    document.getElementById("subtotal").textContent =
        subtotal.toFixed(2);

    document.getElementById("discount").textContent =
        discount.toFixed(2);

    document.getElementById("total").textContent =
        total.toFixed(2);

    return totalItems;
}

// Update calculations whenever quantities change

quantities.forEach(function(item) {

    item.addEventListener("input", function() {
        calculateOrder();
        document.getElementById("orderMessage").textContent = "";
    });

});

// Handle order submission

orderForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let totalItems = calculateOrder();

    if (totalItems === 0) {

        document.getElementById("orderMessage").textContent =
            "Please select at least one item.";

    }
    else {

        document.getElementById("orderMessage").textContent =
            "Thank you! Your practice order is complete.";

    }

});

// Reset the order summary

orderForm.addEventListener("reset", function() {

    setTimeout(function() {

        calculateOrder();

        document.getElementById("orderMessage").textContent =
            "";

    }, 0);

});

// Calculate initial values

calculateOrder();
