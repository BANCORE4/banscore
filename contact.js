function sendMessage() {

  let name = document.getElementById("name").value;
  let phone = document.getElementById("phone").value;
  let issue = document.getElementById("issue").value;
  let message = document.getElementById("message").value;

  if (!name || !phone || !issue || !message) {
    alert("Please fill all fields");
    return;
  }

  let whatsappMessage =
    `Hello Banscore,%0A%0A` +
    `Name: ${name}%0A` +
    `Phone: ${phone}%0A` +
    `Issue: ${issue}%0A` +
    `Message: ${message}`;

  let url = `https://wa.me/2347058490598?text=${whatsappMessage}`;

  window.open(url, "_blank");
