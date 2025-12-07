const productos = [
    { id: 1, nombre: "mouse", precio: 50000 },
    { id: 2, nombre: "teclado", precio: 150000 },
    { id: 3, nombre: "monitor", precio: 900000 }
];

const PorNombre = productos.find((producto) => {
    return producto.nombre === "teclado";
});
console.log("Encontrado por nombre:", PorNombre);

const PorPrecio = productos.find((producto) => {
    return producto.precio > 100000;
});
console.log("Por Precio > 100.000:", PorPrecio);
