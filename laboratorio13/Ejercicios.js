/*3. Crea una función doblarNumeros que reciba un arreglo de números y devuelva uno nuevo con cada número duplicado*/

const exc3 = () => {
    const doblarNumeros = (arr) => arr.map(n => n * 2);
    return doblarNumeros;
}

const doblarNumeros = exc3();
console.log("=== EJERCICIO 3 ===");
console.log(doblarNumeros([1, 2, 3, 4, 5]));

/*4. Crea una función filtrarYTransformar(arr) que reciba un arreglo de números y:
    • Elimine los valores negativos
    • Eleve los restantes al cuadrado
    • Devuelva la suma total de esos cuadrados.
filtrarYTransformar([2, -3, 4, -1, 5]); // 2² + 4² + 5² = 45*/

const exc4 = () => {
    const filtrarYTransformar = (arr) => 
        arr.filter(x => x > 0)
        .map(n => n * n).reduce((suma, n) => suma + n, 0);
    return filtrarYTransformar;
}

const filtrarYTransformar = exc4();
console.log("\n=== EJERCICIO 4 ===");
console.log(filtrarYTransformar([2, -3, 4, -1, 5]));


/*5. Crea una función reordenarPalabras(oracion) que:
    • Reciba una cadena con palabras separadas por espacios
    • Devuelva un arreglo ordenado alfabéticamente, pero con las palabras en mayúsculas
reordenarPalabras("sol luna estrella planeta"); //["ESTRELLA", "LUNA", "PLANETA", "SOL"]*/

const exc5 = () => {
    const reordenarPalabras = (oracion) => 
        oracion.split(" ").sort().map(n => n.toUpperCase());
    return reordenarPalabras;
}

const reordenarPalabras = exc5();
console.log("\n=== EJERCICIO 5 ===");
console.log(reordenarPalabras("sol luna estrella planeta"));

/*6. Crea un Set con nombres y elimina los repetidos automáticamente*/

const exc6 = () => {
    const nombres = new Set(["Motta", "William", "Motta", "David", "Piero", "Piero", "Marcelo"]);
    return nombres;
}

console.log("\n=== EJERCICIO 6 ===");
console.log(exc6());

/*7. Crea una función tieneDuplicados(arr) que use un Set para determinar si un arreglo contiene elementos repetidos.
Debe devolver true si hay duplicados*/

const exc7 = () => {
    const tieneDuplicados = (arr) => arr.length !== new Set(arr).size;
    return tieneDuplicados;
}

const tieneDuplicados = exc7();
console.log("\n=== EJERCICIO 7 ===");
console.log(tieneDuplicados([1, 2, 3, 4, 5]));
console.log(tieneDuplicados([1, 2, 3, 2, 5]));

/*8. Crea un Map con productos y precios, y calcula el precio total de una lista de compras*/

const exc8 = () => {
    let productos = new Map([
        ['manzanas', 2.50],
        ['pan', 1.80],
        ['leche', 3.20],
        ['huevos', 4.50],
        ['arroz', 5.00],
        ['aceite', 8.90],
        ['pollo', 12.00],
        ['tomates', 3.50]
    ]);

    let sumaProductos = 0;

    for (let p of productos.values()) { 
        sumaProductos += p;
    }

    return sumaProductos;
}

console.log("\n=== EJERCICIO 8 ===");
console.log("Total de productos: $" + exc8());

/*9. Crea una función contarPalabras(texto) que use un Map para contar cuántas veces aparece cada palabra en una cadena (sin distinguir mayúsculas).
contarPalabras("sol luna sol sol estrella luna");
// Map { "sol" => 3, "luna" => 2, "estrella" => 1 }*/

const exc9 = () => {
    const contarPalabras = (texto) => {
        let palabras = texto.toLowerCase().split(' ');
        let palabrasContadas = new Map();

        for (let p of palabras) {
            if (palabrasContadas.has(p)) {
                palabrasContadas.set(p, palabrasContadas.get(p) + 1);
            } else {
                palabrasContadas.set(p, 1);
            }
        }

        return palabrasContadas;
    }

    return contarPalabras;
}

const contarPalabras = exc9();
console.log("\n=== EJERCICIO 9 ===");
console.log(contarPalabras("sol luna sol sol estrella luna"));

/*10. Crea una función invertirMap(map) que reciba un Map y devuelva uno nuevo donde las claves sean los valores y los valores sean las claves.
    let capitales = new Map([
    ["Perú", "Lima"],
    ["Chile", "Santiago"]
    ]);
invertirMap(capitales); // Map { "Lima" => "Perú", "Santiago" => "Chile" }*/

const exc10 = () => {
    const invertirMap = (map) => {
        let mapInvertido = new Map();

        for (let [pais, capital] of map.entries()) {
            mapInvertido.set(capital, pais);
        }

        return mapInvertido;
    }

    return invertirMap;
}

const invertirMap = exc10();
let capitales = new Map([
    ["Perú", "Lima"],
    ["Chile", "Santiago"]
]);
console.log("\n=== EJERCICIO 10 ===");
console.log(invertirMap(capitales));

/*11. Crea un objeto auto con propiedades marca, modelo, año, y un método detalles() que muestre sus datos*/

