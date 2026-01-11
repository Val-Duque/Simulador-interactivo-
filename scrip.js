// --- VARIABLES GLOBALES ---
// Se declaran fuera para que todas las funciones puedan acceder a ellas
var nombre;
var edad;
var cursos;
var datosRegistrados = false; // sirve para verificar si el usuario YA pasó por el registro.

// FUNCIÓN 1: SOLICITAR DATOS

function solicitarDatos() {
    // 1. Validar nombre
    nombre = prompt("Ingrese su nombre:");
    while (nombre == "" || nombre == null) {
        alert("El nombre no puede estar vacío.");
        nombre = prompt("Intente de nuevo. Ingrese su nombre:");
    }

    // 2. Validar edad
    edad = prompt("Ingrese su edad:");
    // Validamos que sea número y mayor a 0
    while (isNaN(edad) || edad <= 0) {   // isNaN: es una función que verifica si algo es un número.
        alert("Por favor ingrese una edad válida (número mayor a 0).");
        edad = prompt("Ingrese su edad nuevamente:");
    }
    
    edad = parseInt(edad); // parseInt: es una función que convierte un string a número entero.

    // 3. Validar cursos
    cursos = prompt("Ingrese cantidad de cursos inscritos:");
    // Validamos que sea número y no sea negativo
    while (isNaN(cursos) || cursos < 0) {
        alert("La cantidad debe ser un número positivo (0 o más).");
        cursos = prompt("Ingrese cantidad de cursos nuevamente:");
    }
    cursos = parseInt(cursos);

    // Marcamos que ya tenemos datos
    datosRegistrados = true;
    alert("¡Datos registrados correctamente!");
}

// FUNCIÓN 2: MOSTRAR INFORMACIÓN
function mostrarInformacion() {
    // Si no hay datos, avisamos y salimos de la función
    if (datosRegistrados == false) {
        alert("Primero debe registrar sus datos (Opción 1).");
        return;
    }

    // Determinamos si es mayor o menor de edad
    var estadoEdad = "";
    if (edad >= 18) {
        estadoEdad = "Mayor de edad";
    } else {
        estadoEdad = "Menor de edad";
    }

    // Mensaje personalizado según la edad
    var mensajePersonalizado = "";
    if (edad < 18) {
        mensajePersonalizado = "¡Estás en plena etapa de aprendizaje!";
    } else if (edad >= 18 && edad < 60) {
        mensajePersonalizado = "¡A seguir creciendo profesionalmente!";
    } else {
        mensajePersonalizado = "¡Nunca es tarde para seguir aprendiendo!";
    }

    // Mostramos todo en una alerta
    alert("--- INFORMACIÓN DEL USUARIO ---\n" +
        "Nombre: " + nombre + "\n" +
        "Edad: " + edad + " (" + estadoEdad + ")\n" +
        "Cursos inscritos: " + cursos + "\n" +
        "Mensaje: " + mensajePersonalizado);

    // También en consola por si acaso
    console.log("Info mostrada para:", nombre);
}

// FUNCIÓN 3: SIMULAR EVALUACIÓN

function simularEvaluacion() {
    alert("A continuación ingresará 5 notas (0 a 5).");

    // Pedimos las notas y las convertimos a decimal (parseFloat)
    var nota1 = parseFloat(prompt("Ingrese Nota 1 (0-5):"));
    var nota2 = parseFloat(prompt("Ingrese Nota 2 (0-5):"));
    var nota3 = parseFloat(prompt("Ingrese Nota 3 (0-5):"));
    var nota4 = parseFloat(prompt("Ingrese Nota 4 (0-5):"));
    var nota5 = parseFloat(prompt("Ingrese Nota 5 (0-5):"));

    // Calcular el promedio
    var promedio = (nota1 + nota2 + nota3 + nota4 + nota5) / 5;

    // Verificar resultado
    var resultado = "";
    if (promedio < 3) { 
        resultado = "Reprobó";
    } else if (promedio >= 5 && promedio < 4.5) {
        resultado = "Aprobó "; 
    } else {
        resultado = "Aprobó con excelencia ";
    }

    // toFixed: Redondea el número a 2 decimales
    alert("Promedio: " + promedio.toFixed(2) + "\n" +
        "Estado Final: " + resultado);
}

// FUNCIÓN PRINCIPAL (MAIN LOOP)
function main() {
    var continuar = true;

    // Ciclo principal del programa
    while (continuar) {
        // Mostramos el menú y guardamos la opción
        var opcion = prompt(
            "--- MENÚ PRINCIPAL ---\n" +
            "1. Registrar Datos\n" +
            "2. Mostrar Información\n" +
            "3. Simular Evaluación\n" +
            "4. Salir\n\n" +
            "Ingrese el número de su opción:"
        );

        // Controlamos la opción elegida
        switch (opcion) {
            case "1":
                solicitarDatos();
                break;
            case "2":
                mostrarInformacion();
                break;
            case "3":
                simularEvaluacion();
                break;
            case "4":
                alert("¡Gracias por usar el sistema! Adiós.");
                continuar = false; // Rompemos el ciclo
                break;
            default:
                // Si escribe cualquier otra cosa
                alert("Opción no válida. Intente con 1, 2, 3 o 4.");
                break;
        }
    }
}

// Arrancamos el programa
main();