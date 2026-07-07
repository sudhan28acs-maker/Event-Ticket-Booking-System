const eventPrices = {
    "Movie": 150,
    "Concert": 300,
    "Play": 200
};

const eventType = document.getElementById("eventType");
const tickets = document.getElementById("tickets");
const total = document.getElementById("total");

// Calculate cost dynamically
function updateTotal() {
    let price = eventPrices[eventType.value];
    let qty = Number(tickets.value);
    total.value = price * qty;
}

eventType.addEventListener("change", updateTotal);
tickets.addEventListener("input", updateTotal);

updateTotal();

// On form submit
document.getElementById("bookingForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let type = eventType.value;
    let qty = tickets.value;
    let amount = total.value;

    // Redirect to confirmation page with data in URL
    window.location.href = `confirmation.html?name=${name}&type=${type}&qty=${qty}&amount=${amount}`;
});
