1// 1. ¿Qué es JavaScript?
function ejecutarHolaMundo() {
    const resultado = document.getElementById('resultado-hola-mundo');
    resultado.innerHTML = `
        <p>Se ejecutaron los siguientes comandos:</p>
        <ul>
            <li>console.log("¡Hola Mundo!") - Revisa la consola del navegador</li>
            <li>alert("¡Bienvenido a JavaScript!") - Deberías ver una alerta</li>
            <li>document.write() - Se ejecutó al cargar la página</li>
        </ul>
    `;
    console.log("¡Hola Mundo!");
    alert("¡Bienvenido a JavaScript!");
}

// 2. Tipos de datos
function mostrarTiposDatos() {
    // Tipos primitivos
    let texto = "Hola Mundo";
    let numero = 42;
    let decimal = 3.14;
    let booleano = true;
    let nulo = null;
    let indefinido;
    
    // Objetos
    let persona = {
        nombre: "Juan",
        edad: 30
    };
    let colores = ["rojo", "verde", "azul"];
    let fecha = new Date();
    
    const resultado = document.getElementById('resultado-tipos');
    resultado.innerHTML = `
        <p><strong>Tipos primitivos:</strong></p>
        <ul>
            <li>texto: "${texto}" (${typeof texto})</li>
            <li>numero: ${numero} (${typeof numero})</li>
            <li>decimal: ${decimal} (${typeof decimal})</li>
            <li>booleano: ${booleano} (${typeof booleano})</li>
            <li>nulo: ${nulo} (${typeof nulo})</li>
            <li>indefinido: ${indefinido} (${typeof indefinido})</li>
        </ul>
        <p><strong>Objetos:</strong></p>
        <ul>
            <li>persona: ${JSON.stringify(persona)} (${typeof persona})</li>
            <li>colores: [${colores.join(", ")}] (${typeof colores})</li>
            <li>fecha: ${fecha.toString()} (${typeof fecha})</li>
        </ul>
    `;
}

// 3. Operadores y expresiones
function mostrarOperadores() {
    let a = 10;
    let b = 3;
    
    let suma = a + b;
    let resta = a - b;
    let multiplicacion = a * b;
    let division = a / b;
    let modulo = a % b;
    let exponente = a ** b;
    
    let igualdad = a == "10";
    let igualdadEstricta = a === "10";
    let desigualdad = a != "10";
    let desigualdadEstricta = a !== "10";
    
    const resultado = document.getElementById('resultado-operadores');
    resultado.innerHTML = `
        <p><strong>Operadores aritméticos (a = ${a}, b = ${b}):</strong></p>
        <ul>
            <li>a + b = ${suma}</li>
            <li>a - b = ${resta}</li>
            <li>a * b = ${multiplicacion}</li>
            <li>a / b = ${division}</li>
            <li>a % b = ${modulo}</li>
            <li>a ** b = ${exponente}</li>
        </ul>
        <p><strong>Operadores de comparación (a = ${a}, b = "10"):</strong></p>
        <ul>
            <li>a == "10": ${igualdad}</li>
            <li>a === "10": ${igualdadEstricta}</li>
            <li>a != "10": ${desigualdad}</li>
            <li>a !== "10": ${desigualdadEstricta}</li>
        </ul>
    `;
}

// 4. Operadores con diferentes semánticas
function mostrarSemanticas() {
    let sumaNumeros = 5 + 3;
    let concatenacion = "Hola " + "Mundo";
    let mezcla = 5 + "3";
    
    let convertirNumero = +"42";
    let cambiarSigno = -"10";
    let negacion = !true;
    
    const resultado = document.getElementById('resultado-semanticas');
    resultado.innerHTML = `
        <p><strong>Diferentes usos del operador +:</strong></p>
        <ul>
            <li>5 + 3 = ${sumaNumeros} (suma de números)</li>
            <li>"Hola " + "Mundo" = "${concatenacion}" (concatenación de strings)</li>
            <li>5 + "3" = "${mezcla}" (conversión y concatenación)</li>
        </ul>
        <p><strong>Operadores unarios:</strong></p>
        <ul>
            <li>+"42" = ${convertirNumero} (convierte string a número)</li>
            <li>-"10" = ${cambiarSigno} (convierte y cambia signo)</li>
            <li>!true = ${negacion} (niega el valor booleano)</li>
        </ul>
    `;
}

