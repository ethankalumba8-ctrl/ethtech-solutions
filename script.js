

// Mobile navigation

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("active");

  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Close navigation" : "Open navigation"
  );
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});


// Automatic copyright year

document.getElementById("year").textContent =
  new Date().getFullYear();


// WhatsApp business number

const businessNumber = "260774756842";

function sendWhatsApp(message) {
  const url =
    "https://wa.me/" + businessNumber +
    "?text=" + encodeURIComponent(message);

  window.open(url, "_blank", "noopener,noreferrer");
}


// Service booking form

const bookingForm = document.getElementById("bookingForm");

bookingForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const name =
    document.getElementById("customerName").value.trim();

  const phone =
    document.getElementById("customerPhone").value.trim();

  const service =
    document.getElementById("serviceType").value;

  const details =
    document.getElementById("serviceDetails").value.trim();

  const message =
    "NEW SERVICE ENQUIRY\n\n" +
    "Customer: " + name + "\n" +
    "Contact: " + phone + "\n" +
    "Service: " + service + "\n" +
    "Details: " + details + "\n\n" +
    "Sent from the Ethtech Solutions website.";

  sendWhatsApp(message);
});


// Product enquiry buttons

document.querySelectorAll(".order-btn").forEach(button => {

  button.addEventListener("click", function() {

    const product = this.dataset.item;

    const message =
      "Hello Ethtech Solutions.\n\n" +
      "I am interested in: " + product + ".\n" +
      "Please provide the price and availability.\n\n" +
      "Thank you.";

    sendWhatsApp(message);

  });

});
