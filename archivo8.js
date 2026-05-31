const notas = [5, 5, 5, 6, 6];
let promedio = 0;
for (let i = 0; i < notas.length; i++) {
  promedio = promedio + notas[i];
}
promedio = promedio / notas.length;
const estado = promedio >= 6 ? "aprobado" : "desaprobado";
console.log(`el alumno resultó ${estado}`);
