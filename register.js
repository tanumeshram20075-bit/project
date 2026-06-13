console.log("Register JS Connected");

const registerForm =
  document.querySelector("#register-form");

registerForm.addEventListener(
  "submit",
  async function (e) {
    e.preventDefault();

    const name =
      document.querySelector("#name").value;

    const email =
      document.querySelector("#email").value;

    const password =
      document.querySelector("#password").value;

    try {
      const response = await fetch(
        "http://localhost:5000/api/auth/register",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            name,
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

      alert(
        "Registration Successful"
      );

      window.location.href =
        "login.html";
    } catch (error) {
      console.error(error);

      alert(
        "Registration Failed"
      );
    }
  }
);