// 5. Conversión de tipos
function mostrarConversion() {
    let resultado1 = "5" + 3;
    let resultado2 = "5" - 3;
    let resultado3 = "5" * "2";
    
    let numeroExplicito = Number("123");
    let stringExplicito = String(456);
    let booleanoExplicito = Boolean(0);
    
    let falsy1 = Boolean("");
    let falsy2 = Boolean(0);
    let falsy3 = Boolean(null);
    let truthy1 = Boolean("Hola");
    let truthy2 = Boolean(1);
    let truthy3 = Boolean([]);
    
    const resultado = document.getElementById('resultado-conversion');
    resultado.innerHTML = `
        <p><strong>Conversión implícita:</strong></p>
        <ul>
            <li>"5" + 3 = "${resultado1}" (conversión a string)</li>
            <li>"5" - 3 = ${resultado2} (conversión a número)</li>
            <li>"5" * "2" = ${resultado3} (conversión a número)</li>
        </ul>
        <p><strong>Conversión explícita:</strong></p>
        <ul>
            <li>Number("123") = ${numeroExplicito}</li>
            <li>String(456) = "${stringExplicito}"</li>
            <li>Boolean(0) = ${booleanoExplicito}</li>
        </ul>
        <p><strong>Valores "falsy" y "truthy":</strong></p>
        <ul>
            <li>Boolean("") = ${falsy1}</li>
            <li>Boolean(0) = ${falsy2}</li>
            <li>Boolean(null) = ${falsy3}</li>
            <li>Boolean("Hola") = ${truthy1}</li>
            <li>Boolean(1) = ${truthy2}</li>
            <li>Boolean([]) = ${truthy3}</li>
        </ul>
    `;
}

// 6. Variables
function mostrarVariables() {
    var nombreVar = "Juan";
    nombreVar = "Pedro";
    
    let nombreLet = "Ana";
    nombreLet = "María";
    
    const nombreConst = "Carlos";
    
    let mensajeBloque = "";
    if (true) {
        let variableBloque = "Solo existe en este bloque";
        mensajeBloque = variableBloque;
    }
    
    const resultado = document.getElementById('resultado-variables');
    resultado.innerHTML = `
        <p><strong>Variables con var:</strong></p>
        <ul>
            <li>var nombreVar = "Juan";</li>
            <li>nombreVar = "Pedro"; // Ahora vale: ${nombreVar}</li>
        </ul>
        <p><strong>Variables con let:</strong></p>
        <ul>
            <li>let nombreLet = "Ana";</li>
            <li>nombreLet = "María"; // Ahora vale: ${nombreLet}</li>
        </ul>
        <p><strong>Constantes con const:</strong></p>
        <ul>
            <li>const nombreConst = "Carlos"; // Valor: ${nombreConst}</li>
            <li>// nombreConst = "Luis"; // Esto produciría un error</li>
        </ul>
        <p><strong>Ámbito de bloque:</strong></p>
        <ul>
            <li>Variable dentro de bloque: ${mensajeBloque}</li>
            <li>// Acceder fuera del bloque produciría un error</li>
        </ul>
    `;
}

// 7. Entrada y salida de datos
function ejecutarEntradaSalida() {
    const resultado = document.getElementById('resultado-entrada-salida');
    resultado.innerHTML = "<p>Se abrirán ventanas de diálogo para interactuar...</p>";
    
    // Usamos setTimeout para que la página tenga tiempo de actualizarse
    setTimeout(() => {
        let nombre = prompt("¿Cuál es tu nombre?");
        let edad = prompt("¿Cuál es tu edad?");
        
        if (nombre && edad) {
            resultado.innerHTML = `<p>Hola <strong>${nombre}</strong>, tienes <strong>${edad}</strong> años.</p>`;
            alert(`Hola ${nombre}, tienes ${edad} años.`);
        } else {
            resultado.innerHTML = "<p>No se proporcionaron todos los datos.</p>";
        }
    }, 100);
}

