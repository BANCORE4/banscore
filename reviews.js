// Load reviews from storage
let reviews = JSON.parse(localStorage.getItem("reviews")) || [];

// Show reviews on page load
window.onload = function () {
  displayReviews();
};

// Submit review function
function submitReview() {
  let name = document.getElementById("reviewName").value;
  let text = document.getElementById("reviewText").value;

  if (name === "" || text === "") {
    alert("Please fill in all fields");
    return;
  }

  let newReview = {
    name: name,
    text: text
  };

  reviews.push(newReview);

  localStorage.setItem("reviews", JSON.stringify(reviews));

  document.getElementById("reviewName").value = "";
  document.getElementById("reviewText").value = "";

  displayReviews();
}

// Display reviews
function displayReviews() {
  let container = document.getElementById("reviewContainer");

  if (!container) return;

  container.innerHTML = "";

  reviews.forEach(review => {
    let div = document.createElement("div");
    div.classList.add("review-card");

    div.innerHTML = `
      <p>"${review.text}"</p>
      <span>- ${review.name}</span>
    `;

    container.appendChild(div);
  });
}