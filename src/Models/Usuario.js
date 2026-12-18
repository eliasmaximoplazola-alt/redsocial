export class Usuario {
    constructor(nombre, correo, contraseña) {
        this.nombre = nombre;
        this.email = correo;
        this.contraseña = contraseña;
    }
    verificarContraseña(contraseña) {
    return this.contraseña === contraseña;
}
    obtenerInformacion() {
        return 'usuario: ${this.nombre} (${this.email})';
    }
}