
console.log("Login JS Connected");
const loginForm =
  document.querySelector("#login-form");

loginForm.addEventListener(
  "submit",
  async function (e) {
    e.preventDefault();

    const email =
      document.querySelector("#email").value;

    const password =
      document.querySelector("#password").value;

    try {
      const response = await fetch(
        "http://localhost:5000/api/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            email,
            password,
          }),
        }
      );

      const data =
        await response.json();

      if (!response.ok) {
        alert(data.message);
        return;
      }

      localStorage.setItem(
        "token",
        data.token
      );

      localStorage.setItem(
        "user",
        JSON.stringify(data.user)
      );

      alert("Login Successful");

      window.location.href =
        "index.html";
    } catch (error) {
      console.error(error);

      alert("Login Failed");
    }
  }
);