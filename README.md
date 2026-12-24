# JavaScript 2024

Colección de ejercicios educativos de desarrollo web del programa BOTIC-SOFOF-23-30-08-0094.

## Cómo ejecutar

No se encontró un manifiesto npm ni un proceso de compilación común. Desde la raíz, sirve los archivos con `python -m http.server 8000` y abre `http://localhost:8000/` seguido de la ruta que quieras probar. Mantén las rutas y mayúsculas exactamente como aparecen. Algunos ejemplos utilizan recursos CDN y requieren conexión a Internet.

## Ejemplos

- [LeonelClavijo_Agencia](LeonelClavijo_Agencia/index.html)
- [Leonel_Clavijo](Leonel_Clavijo/Ejericio3.html)
- [Leonel_Clavijo_BOOTSTRAP](Leonel_Clavijo_BOOTSTRAP/index.html)
- [Leonel_Clavijo_Banco](Leonel_Clavijo_Banco/Index.html)
- [Leonel_Clavijo_Botones](Leonel_Clavijo_Botones/index.html)
- [Leonel_Clavijo_CV](Leonel_Clavijo_CV/index.html)
- [Leonel_Clavijo_Card](Leonel_Clavijo_Card/Index.html)
- [Leonel_Clavijo_Celdas](Leonel_Clavijo_Celdas/index.html)
- [Leonel_Clavijo_Celebridad](Leonel_Clavijo_Celebridad/index.html)
- [Leonel_Clavijo_DOM](Leonel_Clavijo_DOM/index.html)
- [Leonel_Clavijo_Form](Leonel_Clavijo_Form/index.html)
- [Leonel_Clavijo_Gatos](Leonel_Clavijo_Gatos/index.html)
- [Leonel_Clavijo_JQUERY](Leonel_Clavijo_JQUERY/index.html)
- [Leonel_Clavijo_JS](Leonel_Clavijo_JS/index.html)
- [Leonel_Clavijo_Mentel](Leonel_Clavijo_Mentel/Index.html)
- [Leonel_Clavijo_Plantilla](Leonel_Clavijo_Plantilla/Index.html)
- [Leonel_Clavijo_Portafolio](Leonel_Clavijo_Portafolio/Index.html)
- [Leonel_Clavijo_SWITCH](Leonel_Clavijo_SWITCH/index.html)
- [Leonel_Clavijo_Sesion17](Leonel_Clavijo_Sesion17/Index.html)
- [Leonel_Clavijo_Tablas](Leonel_Clavijo_Tablas/index.html)
- [Leonel_Clavijo_formulario](Leonel_Clavijo_formulario/index.html)
- [Leonel_Clavijo_registro](Leonel_Clavijo_registro/index.html)
- [Leonel_clavijo_mayor](Leonel_clavijo_mayor/index.html)

## Alcance y seguridad

- El simulador bancario es local y educativo. Inicia sesión con `demo1` / `demo1` (o `demo2` / `demo2`); las operaciones no afectan cuentas reales ni persisten tras recargar.
- El catálogo jQuery valida campos y escribe texto, sin interpretar HTML de usuarios.
- La calculadora del portafolio acepta operaciones aritméticas simples y no ejecuta código.
- Los formularios PHP de algunas plantillas dependen de una biblioteca comercial no incluida y no deben publicarse como formularios operativos sin configurar un backend seguro, validar datos, limitar solicitudes y comprobar el destino.
- Las plantillas y recursos de terceros conservan sus avisos de licencia.

## Comprobación manual

1. Catálogo: crea un producto, verifica su total y prueba precio inválido e identificador duplicado.
2. Banco: inicia sesión, deposita y gira montos positivos; verifica rechazo de negativos o fondos insuficientes y el cierre de sesión.
3. Portafolio: prueba `2+3*4` (14), `8/2` (4) y `1/0` (Error).
