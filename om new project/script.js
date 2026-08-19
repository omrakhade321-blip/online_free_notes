function loginUser() {
  let username = document.getElementById("username").value;
  let password = document.getElementById("password").value;

  // simple demo login
  if (username === "Om" && password === "321") {
    window.location.href = "dashboard.html";
    return false; // stop form submit
  } else {
    alert("Invalid Login! Try username: student & password: 1234");
    return false;
  }
}
