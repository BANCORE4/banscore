function login() {

  let code = document.getElementById("code").value;
  let msg = document.getElementById("msg");

  if (code === "amandus") {
    msg.innerText = "Access Granted";
    msg.style.color = "green";

    setTimeout(() => {
      window.location.href = "admin.html";
    }, 1000);

  } else {
    msg.innerText = "Wrong Code";
    msg.style.color = "red";
  }
}