// Tipos primitivos
// String: representa texto
let nombre = "Daniela";
let apellido = 'Méndez';
let mensaje = `Hola ${nombre}`; // Template literals

// Number: Representa número (entero y flotantes)
let edad = 25;
let precio = 99.99;
let infinito = Infinity;
let noEsNumero = NaN;

// Boolean: Valores verdadero/falso
let esActivo = true;
let esMayor = false;

// Undefined: Valor asignado automáticamente a variables no inicializadas
let sinValor; // undefined

// Null: Representa la ausencia intencional de valor
let valorVacio = null;

// Symbol: Valores únicos e inmutables (ES6+)
let simbolo = Symbol('descripcion');

// BigInt: Para números muy grandes (ES2020+)
let numeroGrande = 123456789012345678901234567890n;

// Tipos de Referencia (Objetos)

// Arrays
let colores = ['rojo', 'verde', 'azul'];

// Objetos
let persona = {
  nombre: 'Ana',
  edad: 30,
  activo: true
};

// Funciones
let saludar = function() {
  console.log('Hola!');
};

// Primitivos (por valor)
let a = 5;
let b = a; // b obtiene una COPIA del valor 5
b = 10; // Cambiar b no afecta a
console.log(a); // 5
console.log(b); // 10

// Referencia (por referencia)
let array1 = [1, 2, 3];
let array2 = array1; // array2 obtiene una REFERENCIA al mismo array
array2.push(4); // Modificar array2 afecta array1
console.log(array1); // [1, 2, 3, 4]
console.log(array2); // [1, 2, 3, 4]

// Declaración de variales var, let y const

// var: la forma antigua
var nombre_var = "Juan"; // Declaración y asignación
var edad_var; // Solo declaración
edad_var = 25; // Asignación posterior

// var sólo respeta límites de la función 
function ejemplo() {
  console.log(x); // undefined (hoisting)
  var x = 5;
  console.log(x); // 5
}

// let: La Forma Moderna para Variables Mutables
let contador = 0;
contador = 1; // ✅ Permitido
// Scope
if (true) {
  let mensaje = "Hola";
  console.log(mensaje); // ✅ Funciona
}
console.log(mensaje); // ❌ ReferenceError

// const: Para Valores Constantes
const PI = 3.14159;
const CONFIG = { apiUrl: 'https://api.example.com' };

// Scope const
const colores_constante = ['rojo', 'verde'];
colores_constante.push('azul'); // ✅ Permitido (modificar contenido)
colores_constante = ['amarillo']; // ❌ Error (reasignar referencia)

// Temporal Dead Zone (TDZ)
console.log(x); // ❌ ReferenceError (TDZ)
let x = 5;

console.log(y); // ✅ undefined (hoisting con var)
var y = 10;

// 2. Scope y hoisting
console.log("\n=== SCOPE Y HOISTING ===");

function demostrarScope() {
  if (true) {
    var variableVar = "visible en toda la función";
    let variableLet = "solo en este bloque";
    const variableConst = "constante en este bloque";
  }

  console.log(variableVar); // ✅ Funciona
  //console.log(variableLet); // ❌ ReferenceError
  // console.log(variableConst); // ❌ ReferenceError
}

demostrarScope();