const exc11 = () => {
    let auto = {
        marca: "Toyota",
        modelo: "Yaris Sedan",
        año: "2024",
        mostrarDetalles() {
            console.log(`Marca: ${this.marca}\nModelo: ${this.modelo}\nAño: ${this.año}`);
        }
    }

    return auto;
}

console.log("\n=== EJERCICIO 11 ===");
const auto = exc11();
auto.mostrarDetalles();

/*12. Crea una función contarLetras(texto) que cuente cuántas veces aparece cada letra en una cadena (ignora
mayúsculas/minúsculas). Devuelve un objeto con el formato { letra: cantidad }.
contarLetras("banana"); // { b:1, a:3, n:2 }*/

const exc12 = () => {
    const contarLetras = (texto) => {
        let arrayTexto = Array.from(texto.toLowerCase());
        let aparicionLetras = new Map();

        for (let l of arrayTexto) {
            if (aparicionLetras.has(l)) {
                aparicionLetras.set(l, aparicionLetras.get(l) + 1);
            } else {
                aparicionLetras.set(l, 1);
            }
        }

        return Object.fromEntries(aparicionLetras);
    }

    return contarLetras;
}

const contarLetras = exc12();
console.log("\n=== EJERCICIO 12 ===");
console.log(contarLetras("banana"));


/*13. Crea una función llamada combinarCatalogos(tiendaA, tiendaB) que reciba dos objetos donde:
Cada propiedad representa el nombre de un producto y su valor es el precio
La función debe devolver un nuevo objeto que:
    • Combine ambos catálogos de las tiendas
    • Si un producto aparece en ambos, se debe mantener el precio más bajo
    • Y todos los precios finales deben convertirse a dos decimales
    • TiendaA: laptop: 3500.5, mouse: 100.35, teclado: 250.9
    • TiendaB: mouse: 95.2, monitor: 720.457, teclado: 260.1*/

const exc13 = () => {
    const combinarCatalogos = (tiendaA, tiendaB) => {
        const setClaves = new Set([...Object.keys(tiendaA), ...Object.keys(tiendaB)]);
        let catalogosUnidos = {};

        for (let p of setClaves) {
            const precioA = tiendaA[p] ?? Infinity;
            const precioB = tiendaB[p] ?? Infinity;
            catalogosUnidos[p] = Math.min(precioA, precioB).toFixed(2);
        }

        return catalogosUnidos;
    }

    return combinarCatalogos;
}

const combinarCatalogos = exc13();
const tiendaA = { laptop: 3500.5, mouse: 100.35, teclado: 250.9 };
const tiendaB = { mouse: 95.2, monitor: 720.457, teclado: 260.1 };
console.log("\nEjercicio 13:");
console.log(combinarCatalogos(tiendaA, tiendaB));

/*14. Crea una función llamada gestionarEmpleados(empleados) que reciba un array de objetos, donde cada objeto representa un empleado con las siguientes propiedades:
    • id: número,
    • nombre: string,
    • area: string,
    • salario: número
La función debe:
Crear un Map donde la clave sea el área (por ejemplo "Ventas", "TI", "Recursos Humanos"),
y el valor sea un array con los nombres de los empleados que trabajan en esa área.
Ejemplo de entrada:
    const listaEmpleados = [
        { id: 1, nombre: "Juan", area: "Ventas", salario: 2400 },
        { id: 2, nombre: "Marta", area: "Ventas", salario: 2600 },
        { id: 3, nombre: "Luis", area: "TI", salario: 4000 },
        { id: 4, nombre: "Ana", area: "Recursos Humanos", salario: 3000 }
    ];
console.log(gestionarEmpleados(listaEmpleados));

Salida esperada:
    {
    Ventas: { empleados: [ 'Juan', 'Marta' ], promedio: 2500 },
    TI: { empleados: [ 'Luis' ], promedio: 4000 },
    Recursos Humanos: { empleados: [ 'Ana' ], promedio: 3000 }
    }
*/

const exc14 = () => {
    const gestionarEmpleados = (empleados) => {
        let empleadosPorArea = new Map();

        for (let empleado of empleados) {
            if (empleadosPorArea.has(empleado.area)) {
                empleadosPorArea.get(empleado.area).push(empleado);
            } else {
                empleadosPorArea.set(empleado.area, [empleado]);
            }
        }

        let resultado = {};

        for (let [area, listaEmpleados] of empleadosPorArea) {
            const nombres = listaEmpleados.map(emp => emp.nombre);
            
            const sumaSalarios = listaEmpleados.reduce((suma, emp) => suma + emp.salario, 0);
            const promedio = sumaSalarios / listaEmpleados.length;

            resultado[area] = {
                empleados: nombres,
                promedio: promedio
            };
        }

        return resultado;
    }

    return gestionarEmpleados;
}

const gestionarEmpleados = exc14();
const listaEmpleados = [
    { id: 1, nombre: "Juan", area: "Ventas", salario: 2400 },
    { id: 2, nombre: "Marta", area: "Ventas", salario: 2600 },
    { id: 3, nombre: "Luis", area: "TI", salario: 4000 },
    { id: 4, nombre: "Ana", area: "Recursos Humanos", salario: 3000 }
];
console.log("\n=== EJERCICIO 14 ===");
console.log(gestionarEmpleados(listaEmpleados));