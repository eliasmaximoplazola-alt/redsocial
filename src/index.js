import { Usuario } from "./Usuario.js";
import { Login } from "./Login.js";

const usuario1 = new Usuario("Carlos López", "carlos@correo.com", "1234");
const usuario2 = new Usuario("Ana Pérez", "ana@correo.com", "abcd");

const sistemaLogin = new Login([usuario1]);
sistemaLogin.registrarUsuario(usuario2);

console.log(usuario1.obtenerInfo());
console.log(sistemaLogin.iniciarSesion("carlos@correo.com", "0000"));
console.log(sistemaLogin.iniciarSesion("carlos@correo.com", "1234"));
console.log(sistemaLogin.cerrarSesion());