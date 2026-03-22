function ajustarEstoqueLivro(estoque) {
  return estoque + 1;
}

function calcularMulta(diasAtraso) {
  if (diasAtraso > 0) {
    return diasAtraso * 2;
  }
  return 0;
}

module.exports = { ajustarEstoqueLivro, calcularMulta };