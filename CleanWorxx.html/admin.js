window.addEventListener("DOMContentLoaded", loadBookings);

function loadBookings() {

    const container = document.getElementById("bookingList");
    const bookings = JSON.parse(localStorage.getItem("cleanworxBookings")) || [];

    container.innerHTML = "";

    if (bookings.length === 0) {
        container.innerHTML = "<p>No bookings yet.</p>";
        return;
    }

    bookings.reverse().forEach((booking, index) => {

        const card = document.createElement("div");
        card.className = "booking-card";

        card.innerHTML = `
            <h3>${booking.reference}</h3>
            <p><strong>Name:</strong> ${booking.name}</p>
            <p><strong>Phone:</strong> ${booking.phone}</p>
            <p><strong>Address:</strong> ${booking.address}</p>
            <p><strong>Total:</strong> ${booking.total}</p>
            <p><strong>Date:</strong> ${booking.date}</p>
            <button onclick="deleteBooking(${bookings.length - 1 - index})">
                Delete
            </button>
        `;

        container.appendChild(card);
    });
}

function deleteBooking(index) {

    let bookings = JSON.parse(localStorage.getItem("cleanworxBookings")) || [];

    bookings.splice(index, 1);

    localStorage.setItem("cleanworxBookings", JSON.stringify(bookings));

    loadBookings();
}

const password = prompt("Enter Admin Password:");

if (password !== "Cleanworx123") {
    alert("Access Denied");
    window.location.href = "index.html";
}