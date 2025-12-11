Usé el siguiente prompt usando el modelo gemini 2.5 flash de una herramienta externa llamada t3.chat, solo usé uno, no refiné en la solución por presiones externas universitarias de esta semana, mala mía.


Documento de Diseño Técnico (TDD) - Formulario de Registro

Stack: HTML5, CSS3, JavaScript ES6+ (Sin Frameworks)

Te propociono 2 archivos iniciales de index.html y script.js, con ellos quiero que hagas lo siguiente:


1. CONVENCIONES CLAVE

- Modularidad Mínima: Un solo archivo JavaScript (script.js) contendrá toda la lógica de validación y UI.
- Validación Pura: Las funciones de validación deben retornar null (válido) o un string (error).
- Métodos Estáticos: Las funciones de utilidad (ej. displayError) pueden ser simples funciones en script.js o encapsuladas en un objeto.


1. ESTRUCTURA DE ARCHIVOS

/registration-form

- index.html              # Punto de entrada y estructura del formulario
- css/
	- style.css           # Estilos para el formulario, errores y éxito
- js/
	- script.js           # Toda la lógica del formulario: validación, UI y eventos

1. REQUERIMIENTOS FUNCIONALES

3.1 Campos y Validaciones


- Nombre de Usuario (#username):
	- Obligatorio.
	- Mínimo 5 caracteres.

- Email (#email):
	- Obligatorio.

	- Formato válido (usar ^[^\s@]+@[^\s@]+.[^\s@]+$).


- Contraseña (#password):
	- Obligatoria.
	- Mínimo 8 caracteres.
	- Debe contener al menos una mayúscula y un número.

3.2 Interfaz de Usuario (UI)


- Mensajes de Error: Mostrar en rojo (.error-message) en divs específicos por campo (ej. #usernameError). Ocultar si es válido.
- Mensaje de Éxito (#successMessage): Mostrar tras validación completa exitosa. Limpiar el formulario y ocultar errores.
- Limpieza: Vaciar campos al éxito.
- Estilos: style.css debe contener clases para errores (.error-message) y para ocultar (.hidden).


1. 
FLUJO LÓGICO (script.js)

2. 
Al cargar el DOM, obtener referencias a todos los elementos del formulario, campos, y mensajes de error/éxito.

3. 
Definir funciones de validación para username, email y password dentro de script.js. Estas funciones deben ser puras y retornar null o un mensaje de error.

4. 
Definir funciones de utilidad para la UI (ej. displayError, hideError, displaySuccess, clearForm) dentro de script.js.

5. 
Adjuntar submit listener al formulario.

6. 
handleFormSubmit(event):

	- event.preventDefault().
	- Ocultar successMessage y limpiar todos los errores previos usando las utilidades de UI.
	- Obtener valores de los campos.
	- Ejecutar las funciones de validación para cada campo.
	- Si alguna validación falla:
		- Mostrar el mensaje de error correspondiente usando la utilidad de UI.
		- La validación del formulario entero se considera fallida.
	- Si todas las validaciones pasan:
		- Mostrar successMessage usando la utilidad de UI.
		- Limpiar los campos del formulario usando la utilidad de UI.

7. 
GENERACIÓN DE CÓDIGO FINAL

Instrucción: Genera el código COMPLETO para index.html, css/style.css, y js/script.js. Cada archivo en un bloque de código markdown separado.
REGLAS DE GENERACIÓN
- Cumplir con las convenciones y requerimientos del punto 3 y 4.
- El código debe ser funcional y ejecutable al ser pegado en un servidor estático (ej. live-server).