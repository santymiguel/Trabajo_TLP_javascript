const nombreEstudiante = "Santiago Ramirez";
const notas = [7.8, 8, 9, 9, 8.5];
let promedio = 0;
for (let i = 0; i < notas.length; i++) {
  promedio = promedio + notas[i];
}
console.log(
  `El estudiante ${nombreEstudiante} tiene un promedio de ${(promedio / notas.length).toFixed(1)}`,
);
if (promedio / notas.length < 6) {
  console.log("Desaprobado");
} else if (promedio / notas.length < 7) {
  console.log("Aprobado");
} else console.log("muy bueno");
