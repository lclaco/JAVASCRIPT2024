// Simulador educativo local. No usar identificadores ni claves reales.
// Las siguientes cuentas son ejemplos públicos y no autentican servicios externos.
const clientes = [
    { nombre: 'Cliente demo 1', identificador: 'demo1', clave: 'demo1', saldo: 5000 },
    { nombre: 'Cliente demo 2', identificador: 'demo2', clave: 'demo2', saldo: 3000 },
    { nombre: 'Cliente demo 3', identificador: 'demo3', clave: 'demo3', saldo: 7000 }
];

let usuarioActivo = null;
function validarUsuario(identificador, clave) {
    return clientes.find(cliente => cliente.identificador === identificador && cliente.clave === clave);
}

function leerMonto(mensaje) {
    const entrada = prompt(mensaje);
    if (entrada === null) return null;
    const texto = entrada.trim();
    const monto = Number(texto);
    return /^\d+$/.test(texto) && Number.isSafeInteger(monto) && monto > 0 ? monto : null;
}
const campo = id => document.getElementById(id);
const mostrar = texto => { campo('resultado').textContent = texto; };

campo('login').addEventListener('click', () => {
    usuarioActivo = validarUsuario(campo('identificador').value, campo('clave').value) || null;
    campo('clave').value = '';
    campo('menu').style.display = usuarioActivo ? 'block' : 'none';
    mostrar(usuarioActivo ? 'Bienvenido ' + usuarioActivo.nombre : 'Error: Identificador o clave incorrectos.');
});

campo('saldo').addEventListener('click', () => {
    if (!usuarioActivo) return mostrar('Debe iniciar sesión.');
    mostrar('Su saldo actual es de: $ ' + usuarioActivo.saldo + ' CLP');
});

campo('giro').addEventListener('click', () => {
    if (!usuarioActivo) return mostrar('Debe iniciar sesión.');
    const monto = leerMonto('Ingrese el monto a girar:');
    if (monto === null) return mostrar('Operación cancelada o monto inválido.');
    if (monto > usuarioActivo.saldo) return mostrar('Error: Fondos insuficientes.');
    usuarioActivo.saldo -= monto;
    mostrar('Giro realizado. Su nuevo saldo es de: $ ' + usuarioActivo.saldo + ' CLP');
});

campo('deposito').addEventListener('click', () => {
    if (!usuarioActivo) return mostrar('Debe iniciar sesión.');
    const monto = leerMonto('Ingrese el monto a depositar:');
    if (monto === null || !Number.isSafeInteger(usuarioActivo.saldo + monto)) {
        return mostrar('Operación cancelada o monto inválido.');
    }
    usuarioActivo.saldo += monto;
    mostrar('Depósito realizado. Su nuevo saldo es de: $ ' + usuarioActivo.saldo + ' CLP');
});

campo('salir').addEventListener('click', () => {
    usuarioActivo = null;
    campo('identificador').value = '';
    campo('clave').value = '';
    campo('menu').style.display = 'none';
    mostrar('Sesión finalizada.');
});
