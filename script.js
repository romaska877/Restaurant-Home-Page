const bookingButton = document.getElementById("bookingButton");
const bookingMessage = document.getElementById("bookingMessage");

bookingButton.addEventListener("click", function () {
  bookingMessage.textContent =
    "Thank you! Please call us on 020 1234 5678 to book your table.";
});