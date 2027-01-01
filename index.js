function registration() {
  let name = document.getElementById("name").value;
  let mobile = document.getElementById("mobile").value;
  let balance = document.getElementById("balance").value;

  axios
    .post(
      "https://codingshika.com/APP/EXP/add_user.php?mobile=" +
        mobile +
        "&uname=" +
        name +
        "&opbal=" +
        balance,
    )
    .then((response) => {
      if (response.data.posts.status == "200") {
        alert("Registration successful...!");
      } else {
        alert("Failed...");
      }
    });
}

function Login() {
  let mobile = document.getElementById("user_mobile").value;
  axios
    .post("https://codingshika.com/APP/EXP/user_login.php?mobile=" + mobile)
    .then((response) => {
      console.log(response.data);

      if (response.data.posts.status == "200") {
        localStorage.setItem("user_id", response.data.posts.id);
        localStorage.setItem("user_name", response.data.posts.name);
        window.location.href = "dashboard.html";
      } else {
        alert("Login Failed!");
      }
    })
    .catch((error) => {
      console.log(error);
    });
}
