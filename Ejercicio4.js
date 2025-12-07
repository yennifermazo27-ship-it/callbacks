const edades = [12, 18, 20, 15, 30, 8];

const filtered = edades.filter((edad) => {
    return edad >= 18;
});
console.log(filtered);