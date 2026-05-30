    import { loginUser } from "../services/authService.js";

export function LoginPage() {

  setTimeout(() => {

    const form = document.getElementById("login-form");

    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      const email = form.email.value;
      const password = form.password.value;

      const users = await loginUser(email, password);

      if (users.length === 0) {
        alert("Credenciales incorrectas");
        return;
      }

      localStorage.setItem(
        "user",
        JSON.stringify(users[0])
      );

      alert("Bienvenido");

      window.location.pathname = "/dashboard";

    });

  }, 0);

  return `
    <section>

      <h1>Login</h1>

      <form id="login-form">

        <input 
          type="email"
          name="email"
          placeholder="Correo"
          required
        />

        <input 
          type="password"
          name="password"
          placeholder="Password"
          required
        />

        <button>Ingresar</button>

      </form>

    </section>
  `;
}