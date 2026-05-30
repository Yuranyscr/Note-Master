import { registerUser } from "../services/authService.js";

export function RegisterPage() {

  setTimeout(() => {
    const form = document.getElementById("register-form");

    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      const user = {
        name: form.name.value,
        email: form.email.value,
        password: form.password.value
      };

      await registerUser(user);

      alert("Usuario registrado");

      window.location.pathname = "/";
    });

  }, 0);

  return `
    <section>
      <h1>Register</h1>

      <form id="register-form">

        <input 
          type="text" 
          name="name"
          placeholder="Nombre"
          required
        />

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

        <button>Registrarse</button>

      </form>
    </section>
  `;
}