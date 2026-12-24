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
const mostrar = texto => $('#resultado').text(texto);

$('#login').on('click', () => {
    usuarioActivo = validarUsuario($('#identificador').val(), $('#clave').val()) || null;
    $('#clave').val('');
    $('#menu').toggle(Boolean(usuarioActivo));
    mostrar(usuarioActivo ? 'Bienvenido ' + usuarioActivo.nombre : 'Error: Identificador o clave incorrectos.');
});

$('#saldo').on('click', () => {
    if (!usuarioActivo) return mostrar('Debe iniciar sesión.');
    mostrar('Su saldo actual es de: $ ' + usuarioActivo.saldo + ' CLP');
});

$('#giro').on('click', () => {
    if (!usuarioActivo) return mostrar('Debe iniciar sesión.');
    const monto = leerMonto('Ingrese el monto a girar:');
    if (monto === null) return mostrar('Operación cancelada o monto inválido.');
    if (monto > usuarioActivo.saldo) return mostrar('Error: Fondos insuficientes.');
    usuarioActivo.saldo -= monto;
    mostrar('Giro realizado. Su nuevo saldo es de: $ ' + usuarioActivo.saldo + ' CLP');
});

$('#deposito').on('click', () => {
    if (!usuarioActivo) return mostrar('Debe iniciar sesión.');
    const monto = leerMonto('Ingrese el monto a depositar:');
    if (monto === null || !Number.isSafeInteger(usuarioActivo.saldo + monto)) {
        return mostrar('Operación cancelada o monto inválido.');
    }
    usuarioActivo.saldo += monto;
    mostrar('Depósito realizado. Su nuevo saldo es de: $ ' + usuarioActivo.saldo + ' CLP');
});

$('#salir').on('click', () => {
    usuarioActivo = null;
    $('#identificador, #clave').val('');
    $('#menu').hide();
    mostrar('Sesión finalizada.');
});
