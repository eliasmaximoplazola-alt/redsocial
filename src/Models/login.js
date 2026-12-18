export class Login {
  constructor(usuarios = []) {
    this.usuarios = usuarios;
    this.usuarioActivo = null;
  }

  registrarUsuario(usuario) {
    this.usuarios.push(usuario);
  }

  iniciarSesion(correo, password) {
    const usuarioEncontrado = this.usuarios.find((u) => u.correo === correo);

    if (!usuarioEncontrado) {
      return "Error: no existe una cuenta con ese correo.";
    }

    if (!usuarioEncontrado.verificarPassword(password)) {
      return "Error: contraseña incorrecta.";
    }

    this.usuarioActivo = usuarioEncontrado;
    return `Sesión iniciada. Bienvenido, ${usuarioEncontrado.nombre}.`;
  }

  cerrarSesion() {
    if (!this.usuarioActivo) {
      return "No hay ninguna sesión activa.";
    }

    const nombre = this.usuarioActivo.nombre;
    this.usuarioActivo = null;
    return `Sesión cerrada para ${nombre}.`;
  }
}