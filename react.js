// Datos base 
const productos = [
  { nombre: "Laptop", precio: 1200, cantidad: 5 },
  { nombre: "Mouse", precio: 25, cantidad: 20 },
  { nombre: "Teclado", precio: 45, cantidad: 15 },
  { nombre: "Monitor", precio: 300, cantidad: 7 },
  { nombre: "USB", precio: 10, cantidad: 50 }
];

// --- Ejercicio 1: Operaciones básicas ---

console.log("--- EJERCICIO 1 ---");

// Usando map: Crear un arreglo con solo los nombres de los productos en mayúscula.
const nombresMayuscula = productos.map(p => p.nombre.toUpperCase());
console.log("1. Nombres en mayúscula:", nombresMayuscula);

// Usando filter: Obtener los productos con precio menor a 50.
const productosBaratos = productos.filter(p => p.precio < 50);
console.log("2. Productos con precio < 50:", productosBaratos);

// Usando find: Buscar el producto cuyo nombre sea "Monitor".
const monitor = productos.find(p => p.nombre === "Monitor");
console.log("3. Producto Monitor:", monitor);

// Pregunta adicional: ¿Qué pasa si busca un producto que no existe?
// Respuesta: El método find retorna 'undefined' si no encuentra ninguna coincidencia.
const productoInexistente = productos.find(p => p.nombre === "Tablet");
console.log("4. ¿Si no existe? (ej. Tablet):", productoInexistente);


// --- Ejercicio 2: Análisis del inventario ---

console.log("\n--- EJERCICIO 2 ---");

// Usar filter para obtener productos con cantidad menor a 10.
// Luego usar map sobre ese resultado para crear objetos { nombre: "...", valorTotal: precio * cantidad }
const bajoStockValores = productos
  .filter(p => p.cantidad < 10)
  .map(p => ({
    nombre: p.nombre,
    valorTotal: p.precio * p.cantidad
  }));
console.log("1 & 2. Productos bajo stock (<10) y su valor total:", bajoStockValores);

// Usar reduce para calcular el valor total de esos productos con bajo stock.
const valorTotalBajoStock = bajoStockValores.reduce((total, p) => total + p.valorTotal, 0);
console.log("3. Valor total del bajo stock:", valorTotalBajoStock);


// --- Ejercicio 3: Uso avanzado de reduce ---

console.log("\n--- EJERCICIO 3 ---");

// Calcular el valor total de todo el inventario.
const valorTotalInventario = productos.reduce((total, p) => total + (p.precio * p.cantidad), 0);
console.log("1. Valor total de todo el inventario:", valorTotalInventario);

// Obtener el producto con mayor cantidad en stock.
const mayorStock = productos.reduce((max, p) => p.cantidad > max.cantidad ? p : max, productos[0]);
console.log("2. Producto con mayor cantidad en stock:", mayorStock);

// Crear un objeto con esta estructura: { caros: [...], baratos: [...] }
const clasificacion = productos.reduce((acc, p) => {
  if (p.precio > 100) {
    acc.caros.push(p);
  } else {
    acc.baratos.push(p);
  }
  return acc;
}, { caros: [], baratos: [] });
console.log("3. Clasificación (caros > 100, baratos <= 100):", clasificacion);


// --- Reto extra (opcional) ---

console.log("\n--- RETO EXTRA ---");

// Usando solo reduce: Obtener un arreglo con los nombres de productos que tienen más de 10 unidades.
const nombresMasDe10Red = productos.reduce((acc, p) => {
  if (p.cantidad > 10) {
    acc.push(p.nombre);
  }
  return acc;
}, []);
console.log("Nombres de productos con cantidad > 10 (solo reduce):", nombresMasDe10Red);