
function sumar(a, b) {
  return a + b;
}

module.exports = { sumar };

if (require.main === module) {
  console.log("Aplicación de pruebas funcionando correctamente");
}
