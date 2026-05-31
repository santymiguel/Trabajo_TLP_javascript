const estudiante = {
  nombre: "juan",
  apellido: "perez",
  nota: 8,
};
const estado = estudiante.nota >= 6 ? "aprobado" : "reprobado";
console.log(
  ` El estudiante ${estudiante.nombre} ${estudiante.apellido} -nota: ${estudiante.nota} - estado: ${estado}`,
);
