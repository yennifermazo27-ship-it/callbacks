const estudiantes = [
    { nombre: "Ana", nota: 4.5 },
    { nombre: "Luis", nota: 3.2 },
    { nombre: "Carlos", nota: 2.8 },
    { nombre: "Sofía", nota: 4.8 },
    { nombre: "María", nota: 3.9 }
];

const nombresEstudiantes = estudiantes.map(function(est) {
    return est.nombre;
});

const aprobados = estudiantes.filter(function(est) {
    return est.nota >= 3.0;
});

const destacado = estudiantes.find(function(est) {
    return est.nota >= 4.5;
});

console.log(nombresEstudiantes);
console.log(aprobados);
console.log(destacado);