// 8. Estructuras de control
function mostrarEstructuras() {
    let hora = new Date().getHours();
    let saludo;
    
    if (hora < 12) {
        saludo = "¡Buenos días!";
    } else if (hora < 18) {
        saludo = "¡Buenas tardes!";
    } else {
        saludo = "¡Buenas noches!";
    }
    
    let numeros = "";
    for (let i = 1; i <= 5; i++) {
        numeros += i + " ";
    }
    
    let frutas = ["manzana", "banana", "naranja"];
    let listaFrutas = "";
    for (let fruta of frutas) {
        listaFrutas += fruta + ", ";
    }
    listaFrutas = listaFrutas.slice(0, -2); // Eliminar la última coma y espacio
    
    const resultado = document.getElementById('resultado-estructuras');
    resultado.innerHTML = `
        <p><strong>Condicional if-else (hora actual: ${hora}):</strong></p>
        <ul>
            <li>${saludo}</li>
        </ul>
        <p><strong>Bucle for (números del 1 al 5):</strong></p>
        <ul>
            <li>${numeros}</li>
        </ul>
        <p><strong>Bucle for...of (lista de frutas):</strong></p>
        <ul>
            <li>${listaFrutas}</li>
        </ul>
    `;
}

// 9. Funciones
function mostrarFunciones() {
    function sumar(a, b) {
        return a + b;
    }
    
    const restar = function(a, b) {
        return a - b;
    };
    
    const multiplicar = (a, b) => a * b;
    
    function saludar(nombre = "Visitante") {
        return `¡Hola, ${nombre}!`;
    }
    
    let resultado1 = sumar(5, 3);
    let resultado2 = restar(10, 4);
    let resultado3 = multiplicar(2, 6);
    let saludo1 = saludar("Ana");
    let saludo2 = saludar();
    
    const resultado = document.getElementById('resultado-funciones');
    resultado.innerHTML = `
        <p><strong>Resultados de las funciones:</strong></p>
        <ul>
            <li>sumar(5, 3) = ${resultado1}</li>
            <li>restar(10, 4) = ${resultado2}</li>
            <li>multiplicar(2, 6) = ${resultado3}</li>
            <li>saludar("Ana") = "${saludo1}"</li>
            <li>saludar() = "${saludo2}"</li>
        </ul>
    `;
}

// 10. Objetos, propiedades y métodos
function mostrarObjetos() {
    let persona = {
        nombre: "María",
        edad: 30,
        profesion: "Desarrolladora",
        
        presentarse: function() {
            return `Hola, soy ${this.nombre}, tengo ${this.edad} años y soy ${this.profesion}.`;
        },
        
        cumplirAnios: function() {
            this.edad++;
            return `¡Feliz cumpleaños! Ahora tengo ${this.edad} años.`;
        }
    };
    
    let nombrePersona = persona.nombre;
    let edadPersona = persona["edad"];
    
    let presentacion = persona.presentarse();
    let nuevoAnio = persona.cumplirAnios();
    
    const resultado = document.getElementById('resultado-objetos');
    resultado.innerHTML = `
        <p><strong>Acceso a propiedades:</strong></p>
        <ul>
            <li>persona.nombre = "${nombrePersona}"</li>
            <li>persona["edad"] = ${edadPersona}</li>
        </ul>
        <p><strong>Llamada a métodos:</strong></p>
        <ul>
            <li>persona.presentarse() = "${presentacion}"</li>
            <li>persona.cumplirAnios() = "${nuevoAnio}"</li>
        </ul>
        <p><strong>Estado actual del objeto:</strong></p>
        <pre>${JSON.stringify(persona, null, 2)}</pre>
    `;
}