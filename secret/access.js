(() => {
  const form = document.getElementById("login-form");
  const input = document.getElementById("passphrase");
  const error = document.getElementById("error");
  const gate = document.getElementById("gate");
  const welcome = document.getElementById("welcome");
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (input.value.trim().toLowerCase() === "rocko") {
      gate.style.display = "none";
      welcome.style.display = "block";
    } else {
      error.textContent = "That passphrase didn't match. Try again.";
      input.select();
    }
  });
})();